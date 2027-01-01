import { cancelRefused, cancelRh, followRh, isRhId, recoverRh, runOnRunningHub } from './rh';
import { pointsAfterTask, refreshPoints } from '../ui/points';
import { moneyError } from '../ui/money';
import { isCloud } from './cloud';
// Thin client for the stock ComfyUI HTTP/WebSocket API. Everything the canvas generates goes
// through here (ComfyUI is the engine behind ComfyUI-TJ_NODE_STUDIO_ONE).
import type { Asset, FileRef } from '../types';
import { getJson, OURS, postJson, url, wsUrl } from './http';
import { waitForLocalLlmIdle } from './llmGuard';
import { translationsFirst } from './translationsFirst';
import { winKey } from './windowSlot';
import { uid } from './uid';

export const clientId: string = (globalThis.crypto?.randomUUID?.() ?? String(Math.random()).slice(2));

export const viewUrl = (f: FileRef) =>
  url(`/view?filename=${encodeURIComponent(f.filename)}&subfolder=${encodeURIComponent(f.subfolder)}&type=${f.type}`);

export { uid } from './uid';

export async function systemStats(): Promise<any> {
  return getJson('/system_stats');
}

export async function objectInfo(cls: string): Promise<any> {
  return getJson(`/object_info/${encodeURIComponent(cls)}`);
}

/** Turn known low-level ComfyUI failures into a message a person can act on. */
function friendlyError(m: string): string {
  if (/VHS failed to extract audio/i.test(m)) return 'This video has no sound track, and the video loader needs one. Add a sound track first (Add Audio to Video card), or use a clip that was generated here.';
  return m;
}

/** Interrupt ONE prompt. ComfyUI is shared with other work: an interrupt without an id would stop whatever is running, so there is none. */
export async function interrupt(promptId: string): Promise<void> {
  if (!promptId) return;
  try {
    const res = await fetch(url('/interrupt'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt_id: promptId }) });
    // the server's cloud mode answers when RunningHub refused the cancel (a local ComfyUI answers with no body)
    const d = await res.json().catch(() => null) as { error?: string; taskId?: string } | null;
    if (d?.taskId) void cancelRefused(d.error, d.taskId);
  } catch { /* ignore */ }
}

/** Cancel ONE job: stop it when it is running, take it out of the queue when it is still waiting. */
export async function cancelPrompt(promptId: string): Promise<void> {
  if (isRhId(promptId)) return cancelRh(promptId);
  // node shared/comfy_run.js stopPrompt: out of the queue first, then interrupt (does nothing when another prompt is running)
  try { await fetch(url('/queue'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ delete: [promptId] }) }); } catch { /* ignore */ }
  await interrupt(promptId);
}

export const LOST_MESSAGE = 'ComfyUI restarted or dropped this job, so it will not finish. Press Generate again.';
/** true when ComfyUI answers and knows nothing of this prompt any more (it restarted, or its queue was cleared); no answer = not known = false */
export async function promptGone(promptId: string): Promise<boolean> {
  try {
    const q = await getJson<{ queue_running?: unknown[][]; queue_pending?: unknown[][] }>('/queue');
    if ([...(q.queue_running ?? []), ...(q.queue_pending ?? [])].some((j) => j[1] === promptId)) return false;
    return !(await getJson<Record<string, unknown>>(`/history/${promptId}`))[promptId];   // after the queue: a job that ended in between is in the history
  } catch { return false; }
}

/** Upload bytes into ComfyUI's input folder; returns the file reference. */
export async function uploadToInput(blob: Blob, name?: string): Promise<FileRef> {
  const ext = blob.type.includes('jpeg') ? 'jpg' : blob.type.includes('webp') ? 'webp' : blob.type.includes('mp4') ? 'mp4' : blob.type.includes('webm') ? 'webm' : 'png';
  const fd = new FormData();
  fd.append('image', blob, name ?? `canvers_${uid('')}.${ext}`);
  fd.append('type', 'input');
  fd.append('overwrite', 'true');
  const r = await fetch(url('/upload/image'), { method: 'POST', body: fd });
  if (!r.ok) throw new Error(`upload failed: HTTP ${r.status}`);
  const j = await r.json();
  return { filename: j.name, subfolder: j.subfolder ?? '', type: 'input' };
}

export async function fetchBlob(a: Asset | string): Promise<Blob> {
  const u = typeof a === 'string' ? a : a.url;
  const r = await fetch(u);
  if (!r.ok) throw new Error(`cannot read ${u}: HTTP ${r.status}`);
  return r.blob();
}

/** Make sure an asset lives in ComfyUI's input folder (LoadImage can only read from there). */
export async function ensureInput(a: Asset): Promise<string> {
  if (a.file?.type === 'input') return a.file.subfolder ? `${a.file.subfolder}/${a.file.filename}` : a.file.filename;
  const ref = await uploadToInput(await fetchBlob(a));
  return ref.filename;
}

export function assetFromFile(f: FileRef, type: Asset['type'] = 'image', port?: string): Asset {
  return { id: uid(), type, url: viewUrl(f), file: f, port };
}

// ---------------------------------------------------------------- websocket + job tracking
type Listener = (msg: any) => void;
let ws: WebSocket | null = null;
const listeners = new Set<Listener>();
const openers = new Set<() => void>();
let opening: Promise<void> | null = null;

function openSocket(): Promise<void> {
  if (ws && ws.readyState === WebSocket.OPEN) return Promise.resolve();
  if (opening) return opening;
  opening = new Promise<void>((resolve) => {
    const s = new WebSocket(wsUrl(clientId));
    ws = s;
    s.onopen = () => { opening = null; resolve(); for (const l of openers) l(); };
    s.onerror = () => { opening = null; resolve(); }; // fall back to polling /history
    s.onclose = () => { if (ws === s) { ws = null; opening = null; } };
    s.binaryType = 'blob';
    s.onmessage = (ev) => {
      if (typeof ev.data !== 'string') { // binary = live preview frames: [u32 type][u32 format][image bytes]
        void (ev.data as Blob).arrayBuffer().then((buf) => {
          const v = new DataView(buf); const kind = v.getUint32(0);
          if (kind === 1 || kind === 4) { const fmt = v.getUint32(4); const blob = new Blob([buf.slice(kind === 4 ? 8 + v.getUint32(4) : 8)], { type: fmt === 2 ? 'image/png' : 'image/jpeg' }); for (const l of listeners) l({ type: 'b_preview', data: blob }); }
        });
        return;
      }
      try { const m = JSON.parse(ev.data); for (const l of listeners) l(m); } catch { /* ignore */ }
    };
  });
  return opening;
}

export function onSocket(l: Listener): () => void {
  listeners.add(l);
  void openSocket();
  return () => listeners.delete(l);
}

/** Called each time the socket (re)connects, and right away when it is open already. */
export function onSocketOpen(l: () => void): () => void {
  openers.add(l);
  if (ws?.readyState === WebSocket.OPEN) l(); else void openSocket();
  return () => { openers.delete(l); };
}
/** ComfyUI restarted or started after this app: connect again without waiting for the next job */
export const keepSocket = () => { void openSocket(); };

export interface RunResult { promptId: string; images: FileRef[]; videos: FileRef[]; audios: FileRef[]; texts: string[]; raw: Record<string, any> }

// ---- jobs that are running when the page is closed or refreshed: remembered per card, picked up again on the next start
/** `seed` = the seed this run really uses (a random one is rolled by the runner) */
export const runContext = new WeakMap<AbortSignal, { node?: string; seed?: number }>();
/** set by the executor: this run's card generates on RunningHub */
export const rhRuns = new WeakSet<AbortSignal>();
/** set by the executor: an H3 card that asks for RunningHub's 48 GB GPU */
export const rhPlus = new WeakSet<AbortSignal>();
const INFLIGHT_KEY = 'canvers.inflight.v1';
/** `meta` = what the result must carry when it is picked up again after a reload (prompt, upscale marks) */
export type Inflight = Record<string, { promptId: string; t: number; meta?: Record<string, unknown> }>;
export function readInflight(): Inflight { try { return JSON.parse(localStorage.getItem(winKey(INFLIGHT_KEY)) ?? '{}'); } catch { return {}; } }
function writeInflight(v: Inflight) { try { localStorage.setItem(winKey(INFLIGHT_KEY), JSON.stringify(v)); } catch { /* quota */ } }
export function forgetInflight(promptId: string) {
  const v = readInflight(); let changed = false;
  for (const [k, e] of Object.entries(v)) if (e.promptId === promptId) { delete v[k]; changed = true; }
  if (changed) writeInflight(v);
}
// ---- run plans: a multi-clip run keeps what is done and what is left, so a reload continues it instead of re-attaching only the clip in flight
const PLAN_KEY = 'canvers.runplan.v1';
export type RunPlan = { kind: string; promptId?: string; [k: string]: unknown };
export function readPlans(): Record<string, RunPlan> { try { return JSON.parse(localStorage.getItem(winKey(PLAN_KEY)) ?? '{}'); } catch { return {}; } }
export function writePlan(nodeId: string, plan: RunPlan) { const v = readPlans(); v[nodeId] = plan; try { localStorage.setItem(winKey(PLAN_KEY), JSON.stringify(v)); } catch { /* quota */ } }
export function clearPlan(nodeId: string) { const v = readPlans(); if (nodeId in v) { delete v[nodeId]; try { localStorage.setItem(winKey(PLAN_KEY), JSON.stringify(v)); } catch { /* ignore */ } } }
// a node run again by resumeInflight takes its plan once (each run is picked up one time)
const resumeNodes = new Set<string>();
export const markResume = (nodeId: string) => { resumeNodes.add(nodeId); };
export function takeResume(nodeId: string): RunPlan | undefined { if (!resumeNodes.delete(nodeId)) return undefined; return readPlans()[nodeId]; }
/** a fresh canvas: neither the jobs nor the run plans of the one before belong to it */
export function clearInflight() { try { localStorage.removeItem(winKey(INFLIGHT_KEY)); localStorage.removeItem(winKey(PLAN_KEY)); } catch { /* ignore */ } }

function collectOutput(out: RunResult, nodeId: string, output: any) {
  out.raw[nodeId] = output;
  for (const im of output?.images ?? []) out.images.push({ filename: im.filename, subfolder: im.subfolder ?? '', type: im.type ?? 'output' });
  for (const v of output?.gifs ?? output?.videos ?? []) out.videos.push({ filename: v.filename, subfolder: v.subfolder ?? '', type: v.type ?? 'output' });
  for (const a of output?.audio ?? []) out.audios.push({ filename: a.filename, subfolder: a.subfolder ?? '', type: a.type ?? 'output' });
  for (const tx of output?.text ?? []) out.texts.push(String(tx));
}

function rhResult(promptId: string, byNode: Record<string, any>): RunResult {
  const out: RunResult = { promptId, images: [], videos: [], audios: [], texts: [], raw: {} };
  for (const [nid, o] of Object.entries(byNode)) collectOutput(out, nid, o);
  return out;
}

/** What became of a job we started before the page went away: its finished result, 'pending' (still queued / running) or null (gone). */
export async function recoverPrompt(promptId: string): Promise<RunResult | 'pending' | 'failed' | null> {
  if (isRhId(promptId)) {
    const r = await recoverRh(promptId);
    // 'unknown' (never got a task id): the attach says so and sends nothing
    return r === 'pending' || r === 'unknown' ? 'pending' : r === 'failed' ? 'failed' : rhResult(promptId, r.byNode);
  }
  try {
    const e = (await getJson<Record<string, any>>(`/history/${promptId}`))[promptId];
    if (e) {
      if (e.status?.status_str === 'error') return 'failed';
      if (!e.status?.completed && !Object.keys(e.outputs ?? {}).length) return 'pending';
      const out: RunResult = { promptId, images: [], videos: [], audios: [], texts: [], raw: {} };
      for (const [nid, o] of Object.entries(e.outputs ?? {})) collectOutput(out, nid, o);
      return out;
    }
    const q = await getJson<{ queue_running?: unknown[][]; queue_pending?: unknown[][] }>('/queue');
    if ([...(q.queue_running ?? []), ...(q.queue_pending ?? [])].some((j) => j[1] === promptId)) return 'pending';
  } catch { return 'pending'; }
  return null;
}

export interface RunOptions {
  /** Model Preview card: the node id of ModelPreviewOverrideKJ in the graph, and where its frames go */
  previewKey?: string; onPreview?: (dataUrl: string, step?: number, total?: number) => void;
  onProgress?: (pct: number, label?: string) => void;
  /** every progress event with the id of the node it came from, after onProgress */
  onStep?: (value: number, max: number, node: string) => void;
  signal?: AbortSignal;
  /** stored with the in-flight record so a result re-attached after a reload gets the same meta */
  meta?: Record<string, unknown>;
  /** a prompt that is already queued / finished (after a reload): follow it instead of queuing a new one */
  attach?: string;
  /** called with the prompt id as soon as it is queued */
  onQueued?: (promptId: string) => void;
}

/** Queue an API-format graph and resolve with everything its output nodes produced. */
export async function runPrompt(graph: Record<string, unknown>, opts: RunOptions = {}): Promise<RunResult> {
  const run = () => queuePrompt(graph, opts).catch((e) => { moneyError((e as Error).message ?? ''); throw e; });
  if (!isCloud()) return run();
  // cloud: the server follows the RunningHub task, so the points are re-read from here while it runs
  const timer = setInterval(refreshPoints, 5000);
  try { return await run(); } finally { clearInterval(timer); pointsAfterTask(); }
}
async function queuePrompt(graph: Record<string, unknown>, opts: RunOptions): Promise<RunResult> {
  const cancelled = () => !!opts.signal?.aborted;
  const stopped = () => { if (cancelled()) throw new Error('cancelled'); };
  await waitForLocalLlmIdle(cancelled);   // a generation never starts while a local LLM is running
  stopped();   // Stop while the run was being prepared (upload, prompt writing, translation): nothing is sent
  const ctx = opts.signal ? runContext.get(opts.signal) : undefined;
  const nodeOfRun = ctx?.node;
  const meta = opts.meta || ctx?.seed !== undefined ? { ...(ctx?.seed !== undefined ? { seed: ctx.seed } : {}), ...opts.meta } : undefined;
  const attached = !!opts.attach && isRhId(opts.attach);
  if (attached || (!opts.attach && opts.signal && rhRuns.has(opts.signal))) {
    // remembered like a queue id, so a reload follows the task instead of sending it again
    let id = attached ? opts.attach! : '';
    const remember = (next: string) => {
      id = next; opts.onQueued?.(next);
      if (nodeOfRun) { const v = readInflight(); v[nodeOfRun] = { promptId: next, t: Date.now(), ...(meta ? { meta } : {}) }; writeInflight(v); }
    };
    const progress = (label: string) => opts.onProgress?.(50, label);
    if (attached && opts.signal) rhRuns.add(opts.signal);   // Stop must not reach the local queue
    try {
      const byNode = attached ? await followRh(id, opts.signal, progress)
        : await runOnRunningHub(graph as Parameters<typeof runOnRunningHub>[0], opts.signal, progress, remember, !!opts.signal && rhPlus.has(opts.signal));
      // null = only this computer can run it: queue it here as usual
      if (byNode) return rhResult(id, byNode);
    } finally { if (id) forgetInflight(id); }
  }
  await openSocket();
  let promptId: string;
  if (opts.attach) promptId = opts.attach;
  else {
  await translationsFirst(cancelled);
  stopped();
  const res = await fetch(url('/prompt'), {
    method: 'POST', headers: { 'Content-Type': 'application/json', ...OURS },
    // VHS_VideoCombine reads these from the workflow extra: without them it leaves a silent video and a first-frame PNG next to the "-audio" file
    body: JSON.stringify({ prompt: graph, client_id: clientId, ...(opts.signal && rhPlus.has(opts.signal) ? { instanceType: 'plus' } : {}), extra_data: { extra_pnginfo: { workflow: { extra: { VHS_KeepIntermediate: false, VHS_MetadataImage: false } } } } }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.error) {
    const nodeErr = data.node_errors ? Object.values<any>(data.node_errors).map((n) => (n.errors ?? []).map((e: any) => e.message + (e.details ? ` (${e.details})` : '')).join('; ')).filter(Boolean).join(' | ') : '';
    throw new Error([data.error?.message, nodeErr].filter(Boolean).join(' — ') || `queue failed: HTTP ${res.status}`);
  }
  promptId = data.prompt_id as string;
  }
  // Stop was pressed while the job was being sent: take it back at once
  if (opts.signal?.aborted) { await cancelPrompt(promptId); throw new Error('cancelled'); }
  opts.onQueued?.(promptId);
  if (nodeOfRun) { const v = readInflight(); v[nodeOfRun] = { promptId, t: Date.now(), ...(meta ? { meta } : {}) }; writeInflight(v); }

  return new Promise<RunResult>((resolve, reject) => {
    const out: RunResult = { promptId, images: [], videos: [], audios: [], texts: [], raw: {} };
    let settled = false;
    let poll: ReturnType<typeof setInterval> | undefined;

    const finish = (err?: Error) => {
      if (settled) return;
      settled = true;
      forgetInflight(promptId);
      off();
      if (poll) clearInterval(poll);
      opts.signal?.removeEventListener('abort', onAbort);
      if (err) return reject(err);
      if (out.images.length || out.videos.length || out.audios.length || out.texts.length) return resolve(out);
      // fully cached runs send no `executed` events — read the outputs from the history instead
      void (async () => {
        for (let i = 0; i < 6; i++) {
          try {
            const h = (await getJson(`/history/${promptId}`))[promptId];
            if (h?.outputs && Object.keys(h.outputs).length) { for (const [nid, o] of Object.entries(h.outputs)) collect(nid, o); break; }
          } catch { /* retry */ }
          await new Promise((r) => setTimeout(r, 400));
        }
        resolve(out);
      })();
    };
    const collect = (nodeId: string, output: any) => {
      out.raw[nodeId] = output;
      for (const im of output?.images ?? []) out.images.push({ filename: im.filename, subfolder: im.subfolder ?? '', type: im.type ?? 'output' });
      for (const v of output?.gifs ?? output?.videos ?? []) out.videos.push({ filename: v.filename, subfolder: v.subfolder ?? '', type: v.type ?? 'output' });
      for (const a of output?.audio ?? []) out.audios.push({ filename: a.filename, subfolder: a.subfolder ?? '', type: a.type ?? 'output' });
      for (const tx of output?.text ?? []) out.texts.push(String(tx));
    };
    let seen = false;   // this prompt has started executing
    const off = onSocket((m) => {
      const d = m.data ?? {};
      if (d.prompt_id && d.prompt_id !== promptId) return;
      // The preview frames carry the id of the preview node as ComfyUI first ran it: a cached model keeps the id of an earlier run, so the key cannot be matched.
      // Only one prompt runs at a time, so every preview frame that arrives while this prompt is executing is ours.
      if (d.prompt_id === promptId && m.type !== 'execution_success') seen = true;
      if (m.type === 'kj_preview_override') { if (opts.previewKey && seen && typeof d.image === 'string') opts.onPreview?.(`data:${d.mime ?? 'image/jpeg'};base64,${d.image}`, d.step, d.total); }
      else if (m.type === 'progress' && d.max) { opts.onProgress?.(Math.round((d.value / d.max) * 100), `${d.value}/${d.max}`); opts.onStep?.(d.value, d.max, String(d.node ?? '')); }
      else if (m.type === 'executing' && d.node === null) finish();          // finished (older servers)
      else if (m.type === 'executed') collect(String(d.node), d.output);
      else if (m.type === 'execution_success') finish();
      else if (m.type === 'execution_error') finish(new Error(friendlyError(d.exception_message || 'execution error')));
      else if (m.type === 'execution_interrupted') finish(new Error('cancelled'));
    });
    const onAbort = () => { void cancelPrompt(promptId); finish(new Error('cancelled')); };
    opts.signal?.addEventListener('abort', onAbort);

    // Safety net: if the socket is not delivering (proxy, CORS), poll the history instead.
    let ticks = 0;
    poll = setInterval(async () => {
      try {
        const h = await getJson(`/history/${promptId}`);
        const e = h[promptId];
        // about every 10 s: a job ComfyUI does not know any more (restart, cleared queue) would never end
        if (!e) { if (++ticks % 6 === 0 && await promptGone(promptId)) finish(new Error(LOST_MESSAGE)); return; }
        if (e.status?.status_str === 'error') {
          // Stop (interrupt) also lands in the history as an "error": that one is a cancel, not a failure
          if ((e.status.messages ?? []).some((x: any) => x?.[0] === 'execution_interrupted')) return finish(new Error('cancelled'));
          const msg = (e.status.messages ?? []).find((x: any) => x[0] === 'execution_error')?.[1]?.exception_message;
          return finish(new Error(friendlyError(msg || 'execution error')));
        }
        if (e.outputs && (e.status?.completed || Object.keys(e.outputs).length)) {
          out.images = []; out.videos = []; out.audios = []; out.texts = [];
          for (const [nid, o] of Object.entries(e.outputs)) collect(nid, o);
          if (e.status?.completed) finish();
        }
      } catch { /* keep polling */ }
    }, 1500);
  });
}

export async function freeModels(): Promise<void> {
  try { await postJson('/free', { unload_models: true, free_memory: true }); } catch { /* ignore */ }
}
