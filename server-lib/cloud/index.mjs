import fs from 'node:fs';
import path from 'node:path';
// The cloud (RunningHub) backend of this server. Used by serve.mjs and by the Vite dev server.
//   GET/POST /aos/cloud/mode    {mode: "local" | "cloud"}  - which backend the whole server uses (never switched by itself)
//   GET/POST /aos/cloud/files   {names: {kind: [..]}}      - model file names the user added for RunningHub
//                               {modelsDir, check}        - the local model folder, and which names RunningHub has (free)
// In "cloud" mode the ComfyUI routes are answered here (llm.mjs, comfy.mjs) instead of being forwarded.
import { load, save, dir } from './store.mjs';
import { checkModels, missingNames, existsOnRh, missingOf } from './models.mjs';
import { llmRoute } from './llm.mjs';
export { setLocalComfy } from './local.mjs';
import { comfyRoute, acceptSocket, modelLists } from './comfy.mjs';
import { localAlive } from './local.mjs';

const MAX_BODY = 64 * 1024 * 1024;
// Keys are shared by the apps that use this folder, the backend switch is not: each app that copies this file sets its own name.
const MODE_FILE = 'backend_canvers';
export const cloudMode = () => load(MODE_FILE).mode === 'cloud';

function send(res, code, body) {
  res.writeHead(code, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
  res.end(JSON.stringify(body));
}
async function readJson(req) {
  const chunks = [];
  let size = 0;
  for await (const c of req) {
    size += c.length;
    if (size > MAX_BODY) throw new Error('request is too large');
    chunks.push(c);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
}
/** another web page must not be able to change settings or spend points through the visitor's browser */
function sameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try { return new URL(origin).host === req.headers.host; } catch { return false; }
}
/** keys and the points-spending switch can only be changed on this computer (the server is also reachable over LAN / tunnel) */
const onThisPc = (req) => /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(req.headers.host ?? '');

/** RunningHub's public model / LoRA list (a free lookup; the key stays here) */
async function searchModels(type, q, page) {
  if (!['UNET', 'LORA', 'CHECKPOINT', 'GGUF'].includes(type)) throw new Error('Not a model kind.');
  const key = load('runninghub').apiKey;
  if (!key) throw new Error('Set the RunningHub API key first.');
  const r = await fetch(`${process.env.AOS_RUNNINGHUB_URL || 'https://www.runninghub.ai'}/openapi/v2/resource/list`, {
    method: 'POST', headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
    body: JSON.stringify({ resourceType: type, resourceName: q, current: Math.max(1, page), size: 30 }), signal: AbortSignal.timeout(30_000),
  });
  if (r.status === 429) throw new Error('Too many searches. Try again in a minute.');
  if (!r.ok) throw new Error(`RunningHub search failed HTTP ${r.status}`);
  const j = await r.json();
  if (j.code !== 0) throw new Error(`RunningHub search failed ${j.code}: ${j.msg}`);
  const d = j.data ?? {};
  return { ok: true, total: d.total ?? 0, hasNext: !!d.hasNext, items: (d.records ?? []).map((x) => ({ name: x.resourceName ?? '', file: x.nodeModelName ?? '', base: x.versions?.[0]?.baseModel ?? '', words: x.versions?.[0]?.triggerWords ?? '', thumb: x.thumbnailUrl || x.posterUrl || '' })) };
}

// SeedVR2 names RunningHub's loaders accept (port of the node's /tj_studio_one/runninghub/seedvr2): known names + library search, free check, one day
const SEEDVR2_KNOWN = { dit: ['seedvr2_ema_3b_fp8_e4m3fn.safetensors', 'seedvr2_ema_3b_fp16.safetensors', 'seedvr2_ema_7b_fp8_e4m3fn.safetensors', 'seedvr2_ema_7b_fp16.safetensors', 'seedvr2_ema_7b_sharp_fp8_e4m3fn.safetensors', 'seedvr2_ema_7b_sharp_fp16.safetensors', 'seedvr2_3b_fp16.safetensors'], vae: ['ema_vae_fp16.safetensors'] };
let seedvr2Cache = { at: 0, dit: [], vae: [] };
async function seedvr2Names(refresh) {
  const cfg = load('runninghub');
  if (!cfg.apiKey || !cfg.workflowId) return { ok: false, error: 'Set the RunningHub API key and workflow ID first.' };
  if (!refresh && Date.now() - seedvr2Cache.at < 86_400_000 && seedvr2Cache.dit.length) return { ok: true, dit: seedvr2Cache.dit, vae: seedvr2Cache.vae };
  const cand = { dit: new Set(SEEDVR2_KNOWN.dit), vae: new Set(SEEDVR2_KNOWN.vae) };
  for (const page of [1, 2]) { try { for (const x of (await searchModels('UNET', 'seedvr', page)).items) if (x.file) cand.dit.add(x.file); } catch { break; } }
  // files in a SEEDVR2 folder of the models folders set in Settings (the node reads its own models/SEEDVR2); none set = no folder candidates
  for (const root of String(load('rh_models_dir').dir ?? '').split(/[\n;]/).map((r) => r.trim()).filter(Boolean)) {
    try { for (const f of fs.readdirSync(path.join(root, 'SEEDVR2'))) cand[/vae/i.test(f) ? 'vae' : 'dit'].add(f); } catch { /* no such folder */ }
  }
  const out = {};
  for (const kind of ['dit', 'vae']) {
    const names = [...cand[kind]].filter((n) => /\.(safetensors|pth|gguf)$/i.test(n));
    const bad = await missingOf(`seedvr2_${kind}`, names);
    out[kind] = names.filter((n) => !bad.has(n)).sort();
  }
  seedvr2Cache = { at: Date.now(), ...out };
  return { ok: true, ...out };
}

/** true when the request was answered here */
export async function handleCloud(req, res) {
  const p = new URL(req.url, 'http://x').pathname;
  const isMode = p === '/aos/cloud/mode';
  const isFiles = p === '/aos/cloud/files';
  if (p === '/aos/cloud/exists' && req.method === 'GET') {
    const u = new URL(req.url, 'http://x').searchParams;
    try { send(res, 200, { ok: true, exists: await existsOnRh(u.get('kind') ?? '', u.get('name') ?? '') }); } catch (e) { send(res, 200, { ok: false, error: e.message }); }
    return true;
  }
  if (p === '/aos/cloud/seedvr2' && req.method === 'GET') {
    try { send(res, 200, await seedvr2Names(new URL(req.url, 'http://x').searchParams.has('refresh'))); } catch (e) { send(res, 200, { ok: false, error: e.message }); }
    return true;
  }
  if (p === '/aos/cloud/search' && req.method === 'GET') {
    const u = new URL(req.url, 'http://x').searchParams;
    try { send(res, 200, await searchModels(u.get('type') ?? '', (u.get('q') ?? '').trim(), Number(u.get('page')) || 1)); } catch (e) { send(res, 200, { ok: false, error: e.message }); }
    return true;
  }
  if (!isMode && !isFiles && !cloudMode()) return false;
  if (req.method !== 'GET' && req.method !== 'HEAD' && !sameOrigin(req)) {
    send(res, 403, { ok: false, error: 'request refused' });
    return true;
  }
  const route = !isMode && !isFiles ? llmRoute(req.method, p) : null;
  if (!isMode && !isFiles && !route) return comfyRoute(req, res);
  try {
    if (req.method === 'POST' && !String(req.headers['content-type'] ?? '').includes('application/json')) return send(res, 403, { ok: false, error: 'request refused' }), true;
    const body = req.method === 'POST' ? await readJson(req) : {};
    if (req.method === 'POST' && (isMode || body.openrouter_key != null || body.modelsDir != null) && !onThisPc(req)) {
      send(res, 403, { ok: false, error: 'Only on the computer that runs the server (open it as localhost).' });
      return true;
    }
    if (isMode) {
      // first start with no ComfyUI to be found: RunningHub is the only backend there is
      if (req.method === 'GET' && load(MODE_FILE).mode === undefined && !(await localAlive())) save(MODE_FILE, { mode: 'cloud' });
      if (req.method === 'POST') save(MODE_FILE, { mode: body.mode === 'cloud' ? 'cloud' : 'local' });
      send(res, 200, { ok: true, mode: cloudMode() ? 'cloud' : 'local' });
    } else if (isFiles) {
      if (body.add?.name && Object.hasOwn(modelLists(), body.add.kind)) {   // picked from RunningHub's own list: it exists there
        const have = load('rh_names'); const nm = String(body.add.name).trim();
        if (nm && !(have[body.add.kind] ?? []).includes(nm)) save('rh_names', { ...have, [body.add.kind]: [...(have[body.add.kind] ?? []), nm] });
      }
      if (body.modelsDir != null) save('rh_models_dir', { dir: String(body.modelsDir).trim() });
      if (body.names) {
        const names = Object.entries(body.names ?? {}).filter(([k, v]) => Object.hasOwn(modelLists(), k) && Array.isArray(v));
        save('rh_names', Object.fromEntries(names.map(([k, v]) => [k, v.map((x) => String(x).trim()).filter(Boolean)])));
      }
      const check = body.check ? await checkModels(!!body.refresh) : undefined;
      send(res, 200, { ok: true, names: load('rh_names'), lists: modelLists(), missing: missingNames(), kinds: Object.keys(modelLists()), folder: dir(), modelsDir: load('rh_models_dir').dir ?? '', check });
    } else send(res, 200, await route(body, new URL(req.url, 'http://x').searchParams));
  } catch (e) {
    send(res, 200, { ok: false, error: e.message });
  }
  return true;
}

/** the websocket: true when it was taken over here */
export function handleCloudUpgrade(req, socket) {
  if (!cloudMode() || new URL(req.url, 'http://x').pathname !== '/ws') return false;
  acceptSocket(req, socket);
  return true;
}
