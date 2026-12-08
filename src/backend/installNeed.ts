// Local ComfyUI only: a card, engine or choice whose node pack is not installed is greyed out with "Needs install: <node>".
// Saved cards and settings are never changed; nothing is locked in cloud mode (user decision).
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

const ALL = [...new Set([CARDS, ENGINES, ...Object.values(OPTIONS)].flatMap((m) => Object.values(m).flat()).concat(GGUF))];

export const useInstall = create<{ missing: Set<string> }>(() => ({ missing: new Set() }));

/** Only a class ComfyUI answered about and does not have counts as missing: an unreachable server locks nothing. */
export async function loadInstalled(): Promise<void> {
  if (useCloud.getState().cloud) return useInstall.setState({ missing: new Set() });
  const gone = await Promise.all(ALL.map((c) => objectInfo(c).then((r) => (r && !r[c] ? c : '')).catch(() => '')));
  if (!useCloud.getState().cloud) useInstall.setState({ missing: new Set(gone.filter(Boolean)) });
}

const why = (names: string[] | undefined): string => {
  const miss = useCloud.getState().cloud ? [] : (names ?? []).filter((n) => useInstall.getState().missing.has(n));
  return miss.length ? `${t('Needs install')}: ${miss.join(', ')}` : '';
};
export const cardNeed = (defId: string): string => why(CARDS[defId]);
export const engineNeed = (defId: string, engineId: string | undefined): string => why(ENGINES[`${defId}/${engineId}`] ?? ENGINES[engineId ?? '']);
export const optionNeed = (paramId: string, value: string): string => why(/\.gguf$/i.test(value) ? GGUF : OPTIONS[paramId]?.[value]);

if (typeof window !== 'undefined') {
  void loadInstalled();
  window.addEventListener('focus', () => { void loadInstalled(); });
  useCloud.subscribe(() => { void loadInstalled(); });
}
