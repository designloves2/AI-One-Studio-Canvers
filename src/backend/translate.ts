// The one Korean <-> English model setting every TJ node shares (node v1.49.0, SPEC_RELAY_V1_49_0 section 1), and the
// helpers the prompt fields use for the KO / EN button and the generate guard (section 2).
import { isCaption } from '../ideogram46/graph.js';
import { useSyncExternalStore } from 'react';
import { getJson } from './http';
import { loadTranslateConfig, translateConfigRead, type TranslateConfig } from './translateConfig';
import { modelMissing, runLlm } from './llm';
import { notify } from '../ui/dialog';
import { DEFAULT_LLM, effectiveLlm, llmDirty, type LlmSettings, useSettings } from '../store/settings';
import { useGraph } from '../store/graph';
import { byId } from '../registry';
import { basaltKnown, onBasalt } from './basalt';
import { countTranslation, setTranslationsFirst } from './translationsFirst';
import { ensureEnglish, fieldFill, koKey, newestKey, viewKey, fieldNeedsEnglish, translateText } from './bilingual';

export { saveTranslateConfig, loadTranslateConfig } from './translateConfig';

// "Use Korean translation" (node ko_setting.js): off = no AUTOMATIC translation (before a run, the Korean view after Enhance / Refine,
// the Korean side of the Refine result); the EN / 한 button still translates once each time it is pressed.
const KO_KEY = 'tj_use_ko_canvers';
export const getUseKo = (): boolean => { try { return localStorage.getItem(KO_KEY) !== '0'; } catch { return true; } };
export function setUseKo(on: boolean) { try { localStorage.setItem(KO_KEY, on ? '1' : '0'); } catch { /* private window: the choice just is not remembered */ } }

/** the shared (node) translate backend that matches a Translation LLM of the settings; the nodes of the ComfyUI page keep using the server copy */
export function toTranslateConfig(l: LlmSettings): Partial<TranslateConfig> {
  if (l.backend === 'local') return { backend: 'llamagguf', llama_model: l.gguf_model, llama_n_ctx: l.n_ctx || 16000 };
  if (l.backend === 'comfy') return { backend: 'native', native_clip: l.text_encoder_name };
  if (l.backend === 'openrouter') return { backend: 'openrouter', or_model: l.or_model_text };
  return { backend: 'custom', custom_base: l.custom_base, custom_model: l.custom_model, custom_ctx: l.custom_ctx };
}
/** the other way: the first time, the Translation LLM starts from what the server already has */
export function fromTranslateConfig(c: TranslateConfig): Partial<LlmSettings> {
  // every backend's choice, not only the one in use: switching the backend here and saving must not blank a model stored there
  const all: Partial<LlmSettings> = {
    backend: c.backend === 'llamagguf' ? 'local' : c.backend === 'native' ? 'comfy' : c.backend === 'openrouter' ? 'openrouter' : 'custom',
    gguf_model: c.llama_model, n_ctx: c.llama_n_ctx, text_encoder_name: c.native_clip, or_model_text: c.or_model, custom_base: c.custom_base, custom_model: c.custom_model, custom_ctx: c.custom_ctx,
  };
  return Object.fromEntries(Object.entries(all).filter(([, v]) => v)) as Partial<LlmSettings>;
}

/** the first time the Translation LLM of the settings starts from the server's shared translate backend */
let seeding: Promise<void> | null = null;
export function seedTranslate(): Promise<void> {
  if (useSettings.getState().translate.seeded) return Promise.resolve();
  return (seeding ??= (async () => {
    const c = await loadTranslateConfig();
    if (!translateConfigRead()) return;   // not read (server away or busy): the defaults are not taken for the stored setting, the next use asks again
    const mine = new Set(llmDirty.translate);   // changed here while the answer was on its way: kept
    const st = useSettings.getState();
    st.setTranslateLlm(Object.fromEntries(Object.entries(fromTranslateConfig(c)).filter(([k]) => !mine.has(k))));
    st.setTranslate({ seeded: true });
  })().finally(() => { seeding = null; }));
}

const translationSlot = (): LlmSettings => { const t = useSettings.getState().translate; return t.same ? effectiveLlm(t.follow) : t.llm; };
// Translating on Basalt: a generation is sent after the translations, or they would wait until it is over and Basalt has loaded again.
setTranslationsFirst(() => { const l = translationSlot(); return l.backend === 'custom' && onBasalt(l.custom_base); });

/** `(system, user) => text` with the Translation LLM of the settings (its own backend, or the same as another LLM) */
export const translateLlm = () => async (system: string, user: string): Promise<string> => {
  await seedTranslate();
  const t = useSettings.getState().translate;
  const l = { ...translationSlot(), max_tokens: 4096, temperature: 0.2 };
  if (l.backend === 'custom') basaltKnown();
  if (l.backend === 'openrouter' && !l.or_model_text.trim()) {
    const msg = 'OpenRouter 모델이 선택되지 않았습니다. 설정 > LLM > 번역 에서 모델을 선택하세요.';
    void notify(msg); throw new Error(msg);
  }
  const missing = modelMissing(l, t.same ? 'LLM' : 'LLM > 번역');
  if (missing) { void notify(missing); throw new Error(missing); }
  return runLlm({ system, prompt: user, max_tokens: 4096, temperature: 0.2, llm: l });
};

/** the keys a card's long text fields keep their Korean view in */
export const koParams = (key: string) => ({ ko: koKey(key), newest: newestKey(key), view: viewKey(key) });

/**
 * Generate guard: before a run, every long text field that needs English (Korean edited after the English, or Korean
 * typed into the English box) is translated first; a failed translation stops the run with the error.
 */
export async function ensureGraphEnglish(report?: (text: string) => void): Promise<void> {
  if (!getUseKo()) return;
  const todo: { id: string; key: string }[] = [];
  for (const n of useGraph.getState().nodes) {
    const def = byId.get(n.defId); if (!def) continue;
    // spoken lines in <d>..</d> stay in their own language (a Director prompt has Korean dialogue inside an English text): they are no reason to translate
    for (const p of def.params) if (p.control.kind === 'text' && p.control.multiline && fieldNeedsEnglish({ ...n.params, [p.id]: String(n.params[p.id] ?? '').replace(/<d>[\s\S]*?<\/d>/g, '') }, p.id) && !isCaption(String(n.params[p.id] ?? ''))) todo.push({ id: n.id, key: p.id });
  }
  if (!todo.length) return;
  const llm = translateLlm(); const protect = await protectWords();
  let i = 0;
  for (const t of todo) {
    report?.(`Translating Korean prompt ${++i}/${todo.length} to English…`);
    const node = useGraph.getState().nodes.find((x) => x.id === t.id); if (!node) continue;
    const obj: Record<string, any> = { ...node.params, [t.key]: node.params[t.key] ?? '' };
    if (await whileTranslating(t.id, t.key, 'en', () => ensureEnglish(obj, t.key, llm, { protect }))) for (const k of [t.key, koKey(t.key), newestKey(t.key)]) useGraph.getState().setParam(t.id, k, obj[k] ?? '');
  }
}

/** Simple mode: the same guard for a prompt that is on no card (its LoRAs are the ones picked in the options) */
export async function promptInEnglish(prompt: string, params: Record<string, unknown>, report?: (text: string) => void): Promise<string> {
  if (!getUseKo() || isCaption(prompt) || !fieldNeedsEnglish({ text: prompt.replace(/<d>[\s\S]*?<\/d>/g, '') }, 'text')) return prompt;
  report?.('Translating Korean prompt 1/1 to English…');
  const obj: Record<string, any> = { text: prompt };
  await ensureEnglish(obj, 'text', translateLlm(), { protect: await protectWords([{ defId: '', params }]) });
  return String(obj.text ?? '');
}

/** One card's field, before it is used: Korean typed or edited after the English is translated first. */
export async function ensureCardEnglish(id: string, key: string): Promise<void> {
  const node = useGraph.getState().nodes.find((n) => n.id === id);
  if (!node || !getUseKo() || !fieldNeedsEnglish(node.params, key)) return;
  const obj: Record<string, any> = { ...node.params, [key]: node.params[key] ?? '' };
  const protect = await protectWords();
  if (await whileTranslating(id, key, 'en', () => ensureEnglish(obj, key, translateLlm(), { protect }))) for (const k of [key, koKey(key), newestKey(key)]) useGraph.getState().setParam(id, k, obj[k] ?? '');
}

// Which field is being translated right now and into which language (node: translatingTo / onTranslating / whileTranslating).
// A field is told apart by its card id + key (a card's params object is a new object on every render).
const translating = new Map<string, 'ko' | 'en'>();
const subs = new Set<() => void>();
let rev = 0;
const note = () => { rev++; subs.forEach((f) => f()); };
export const translatingTo = (id: string, key: string): 'ko' | 'en' | undefined => translating.get(`${id}:${key}`);
export function onTranslating(fn: () => void) { subs.add(fn); return () => { subs.delete(fn); }; }
export async function whileTranslating<T>(id: string, key: string, to: 'ko' | 'en', run: () => Promise<T>): Promise<T> {
  translating.set(`${id}:${key}`, to); note();
  try { return await countTranslation(run); } finally { translating.delete(`${id}:${key}`); note(); }
}
/** re-renders the caller whenever a translation starts or ends */
export const useTranslating = (id: string, key: string) => { useSyncExternalStore(onTranslating, () => rev); return translatingTo(id, key); };

const triggerCache = new Map<string, Promise<string[]>>();
/** Trigger words of the LoRAs on the canvas (the node's h3ProtectWords): a translation must keep them as they are. */
export async function protectWords(nodes: { defId: string; params: Record<string, unknown> }[] = useGraph.getState().nodes): Promise<string[]> {
  // the LoRA cards, and the LoRA rows on the generator cards themselves
  const names = [...new Set(nodes.flatMap((n) => (n.defId === 'lora-card' ? ['lora'] : ['lora1', 'lora2', 'ig_lora1', 'ig_lora2', 'ig_lora3']).map((k) => String(n.params[k] ?? ''))).filter((x) => x && x !== 'none'))];
  const lists = await Promise.all(names.map((name) => {
    let r = triggerCache.get(name);
    if (!r) { r = getJson<{ triggers?: string[] }>(`/flux_klein/lora_triggers?name=${encodeURIComponent(name)}`).then((d) => d.triggers ?? []).catch(() => [] as string[]); triggerCache.set(name, r); }
    return r;
  }));
  return lists.flat().flatMap((w) => String(w).split(/[,\n]/)).map((w) => w.trim()).filter(Boolean);
}

/** English was written into a field by a model (Enhance / Refine): the Korean slot is cleared, then filled in the background (node fillKoLater) */
export function putEnglish(id: string, key: string, text: string, ko = '') {
  const g = useGraph.getState();
  g.setParam(id, key, text); g.setParam(id, koKey(key), ko); g.setParam(id, newestKey(key), '');
}
export async function fillKoLater(id: string, key: string): Promise<void> {
  if (!getUseKo()) return;
  const g = useGraph.getState();
  const node = g.nodes.find((n) => n.id === id); if (!node) return;
  const obj: Record<string, any> = { ...node.params };
  if (!String(obj[key] ?? '').trim() || String(obj[koKey(key)] ?? '').trim()) return;
  g.setRuntime(id, { status: 'running', pct: 0, label: 'writing the Korean view 1/1…' });
  try {
    await whileTranslating(id, key, 'ko', async () => fieldFill(obj, key, 'ko', translateLlm(), { protect: await protectWords() }));
    useGraph.getState().setParam(id, koKey(key), String(obj[koKey(key)] ?? '')); useGraph.getState().setParam(id, newestKey(key), '');
    useGraph.getState().setRuntime(id, { status: 'idle', pct: 100, label: undefined });
  } catch (e) { useGraph.getState().setRuntime(id, { status: 'idle', pct: 0, label: `⚠ Korean view not written: ${String((e as Error).message).slice(0, 80)}` }); }
}

export { translateText };
