import { useRh } from './rh';
// Local ComfyUI only: a card, engine or choice whose node pack is not installed is greyed out with "Needs install: <node>".
// Saved cards and settings are never changed; in cloud mode only the local-only items are checked.
// Same table as the node pack's web/shared/install_detect.js and the H3 needNodes/upscaleNeed.
import { create } from 'zustand';
import { objectInfo } from './comfy';
import { useCloud } from './cloud';
import { t } from '../i18n';

const SEEDVR2 = ['SeedVR2LoadDiTModel', 'SeedVR2LoadVAEModel', 'SeedVR2VideoUpscaler'];
const CARDS: Record<string, string[]> = {
  'krea2-identity': ['Krea2EditModelPatch', 'Krea2EditGroundedEncode'],
  'krea2-control': ['Krea2ControlLoRALoader', 'Krea2ControlImageEncode', 'Krea2ControlApply'],
  controlnet: ['AIO_Preprocessor'],
  'face-redraw': ['UltralyticsDetectorProvider'],
  'pp-deblur': ['TJ_RTXDeblur'],
  'pp-denoise': ['TJ_NODE_RTXDenoise'],
  'pp-skin': ['TJ_SkinRetouch'],
  'pp-interpolate': ['RIFEInterpolation'],
};
const ENGINES: Record<string, string[]> = {   // "card/engine" or engine
  seedvr2: SEEDVR2,
  flashvsr: ['FlashVSRInitPipe', 'FlashVSRNodeAdv'],
  recavsr: ['ReCaVSRLoader', 'ReCaVSRUpscale'],
  relayvsr: ['RelayVSRConditioning', 'VSRDecode'],
  rtx: ['TJ_NODE_RTXVSR'],
  'outpaint/klein': ['ImagePadKJ'],
};
const UPSCALER = { h3: ['MinimaxH3LatentUpscaler3D'], tiled: ['TJLatentUpscaleTiledMP'] };
const DEBLUR = ['TJ_RTXDeblur'];
const OPTIONS: Record<string, Record<string, string[]>> = {   // param id -> value
  hires_upscaler: UPSCALER, h3_upscaler: UPSCALER,
  continuity: { onetake: ['TJ_H3_LatentContinuation'] },
  attn_backend: { solattn_kijai: ['SolAttnPatch'] },
  deblur: { LOW: DEBLUR, MEDIUM: DEBLUR, HIGH: DEBLUR, ULTRA: DEBLUR },
};
const GGUF = ['UnetLoaderGGUF'];

// RunningHub backend (node SPEC_RELAY_V1_76_0): what only this computer can run stays selectable when it is installed here
// (the server then runs that whole job locally), gets a flat green "Local Backend" dot, and is greyed out otherwise.
const LOCAL = ['TJ_H3Reference'];   // stands for "the local ComfyUI is there" (items with no node of their own)
const REFMOD = ['MiniMaxH3RefModsLoader', 'MiniMaxH3RefModApply'];
const CLOUD_CARDS: Record<string, string[]> = { 'h3-refmod': REFMOD, 'h3-audiolock': ['TJ_H3_AudioLock'], 'pp-skin': ['TJ_SkinRetouch'], 'pp-grain': LOCAL };
const CLOUD_ENGINES: Record<string, string[]> = { recavsr: ENGINES.recavsr };
const CLOUD_OPTIONS: Record<string, Record<string, string[]>> = {
  hires_upscaler: { tiled: UPSCALER.tiled }, h3_upscaler: { tiled: UPSCALER.tiled },
  block_cache: { fbcache: ['ApplyMiniMaxH3FirstBlockCache'] }, optimizer: { memory_sparse: ['H3SparseAttention'] },
  continuity: OPTIONS.continuity, mode: { latent: ['TJ_H3_LatentContinuation'], Ratio: LOCAL },
};
const cloudOption = (paramId: string, value: string) => (/Acc-8Step/i.test(value) ? LOCAL : CLOUD_OPTIONS[paramId]?.[value]);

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
export const cardNeed = (defId: string): string => why((cloudNow() ? CLOUD_CARDS : CARDS)[defId]);
export const engineNeed = (defId: string, engineId: string | undefined): string => why(cloudNow() ? CLOUD_ENGINES[engineId ?? ''] : ENGINES[`${defId}/${engineId}`] ?? ENGINES[engineId ?? '']);
export const optionNeed = (paramId: string, value: string): string => why(cloudNow() ? cloudOption(paramId, value) : /\.gguf$/i.test(value) ? GGUF : OPTIONS[paramId]?.[value]);
/** the asset library lives in this computer's ComfyUI: with RunningHub selected it works while that is there */
export const assetsNeed = (): string => (cloudNow() ? why(LOCAL) : '');
/** true = RunningHub is selected but this one runs on this computer (the green dot) */
const local = (names: string[] | undefined, rh: boolean) => (rh || cloudNow()) && !!names && !why(names);
export const cardLocal = (defId: string, rh = useRh.getState().def === 'rh'): boolean => local(CLOUD_CARDS[defId], rh);
export const engineLocal = (engineId: string | undefined, rh = false): boolean => local(CLOUD_ENGINES[engineId ?? ''], rh);
export const optionLocal = (paramId: string, value: string, rh = false): boolean => local(cloudOption(paramId, value), rh);

if (typeof window !== 'undefined') {
  void loadInstalled();
  window.addEventListener('focus', () => { void loadInstalled(); });
  useCloud.subscribe(() => { void loadInstalled(); });
}
