// The per-card [Local | RunningHub] choice (same way as web rhScreen.ts / node runninghub_image.js). With a ComfyUI the app stays the
// local one (models, settings, gallery, assets); the choice only says where a card generates, through the node pack's own routes,
// so the result lands in the local output folder. Without a ComfyUI the server's RunningHub mode (cloud.ts) is used instead.
import { create } from 'zustand';
import { getJson, postJson } from './http';
import { isCloud, setCloudMode, useCloud } from './cloud';
import { askConfirm, askText, notify } from '../ui/dialog';
import { t } from '../i18n';

export type Backend = 'local' | 'rh';
/** the card parameter that holds its own choice (saved with the canvas); unset = the app's choice */
export const BACKEND_PARAM = '__backend';

const DEFAULT_KEY = 'canvers.rh.default';
const readDefault = (): Backend => { try { return localStorage.getItem(DEFAULT_KEY) === 'rh' ? 'rh' : 'local'; } catch { return 'local'; } };

export const useRh = create<{ def: Backend; comfy: boolean }>(() => ({ def: readDefault(), comfy: false }));
export function setDefaultBackend(def: Backend) {
  try { localStorage.setItem(DEFAULT_KEY, def); } catch { /* ignore */ }
  useRh.setState({ def });
}
export const backendOf = (own: unknown): Backend => (isCloud() ? 'rh' : own === 'rh' || own === 'local' ? own : useRh.getState().def);

/** is there a ComfyUI beside this app? */
export async function loadComfy(): Promise<void> {
  const cloud = isCloud();
  const comfy = await (cloud
    ? getJson<Record<string, unknown>>('/object_info/TJ_H3Reference').then((d) => !!d.TJ_H3Reference)
    : getJson<{ system?: unknown }>('/system_stats').then((d) => !!d.system)).catch(() => false);
  if (isCloud() === cloud) useRh.setState({ comfy });
}
if (typeof window !== 'undefined') {
  void loadComfy();
  window.addEventListener('focus', () => { void loadComfy(); });
  useCloud.subscribe(() => { void loadComfy(); });
}

export interface RhConfig { hasKey?: boolean; workflowId?: string; instanceType?: string; error?: string }
const BASE = '/tj_studio_one/runninghub/';
export const rhConfig = () => getJson<RhConfig>(`${BASE}config`);
export const saveRhConfig = (patch: Record<string, string>) => postJson<RhConfig>(`${BASE}config`, patch);

/** the user picked a side on a card (or in Simple / Director); false = not changed */
export async function chooseBackend(next: Backend): Promise<boolean> {
  if (next === 'rh') {
    const c = await rhConfig().catch(() => ({} as RhConfig));
    if (!c.hasKey || !c.workflowId) { await notify(t('Enter the RunningHub API key and workflow ID first (Settings).')); return false; }
  }
  if (isCloud() && next === 'local') {
    if (!useRh.getState().comfy) { await notify(t('There is no ComfyUI on this computer, so only RunningHub can be used.')); return false; }
    if (!(await askConfirm(t('The app is in cloud mode. Switch the app to your local ComfyUI? Other cards stay on RunningHub.')))) return false;
    try { await setCloudMode(false); } catch (e) { await notify((e as Error).message); return false; }
    setDefaultBackend('rh');
  }
  return true;
}

// ---- a run on RunningHub
// local file name -> the name the same model has on RunningHub, typed by the user when a run is refused
const ALIAS_KEY = 'canvers.rh.model-names';
const aliases = (): Record<string, string> => { try { return JSON.parse(localStorage.getItem(ALIAS_KEY) || '{}'); } catch { return {}; } };
const baseName = (v: string) => v.split('\\').join('/').split('/').pop() || v;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

type Graph = Record<string, { class_type: string; inputs: Record<string, unknown> }>;

/** null = run it on the local ComfyUI (something only this computer can run); otherwise the outputs by node id */
export async function runOnRunningHub(graph: Graph, signal: AbortSignal | undefined, progress: (label: string) => void): Promise<Record<string, any> | null> {
  if (Object.values(graph).some((n) => n.class_type === 'TextGenerate')) return null;
  const check = await postJson<{ local?: string }>(`${BASE}check`, { graph }).catch(() => null);
  if (!check) throw new Error(t('RunningHub needs the STUDIO ONE node pack v1.76 or newer.'));
  if (check.local) return null;

  const g = structuredClone(graph);
  const named = aliases();
  for (const n of Object.values(g)) for (const [k, v] of Object.entries(n.inputs)) if (typeof v === 'string' && named[baseName(v)]) n.inputs[k] = named[baseName(v)];
  // a "preview only" output has no file to fetch: save it to its own folder
  if (!Object.values(g).some((n) => n.class_type === 'SaveImage')) for (const n of Object.values(g)) if (n.class_type === 'PreviewImage') { n.class_type = 'SaveImage'; n.inputs.filename_prefix = 'runninghub_preview/RH'; }

  const t0 = Date.now();
  const clock = () => { const s = Math.round((Date.now() - t0) / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const stop = () => { if (signal?.aborted) throw new Error('cancelled'); };
  stop();
  progress(t('RunningHub: uploading'));
  type Task = { ok: boolean; error?: string; taskId?: string; ids?: unknown; prefixes?: unknown };
  let task = await postJson<Task>(`${BASE}submit`, { graph: g });
  while (!task.ok && String(task.error).includes('TASK_QUEUE_MAXED')) {
    stop();
    progress(`${t('RunningHub: waiting for a free slot')} ${clock()}`);
    await wait(10000);
    task = await postJson<Task>(`${BASE}submit`, { graph: g });
  }
  if (!task.ok) {
    const missing = String(task.error).match(/_name\d?: '([^']+\.(?:safetensors|ckpt|gguf|pt|pth))' not in|Model not found in [^:]+: ([^"\\]+?\.(?:safetensors|ckpt|gguf|pt|pth))|with filename '([^']+)' not found/)?.slice(1).find(Boolean);
    const name = missing && !signal?.aborted ? (await askText(`${t('RunningHub does not have this file. Type the name the same model has on RunningHub (it is remembered).')}\n${missing}`))?.trim() : '';
    if (!missing || !name) throw new Error(task.error || 'RunningHub submit failed');
    try { localStorage.setItem(ALIAS_KEY, JSON.stringify({ ...aliases(), [baseName(missing)]: name })); } catch { /* ignore */ }
    return runOnRunningHub(graph, signal, progress);
  }
  const job = { taskId: task.taskId, ids: task.ids, prefixes: task.prefixes };
  for (let errors = 0; ;) {
    if (signal?.aborted) { await postJson(`${BASE}cancel`, { taskId: job.taskId }).catch(() => {}); throw new Error('cancelled'); }
    const r = await postJson<{ ok: boolean; error?: string; state?: string; byNode?: Record<string, any>; cost?: unknown }>(`${BASE}poll`, job).catch((e) => ({ ok: false, error: (e as Error).message, state: '', byNode: undefined, cost: undefined }));
    if (!r.ok) { if (++errors > 5) throw new Error(r.error || 'RunningHub poll failed'); }
    else if (r.state === 'FAILED') throw new Error(`RunningHub: ${r.error || 'task failed'}`);
    else if (r.state === 'SUCCESS') {
      if (!Object.keys(r.byNode || {}).length) throw new Error('RunningHub finished but returned no files');
      console.info('[RunningHub] cost:', r.cost);
      return r.byNode!;
    } else errors = 0;
    progress(`${r.state === 'RUNNING' ? t('RunningHub: generating') : t('RunningHub: queued')} ${clock()}`);
    await wait(5000);
  }
}
