// MiniMax H3 video (STUDIO_ONE "MiniMax H3 ONE STUDIO"): text → video, first/last frame → video and
// multi-reference → video with synchronized audio. Covers the studio's model chain (attention patches, caches,
// H3 memory optimiser, Spectrum), the three turbo routes, the 7+1 hi-res finish, Audio Lock and One-Take
// (latent continuation), plus clip chaining and stitching.
import { isCloud } from './cloud';
import { getJson, postJson } from './http';
import { codecLoraNode, expandForCodec, swapCodecEncode, type CodecOpt } from './codecopsd';
import { FPS } from './ltx';
import { addPreview, type PreviewCfg } from './preview';

export type Continuity = 'none' | 'lastframe' | 'onetake';

export interface H3Options {
  attnBackend: 'none' | 'ck' | 'sage' | 'solattn_kijai' | 'sla';
  attnForward: 'none' | 'memeff_sage' | 'solattn_sag';
  optimizer: 'none' | 'memory' | 'memory_sparse';
  blockCache: 'none' | 'fbcache';
  spectrum: boolean;
  fusedModulation: boolean;
  /** none | pdd (Turbo LoRA Basic) | anyflow2 (NVIDIA AnyFlow2: own LoRA loader + sigmas). turboLora / turboStrength / turboSteps belong to the selected one */
  turbo: 'none' | 'pdd' | 'anyflow2';
  turboLora: string; turboStrength: number; turboSteps: number;
  hires: boolean; hiresStartMp: number; hiresFinalMp: number;
  /** H3 Latent Upscaler model family (node relay ANYFLOW2_2D_UPSCALER): 3d (default) or 2d */
  hiresUpscaleDim?: '3d' | '2d';
  /** 7+1 upscaler: the H3 Latent Upscaler (A) or the Tiled up scaler (one node, tiles); hiresStartMp / hiresFinalMp already hold the selected upscaler's pair */
  hiresUpscaler?: 'h3' | 'tiled'; hiresTiledUp?: 'neural' | 'bicubic' | 'trilinear';
  /** 7+1 last step: its own UNET (hiresLastFixed + hiresLastModel), and bypass of H3 Memory Optimization on that step */
  hiresLastFixed?: boolean; hiresLastModel?: string; hiresNoOpt?: boolean; hiresChunkRows?: number;
  /** Split Sigma (node v1.53.1): the whole schedule is the Turbo step; HIGH steps run after the latent upscale, LOW = Turbo step − HIGH run small (1 ≤ HIGH ≤ Turbo step − 1, 1 recommended) */
  hiresHighSteps?: number;
  shiftVideo: number; shiftAudio: number;
  /** RefMod (ComfyUI-MiniMaxH3Mod): saved reference mods on top of the Reference conditioning (multi-reference clips only) */
  refMod?: { retention: number; slots: { name: string; strength: number; copies: number }[] };
  /** CodecOPSD (reference clips, local only): its LoRA after the turbo LoRA in both stages, its encoder instead of the core reference node */
  codec?: CodecOpt;
  audioLock?: { file: string; startSec: number; mode: string; strength: number; fit: string };
}

export interface H3Job {
  mode: 't2v' | 'firstlast' | 'reference';
  prompt: string; seconds: number; aspect: string; megapixels: number;
  first?: string; last?: string; refs: string[];
  seed: number; steps: number; sampler: string; scheduler: string;
  loras: { name: string; strength: number }[];
  opt: H3Options;
  models: Record<string, string>;
  saveSubfolder: string;
  size?: { width: number; height: number };
  upscaleModel?: string;
  /** reference assets from the Asset Library card (TJ_H3Reference resolves @tokens in the prompt) */
  assetRef?: { project?: string; ids: string[] };
  /** clip bookkeeping for One-Take / Audio Lock */
  clipIndex: number; prevCheckpoint?: string; checkpoint?: string;
  saveLastFrame: boolean;
  stem: string;
  preview?: PreviewCfg;
}

/** Split Sigma: the whole schedule is the Turbo step (Turbo None = the 8-step checkpoint → 8); LOW + HIGH = that number */
export function hiresTotalSteps(o: Pick<H3Options, 'turbo' | 'turboSteps'>, turbo: H3Options['turbo'] = o.turbo): number {
  return turbo === 'none' ? 8 : Math.max(2, Math.round(Number(o.turboSteps) || 8));
}
export function hiresHighOf(high: number | undefined, total: number): number {
  const v = Math.round(Number(high ?? 1));
  return Math.min(total - 1, Math.max(1, Number.isFinite(v) ? v : 1));
}
/** the step SplitSigmas cuts at = LOW */
export function splitStepOf(o: Pick<H3Options, 'turbo' | 'turboSteps' | 'hiresHighSteps'>, turbo: H3Options['turbo'] = o.turbo): number {
  const total = hiresTotalSteps(o, turbo);
  return total - hiresHighOf(o.hiresHighSteps, total);
}

export const DEFAULT_OPT: H3Options = {
  attnBackend: 'none', attnForward: 'none', optimizer: 'none', blockCache: 'none', spectrum: false, fusedModulation: false,
  turbo: 'none', turboLora: 'none', turboStrength: 1, turboSteps: 8, hires: false, hiresStartMp: 0.7, hiresFinalMp: 1.6,
  shiftVideo: 12, shiftAudio: 3,
};

export const ONE_TAKE_OVERLAP_FRAMES = 39;
/** The H3 video latent only takes 17k+5 frame counts (rounded up) - same as One Studio's alignFrameCount. */
const alignFrameCount = (n: number) => { let f = Math.max(5, Math.round(n)); while (f % 17 !== 5) f++; return f; };
/** Seconds a One-Take clip shares with the previous one (39 frames at 24 fps = 1.625 s): what a One-Take stitch trims. */
export const ONE_TAKE_OVERLAP_SEC = alignFrameCount(ONE_TAKE_OVERLAP_FRAMES) / 24;
export const TAIL_CANDIDATES = 8;

interface Lists { diffusion_models: string[]; text_encoders: string[]; text_encoders_all?: string[]; vaes: string[]; loras: string[]; latent_upscale_models?: string[]; upscale_models?: string[]; recavsr_models?: string[] }
let cache: Promise<Lists> | null = null;
export const h3ModelLists = () => (cache ??= getJson<Lists>('/minimax_h3_one/models').catch((e) => { cache = null; throw e; }));
let availCache: Promise<Record<string, boolean>> | null = null;
export const h3Availability = () => (availCache ??= getJson<{ available?: Record<string, boolean> }>('/minimax_h3_one/node_availability').then((r) => r.available ?? (r as any)).catch(() => ({})));

export const real = (a?: string[]) => (a ?? []).filter((x) => x && x !== 'none');
export async function resolveH3Models(user: Record<string, string>, mode: string) {
  const l = await h3ModelLists();
  // cloud: no hidden default — only the user's own choice, and only when RunningHub has that file (the saved setting stays)
  const pick = (k: string, list: string[] | undefined, re: RegExp, not?: RegExp) => isCloud() ? (list?.includes(user[k]) ? user[k] : '') : user[k] || real(list).find((x) => re.test(x) && !(not && not.test(x))) || '';
  return {
    unet: mode === 'reference' ? pick('h3_unet_ref', l.diffusion_models, /h3.*ref/i) : pick('h3_unet_fl', l.diffusion_models, /h3.*(fl2va|first|fl)/i),
    clip: pick('h3_clip', l.text_encoders_all ?? l.text_encoders, /h3/i, /music|ace15/i),
    vaeVideo: pick('h3_vae_video', l.vaes, /h3.*video/i),
    vaeAudio: pick('h3_vae_audio', l.vaes, /h3.*audio/i),
  };
}

/** H3 only takes frame counts n with n % 17 == 5 (trained range ~124-362) */
export function h3Frames(seconds: number): number {
  let n = Math.min(362, Math.max(124, Math.round(seconds * FPS)));
  while (n % 17 !== 5) n++;
  return n;
}

export function h3Size(aspect: string, mp: number) {
  const [a, b] = aspect.split(':').map(Number);
  const ratio = a && b ? a / b : 16 / 9;
  const t = Math.max(0.1, mp) * 1_000_000, h = Math.sqrt(t / ratio), w = h * ratio;
  const snap = (v: number) => Math.max(32, Math.round(v / 32) * 32);
  return { width: snap(w), height: snap(h) };
}

export type L = [string, number];

export interface H3Graph { graph: Record<string, any>; videoNode: string; lastFrameNode?: string; tailNode?: string; checkpoint?: string; /** Split Sigma Tiled: how many tiles the upscale samples */ tiles?: number }

/** A turbo choice only counts when its LoRA is picked and its node pack is installed. */
export function effectiveTurbo(o: H3Options, has: (n: string) => boolean): H3Options['turbo'] {
  const lora = !!o.turboLora && o.turboLora !== 'none';
  if (o.turbo === 'anyflow2') return lora && has('AnyFlow2LoraLoader') && has('AnyFlow2Sigmas') ? 'anyflow2' : 'none';
  if (o.turbo === 'pdd') return lora ? 'pdd' : 'none';
  return 'none';
}

/** Turbo methods that distil a fixed sampler contract (12/3 shift, euler) */
const isDistilled = (turbo: H3Options['turbo']) => turbo === 'pdd' || turbo === 'anyflow2';
/** The LoRA node of that turbo: AnyFlow2 needs its own loader */
const distilledLoraNode = (o: H3Options, turbo: H3Options['turbo'], model: L) => turbo === 'anyflow2'
  ? { class_type: 'AnyFlow2LoraLoader', inputs: { model, lora_name: o.turboLora, strength: o.turboStrength } }
  : { class_type: 'LoraLoaderModelOnly', inputs: { model, lora_name: o.turboLora, strength_model: o.turboStrength } };

/** The H3 latent upscaler node for Split Sigma: the 3D model (default) or the 2D one */
function h3LatentUpNode(o: H3Options, latent: L, width: number, height: number) {
  if (o.hiresUpscaleDim === '2d') return { class_type: 'MinimaxH3LatentUpscalerNode2D', inputs: { latent, model_name: 'minimax_h3_latent_upscaler_2d_conv_v1_bf16.safetensors', mode: 'target dimensions', 'mode.width': width, 'mode.height': height, sharpness: 1, align: 32, temporal_chunking: 'chunked', 'temporal_chunking.chunk_frames': 32, force_unload: true, device: 'cuda', precision: 'fp16' } };
  return { class_type: 'MinimaxH3LatentUpscaler3D', inputs: { latent, model_name: 'minimax_h3_latent_upscaler_3d_bf16.safetensors', mode: 'target dimensions', 'mode.width': width, 'mode.height': height, align: 32, enable_temporal_chunking: true, force_unload: true, device: 'cuda', precision: 'fp16' } };
}

/** How many tiles the TJ Tiled upscaler samples for a source of srcW x srcH at `mp` megapixels (44 x 56 latent windows; same as the node's core_minimax.js) */
export function tiledTileCount(srcW: number, srcH: number, mp: number): number {
  const curW = Math.floor(srcW / 16) * 16, curH = Math.floor(srcH / 16) * 16;
  const aspect = curW / curH;
  const rawH = Math.sqrt(Math.max(1, Math.min(8.5, mp)) * 1_000_000 / aspect), rawW = rawH * aspect;
  const px = (v: number) => Math.max(32, Math.round(v / 32) * 32);
  const lat = (v: number) => Math.max(2, Math.floor(px(v) / 16 / 2) * 2);
  const coords = (total: number, win: number, overlap: number) => {
    if (total <= win) return [0];
    const stride = Math.max(2, Math.floor((win - overlap) / 2) * 2);
    const out: number[] = [];
    for (let c = 0; c < total - win; c += stride) out.push(c);
    if (!out.length || out[out.length - 1] !== total - win) out.push(total - win);
    return out;
  };
  const H = lat(rawH), W = lat(rawW);
  const winH = Math.min(H, 44), winW = Math.min(W, 56);
  return coords(H, winH, Math.min(12, Math.floor(winH / 3))).length * coords(W, winW, Math.min(16, Math.floor(winW / 3))).length;
}

/** The H3 model chain shared by video, Face Refine and Character Sheet: attention patches, sigma shift, LoRAs, turbo, caches, optimisers. */
export function h3ModelChain(g: Record<string, any>, start: L, o: H3Options, turbo: H3Options['turbo'], loras: { name: string; strength: number }[], has: (n: string) => boolean): L {
  let model: L = start;
  // ── attention backend (one slot; last writer wins) ──
  if (o.attnBackend === 'ck' && has('ModelAttentionBackend')) { g.ck = { class_type: 'ModelAttentionBackend', inputs: { model, attention: 'comfy kitchen attention' } }; model = ['ck', 0]; }
  else if (o.attnBackend === 'sage' && has('PathchSageAttentionKJ')) { g.sage = { class_type: 'PathchSageAttentionKJ', inputs: { model, sage_attention: 'auto' } }; model = ['sage', 0]; }
  else if (o.attnBackend === 'solattn_kijai' && has('SolAttnPatch')) {
    g.sol = { class_type: 'SolAttnPatch', inputs: { model, tau: 1.3, start_percent: 0.2, end_percent: 0.9, min_tokens: 4096, int8_qk: true, sink_conditioning: 'exact_kv_and_rows', morton: false, morton_curve: '2d_frame', int8_pv: true, verbose: false, use_tma: false, dense_blocks: '' } }; model = ['sol', 0];
  }
  // ── H3 attention forward patches ──
  if ((o.attnForward === 'memeff_sage' || o.attnForward === 'solattn_sag') && has('MiniMaxH3MemoryEfficientSageAttentionPatch')) { g.memSage = { class_type: 'MiniMaxH3MemoryEfficientSageAttentionPatch', inputs: { model } }; model = ['memSage', 0]; }
  if (o.attnForward === 'solattn_sag' && has('MiniMaxH3ScheduledSolAttentionPatch')) {
    g.solSag = { class_type: 'MiniMaxH3ScheduledSolAttentionPatch', inputs: { model, enabled: true, tau_start: 1.3, tau_end: 0.8, curve: 'linear', min_tokens: 4096, strict: false, dense_percent: 0.0, thresh_type: 'diag', int8_qk: false, int8_pv: false, sink_conditioning: 'exact_kv', dense_blocks: '' } }; model = ['solSag', 0];
  }
  // PDD's heads and AnyFlow2 are trained against a 12/3 shift
  g.shift = { class_type: 'MiniMaxH3SigmaShift', inputs: { model, shift_video: isDistilled(turbo) ? 12 : o.shiftVideo, shift_audio: isDistilled(turbo) ? 3 : o.shiftAudio } }; model = ['shift', 0];
  loras.forEach((l, i) => {
    if (!l.name || l.name === 'none' || !(l.strength > 0)) return;
    g[`lora${i}`] = { class_type: 'LoraLoaderModelOnly', inputs: { model, lora_name: l.name, strength_model: l.strength } }; model = [`lora${i}`, 0];
  });
  // ── turbo (weights) ──
  if (isDistilled(turbo)) { g.turbo = distilledLoraNode(o, turbo, model); model = ['turbo', 0]; }
  if (o.codec) { g.codecLora = codecLoraNode(o.codec, model); model = ['codecLora', 0]; }
  // ── caches / optimisers (not under a turbo schedule) ──
  if (o.blockCache === 'fbcache' && turbo === 'none' && has('ApplyMiniMaxH3FirstBlockCache')) {
    g.fbc = { class_type: 'ApplyMiniMaxH3FirstBlockCache', inputs: { model, mode: 'H3 Fast — 0.10 / max 2', threshold: 0.10, start_percent: 0.10, end_percent: 0.95, max_consecutive_hits: 2, temporal_guard: false } }; model = ['fbc', 0];
  }
  if ((o.optimizer === 'memory' || o.optimizer === 'memory_sparse') && has('H3MemoryOptimization')) {
    g.h3mem = { class_type: 'H3MemoryOptimization', inputs: { model, fused_qkv: 'auto', preserve_precision: true, embedding_memory_mode: 'Auto', mlp_memory: 'auto', chunk_rows: 4096, precision_mode: 'Auto', qkv_streaming_mode: 'Auto', kitchen_v_memory_mode: 'Standard' } }; model = ['h3mem', 0];
  }
  if (o.optimizer === 'memory_sparse' && turbo === 'none' && has('H3SparseAttention')) { g.h3sparse = { class_type: 'H3SparseAttention', inputs: { model, video_budget: 0.15, denser_early_late_steps: true, layer_video_budgets: '' } }; model = ['h3sparse', 0]; }
  if (o.spectrum && has('SpectrumApplyMiniMaxH3')) {
    g.spec = { class_type: 'SpectrumApplyMiniMaxH3', inputs: { model, enabled: true, blend_weight: 0.5, degree: 1, ridge_lambda: 0.1, window_size: 2.0, flex_window: 0.75, warmup_steps: 1, tail_actual_steps: 1, max_history: 8, debug: false, history_storage: 'system_ram', bootstrap_first_forecast: true } }; model = ['spec', 0];
  }
  if (o.fusedModulation && has('MiniMaxH3FusedModulation')) { g.fused = { class_type: 'MiniMaxH3FusedModulation', inputs: { model, enabled: true } }; model = ['fused', 0]; }
  // SLA wants to be last before the sampler
  if (o.attnBackend === 'sla' && has('H3SLAAttention')) {
    g.sla = { class_type: 'H3SLAAttention', inputs: { model, sparsity_ratio: 0.9, block_size: '64', min_seq_len: 8192, dense_last_steps: 0, protect_audio: true, enabled: true } }; model = ['sla', 0];
  }

  return model;
}

export async function buildH3Graph(job: H3Job): Promise<H3Graph> {
  const o = job.opt;
  const m = await resolveH3Models(job.models, job.mode);
  const miss = ([['H3 diffusion model', m.unet], ['text encoder', m.clip], ['video VAE', m.vaeVideo], ['audio VAE', m.vaeAudio]] as const).filter(([, v]) => !v).map(([k]) => k);
  if (miss.length) throw new Error(`Pick the MiniMax H3 ${miss.join(', ')} in Settings → Video models.`);
  if (!job.prompt.trim()) throw new Error('Prompt is empty');
  if (job.mode === 'reference' && !job.refs.length && !job.assetRef) throw new Error('Connect at least one reference image or an Asset Library card');
  const avail = await h3Availability();
  const has = (n: string) => !!avail[n];
  const needNode = (n: string, why: string) => { if (!has(n)) throw new Error(`${why} needs the ${n} node — install the ComfyUI pack that provides it, or switch the option off.`); };

  const frames = h3Frames(job.seconds);
  const turbo = effectiveTurbo(o, has);
  // Split Sigma also works with Turbo None (an 8-step checkpoint with the turbo baked in)
  const hires = o.hires && (isDistilled(turbo) || o.turbo === 'none');
  const final = job.size ?? h3Size(job.aspect, hires ? o.hiresFinalMp : job.megapixels);
  const start = hires ? h3Size(job.aspect, o.hiresStartMp) : final;
  const steps = hires ? hiresTotalSteps(o, o.turbo === 'none' ? 'none' : turbo) : turbo === 'none' ? Math.max(1, Math.round(job.steps)) : Math.max(1, Math.round(o.turboSteps));

  const g: Record<string, any> = {};
  g.unet = m.unet.toLowerCase().endsWith('.gguf') ? { class_type: 'UnetLoaderGGUF', inputs: { unet_name: m.unet } } : { class_type: 'UNETLoader', inputs: { unet_name: m.unet, weight_dtype: 'default' } };
  let model: L = ['unet', 0];

  model = h3ModelChain(g, model, o, turbo, job.loras, has);
  // shortcut: placed after the chain, so SLA attention is no longer the very last patch while the preview is on
  model = addPreview(g, model, job.preview, has, ['vaeA', 0]);

  g.clip = { class_type: 'CLIPLoader', inputs: { clip_name: m.clip, type: 'minimax', device: 'default' } };
  g.vaeV = { class_type: 'VAELoader', inputs: { vae_name: m.vaeVideo } };
  g.vaeA = { class_type: 'VAELoader', inputs: { vae_name: m.vaeAudio } };

  // ── conditioning (at stage-1 size; hires adds a second one at the final size when images are involved) ──
  const cond = (key: string, w: number, h: number, noKeys = false) => {
    if (job.mode === 'reference' && job.assetRef && !noKeys) {
      needNode('TJ_H3Reference', 'Asset Library references');
      const lib: Record<string, any> = { clip: ['clip', 0], vae: ['vaeV', 0], audio_vae: ['vaeA', 0], prompt: job.prompt, width: w, height: h, length: frames, ref_image_size: 'match', match_check: 'warn' };
      if (job.assetRef.project) { lib.mode = 'project'; lib.project = String(job.assetRef.project); }
      else { const ids = job.assetRef.ids.slice(0, 15); lib.mode = 'assets'; lib.asset_count = ids.length; ids.forEach((id, i) => { lib[`asset_${i + 1}`] = String(id); }); }
      g[key] = { class_type: 'TJ_H3Reference', inputs: lib };
    } else if (job.mode === 'reference') {
      const inputs: Record<string, any> = { clip: ['clip', 0], vae: ['vaeV', 0], audio_vae: ['vaeA', 0], prompt: job.prompt, width: w, height: h, length: frames, ref_image_size: 'match' };
      job.refs.slice(0, 9).forEach((f, i) => { g[`ref${i}`] ??= { class_type: 'LoadImage', inputs: { image: f } }; inputs[`ref_images.ref_image_${i}`] = [`ref${i}`, 0]; });
      g[key] = { class_type: 'MiniMaxH3ReferenceToVideo', inputs };
    } else {
      const inputs: Record<string, any> = { clip: ['clip', 0], vae: ['vaeV', 0], prompt: job.prompt, width: w, height: h, length: frames };
      if (job.mode === 'firstlast' && !noKeys) {
        if (job.first) { g.first ??= { class_type: 'LoadImage', inputs: { image: job.first } }; inputs.first_frame = ['first', 0]; }
        if (job.last) { g.last ??= { class_type: 'LoadImage', inputs: { image: job.last } }; inputs.last_frame = ['last', 0]; }
      }
      g[key] = { class_type: 'MiniMaxH3ImageToVideo', inputs };
    }
  };
  cond('cond', start.width, start.height);
  const imageCond = job.mode === 'reference' || (job.mode === 'firstlast' && (job.first || job.last));
  // Tiled samples in tiles and a first/last keyframe block cannot be cut into tiles: stage 2 of a First/Last clip gets the prompt alone (references stay)
  const tiled = hires && o.hiresUpscaler === 'tiled';
  const tiledFl = tiled && job.mode === 'firstlast';
  const hrCond = hires && (imageCond || tiledFl);
  if (hrCond) cond('hrCond', final.width, final.height, tiledFl);

  g.noise = { class_type: 'RandomNoise', inputs: { noise_seed: job.seed } };
  g.sel = { class_type: 'KSamplerSelect', inputs: { sampler_name: isDistilled(turbo) ? 'euler' : job.sampler } };
  // AnyFlow2 has its own sigma schedule (t2va / ref2va)
  g.sched = turbo === 'anyflow2' ? { class_type: 'AnyFlow2Sigmas', inputs: { steps, mode: job.mode === 'reference' ? 'ref2va' : 't2va' } }
    : { class_type: 'BasicScheduler', inputs: { model, scheduler: job.scheduler, steps, denoise: 1 } };
  let condLink: L = ['cond', 0], hrCondLink: L = hrCond ? ['hrCond', 0] : condLink;
  if (o.refMod && job.mode === 'reference') {
    needNode('MiniMaxH3RefModsLoader', 'RefMod'); needNode('MiniMaxH3RefModApply', 'RefMod');
    const loader: Record<string, any> = { show_info: false };
    for (let i = 1; i <= 8; i++) { const s = o.refMod.slots[i - 1]; loader[`mod_${i}`] = s?.name || '(none)'; loader[`strength_${i}`] = s?.name ? s.strength : 1; loader[`copies_${i}`] = s?.name ? s.copies : 1; }
    g.refModLoader = { class_type: 'MiniMaxH3RefModsLoader', inputs: loader };
    const apply = (key: string, cond: L): L => { g[key] = { class_type: 'MiniMaxH3RefModApply', inputs: { conditioning: cond, mods: ['refModLoader', 0], override: false, retention: o.refMod!.retention, curve_direction: 'constant', scramble_seed: -1, curve_shape: 'linear', curve_value: 1.0 } }; return [key, 0]; };
    const was = hrCond;
    condLink = apply('refModApply', condLink);
    hrCondLink = was ? apply('refModApplyHr', hrCondLink) : condLink;
  }
  if (has('TJ_FreeTextEncoderVRAM')) {
    g.free = { class_type: 'TJ_FreeTextEncoderVRAM', inputs: { clip: ['clip', 0], trigger: hrCond ? hrCondLink : condLink } };
    // Split Sigma: the text encoder is freed before the HIGH steps only, so the LOW steps stay in ComfyUI's cache and are reused when only the later part changes
    if (hires) hrCondLink = ['free', 0]; else condLink = hrCondLink = ['free', 0];
  }
  g.guider = { class_type: 'BasicGuider', inputs: { model, conditioning: condLink } };

  // ── Audio Lock ──
  let latent: L = ['cond', 1];
  let locked = false;
  if (o.audioLock) {
    needNode('TJ_H3_AudioLock', 'Audio lock');
    g.lockAud = { class_type: 'LoadAudio', inputs: { audio: o.audioLock.file } };
    let aud: L = ['lockAud', 0];
    if (has('TrimAudioDuration')) { g.lockTrim = { class_type: 'TrimAudioDuration', inputs: { audio: aud, start_index: o.audioLock.startSec, duration: frames / FPS } }; aud = ['lockTrim', 0]; }
    g.audioLock = { class_type: 'TJ_H3_AudioLock', inputs: { av_latent: latent, audio: aud, audio_vae: ['vaeA', 0], mode: o.audioLock.mode, strength: o.audioLock.strength, fit: o.audioLock.fit, get_name_av_latent: '(none)', get_name_audio: '(none)', get_name_audio_vae: '(none)', auto_set: false } };
    latent = ['audioLock', 0]; locked = true;
  }
  // ── One-Take (continue from the previous clip's sampled latent) ──
  if (job.checkpoint !== undefined || job.prevCheckpoint) {
    needNode('TJ_H3_LatentContinuation', 'One-Take');
    if (job.clipIndex > 0 && job.prevCheckpoint) {
      needNode('TJ_H3_LoadLatentCheckpoint', 'One-Take');
      g.chkLoad = { class_type: 'TJ_H3_LoadLatentCheckpoint', inputs: { checkpoint_name: job.prevCheckpoint, strict: true } };
      g.cont = { class_type: 'TJ_H3_LatentContinuation', inputs: { overlap_frames: ONE_TAKE_OVERLAP_FRAMES, lock_audio: false, prev_latent: ['chkLoad', 0], target_latent: latent } };
      latent = ['cont', 0];
    }
  }

  let sigmas: L = ['sched', 0];
  if (hires) { g.split = { class_type: 'SplitSigmas', inputs: { sigmas, step: splitStepOf(o, o.turbo === 'none' ? 'none' : turbo) } }; sigmas = ['split', 0]; }
  g.samp = { class_type: 'SamplerCustomAdvanced', inputs: { noise: ['noise', 0], guider: ['guider', 0], sampler: ['sel', 0], sigmas, latent_image: latent } };
  if (job.checkpoint && has('TJ_H3_SaveLatentCheckpoint')) g.chkSave = { class_type: 'TJ_H3_SaveLatentCheckpoint', inputs: { latent: hires ? ['samp', 1] : ['samp', 0], checkpoint_name: job.checkpoint } };

  let samples: L = ['samp', 0];
  if (tiled) {
    if (!has('TJLatentUpscaleTiledMP')) throw new Error('Split Sigma H3 Latent Upscale Tiled (TJ) needs the H3-Latent-Upscale-Tiled-TJ- pack — install it (github.com/designloves2/H3-Latent-Upscale-Tiled-TJ-), or pick H3 Latent Upscaler.');
    if (!o.hiresNoOpt) needNode('H3MemoryOptimization', 'Split Sigma');
    if (!(o.hiresFinalMp >= 1 && o.hiresFinalMp <= 8.5)) throw new Error('H3 Latent Upscale Tiled (TJ) supports Final MP 1.0 – 8.5.');
    if (o.hiresLastFixed) {
      if (!o.hiresLastModel || o.hiresLastModel === 'none') throw new Error('Split Sigma last step is set to a fixed model but none is selected');
      g.hr_unet = o.hiresLastModel.toLowerCase().endsWith('.gguf') ? { class_type: 'UnetLoaderGGUF', inputs: { unet_name: o.hiresLastModel } } : { class_type: 'UNETLoader', inputs: { unet_name: o.hiresLastModel, weight_dtype: 'default' } };
    }
    let hm: L = [o.hiresLastFixed ? 'hr_unet' : 'unet', 0];
    job.loras.forEach((l, i) => { if (!l.name || l.name === 'none' || !(l.strength > 0)) return; g[`hrLora${i}`] = { class_type: 'LoraLoaderModelOnly', inputs: { model: hm, lora_name: l.name, strength_model: l.strength } }; hm = [`hrLora${i}`, 0]; });
    if (isDistilled(turbo)) { g.hrPdd = distilledLoraNode(o, turbo, hm); hm = ['hrPdd', 0]; }
    if (o.codec) { g.hrCodec = codecLoraNode(o.codec, hm); hm = ['hrCodec', 0]; }
    g.hrShift = { class_type: 'MiniMaxH3SigmaShift', inputs: { model: hm, shift_video: isDistilled(turbo) ? 12 : o.shiftVideo, shift_audio: isDistilled(turbo) ? 3 : o.shiftAudio } };
    let stage: L = ['hrShift', 0];
    // no Separate / Upscale / Concat / Audio Lock / BlockSparseAttention: the Tiled node upscales and samples the whole stage-1 AV latent itself
    if (!o.hiresNoOpt) {
      g.hrMem = { class_type: 'H3MemoryOptimization', inputs: { model: stage, fused_qkv: 'auto', preserve_precision: true, embedding_memory_mode: 'Auto', mlp_memory: 'auto', chunk_rows: Math.round(o.hiresChunkRows ?? 2048), precision_mode: 'Preserve native', qkv_streaming_mode: 'Forced', kitchen_v_memory_mode: 'Lower VRAM (slower)' } };
      stage = ['hrMem', 0];
    }
    g.hrNeg = { class_type: 'ConditioningZeroOut', inputs: { conditioning: hrCondLink } };
    g.hrTiled = { class_type: 'TJLatentUpscaleTiledMP', inputs: { model: stage, conditioning: hrCondLink, latent: ['samp', 1], noise: ['noise', 0], sampler: ['sel', 0], sigmas: ['split', 1], negative: ['hrNeg', 0], model_name: o.hiresTiledUp === 'bicubic' ? 'None (Bicubic)' : o.hiresTiledUp === 'trilinear' ? 'None (Trilinear)' : 'minimax_h3_latent_upscaler_3d_bf16.safetensors', upscale_by: 'megapixels', target_megapixels: o.hiresFinalMp, scale: 2, align: 32, precision: 'fp16', cfg: 1, color_match: true } };
    samples = ['hrTiled', 0];
  } else if (hires) {
    for (const n of [o.hiresUpscaleDim === '2d' ? 'MinimaxH3LatentUpscalerNode2D' : 'MinimaxH3LatentUpscaler3D', ...(o.hiresNoOpt ? [] : ['H3MemoryOptimization']), 'BlockSparseAttention']) needNode(n, 'Split Sigma');
    g.hrSep = { class_type: 'LTXVSeparateAVLatent', inputs: { av_latent: ['samp', 1] } };
    g.hrUp = h3LatentUpNode(o, ['hrSep', 0], final.width, final.height);
    g.hrCat = { class_type: 'LTXVConcatAVLatent', inputs: { video_latent: ['hrUp', 0], audio_latent: ['hrSep', 1] } };
    let hl: L = ['hrCat', 0];
    if (locked) { g.hrLock = { class_type: 'TJ_H3_AudioLock', inputs: { ...g.audioLock.inputs, av_latent: hl } }; hl = ['hrLock', 0]; }
    if (o.hiresLastFixed) {
      if (!o.hiresLastModel || o.hiresLastModel === 'none') throw new Error('Split Sigma last step is set to a fixed model but none is selected');
      g.hr_unet = o.hiresLastModel.toLowerCase().endsWith('.gguf') ? { class_type: 'UnetLoaderGGUF', inputs: { unet_name: o.hiresLastModel } } : { class_type: 'UNETLoader', inputs: { unet_name: o.hiresLastModel, weight_dtype: 'default' } };
    }
    let hm: L = [o.hiresLastFixed ? 'hr_unet' : 'unet', 0];
    job.loras.forEach((l, i) => { if (!l.name || l.name === 'none' || !(l.strength > 0)) return; g[`hrLora${i}`] = { class_type: 'LoraLoaderModelOnly', inputs: { model: hm, lora_name: l.name, strength_model: l.strength } }; hm = [`hrLora${i}`, 0]; });
    // Turbo None: the checkpoint is already the 8-step model, so no turbo LoRA and the user's own shift
    if (isDistilled(turbo)) { g.hrPdd = distilledLoraNode(o, turbo, hm); hm = ['hrPdd', 0]; }
    if (o.codec) { g.hrCodec = codecLoraNode(o.codec, hm); hm = ['hrCodec', 0]; }
    g.hrShift = { class_type: 'MiniMaxH3SigmaShift', inputs: { model: hm, shift_video: isDistilled(turbo) ? 12 : o.shiftVideo, shift_audio: isDistilled(turbo) ? 3 : o.shiftAudio } };
    let stage: L = ['hrShift', 0];
    if (!o.hiresNoOpt) {
      g.hrMem = { class_type: 'H3MemoryOptimization', inputs: { model: stage, fused_qkv: 'auto', preserve_precision: true, embedding_memory_mode: 'Auto', mlp_memory: 'auto', chunk_rows: Math.round(o.hiresChunkRows ?? 2048), precision_mode: 'Preserve native', qkv_streaming_mode: 'Forced', kitchen_v_memory_mode: 'Lower VRAM (slower)' } };
      stage = ['hrMem', 0];
    }
    g.hrSparse = { class_type: 'BlockSparseAttention', inputs: { model: stage, selection: 'sol-attn', 'selection.tau': 1.3, start_percent: 0.2, end_percent: 1, dense_blocks: '', min_tokens: 12288, extra_tokens: 256, sink_conditioning: 'exact_kv_and_rows', verbose: true } };
    g.hrGuider = { class_type: 'BasicGuider', inputs: { model: ['hrSparse', 0], conditioning: hrCondLink } };
    g.hrSamp = { class_type: 'SamplerCustomAdvanced', inputs: { noise: ['noise', 0], guider: ['hrGuider', 0], sampler: ['sel', 0], sigmas: ['split', 1], latent_image: hl } };
    samples = ['hrSamp', 0];
  }

  g.dec = { class_type: 'VAEDecode', inputs: { samples, vae: ['vaeV', 0] } };
  g.decA = { class_type: 'VAEDecodeAudio', inputs: { samples, vae: ['vaeA', 0] } };
  let images: L = ['dec', 0];
  if (job.upscaleModel && job.upscaleModel !== 'none') {
    g.upModel = { class_type: 'UpscaleModelLoader', inputs: { model_name: job.upscaleModel } };
    g.upApply = { class_type: 'ImageUpscaleWithModel', inputs: { upscale_model: ['upModel', 0], image: images } }; images = ['upApply', 0];
  }
  const audio: L = locked && !tiled ? ['audioLock', 1] : ['decA', 0];
  const tag = String(job.clipIndex + 1).padStart(3, '0');
  const prefix = `${job.saveSubfolder}/${job.stem}_clip${tag}`;
  if (has('VHS_VideoCombine')) g.save = { class_type: 'VHS_VideoCombine', inputs: { images, audio, frame_rate: FPS, loop_count: 0, filename_prefix: prefix, format: 'video/nvenc_h264-mp4', pingpong: false, save_output: true } };
  else {
    g.video = { class_type: 'CreateVideo', inputs: { images, fps: FPS, audio } };
    g.save = { class_type: 'SaveVideo', inputs: { video: ['video', 0], filename_prefix: prefix, format: 'auto', codec: 'auto' } };
  }
  const out: H3Graph = { graph: g, videoNode: 'save', checkpoint: job.checkpoint, ...(tiled ? { tiles: tiledTileCount(start.width, start.height, o.hiresFinalMp) } : {}) };
  if (job.saveLastFrame) {
    g.lastF = { class_type: 'ImageFromBatch', inputs: { image: images, batch_index: Math.max(0, frames - 1), length: 1 } };
    g.saveLF = { class_type: 'SaveImage', inputs: { images: ['lastF', 0], filename_prefix: `${job.saveSubfolder}/frames/${job.stem}_clip${tag}_last` } };
    const tail = Math.min(TAIL_CANDIDATES, frames);
    g.tailF = { class_type: 'ImageFromBatch', inputs: { image: images, batch_index: Math.max(0, frames - tail), length: tail } };
    g.tailPrev = { class_type: 'PreviewImage', inputs: { images: ['tailF', 0] } };
    out.lastFrameNode = 'saveLF'; out.tailNode = 'tailPrev';
  }
  if (o.codec && swapCodecEncode(g)) out.graph = await expandForCodec(g);
  return out;
}

// ---- STUDIO_ONE helper routes used between clips
export interface FileRefLike { filename: string; subfolder: string; type: string }
export const pickChainFrame = (images: FileRefLike[]) => postJson<{ ok: boolean; picked?: FileRefLike; error?: string }>('/minimax_h3_one/pick_chain_frame', { images });
export const copyToInput = (f: FileRefLike) => postJson<{ ok: boolean; filename: string }>('/minimax_h3_one/copy_to_input', f);
export const deleteOutput = (filename: string, subfolder: string) => postJson<{ ok?: boolean }>('/minimax_h3_one/delete', { filename, subfolder });
export const clipLastFrame = (filename: string, subfolder: string) => postJson<{ ok: boolean; filename?: string; error?: string }>('/minimax_h3_one/clip_last_frame', { filename, subfolder });
export const stitchClips = (clips: { filename: string; subfolder: string }[], filenamePrefix: string, overlapSeconds?: number, overrideAudio?: { filename: string; subfolder?: string; type?: 'input' | 'output'; start?: number }, trimSeconds?: number) =>
  postJson<{ ok: boolean; filename?: string; subfolder?: string; error?: string }>('/minimax_h3_one/stitch', { clips, filename_prefix: filenamePrefix, ...(overlapSeconds ? { overlap_seconds: overlapSeconds } : {}), ...(trimSeconds !== undefined ? { trim_seconds: trimSeconds } : {}), ...(overrideAudio ? { override_audio: { type: 'input', subfolder: '', start: 0, ...overrideAudio } } : {}) });
