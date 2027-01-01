// The one Korean <-> English model setting every TJ node shares (node web/shared/translate_config.js), stored on the server.
// `llama_thinking` is the Thinking switch of ALL LLM calls, not only of translation (node web/shared/thinking_setting.js):
// the server reads it for the calls it makes, thinkingOn() is for values built in the page. `thinking_effort` is the level, "" = the model's own default.
// The levels differ per model, so they are never a fixed list: the server asks the model's own server (/tj_shared/thinking_levels).
import { useSyncExternalStore } from 'react';
import { getJson, postJson } from './http';
import { onSocket } from './comfy';
import { isCloud, useCloud } from './cloud';

export interface TranslateConfig {
  backend: 'native' | 'openrouter' | 'llamagguf' | 'custom'; native_clip: string; or_model: string; llama_model: string;
  llama_n_ctx: number; llama_max_tokens: number; llama_thinking: boolean; thinking_effort: string; custom_base: string; custom_model: string; custom_ctx: number;
}
export const TRANSLATE_DEFAULTS: TranslateConfig = { backend: 'native', native_clip: '', or_model: '', llama_model: '', llama_n_ctx: 16000, llama_max_tokens: 4096, llama_thinking: false, thinking_effort: '', custom_base: '', custom_model: '', custom_ctx: 0 };

let cfg: TranslateConfig = { ...TRANSLATE_DEFAULTS };
let stored: TranslateConfig = cfg;   // what the server really has; `cfg` is already the new value while a save is on its way
let loaded: Promise<TranslateConfig> | null = null;
let asking = false;
let news = 0;   // counts what the server told us, so an answer asked for before that is not used after it
let read = false;
/** the server's copy was really read the last time it was asked (loadTranslateConfig answers with the last known values when it could not) */
export const translateConfigRead = () => read;
export const storedTranslateConfig = () => stored;
let take: (c: TranslateConfig) => void = () => undefined;
/** called with every copy the server sends: an answer, a push, a save (translate.ts shows it in the Translation LLM) */
export const onStoredTranslate = (fn: (c: TranslateConfig) => void) => { take = fn; };
const subs = new Set<() => void>();
const put = (d?: Partial<TranslateConfig> | null): TranslateConfig => { cfg = { ...TRANSLATE_DEFAULTS, ...(d ?? {}) }; subs.forEach((f) => f()); return cfg; };

const fromServer = (d: Partial<TranslateConfig>): TranslateConfig => { news++; read = true; stored = put(d); take(stored); return stored; };

let listening = false;
/** the server pushes the setting whenever any node (or another window) saves it */
function listenOnce() {
  if (listening) return; listening = true;
  onSocket((m) => { if (m?.type === 'tj_translate_config') fromServer(m.data as Partial<TranslateConfig>); });
  // RunningHub mode keeps its own copy
  useCloud.subscribe((s, was) => { if (s.cloud === was.cloud) return; news++; read = false; asking = false; void loadTranslateConfig(true); });
}

export function loadTranslateConfig(force = false): Promise<TranslateConfig> {
  listenOnce();
  if (loaded && (!force || asking)) return loaded;
  const at = news; asking = true;
  const mine = getJson<TranslateConfig>('/tj_shared/translate_config')
    .then((d) => (at === news ? fromServer(d) : cfg))
    .catch(() => { if (at === news) read = false; if (loaded === mine) loaded = null; return cfg; })
    .finally(() => { if (loaded === mine || !loaded) asking = false; });
  return (loaded = mine);
}
/** shown here at once, stored on the server, and every other node's page gets it too */
export async function saveTranslateConfig(patch: Partial<TranslateConfig>): Promise<TranslateConfig> {
  put({ ...cfg, ...patch });
  try {
    const d = await postJson<{ ok?: boolean; error?: string; config?: TranslateConfig }>('/tj_shared/translate_config', patch);
    if (d?.ok === false) throw new Error(d.error || 'not saved');
    return fromServer(d?.config ?? { ...stored, ...patch });
  } catch (e) { put(stored); await loadTranslateConfig(true); throw e; }   // not stored: show what the server really has
}

export async function thinkingOn(): Promise<boolean> { await loadTranslateConfig(); return !!cfg.llama_thinking; }
const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
/** the choice of the Thinking row: 'off', 'on' (model default) or a level */
export const useThinking = (): string => useSyncExternalStore(subscribe, () => (!cfg.llama_thinking ? 'off' : cfg.thinking_effort || 'on'));
export const saveThinking = (v: string) => saveTranslateConfig(v === 'off' ? { llama_thinking: false } : { llama_thinking: true, thinking_effort: v === 'on' ? '' : v });

export const THINKING_ORDER = ['minimal', 'low', 'medium', 'high', 'xhigh', 'max'];
/** a model a settings tab uses; role + base_url for Connect Custom. Other backends have no levels and are left out */
export interface ThinkingModel { backend: 'openrouter' | 'custom'; model: string; role?: string; base_url?: string }
export interface ThinkingLevels { levels: string[]; default: string }
const asked = new Map<string, { at: number; answer: Promise<ThinkingLevels> }>();   // one question per model and minute, shared by all rows
export function thinkingLevels(m: ThinkingModel): Promise<ThinkingLevels> {
  const key = JSON.stringify([isCloud(), m.backend, m.base_url ?? '', m.model]);
  const hit = asked.get(key);
  if (hit && Date.now() - hit.at < 60_000) return hit.answer;
  const answer = postJson<{ ok: boolean; levels?: string[]; default?: string; known?: boolean; error?: string }>('/tj_shared/thinking_levels', m)
    .then((d) => { if (!d.ok || !Array.isArray(d.levels)) throw new Error(d.error || 'no levels'); if (!d.known) asked.delete(key); return { levels: d.levels, default: d.default ?? '' }; })
    .catch(() => { asked.delete(key); return { levels: [], default: '' }; });
  asked.set(key, { at: Date.now(), answer });
  return answer;
}
