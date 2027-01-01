// Basalt = the LLM server on this PC: before a generation or a local LLM call of this app it unloads its model, afterwards it loads it again (Basalt itself keeps running).
// The ComfyUI server does the work (node basalt_gate.py); this app marks its requests (http.ts OURS) and shows the setting, one for the nodes and the apps
// (node web/shared/basalt_setting.js). Basalt itself is never called from here, and its API key is never read: the setting only holds the file's path.
import { useSyncExternalStore } from 'react';
import { getJson, url } from './http';
import { onSocket } from './comfy';
import { say } from '../ui/FreeMemory';
import { t } from '../i18n';

export interface BasaltConfig { enabled: boolean; url: string; key_file: string; paused: boolean; running?: boolean }
const ROUTE = '/tj_shared/basalt';
let cfg: BasaltConfig | null = null;
const subs = new Set<() => void>();
const put = (c: Partial<BasaltConfig>) => { cfg = { ...(cfg as BasaltConfig), ...c }; subs.forEach((f) => f()); };

let listening = false;
function listenOnce() {
  if (listening) return; listening = true;
  onSocket((m) => {
    if (m?.type !== 'tj_basalt') return;
    const d = m.data ?? {};
    if (d.state === 'config') put(d.config);
    else if (d.state === 'waiting') say(t('Basalt is finishing its answer. Your job starts right after it.'), 95000);
    else if (d.state === 'done') say('', 1);
  });
}

/** Is `base` (a Connect Custom address) the Basalt server that the switch covers? */
export function onBasalt(base: string): boolean {
  if (!cfg?.enabled) return false;
  const place = (u: string) => { try { const x = new URL(String(u || '').trim()); return ['127.0.0.1', 'localhost', '[::1]'].includes(x.hostname) ? x.port || '80' : ''; } catch { return ''; } };
  return !!place(base) && place(base) === place(cfg.url);
}

/** fails when the node pack is older than v1.102.0 (404) or ComfyUI is away: the setting stays hidden and nothing else changes */
export async function loadBasalt(): Promise<void> { listenOnce(); put(await getJson<BasaltConfig>(ROUTE)); }
/** ComfyUI may start after this app: asked again where the answer matters */
export const basaltKnown = () => { if (!cfg) void loadBasalt().catch(() => undefined); };
export async function saveBasalt(patch: Partial<BasaltConfig>): Promise<void> {
  // not postJson: the reason of a refused value is in the answer
  const r = await fetch(url(ROUTE), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(patch) });
  const d = await r.json().catch(() => ({})) as { ok?: boolean; error?: string; config?: BasaltConfig };
  if (!d.ok || !d.config) throw new Error(d.error || `HTTP ${r.status}`);
  put(d.config);
}

const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
export const useBasalt = () => useSyncExternalStore(subscribe, () => cfg);
