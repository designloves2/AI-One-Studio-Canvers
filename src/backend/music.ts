// MusicMaker engines of STUDIO_ONE: Ace-Step 1.5 and MiniMax Music 3 (YuE2 is not wired yet).
import { t } from '../i18n';
import { optionOff, NA_TEXT } from './cloudLimits';
import { isCloud } from './cloud';
import { getJson } from './http';

export interface MusicJob {
  engine: 'acestep' | 'minimax' | 'yue2';
  /** ComfyUI input filename of a recording to cover (YuE2 Cover Music) */
  coverAudio?: string;
  /** ABC melody (from the Melody Editor) — YuE2 then follows your tune */
  melodyAbc?: string;
  temperature?: number; topP?: number; topK?: number; repetition?: number;
  caption: string; lyrics: string; seconds: number; seed: number;
  bpm: number; keyscale: string; timesignature: string; language: string;
  format: 'flac' | 'mp3' | 'opus';
  stageSteps: number[]; cfg: number;
  models: Record<string, string>;
  saveSubfolder: string;
}

export interface MusicModels { checkpoints?: string[]; diffusion_models: string[]; text_encoders: string[]; vaes: string[]; loras: string[] }
let cache: Promise<{ models: MusicModels; cfg: Record<string, any> }> | null = null;
export function musicBackend() {
  cache ??= Promise.all([getJson<MusicModels>('/music_one/models'), getJson<Record<string, any>>('/music_one/config').catch(() => ({}))])
    .then(([models, cfg]) => ({ models, cfg })).catch((e) => { cache = null; throw e; });
  return cache;
}

const real = (a?: string[]) => (a ?? []).filter((x) => x && x !== 'none');
const unet = (name: string) => (name.toLowerCase().endsWith('.gguf')
  ? { class_type: 'UnetLoaderGGUF', inputs: { unet_name: name } }
  : { class_type: 'UNETLoader', inputs: { unet_name: name, weight_dtype: 'default' } });

/** user choice → STUDIO_ONE's saved choice (if installed) → name match */
export async function resolveMusicModels(user: Record<string, string>) {
  const { models, cfg } = await musicBackend();
  const pick = (key: string, cfgKey: string, list: string[], re: RegExp) => {
    const have = real(list);
    const saved = cfg[cfgKey] as string | undefined;
    if (isCloud()) return have.includes(user[key]) ? user[key] : '';   // cloud: no hidden default, only the user's own choice
    return user[key] || (saved && have.includes(saved) ? saved : '') || have.find((x) => re.test(x)) || '';
  };
  return {
    ace_unet: pick('ace_unet', 'ace_unet', models.diffusion_models, /ace/i),
    ace_clip1: pick('ace_clip1', 'ace_clip1', models.text_encoders, /qwen.*0\.6|0\.6b/i),
    ace_clip2: pick('ace_clip2', 'ace_clip2', models.text_encoders, /qwen.*4b|ace/i),
    ace_vae: pick('ace_vae', 'ace_vae', models.vaes, /ace/i),
    dit: pick('dit', 'dit', models.diffusion_models, /minimax.*music|music/i),
    clip: pick('clip', 'clip', models.text_encoders, /minimax|music/i),
    dav: pick('dav', 'dav', models.vaes, /audio|music/i),
    yue2: pick('yue2_ckpt', 'yue2_ckpt', models.checkpoints ?? [], /yue/i),
    sampler: (cfg.ace_sampler_name as string) || (isCloud() ? 'euler' : 'jkass_quality'),
    scheduler: (cfg.ace_scheduler as string) || 'sgm_uniform',
    shift: Number(cfg.ace_shift ?? 3),
  };
}

function saveAudio(link: [string, number], prefix: string, format: string) {
  const inputs: Record<string, unknown> = { audio: link, filename_prefix: prefix, format };
  if (format === 'mp3') inputs['format.quality'] = 'V0';
  if (format === 'opus') inputs['format.quality'] = '128k';
  return { class_type: 'SaveAudioAdvanced', inputs };
}

export async function buildMusicGraph(job: MusicJob): Promise<Record<string, any>> {
  if (!job.caption.trim()) throw new Error('Style (prompt) is empty');
  const m = await resolveMusicModels(job.models);
  if (isCloud() && job.coverAudio) throw new Error(`${t(NA_TEXT)}: YuE2 cover`);
  if (isCloud() && job.engine === 'acestep' && optionOff(m.sampler)) throw new Error(`${t(NA_TEXT)}: ${m.sampler}`);
  const g: Record<string, any> = {};
  const prefix = `${job.saveSubfolder}/${job.engine === 'acestep' ? 'ACE' : job.engine === 'yue2' ? 'YUE2' : 'MMM'}`;

  if (job.engine === 'yue2') {
    if (!m.yue2) throw new Error('Pick the YuE2 checkpoint in Settings → Music models.');
    g['Y:ckpt'] = { class_type: 'CheckpointLoaderSimple', inputs: { ckpt_name: m.yue2 } };
    const model: [string, number] = ['Y:ckpt', 0], clip: [string, number] = ['Y:ckpt', 1], vae: [string, number] = ['Y:ckpt', 2];
    const gen: Record<string, any> = { style: job.caption, lyrics: job.lyrics, seed: job.seed, clip, mode: 'full', max_duration: job.seconds, temperature: job.temperature ?? 1.0, top_p: job.topP ?? 0.95, top_k: Math.max(1, Math.round(job.topK ?? 100)), repetition_penalty: job.repetition ?? 1.2 };
    if (job.coverAudio) {
      g['Y:load'] = { class_type: 'LoadAudio', inputs: { audio: job.coverAudio } };
      g['Y:enc'] = { class_type: 'AudioEncoderLoader', inputs: { audio_encoder_name: 'sheetsage2_bf16.safetensors' } };
      g['Y:abc'] = { class_type: 'SheetSage2AudioToABC', inputs: { mode: 'melody', audio_encoder: ['Y:enc', 0], audio: ['Y:load', 0] } };
      gen.abc = ['Y:abc', 0]; gen.mode = 'melody';
    } else if (job.melodyAbc) {
      gen.abc = job.melodyAbc; gen.mode = 'melody';
    } else {
      g['Y:abc'] = { class_type: 'YuE2GenerateABC', inputs: { style: job.caption, lyrics: job.lyrics, seed: job.seed, clip, mode: 'full', max_abc_tokens: 8192, temperature: 0.7, top_p: 0.9, top_k: 30, repetition_penalty: 1.005, penalty_window: 100 } };
      gen.abc = ['Y:abc', 0];
    }
    g['Y:gen'] = { class_type: 'YuE2GenerateMusic', inputs: gen };
    g['Y:zero'] = { class_type: 'ConditioningZeroOut', inputs: { conditioning: ['Y:gen', 0] } };
    g['Y:lat'] = { class_type: 'EmptyYuE2LatentAudio', inputs: { seconds: ['Y:gen', 1], batch_size: 1 } };
    g['Y:samp'] = { class_type: 'KSampler', inputs: { model, positive: ['Y:gen', 0], negative: ['Y:zero', 0], latent_image: ['Y:lat', 0], seed: job.seed, steps: 32, cfg: 1, sampler_name: 'dpm_2', scheduler: 'sgm_uniform', denoise: 1 } };
    g['Y:dec'] = { class_type: 'VAEDecodeAudio', inputs: { samples: ['Y:samp', 0], vae } };
    g['Y:save'] = saveAudio(['Y:dec', 0], prefix, job.format);
    return g;
  }

  if (job.engine === 'minimax') {
    if (!m.dit || !m.clip || !m.dav) throw new Error('Pick the MiniMax Music models (DiT / text encoder / audio VAE) in Settings → Music models.');
    g['M:clip'] = { class_type: 'CLIPLoader', inputs: { clip_name: m.clip, type: 'minimax', device: 'default' } };
    g['M:unet'] = unet(m.dit);
    g['M:vae'] = { class_type: 'VAELoader', inputs: { vae_name: m.dav } };
    g['M:te'] = { class_type: 'MiniMaxMusic3TextEncode', inputs: { clip: ['M:clip', 0], caption: job.caption, lyrics: job.lyrics, seed: job.seed, max_duration: job.seconds, cfg_scale: 1.7, top_k: 50 } };
    g['M:zero'] = { class_type: 'ConditioningZeroOut', inputs: { conditioning: ['M:te', 0] } };
    g['M:lat'] = { class_type: 'EmptyMiniMaxMusic3LatentAudio', inputs: { seconds: ['M:te', 1], batch_size: 1 } };
    g['M:samp'] = { class_type: 'KSampler', inputs: { model: ['M:unet', 0], positive: ['M:te', 0], negative: ['M:zero', 0], latent_image: ['M:lat', 0], seed: job.seed, steps: job.stageSteps[0] ?? 30, cfg: job.cfg, sampler_name: 'euler', scheduler: 'simple', denoise: 1 } };
    g['M:dec'] = { class_type: 'VAEDecodeAudio', inputs: { samples: ['M:samp', 0], vae: ['M:vae', 0] } };
    g['M:save'] = saveAudio(['M:dec', 0], prefix, job.format);
    return g;
  }

  if (!m.ace_unet || !m.ace_clip1 || !m.ace_clip2 || !m.ace_vae) throw new Error('Pick the Ace-Step models (diffusion / CLIP ×2 / VAE) in Settings → Music models.');
  g['A:unet'] = unet(m.ace_unet);
  g['A:shift'] = { class_type: 'ModelSamplingAuraFlow', inputs: { model: ['A:unet', 0], shift: m.shift } };
  g['A:clip'] = { class_type: 'DualCLIPLoader', inputs: { clip_name1: m.ace_clip1, clip_name2: m.ace_clip2, type: 'ace', device: 'default' } };
  g['A:vae'] = { class_type: 'VAELoader', inputs: { vae_name: m.ace_vae } };
  g['A:pos'] = { class_type: 'TextEncodeAceStepAudio1.5', inputs: {
    clip: ['A:clip', 0], tags: job.caption, lyrics: job.lyrics, seed: job.seed, bpm: Math.round(job.bpm), duration: job.seconds,
    timesignature: job.timesignature, language: job.language, keyscale: job.keyscale, generate_audio_codes: true,
    cfg_scale: 2.5, temperature: 0.75, top_p: 0.9, top_k: 0, min_p: 0,
  } };
  g['A:neg'] = { class_type: 'CLIPTextEncode', inputs: { clip: ['A:clip', 0], text: '' } };
  g['A:lat'] = { class_type: 'EmptyAceStep1.5LatentAudio', inputs: { seconds: job.seconds, batch_size: 1 } };
  g['A:sel'] = { class_type: 'KSamplerSelect', inputs: { sampler_name: m.sampler } };
  let lat: [string, number] = ['A:lat', 0];
  job.stageSteps.filter((n) => n > 0).forEach((steps, i) => {
    g[`A:sched${i}`] = { class_type: 'BasicScheduler', inputs: { model: ['A:shift', 0], scheduler: m.scheduler, steps, denoise: 1 } };
    g[`A:s${i}`] = { class_type: 'SamplerCustom', inputs: { model: ['A:shift', 0], add_noise: true, noise_seed: job.seed, cfg: job.cfg, positive: ['A:pos', 0], negative: ['A:neg', 0], sampler: ['A:sel', 0], sigmas: [`A:sched${i}`, 0], latent_image: lat } };
    lat = [`A:s${i}`, 0];
  });
  g['A:dec'] = { class_type: 'VAEDecodeAudio', inputs: { samples: lat, vae: ['A:vae', 0] } };
  g['A:save'] = saveAudio(['A:dec', 0], prefix, job.format);
  return g;
}
