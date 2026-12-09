// The per-card [Local | RunningHub] choice (same way as web rhScreen.ts / node runninghub_image.js). With a ComfyUI the app stays the
// local one (models, settings, gallery, assets); the choice only says where a card generates, through the node pack's own routes,
// so the result lands in the local output folder. Without a ComfyUI the server's RunningHub mode (cloud.ts) is used instead.
import { useEffect } from 'react';
import { create } from 'zustand';
import { getJson, postJson } from './http';
import { resetOptions } from './options';
import { applyModelMode, isCloud, setCloudMode, useCloud } from './cloud';
import { askConfirm, askText, dropAsk, notify } from '../ui/dialog';
import { t } from '../i18n';
import { pointsAfterTask, refreshPoints } from '../ui/points';

export type Backend = 'local' | 'rh';
/** the card parameter that holds its own choice (saved with the canvas); unset = the app's choice */
export const BACKEND_PARAM = '__backend';

const DEFAULT_KEY = 'canvers.rh.default';
const readDefault = (): Backend => { try { return localStorage.getItem(DEFAULT_KEY) === 'rh' ? 'rh' : 'local'; } catch { return 'local'; } };

/** down = it was asked and did not answer (not just "not asked yet") */
export const useRh = create<{ def: Backend; comfy: boolean; down: boolean }>(() => ({ def: readDefault(), comfy: false, down: false }));
export function setDefaultBackend(def: Backend) {
  try { localStorage.setItem(DEFAULT_KEY, def); } catch { /* ignore */ }
  useRh.setState({ def });
}
/** the backend the settings are about: the cloud server, or the app default "RunningHub" with a ComfyUI present (unknown while ComfyUI is not known yet) */
export const rhActive = () => isCloud() || (useRh.getState().comfy && useRh.getState().def === 'rh');
let lastActive: boolean | undefined;
function syncModelMode() {
  const s = useRh.getState();
  if (!isCloud() && s.def === 'rh' && !s.comfy) return;   // not known yet
  const on = rhActive();
  if (lastActive !== undefined && on !== lastActive) resetOptions();   // lists that depend on the backend (SeedVR2 names) are read again
  lastActive = on;
  applyModelMode(on ? 'rh' : 'local');
}
useRh.subscribe(syncModelMode);
useCloud.subscribe(syncModelMode);
export const backendOf = (own: unknown): Backend => (isCloud() ? 'rh' : own === 'rh' || own === 'local' ? own : useRh.getState().def);

/** is there a ComfyUI beside this app? */
export async function loadComfy(): Promise<void> {
  const cloud = isCloud();
  const comfy = await (cloud
    ? getJson<Record<string, unknown>>('/object_info/TJ_H3Reference').then((d) => !!d.TJ_H3Reference)
    : getJson<{ system?: unknown }>('/system_stats').then((d) => !!d.system)).catch(() => false);
  if (isCloud() === cloud) useRh.setState({ comfy, down: !comfy });
}
if (typeof window !== 'undefined') {
  void loadComfy();
  window.addEventListener('focus', () => { void loadComfy(); });
  useCloud.subscribe(() => { void loadComfy(); });
  setInterval(() => { void loadComfy(); }, 8000);   // items that need this computer come back without a reload
}

export interface RhConfig { hasKey?: boolean; workflowId?: string; instanceType?: string; error?: string }
const BASE = '/tj_studio_one/runninghub/';
export const rhConfig = () => getJson<RhConfig>(`${BASE}config`);
export const saveRhConfig = (patch: Record<string, string>) => postJson<RhConfig>(`${BASE}config`, patch);

/** the user picked a side on a card (or in Simple / Director); false = not changed */
export async function chooseBackend(next: Backend): Promise<boolean> {
  if (next === 'rh') {
    const c = await rhConfig().catch(() => null);
    // the key lives in the local ComfyUI's node pack: an answer that does not come is not "no key"
    if (!c) { await notify(t('The local ComfyUI is off, so the RunningHub settings cannot be checked. Switch the app to the cloud backend in Settings.')); return false; }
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
// the same file under the name RunningHub knows it by (a name the user typed wins)
const KNOWN_NAMES: Record<string, string> = { 'z-Image-Vae.safetensors': 'ae.safetensors' };
const aliases = (): Record<string, string> => { try { return JSON.parse(localStorage.getItem(ALIAS_KEY) || '{}'); } catch { return {}; } };

// model files RunningHub does not have: asked once per page, shown greyed with a note (the node's rh_models.js `mark`)
const useMissing = create<{ set: Set<string>; asked: boolean }>(() => ({ set: new Set(), asked: false }));
const MODEL_FILE = /\.(safetensors|pth|pt|ckpt)$/i;
/** the note for a model file RunningHub lacks ('' = usable); a name the user typed for it counts as usable */
export function useRhMissing(on: boolean): (name: string) => string {
  const m = useMissing();
  useEffect(() => {
    if (!on || useMissing.getState().asked) return;
    useMissing.setState({ asked: true });
    getJson<{ ok?: boolean; missing?: string[] }>(isCloud() ? '/aos/cloud/files' : '/tj_studio_one/runninghub/models')
      .then((d) => useMissing.setState({ set: new Set(d.missing ?? []), asked: d.ok !== false || isCloud() }))
      .catch(() => useMissing.setState({ asked: false }));
  }, [on]);
  return (name) => (on && MODEL_FILE.test(name) && m.set.has(baseName(name)) && !{ ...KNOWN_NAMES, ...aliases() }[baseName(name)] ? t('Not on RunningHub') : '');
}

/** RunningHub GPU choice of an H3 card: 'plus' = 48 GB. Everything else always runs on 24 GB. */
export const GPU_PARAM = '__gpu';
export const isH3Card = (defId: string, engineId?: string) => defId === 'h3-image' || (defId === 'video-generate' && (engineId ?? 'h3').startsWith('h3'));
const baseName = (v: string) => v.split('\\').join('/').split('/').pop() || v;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

type Graph = Record<string, { class_type: string; inputs: Record<string, unknown> }>;

export interface RhTask { taskId?: string; ids?: unknown; prefixes?: unknown }
export const RH_ID = 'rh:';
export const isRhId = (id: string) => id.startsWith(RH_ID);
export const rhTaskId = (task: RhTask) => RH_ID + JSON.stringify(task);
const rhTaskOf = (id: string): RhTask | null => { try { return JSON.parse(id.slice(RH_ID.length)) as RhTask; } catch { return null; } };

type Poll = { ok: boolean; error?: string; state?: string; byNode?: Record<string, any>; cost?: unknown; code?: number };
// a cancelled or expired task answers 807 (not FAILED): three in a row and it is over
const notFound = new Map<string, number>();
export const rhGone = () => t('This RunningHub task was cancelled or has expired');
export const isRhGone = (id: string) => (notFound.get(String(rhTaskOf(id)?.taskId)) ?? 0) >= 3;
// a finished task is read once: asking again would fetch its files a second time
const finished = new Map<string, Record<string, any>>();
export async function pollRh(task: RhTask): Promise<Poll> {
  const have = finished.get(String(task.taskId));
  if (have) return { ok: true, state: 'SUCCESS', byNode: have };
  const r = await postJson<Poll>(`${BASE}poll`, task).catch((e) => ({ ok: false, error: (e as Error).message } as Poll));
  if (r.ok) {
    const n = r.code === 807 ? (notFound.get(String(task.taskId)) ?? 0) + 1 : 0;
    notFound.set(String(task.taskId), n);
    if (n >= 3) return { ok: true, state: 'FAILED', error: rhGone() };
  }
  if (r.ok && r.state === 'SUCCESS' && Object.keys(r.byNode || {}).length) { finished.set(String(task.taskId), r.byNode!); console.info('[RunningHub] cost:', r.cost); }
  return r;
}
/** where a remembered task stands, without sending anything */
export async function recoverRh(id: string): Promise<{ byNode: Record<string, any> } | 'pending' | 'failed' | 'unknown'> {
  const task = rhTaskOf(id);
  if (!task) return 'unknown';
  const r = await pollRh(task);
  if (r.ok && r.state === 'SUCCESS' && r.byNode) return { byNode: r.byNode };
  return r.ok && r.state === 'FAILED' ? 'failed' : 'pending';
}
export const rhLost = () => t('The page was closed while this was being sent to RunningHub. It was not sent again: check your RunningHub task list.');
const cancelled = new Set<string>();
/** once per task; a refusal is shown, because a task that keeps running is charged */
export async function cancelRh(id: string): Promise<void> {
  const taskId = rhTaskOf(id)?.taskId;
  if (!taskId || cancelled.has(taskId)) return;
  cancelled.add(taskId);
  const r = await postJson<{ ok?: boolean; error?: string }>(`${BASE}cancel`, { taskId }).catch((e) => ({ ok: false, error: (e as Error).message }));
  if (!r.ok && !String(r.error).includes('NOT_FOUND')) { cancelled.delete(taskId); void cancelRefused(r.error, taskId); }
}
const warned = new Set<string>();   // one warning per task
export const cancelRefused = (reason: unknown, taskId: string) => warned.has(taskId) ? Promise.resolve() : (warned.add(taskId), notify(`${t('RunningHub cancel failed')}: ${reason || '?'}\n${t('If the task keeps running you are charged. Task number')} ${taskId}`));

/** follow a task that is already on RunningHub until it ends */
export async function followRh(id: string, signal: AbortSignal | undefined, progress: (label: string) => void): Promise<Record<string, any>> {
  const task = rhTaskOf(id);
  if (!task) throw new Error(rhLost());
  const t0 = Date.now();
  const stop = () => { void cancelRh(id); };   // Stop cancels at once, not at the next poll
  signal?.addEventListener('abort', stop);
  try {
  for (let errors = 0; ;) {
    if (signal?.aborted) { await cancelRh(id); throw new Error('cancelled'); }
    const r = await pollRh(task);
    refreshPoints();
    if (signal?.aborted) continue;
    if (!r.ok) { if (++errors > 5) { await cancelRh(id); throw new Error(r.error || 'RunningHub poll failed'); } }
    else if (r.state === 'FAILED') throw new Error(r.error === rhGone() ? r.error : `RunningHub: ${r.error || 'task failed'}`);
    else if (r.state === 'SUCCESS') {
      if (!Object.keys(r.byNode || {}).length) throw new Error('RunningHub finished but returned no files');
      return r.byNode!;
    } else errors = 0;
    progress(`${r.state === 'RUNNING' ? t('RunningHub: generating') : t('RunningHub: queued')} ${clockSince(t0)}`);
    await pause(5000, signal);
  }
  } finally { signal?.removeEventListener('abort', stop); pointsAfterTask(); }
}
const pause = (ms: number, signal?: AbortSignal) => new Promise<void>((done) => {
  const end = () => { clearTimeout(timer); signal?.removeEventListener('abort', end); done(); };
  const timer = setTimeout(end, ms);
  signal?.addEventListener('abort', end);
});
const clockSince = (t0: number) => { const s = Math.round((Date.now() - t0) / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

/** null = run it on the local ComfyUI (something only this computer can run); otherwise the outputs by node id */
export async function runOnRunningHub(graph: Graph, signal: AbortSignal | undefined, progress: (label: string) => void, remember: (id: string) => void, plus = false): Promise<Record<string, any> | null> {
  if (Object.values(graph).some((n) => n.class_type === 'TextGenerate')) return null;
  const check = await postJson<{ local?: string }>(`${BASE}check`, { graph }).catch(() => null);
  if (!check) throw new Error(t('RunningHub needs the STUDIO ONE node pack v1.76 or newer.'));
  if (check.local) return null;

  const g = structuredClone(graph);
  const named = { ...KNOWN_NAMES, ...aliases() };
  for (const n of Object.values(g)) for (const [k, v] of Object.entries(n.inputs)) if (typeof v === 'string' && named[baseName(v)]) n.inputs[k] = named[baseName(v)];
  // a "preview only" output has no file to fetch: save it to its own folder
  if (!Object.values(g).some((n) => n.class_type === 'SaveImage')) for (const n of Object.values(g)) if (n.class_type === 'PreviewImage') { n.class_type = 'SaveImage'; n.inputs.filename_prefix = 'runninghub_preview/RH'; }

  const t0 = Date.now();
  const clock = () => clockSince(t0);
  const stop = () => { if (signal?.aborted) throw new Error('cancelled'); };
  stop();
  progress(t('RunningHub: uploading'));
  remember(RH_ID);
  type Task = { ok: boolean; error?: string; taskId?: string; ids?: unknown; prefixes?: unknown };
  const send = { graph: g, ...(plus ? { instanceType: 'plus' } : {}) };
  let task = await postJson<Task>(`${BASE}submit`, send);
  while (!task.ok && String(task.error).includes('TASK_QUEUE_MAXED')) {
    stop();
    progress(`${t('RunningHub: waiting for a free slot')} ${clock()}`);
    await pause(10000, signal);
    stop();
    task = await postJson<Task>(`${BASE}submit`, send);
  }
  if (!task.ok) {
    const missing = String(task.error).match(/_name\d?: '([^']+\.(?:safetensors|ckpt|gguf|pt|pth))' not in|Model not found in [^:]+: ([^"\\]+?\.(?:safetensors|ckpt|gguf|pt|pth))|with filename '([^']+)' not found/)?.slice(1).find(Boolean);
    signal?.addEventListener('abort', dropAsk);
    const name = missing && !signal?.aborted ? (await askText(`${t('RunningHub does not have this file. Type the name the same model has on RunningHub (it is remembered).')}\n${missing}`))?.trim() : '';
    signal?.removeEventListener('abort', dropAsk);
    stop();
    if (!missing || !name) throw new Error(task.error || 'RunningHub submit failed');
    try { localStorage.setItem(ALIAS_KEY, JSON.stringify({ ...aliases(), [baseName(missing)]: name })); } catch { /* ignore */ }
    return runOnRunningHub(graph, signal, progress, remember, plus);
  }
  const id = rhTaskId({ taskId: task.taskId, ids: task.ids, prefixes: task.prefixes });
  remember(id);
  return followRh(id, signal, progress);
}
