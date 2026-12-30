// The one Korean <-> English model setting every TJ node shares (node web/shared/translate_config.js), stored on the server.
// `llama_thinking` is the Thinking switch of ALL LLM calls, not only of translation (node web/shared/thinking_setting.js):
// the server reads it for the calls it makes, thinkingOn() is for values built in the page.
import { useSyncExternalStore } from 'react';
import { getJson, postJson } from './http';
import { onSocket } from './comfy';

export interface TranslateConfig {
  backend: 'native' | 'openrouter' | 'llamagguf' | 'custom'; native_clip: string; or_model: string; llama_model: string;
  llama_n_ctx: number; llama_max_tokens: number; llama_thinking: boolean; custom_base: string; custom_model: string; custom_ctx: number;
}
export const TRANSLATE_DEFAULTS: TranslateConfig = { backend: 'native', native_clip: '', or_model: '', llama_model: '', llama_n_ctx: 16000, llama_max_tokens: 4096, llama_thinking: false, custom_base: '', custom_model: '', custom_ctx: 0 };

let cfg: TranslateConfig = { ...TRANSLATE_DEFAULTS };
let loaded: Promise<TranslateConfig> | null = null;
let read = false;
/** the server's copy was really read (loadTranslateConfig answers with the defaults when it could not) */
export const translateConfigRead = () => read;
const subs = new Set<() => void>();
const put = (d?: Partial<TranslateConfig> | null): TranslateConfig => { cfg = { ...TRANSLATE_DEFAULTS, ...(d ?? {}) }; subs.forEach((f) => f()); return cfg; };

let listening = false;
/** the server pushes the setting whenever any node (or another window) saves it */
function listenOnce() {
  if (listening) return; listening = true;
  onSocket((m) => { if (m?.type === 'tj_translate_config') put(m.data as Partial<TranslateConfig>); });
}

export function loadTranslateConfig(force = false): Promise<TranslateConfig> {
  listenOnce();
  if (!loaded || force) loaded = getJson<TranslateConfig>('/tj_shared/translate_config').then((d) => { read = true; return put(d); }).catch(() => { loaded = null; return cfg; });
  return loaded;
}
/** shown here at once, stored on the server, and every other node's page gets it too */
export async function saveTranslateConfig(patch: Partial<TranslateConfig>): Promise<TranslateConfig> {
  put({ ...cfg, ...patch });
  try {
    const d = await postJson<{ config?: TranslateConfig }>('/tj_shared/translate_config', patch);
    return d?.config ? put(d.config) : cfg;
  } catch (e) { await loadTranslateConfig(true); throw e; }   // not stored: show what the server really has
}

export async function thinkingOn(): Promise<boolean> { await loadTranslateConfig(); return !!cfg.llama_thinking; }
const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
export const useThinking = (): boolean => useSyncExternalStore(subscribe, () => !!cfg.llama_thinking);
