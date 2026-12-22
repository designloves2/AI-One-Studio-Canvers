import { useRh } from './rh';
// Local ComfyUI only: a card, engine or choice whose node pack is not installed is greyed out with "Needs install: <node>".
// Saved cards and settings are never changed; in cloud mode only the local-only items are checked.
// Same table as the node pack's web/shared/install_detect.js and the H3 needNodes/upscaleNeed.
import { create } from 'zustand';
import { objectInfo } from './comfy';
import { useCloud } from './cloud';
import { NA_TEXT } from './cloudLimits';
import { t } from '../i18n';

const SEEDVR2 = ['SeedVR2LoadDiTModel', 'SeedVR2LoadVAEModel', 'SeedVR2VideoUpscaler'];
const CARDS: Record<string, string[]> = {
  'krea2-edit': ['Krea2EfficientEdit', 'Krea2EditGroundedEncode'],
  'krea2-identity': ['Krea2EditModelPatch', 'Krea2EditGroundedEncode'],
  'krea2-control': ['Krea2ControlLoRALoader', 'Krea2ControlImageEncode', 'Krea2ControlApply'],
  controlnet: ['AIO_Preprocessor'],
  'face-redraw': ['UltralyticsDetectorProvider'],
  'pp-deblur': ['TJ_RTXDeblur'],
  'pp-denoise': ['TJ_NODE_RTXDenoise'],
  'pp-skin': ['TJ_SkinRetouch'],
  'pp-motion': ['TJ_MotionSmooth'],
  'pp-interpolate': ['RIFEInterpolation'],
};
const ENGINES: Record<string, string[]> = {   // "card/engine" or engine
  ideogram46: ['Ideogram46MagicPrompt', 'Ideogram4Scheduler'],
  'ideogram46-edit': ['Ideogram46MagicPrompt', 'Ideogram46Snapback'],
  seedvr2: SEEDVR2,
  kandinsky: ['KandinskyImageSRLoader', 'KandinskyImageSRUpscale'],
  vosr: ['VOSR2ModelLoader', 'VOSR2Upscale'],
  flashvsr: ['FlashVSRInitPipe', 'FlashVSRNodeAdv'],
  recavsr: ['ReCaVSRLoader', 'ReCaVSRUpscale'],
  relayvsr: ['RelayVSRConditioning', 'VSRDecode'],
  taomate: ['TaoMateUpsamplerLoader', 'TaoMateVSRPrepare', 'TaoMateVSRSampling'],
  rtx: ['TJ_NODE_RTXVSR'],
  'outpaint/klein': ['ImagePadKJ'],
};
const UPSCALER = { h3: ['MinimaxH3LatentUpscaler3D'], tiled: ['TJLatentUpscaleTiledMP'] };
const DEBLUR = ['TJ_RTXDeblur'];
const OPTIONS: Record<string, Record<string, string[]>> = {   // param id -> value
  hires_upscaler: UPSCALER, h3_upscaler: UPSCALER,
  turbo: { anyflow2: ['AnyFlow2LoraLoader', 'AnyFlow2Sigmas'] }, hires_upscale_dim: { '2d': ['MinimaxH3LatentUpscalerNode2D'] },
  continuity: { onetake: ['TJ_H3_LatentContinuation'] },
  attn_backend: { solattn_kijai: ['SolAttnPatch'] },
  deblur: { LOW: DEBLUR, MEDIUM: DEBLUR, HIGH: DEBLUR, ULTRA: DEBLUR },
  grain_on: { true: ['TJ_FilmGrain'] }, codec_on: { true: ['CodecOPSDRef2VAEncode', 'CodecOPSDLoRA'] },
};
const GGUF = ['UnetLoaderGGUF'];

// RunningHub backend (node SPEC_RELAY_V1_76_0 / V1_76_4). A job that this computer can do as a whole (the post-processing below)
// stays selectable when installed here, runs locally and gets a flat green "Local Backend" dot. An option that would have to be
// part of a RunningHub generation is greyed out instead and left out of the run (saved values are kept).
const LOCAL = ['TJ_H3Reference'];   // stands for "the local ComfyUI is there" (items with no node of their own)
const CLOUD_CARDS: Record<string, string[]> = { 'pp-skin': ['TJ_SkinRetouch'], 'pp-motion': ['TJ_MotionSmooth'], 'pp-grain': LOCAL, 'krea2-edit': LOCAL };
const CLOUD_ENGINES: Record<string, string[]> = { recavsr: ENGINES.recavsr, taomate: ENGINES.taomate };
const CLOUD_OPTIONS: Record<string, Record<string, string[]>> = {
  h3_upscaler: { tiled: UPSCALER.tiled }, mode: { Ratio: LOCAL }, grain_on: { true: LOCAL },
};
/** H3 generation options RunningHub cannot take (param id -> values); the cards that are such an option as a whole */
const RH_OFF: Record<string, string[]> = { hires_upscaler: ['tiled'], continuity: ['onetake'], block_cache: ['fbcache'], optimizer: ['memory_sparse'], mode: ['latent'], turbo: ['anyflow2'], hires_upscale_dim: ['2d'] };
const RH_OFF_CARDS = new Set(['h3-audiolock', 'h3-refmod']);
export const cardRhOff = (defId: string, rh: boolean): boolean => (rh || cloudNow()) && RH_OFF_CARDS.has(defId);
const cloudOption = (paramId: string, value: string) => CLOUD_OPTIONS[paramId]?.[value];

const ALL = [...new Set([CARDS, ENGINES, ...Object.values(OPTIONS)].flatMap((m) => Object.values(m).flat()).concat(GGUF))];
const CLOUD_ALL = [...new Set([...Object.values(CLOUD_CARDS), ...Object.values(CLOUD_ENGINES), ...Object.values(CLOUD_OPTIONS).flatMap((m) => Object.values(m)), LOCAL].flat())];

export const useInstall = create<{ missing: Set<string> }>(() => ({ missing: new Set() }));

/** Only a class ComfyUI answered about and does not have counts as missing: an unreachable server locks nothing.
 *  In cloud mode the server answers {} for what this computer does not have (or when its ComfyUI is off). */
export async function loadInstalled(): Promise<void> {
  const cloud = useCloud.getState().cloud;
  const gone = await Promise.all((cloud ? CLOUD_ALL : [...new Set([...ALL, ...CLOUD_ALL])]).map((c) => objectInfo(c).then((r) => (r && !r[c] ? c : '')).catch(() => '')));
  if (useCloud.getState().cloud === cloud) useInstall.setState({ missing: new Set(gone.filter(Boolean)) });
}

const why = (names: string[] | undefined): string => {
  const miss = (names ?? []).filter((n) => useInstall.getState().missing.has(n));
  return miss.length ? `${t('Needs install')}: ${miss.join(', ')}` : '';
};
const cloudNow = () => useCloud.getState().cloud;
/** an item with the green dot while this computer's ComfyUI does not answer: kept with its dot, greyed, never sent */
const down = (names: string[] | undefined, rh: boolean) => (rh || cloudNow()) && !!names && useRh.getState().down;
export const cardDown = (defId: string, rh = useRh.getState().def === 'rh'): boolean => down(CLOUD_CARDS[defId], rh);
export const engineDown = (engineId: string | undefined, rh = false): boolean => down(CLOUD_ENGINES[engineId ?? ''], rh);
export const optionDown = (paramId: string, value: string, rh = false): boolean => down(cloudOption(paramId, value), rh);
// a dead ComfyUI is not a missing install: say nothing for those
export const cardNeed = (defId: string): string => (cardDown(defId) ? '' : why((cloudNow() ? CLOUD_CARDS : CARDS)[defId]));
export const engineNeed = (defId: string, engineId: string | undefined): string => (engineDown(engineId) ? '' : why(cloudNow() ? CLOUD_ENGINES[engineId ?? ''] : ENGINES[`${defId}/${engineId}`] ?? ENGINES[engineId ?? '']));
export const optionNeed = (paramId: string, value: string, rh = false): string => {
  if (rh || cloudNow()) {
    if (RH_OFF[paramId]?.includes(value)) return t(value === 'anyflow2' ? 'Local only' : NA_TEXT);
  }
  if (optionDown(paramId, value, rh)) return '';
  return why(cloudNow() ? cloudOption(paramId, value) : /\.gguf$/i.test(value) ? GGUF : OPTIONS[paramId]?.[value]);
};
/** the asset library lives in this computer's ComfyUI: with RunningHub selected it works while that is there */
export const assetsNeed = (): string => (cloudNow() ? why(LOCAL) : '');
/** true = RunningHub is selected but this one runs on this computer (the green dot) */
const local = (names: string[] | undefined, rh: boolean) => (rh || cloudNow()) && !!names && (useRh.getState().down || !why(names));
export const cardLocal = (defId: string, rh = useRh.getState().def === 'rh'): boolean => local(CLOUD_CARDS[defId], rh);
export const engineLocal = (engineId: string | undefined, rh = false): boolean => local(CLOUD_ENGINES[engineId ?? ''], rh);
export const optionLocal = (paramId: string, value: string, rh = false): boolean => local(cloudOption(paramId, value), rh);

if (typeof window !== 'undefined') {
  void loadInstalled();
  window.addEventListener('focus', () => { void loadInstalled(); });
  useCloud.subscribe(() => { void loadInstalled(); });
  useRh.subscribe((s, was) => { if (s.down !== was.down) void loadInstalled(); });
}
