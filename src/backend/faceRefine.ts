// H3 Face Refine: take a finished clip, track the face, re-generate only the face crop with H3 (img2img through
// H3InjectVideoLatent), then put it back with ComfyUI-H3-FaceRefine-Plus
// (stitch → flow lock → tone match, node v1.100.0). The base pack ComfyUI-H3-FaceRefine does the tracking, crop and denoise.
import { hasNode, addVideoLoad, addVideoSave } from './post';
import { effectiveTurbo, h3Availability, h3ModelLists, h3ModelChain, resolveH3Models, type H3Options, type L } from './h3';
import { FPS } from './ltx';
import { getJson, postJson } from './http';
import { isCloud } from './cloud';
import { t } from '../i18n';

export const FACE_SELECT = ['largest_face', 'smallest_face', 'left_most', 'right_most', 'top_most', 'bottom_most', 'centre_most', 'detector_score', 'manual'];

export interface FaceRefineJob {
  file: string; prompt: string; refs: string[];
  detector: string; fallback: string; confidence: number;
  select: string; confirmedPick: string; skip?: number; cap?: number; point?: { x: number; y: number; frame: number }; cutDetection: boolean; cutThreshold: number;
  identityTrack: boolean; identityThreshold: number; identityModel: string;
  cropFactor: number; canvasMode: string; canvasW: number; canvasH: number; smooth: number;
  denoise: number;
  steps: number; sampler: string; scheduler: string;
  paste: string; blend: number; undetected: string;
  opt: H3Options; loras: { name: string; strength: number }[];
  models: Record<string, string>; seed: number; saveSubfolder: string; stem: string;
}

export async function faceDetectors(): Promise<string[]> {
  try { const l = await getJson<{ face_detectors?: string[] }>('/minimax_h3_one/models'); return ['none', ...(l.face_detectors ?? []).filter((x) => x && x !== 'none')]; } catch { return ['none']; }
}

export async function buildFaceRefineGraph(job: FaceRefineJob): Promise<{ graph: Record<string, any>; save: string }> {
  const g: Record<string, any> = {};
  for (const [n, why] of [['H3FaceTrackCrop', 'Face tracking'], ['H3InjectVideoLatent', 'Face re-generation'], ['H3PerFrameDenoise', 'Per-frame denoise']] as const)
    if (!(await hasNode(n))) throw new Error(`${why} needs the ${n} node — install ComfyUI-H3-FaceRefine.`);
  for (const n of ['H3FaceStitchPlus', 'H3FaceFlowLock', 'H3FaceToneMatch']) if (!(await hasNode(n))) throw new Error(t('Face Refine needs ComfyUI-H3-FaceRefine-Plus. Run install_requirements, then restart ComfyUI.'));
  if (!job.detector || job.detector === 'none') throw new Error('Pick a face detector on the Face Refine card (models/ultralytics/bbox/*.pt)');
  // a click on the video (no local ComfyUI to scan with) replaces the scanned pick
  const manual = job.select === 'manual' && !job.point;
  if (manual && !job.confirmedPick.trim()) throw new Error('Select = manual: press "Pick faces" on the card first');
  const avail = await h3Availability();
  const has = (n: string) => !!avail[n];
  const m = await resolveH3Models(job.models, 'reference');
  if (!m.unet || !m.clip || !m.vaeVideo || !m.vaeAudio) throw new Error(t('Select the H3 models in Settings.'));
  const cut = job.cutDetection ? 'auto (pyscenedetect)' : 'none';

  let images: L, audio: L, facePick: L | null = null;
  if (manual && (await hasNode('H3FaceSelect'))) {
    g.sel = { class_type: 'H3FaceSelect', inputs: { video: job.file, detector: job.detector, confidence: job.confidence, select: 'manual', select_index: 0, confirmed_pick: job.confirmedPick, cut_detection: cut, cut_threshold: job.cutThreshold, skip_first_frames: job.skip ?? 0, frame_load_cap: job.cap ?? 0, select_every_nth: 1 } };
    images = ['sel', 0]; audio = ['sel', 1]; facePick = ['sel', 2];
  } else {
    await addVideoLoad(g, job.file, 'load', job.skip ?? 0, job.cap ?? 0);
    if (job.skip || job.cap) g.load.inputs.force_rate = FPS;   // the range is counted in 24 fps frames
    images = ['load', 0]; audio = ['load', 2];
  }
  const track: Record<string, any> = {
    images, detector: job.detector, confidence: job.confidence, crop_factor: job.cropFactor,
    canvas_width: job.canvasW, canvas_height: job.canvasH, canvas_mode: job.canvasMode,
    smooth_window: job.smooth, size_smooth_window: 51, smooth_method: 'gaussian', size_mode: 'per_frame',
    identity_track: job.identityTrack, identity_threshold: job.identityThreshold, fallback_detector: job.fallback || 'none',
    identity_model: job.identityModel,
  };
  if (facePick) track.face_pick = facePick; else { track.select = manual ? 'largest_face' : job.select; track.cut_detection = cut; track.cut_threshold = job.cutThreshold; }
  if (job.select === 'manual' && job.point) Object.assign(track, { select: 'closest_to_xy', X: job.point.x, Y: job.point.y, frame_index: job.point.frame });
  g.track = { class_type: 'H3FaceTrackCrop', inputs: track };

  // Face Refine has no AnyFlow2 (the node leaves it out of its own Turbo list): such a card runs the normal steps
  const turbo = job.opt.turbo === 'anyflow2' ? 'none' : effectiveTurbo(job.opt, has);
  g.unet = m.unet.toLowerCase().endsWith('.gguf') ? { class_type: 'UnetLoaderGGUF', inputs: { unet_name: m.unet } } : { class_type: 'UNETLoader', inputs: { unet_name: m.unet, weight_dtype: 'default' } };
  // CodecOPSD belongs to Reference video only: its LoRA must not come along
  const model = h3ModelChain(g, ['unet', 0], { ...job.opt, hires: false, codec: undefined }, turbo, job.loras, has);
  g.clip = { class_type: 'CLIPLoader', inputs: { clip_name: m.clip, type: 'minimax', device: 'default' } };
  g.vaeV = { class_type: 'VAELoader', inputs: { vae_name: m.vaeVideo } };
  g.vaeA = { class_type: 'VAELoader', inputs: { vae_name: m.vaeAudio } };

  // width / height / length come from the tracker (links): "auto" canvas modes only know the real size after cropping
  const cond: Record<string, any> = { clip: ['clip', 0], vae: ['vaeV', 0], audio_vae: ['vaeA', 0], prompt: job.prompt.trim(), width: ['track', 4], height: ['track', 5], length: ['track', 6], ref_image_size: 'match' };
  job.refs.slice(0, 9).forEach((f, i) => { g[`ref${i}`] = { class_type: 'LoadImage', inputs: { image: f } }; cond[`ref_images.ref_image_${i}`] = [`ref${i}`, 0]; });
  g.cond = { class_type: 'MiniMaxH3ReferenceToVideo', inputs: cond };
  // H3 renders 17k+5 frames. A clip off that grid was filled up with reference content, which bled into its last frames:
  // repeat the last crop instead (16 = the most that can be missing; the inject node cuts off what is too much).
  g.tail_frame = { class_type: 'ImageFromBatch', inputs: { image: ['track', 0], batch_index: -1, length: 1 } };
  g.tail = { class_type: 'RepeatImageBatch', inputs: { image: ['tail_frame', 0], amount: 16 } };
  g.padded = { class_type: 'ImageBatch', inputs: { image1: ['track', 0], image2: ['tail', 0] } };
  g.inject = { class_type: 'H3InjectVideoLatent', inputs: { av_latent: ['cond', 1], images: ['padded', 0], vae: ['vaeV', 0] } };
  // in cloud mode the node is taken out on the way to RunningHub
  if (!isCloud() && !has('TJ_H3_AudioLock')) throw new Error('Face Refine keeps the original sound with the TJ_H3_AudioLock node (ComfyUI-TJ_NODE) — it is not installed.');
  g.lock = { class_type: 'TJ_H3_AudioLock', inputs: { av_latent: ['inject', 0], audio, audio_vae: ['vaeA', 0], mode: 'lock', strength: 0.5, fit: 'pad_silence', get_name_av_latent: '(none)', get_name_audio: '(none)', get_name_audio_vae: '(none)', auto_set: false } };
  // the same strength for every face size: the pack's gentler large-face default (0.35) left half-denoised streaks
  g.den = { class_type: 'H3PerFrameDenoise', inputs: { model, av_latent: ['lock', 0], transform: ['track', 1], denoise_multiplier_small_face: 1.0, denoise_multiplier_large_face: 1.0, scale_mode: 'absolute_px', face_px_small: 30.0, face_px_large: 120.0, gamma: 1.0, smooth_frames: 9 } };
  const dm: L = ['den', 2];

  const steps = turbo === 'none' ? Math.max(1, Math.round(job.steps)) : Math.max(1, Math.round(job.opt.turboSteps));
  g.noise = { class_type: 'RandomNoise', inputs: { noise_seed: job.seed } };
  g.samp0 = { class_type: 'KSamplerSelect', inputs: { sampler_name: turbo === 'pdd' ? 'euler' : job.sampler } };
  g.sched = { class_type: 'BasicScheduler', inputs: { model: dm, scheduler: job.scheduler, steps, denoise: job.denoise } };
  let condLink: L = ['cond', 0];
  if (has('TJ_FreeTextEncoderVRAM')) { g.free = { class_type: 'TJ_FreeTextEncoderVRAM', inputs: { clip: ['clip', 0], trigger: condLink } }; condLink = ['free', 0]; }
  g.guider = { class_type: 'BasicGuider', inputs: { model: dm, conditioning: condLink } };
  g.samp = { class_type: 'SamplerCustomAdvanced', inputs: { noise: ['noise', 0], guider: ['guider', 0], sampler: ['samp0', 0], sigmas: ['sched', 0], latent_image: ['den', 0] } };
  g.dec = { class_type: 'VAEDecode', inputs: { samples: ['samp', 0], vae: ['vaeV', 0] } };
  // StitchPlus keeps the shot's own colour and light, FlowLock removes the wobble the pass adds, ToneMatch evens out the rest (tested values, nothing to set on the card)
  g.stitch = { class_type: 'H3FaceStitchPlus', inputs: { base_images: images, refined_crops: ['dec', 0], transform: ['track', 1], paste_region: job.paste, mask_dilation: 24, feather: 24, tone_mode: 'freq_sep', lowpass_face_frac: 0.15, detail_gain: 1.4, blend: job.blend, undetected_frames: job.undetected } };
  g.flow = { class_type: 'H3FaceFlowLock', inputs: { refined_images: ['stitch', 0], base_images: images, sigma_frac: 1 / 150, threshold: 4, base_offset: 0 } };
  // ToneMatch compares with the source read as BT.709, which only the ffmpeg loader does (same range as above)
  g.toneSrc = { class_type: 'VHS_LoadVideoFFmpeg', inputs: { video: job.file, force_rate: job.skip || job.cap ? FPS : 0, custom_width: 0, custom_height: 0, frame_load_cap: job.cap ?? 0, start_time: (job.skip ?? 0) / FPS, format: 'AnimateDiff' } };
  g.tone = { class_type: 'H3FaceToneMatch', inputs: { processed_images: ['flow', 0], source_images: ['toneSrc', 0], sigma_luma_frac: 0.01, sigma_chroma_frac: 1 / 300, source_offset: 0, lip_fix: true, face_detector: job.detector.split(/[\\/]/).pop() } };
  const save = await addVideoSave(g, ['tone', 0], ['lock', 1], FPS, `${job.saveSubfolder}/${job.stem}_FACEREFINE`, 'F');
  return { graph: g, save };
}

// ---- Pick Faces (FaceRefine pack's own scan route)
export interface FaceShot { segment: number; frame: number; faces: number; boxes: number[][]; jpg: string }
/** the part of the clip to refine, in 24 fps frames (0 / 0 = all of it) */
export const frRange = (p: Record<string, unknown>) => ({ skip: Math.max(0, Math.round(Number(p.fr_start || 0) * FPS)), cap: Math.max(0, Math.round(Number(p.fr_length || 0) * FPS)) });
/** put the refined range back into its source, with the source's sound */
export const spliceBack = (source: string, clip: { filename: string; subfolder: string }, skip: number, cap: number) =>
  postJson<{ ok?: boolean; skipped?: boolean; filename?: string; subfolder?: string; error?: string }>('/minimax_h3_one/splice', { source, clip, start_frame: skip, frames: cap, fps: FPS });
/** "x,y,frame" kept on the card, in the source video's own pixels */
export const parsePoint = (v: unknown) => { const [x, y, frame] = String(v ?? '').split(',').map(Number); return [x, y, frame].every((n) => Number.isFinite(n)) && String(v ?? '').split(',').length === 3 ? { x, y, frame } : undefined; };
export const videoInfo = (name: string) => { const parts = name.replace(/ \[\w+\]$/, '').split('/'); const filename = parts.pop()!; return postJson<{ ok?: boolean; fps?: number; frames?: number; width?: number; height?: number; has_audio?: boolean; error?: string }>('/minimax_h3_one/video_info', { filename, subfolder: parts.join('/'), type: 'input' }); };
export const scanFaces = (body: Record<string, unknown>) =>
  postJson<{ ok?: boolean; shots?: FaceShot[]; error?: string; frames?: number; width?: number; height?: number }>('/h3_facerefine/scan', body);
export { h3ModelLists };
