import { useSettings } from '../store/settings';

// A typed address used to bypass the proxy and fail on CORS / https mixed content / tunnels: ComfyUI is always reached through the built-in proxy now (target = COMFY_URL of serve.mjs).
export const base = () => '';
export const url = (path: string) => base() + path;

export function wsUrl(clientId: string): string {
  const b = base();
  if (b) return b.replace(/^http/, 'ws') + `/ws?clientId=${clientId}`;
  const proto = location.protocol === 'https:' ? 'wss' : 'ws';
  return `${proto}://${location.host}/ws?clientId=${clientId}`;
}

/** Marks a request of this app, so a Basalt server on the ComfyUI PC leaves the GPU for it (node llm_gpu_gate.py): every local POST /prompt and every LLM route. Never on a request to RunningHub. */
export const OURS = { 'X-TJ-Node': '1' };

export async function getJson<T = any>(path: string): Promise<T> {
  const r = await fetch(url(path));
  if (!r.ok) throw new Error(`${path}: HTTP ${r.status}`);
  return r.json() as Promise<T>;
}

export async function postJson<T = any>(path: string, body: unknown, signal?: AbortSignal, headers?: Record<string, string>): Promise<T> {
  const r = await fetch(url(path), { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body), signal });
  if (!r.ok) throw new Error(`${path}: HTTP ${r.status}`);
  return r.json() as Promise<T>;
}
