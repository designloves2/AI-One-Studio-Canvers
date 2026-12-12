// Ideogram 4.6 (node v1.94.0): turns a card into the node's `state`; the graphs themselves are the node's (src/ideogram46/graph.js).
import { buildEditGraph, buildEnhanceGraph, isCaption } from '../ideogram46/graph.js';
import { RESOLUTIONS, snap32 } from '../ideogram46/core.js';
import { ensureInput, runPrompt } from './comfy';
import { getConfig, getModels } from './studio';
import { isCloud } from './cloud';
import { useSettings } from '../store/settings';
import type { Asset, Primitive } from '../types';
import { t } from '../i18n';

export { isCaption };

/** the six model files: chosen in Settings → node's saved choice → official file name (no guessing on RunningHub) */
export const IG_FILES = [
  ['model', 'selected_model', 'diffusion_models', /ideogram_4\.6_int8_convrot\.safetensors$/i],
  ['textEncoder', 'selected_text_encoder', 'text_encoders', /qwen3vl_8b_int8_convrot\.safetensors$/i],
  ['vae', 'selected_vae', 'vaes', /flux2-vae\.safetensors$/i],
  ['magicLora', 'selected_magic_lora', 'loras', /ideogram_4\.6_magic_prompt_lora[^\\/]*\.safetensors$/i],
  ['turboLora', 'selected_turbo_lora', 'loras', /ideogram_4_turbotime[^\\/]*\.safetensors$/i],
  ['turboLoraT2I', 'selected_turbo_lora_t2i', 'loras', null],
] as const;

export async function igModels(): Promise<Record<string, string>> {
  const saved = (useSettings.getState().models.ideogram46 ?? {}) as unknown as Record<string, string>;
  const [lists, cfg] = await Promise.all([getModels('ideogram46').catch(() => null), getConfig('ideogram46').catch(() => ({} as Record<string, any>))]);
  const out: Record<string, string> = {};
  for (const [key, cfgKey, listKey, official] of IG_FILES) {
    const list = ((lists as any)?.[listKey] ?? []) as string[];
    const has = (n?: string) => !!n && n !== 'none' && (!list.length || list.includes(n));
    const found = isCloud() ? '' : has(cfg[cfgKey]) ? cfg[cfgKey] : (official && list.find((n) => official.test(n))) || '';
    out[key] = saved[key] && saved[key] !== 'none' ? saved[key] : found;
  }
  return out;
}

type Params = Record<string, Primitive | undefined>;

export function igSize(p: Params): { width: number; height: number } {
  const r = RESOLUTIONS.find((x) => x.label === p.resolution && x.w);
  return r ? { width: r.w, height: r.h } : { width: snap32(Number(p.width) || 1184), height: snap32(Number(p.height) || 1760) };
}

/** the drawn boxes, scaled from the size they were drawn at to the current size */
export function igBoxes(p: Params): any[] {
  let boxes: any[] = [];
  try { boxes = JSON.parse(String(p.ig_boxes || '[]')); } catch { /* broken value = no boxes */ }
  const [w0, h0] = String(p.ig_boxsize || '').split('x').map(Number);
  const { width, height } = igSize(p);
  if (!w0 || !h0 || (w0 === width && h0 === height)) return boxes;
  const fx = width / w0, fy = height / h0;
  return boxes.map((b) => ({ ...b, x: Math.round(b.x * fx), width: Math.round(b.width * fx), y: Math.round(b.y * fy), height: Math.round(b.height * fy) }));
}

/** the node's `state` for one card */
export async function igState(mode: 't2i' | 'edit', p: Params, prompt: string, files: string[], loras: { name: string; strength: number }[], seed: number): Promise<Record<string, any>> {
  const edit = mode === 'edit';
  return {
    mode, ...(await igModels()), ...igSize(p),
    promptsByMode: { [mode]: prompt }, seed, sampler: String(p.ig_sampler || 'euler'), steps: Number(p.ig_steps) || 12,
    turboT2I: !edit && !!p.ig_turbo, turboStepsT2I: Number(p.turbo_steps) || 4,
    autoT2I: !edit && !!p.auto_prompt, autoEdit: edit && !!p.auto_prompt, enhanceTemperature: Number(p.temperature ?? 0.7),
    loras: loras.map((l) => ({ ...l, enabled: true })),
    layoutOn: !edit && !!p.ig_layout, boxes: igBoxes(p), palette: String(p.ig_palette ?? ''), paletteMedium: String(p.ig_medium || 'photograph'),
    editImage: files[0] ?? null, editRefs: files.slice(1, 4),
    turbo: !!p.ig_turbo, turboSteps: Number(p.turbo_steps) || 2, editSteps: Number(p.ig_steps) || 12, snapback: p.snapback !== false,
    snapThreshold: Number(p.snap_threshold ?? 15), snapBlur: Number(p.snap_blur ?? 8), snapFeather: Number(p.snap_feather ?? 60), snapShade: p.snap_shade !== false,
    outputMode: 'save', saveSubfolder: '',
  };
}

/** a graph the node would build but the image tools cannot run without the node's model files */
export function igCheck(build: () => unknown): void {
  try { build(); } catch (e) { throw new Error(t((e as Error).message)); }
}

/** Magic Prompt only: the model's JSON caption for the given words (EDIT reads the source pictures too) */
export async function igEnhance(o: { mode: 't2i' | 'edit'; params: Params; text: string; images: Asset[]; signal?: AbortSignal; progress?: (pct: number, label?: string) => void }): Promise<string> {
  const files: string[] = [];
  if (o.mode === 'edit') for (const a of o.images.slice(0, 4)) files.push(await ensureInput(a));
  const state = await igState(o.mode, o.params, o.text, files, [], 0);
  const graph = buildEnhanceGraph(state, o.text, Math.floor(Math.random() * 1e15));
  const res = await runPrompt(graph, { onProgress: o.progress, signal: o.signal });
  const out = res.texts.join('').trim();
  if (!out) throw new Error('Magic Prompt returned no text');
  return out;
}

export { buildEditGraph };

/** step counts saved in the node's own settings (node v1.95.0), taken when this app has none yet */
export async function loadIdeogramTurboSteps(): Promise<void> {
  if (isCloud()) return;
  const cfg = await getConfig('ideogram46').catch(() => null); if (!cfg) return;
  const st = useSettings.getState(); const cur = st.models.ideogram46 ?? { model: '', textEncoder: '', vae: '' };
  const patch = { ...(!cur.turboSteps && cfg.turbo_steps ? { turboSteps: Number(cfg.turbo_steps) } : {}), ...(!cur.turboStepsT2I && cfg.turbo_steps_t2i ? { turboStepsT2I: Number(cfg.turbo_steps_t2i) } : {}) };
  if (Object.keys(patch).length) st.setModel('ideogram46', patch);
}
