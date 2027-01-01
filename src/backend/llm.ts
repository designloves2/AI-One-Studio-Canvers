// LLM access with the four backends of the "LLM (TJ)" node (ComfyUI-TJ_NODE):
//   local      → GGUF / llama.cpp
//   comfy      → ComfyUI TextGenerate
//   openrouter → OpenRouter cloud models
//   custom     → Connect Custom (any OpenAI-compatible server)
// All four are served by ComfyUI-TJ_NODE_STUDIO_ONE's /tj_studio_one/llm/* and /tj_shared/* routes.
import { nativeRequest } from './nativeOpts';
import { newCallId, useLlmLog, type LlmUsage } from './llmLog';
import { acquireLocalLlm, type NoticePlace } from './llmGuard';
import type { Asset } from '../types';
import { OURS, getJson, postJson } from './http';
import { isCloud } from './cloud';
import { fetchBlob, onSocket } from './comfy';
import { notify } from '../ui/dialog';
import { DEFAULT_LLM, effectiveLlm, llmDirty, llmOfKind, resolveLlmKind, useSettings, type LlmBackend, type LlmKind, type LlmSettings, type Settings } from '../store/settings';
import type { ThinkingModel } from './translateConfig';

export const BACKENDS: { id: LlmBackend; label: string; hint: string }[] = [
  { id: 'local', label: 'Local GGUF (llama.cpp)', hint: 'Runs a .gguf model inside ComfyUI (needs ComfyUI-TJ_NODE + llama-cpp-python).' },
  { id: 'comfy', label: 'ComfyUI TextGenerate', hint: 'Uses ComfyUI\'s own text-encoder LLM (e.g. Gemma) — no extra install.' },
  { id: 'openrouter', label: 'OpenRouter', hint: 'Cloud models through one OpenRouter key.' },
  { id: 'custom', label: 'Connect Custom', hint: 'LM Studio, Ollama, llama.cpp server or any OpenAI-compatible gateway.' },
];

export interface LlmCatalog {
  ok: boolean;
  error?: string;
  gguf: string[];
  mmproj: string[];
  text_encoders: string[];
  clip_loader_types: string[];
  local_available?: boolean;
  openrouter_key_set?: boolean;
  openrouter_key_hint?: string;
  or_model_text?: string;
  or_model_vision?: string;
}

// The server scans the model folders on every request, so an answer is kept for 3 seconds only (node web/shared/llm_models.js):
// a file added while the page is open shows up the next time the settings are looked at.
const CATALOG_GAP = 3000;
let lastCatalog: { d: LlmCatalog; at: number; cloud: boolean } | null = null;
let pendingCatalog: { p: Promise<LlmCatalog>; cloud: boolean } | null = null;
export function fetchCatalog(): Promise<LlmCatalog> {
  const cloud = isCloud();
  if (lastCatalog && lastCatalog.cloud === cloud && Date.now() - lastCatalog.at < CATALOG_GAP) return Promise.resolve(lastCatalog.d);
  if (pendingCatalog?.cloud === cloud) return pendingCatalog.p;
  const mine = { cloud, p: getJson<LlmCatalog>('/tj_studio_one/llm/models').then((d) => { lastCatalog = { d, at: Date.now(), cloud }; return d; }).finally(() => { if (pendingCatalog === mine) pendingCatalog = null; }) };
  pendingCatalog = mine;
  return mine.p;
}

/** ComfyUI TextGenerate loads its model with CLIPLoader: safetensors only. GGUF files belong to the Local GGUF backend. */
export const isNativeModel = (name?: string): boolean => /\.safetensors$/i.test(name ?? '');
export const nativeModels = (list?: string[]): string[] => (list ?? []).filter(isNativeModel);

/** reads the model lists again when `el` comes into view, when the window gets the focus back and when the mouse enters `el`; returns the stop function */
export function watchCatalog(el: HTMLElement, apply: (d: LlmCatalog) => void): () => void {
  let shown = false;
  const look = () => { if (shown) void fetchCatalog().then(apply).catch(() => undefined); };   // server busy: the lists on screen stay
  const io = new IntersectionObserver((entries) => {
    const now = entries[entries.length - 1].isIntersecting; const came = now && !shown;
    shown = now; if (came) look();
  });
  io.observe(el); window.addEventListener('focus', look); el.addEventListener('pointerenter', look);
  return () => { io.disconnect(); window.removeEventListener('focus', look); el.removeEventListener('pointerenter', look); };
}

/** why a backend that loads its own model file cannot run yet (nothing usable picked), or '' when it can */
export function modelMissing(l: LlmSettings, where = 'LLM'): string {
  if (l.backend === 'comfy' && !isNativeModel(l.text_encoder_name)) return `ComfyUI Native 모델이 선택되지 않았습니다. 설정 > ${where} 에서 safetensors 모델을 선택하세요.`;
  if (l.backend === 'local' && !l.gguf_model) return `Local GGUF 모델이 선택되지 않았습니다. 설정 > ${where} 에서 모델을 선택하거나 백엔드를 OpenRouter / Connect Custom 으로 바꾸세요.`;
  return '';
}

// ---- settings kept on the server so every browser sees the same ones (own key prefix; no secrets)
const PREFIX = 'canvers_llm_';
const VPREFIX = 'canvers_vision_';

let saves = 0;   // counts the saves, so an answer that was asked for before a save is not used after it
export async function loadServerSettings(): Promise<void> {
  try {
    const asked = saves;
    const { settings } = await getJson<{ settings: Record<string, any> }>('/tj_shared/llm_settings');
    if (asked !== saves) return loadServerSettings();
    const was = { main: new Set(llmDirty.main), vision: new Set(llmDirty.vision), same: llmDirty.same };   // changed here and not saved yet: kept. What the server sends is not a change of ours
    const patch: Partial<LlmSettings> = {};
    for (const k of Object.keys(DEFAULT_LLM) as (keyof LlmSettings)[]) {
      const v = settings?.[PREFIX + k];
      if (v !== undefined && typeof v === typeof DEFAULT_LLM[k] && !was.main.has(k)) (patch as any)[k] = v;
    }
    if (Object.keys(patch).length) useSettings.getState().setLlm(patch);
    // LLM (Vision): kept on the server too, so every browser / port of this canvas shares it
    const vp: Partial<LlmSettings> = {};
    for (const k of Object.keys(DEFAULT_LLM) as (keyof LlmSettings)[]) {
      const v = settings?.[VPREFIX + k];
      if (v !== undefined && typeof v === typeof DEFAULT_LLM[k] && !was.vision.has(k)) (vp as any)[k] = v;
    }
    if (Object.keys(vp).length) useSettings.getState().setVisionLlm(vp);
    if (typeof settings?.[VPREFIX + 'same'] === 'boolean' && !was.same) useSettings.getState().setVision({ same: settings[VPREFIX + 'same'] });
    llmDirty.main = was.main; llmDirty.vision = was.vision; llmDirty.same = was.same;
  } catch { /* backend without the route: browser copy is used */ }
}

export async function saveServerSettings(): Promise<void> {
  const llm = useSettings.getState().llm;
  const flat: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries(llm)) if (llmDirty.main.has(k)) flat[PREFIX + k] = v as any;
  const { vision } = useSettings.getState();
  for (const [k, v] of Object.entries(vision.llm)) if (llmDirty.vision.has(k)) flat[VPREFIX + k] = v as any;
  if (llmDirty.same) flat[VPREFIX + 'same'] = vision.same;
  if (!Object.keys(flat).length) return;
  await postJson('/tj_shared/llm_settings', { settings: flat });
  saves++;
  llmDirty.main.clear(); llmDirty.vision.clear(); llmDirty.same = false;
}

export async function saveOpenRouter(keyOrUndefined?: string): Promise<{ openrouter_key_set: boolean; openrouter_key_hint: string }> {
  const { llm } = useSettings.getState();
  lastCatalog = null;   // it also says whether a key is stored
  return postJson('/tj_studio_one/llm/config', {
    ...(keyOrUndefined ? { openrouter_key: keyOrUndefined } : {}),
    or_model_text: llm.or_model_text, or_model_vision: llm.or_model_vision,
  });
}

// ---- Connect Custom: the key goes to server memory once per role
const sentKeys = new Map<string, string>();
const ROLES = { text: 'img_enhance', vision: 'img_i2p' } as const;
/** after a backend switch the other server has not got the key yet */
export const resetSentKeys = () => sentKeys.clear();

export interface ConnectResult { ok: boolean; error?: string; models?: string[]; modelFound?: boolean | null; ms?: number; keyStored?: boolean; note?: string }

/** the models a settings tab runs with right now, for its Thinking row (GGUF and ComfyUI Native have no levels). On OpenRouter a tab that also looks at pictures has a second one. */
export function thinkingModels(st: Pick<Settings, 'llm' | 'live' | 'director' | 'vision' | 'translate'>, kind: LlmKind): ThinkingModel[] {
  const slot = resolveLlmKind(st, kind), l = llmOfKind(st, slot);
  if (l.backend === 'custom') return l.custom_base.trim() && l.custom_model.trim() ? [{ backend: 'custom', role: kind === 'vision' ? ROLES.vision : ROLES.text, base_url: l.custom_base.trim(), model: l.custom_model.trim() }] : [];
  if (l.backend !== 'openrouter') return [];
  const sees = kind === 'vision' || kind === 'live' || (kind === 'main' && resolveLlmKind(st, 'vision') === 'main');
  return [...new Set([kind === 'vision' ? '' : l.or_model_text.trim(), sees ? l.or_model_vision.trim() : ''])].filter(Boolean).map((model) => ({ backend: 'openrouter', model }));
}

export async function connectCustom(role: string = ROLES.text, which?: LlmSettings): Promise<ConnectResult> {
  const { keys } = useSettings.getState(); const llm = which ?? useSettings.getState().llm;
  const res = await postJson<ConnectResult>('/tj_shared/custom_llm/connect', {
    role, base_url: llm.custom_base, api_key: keys.custom, model: llm.custom_model,
  });
  if (res.ok && keys.custom) sentKeys.set(role, `${llm.custom_base}|${keys.custom}`);
  return res;
}

async function ensureCustomKeys(roles: string[], which?: LlmSettings): Promise<void> {
  const { keys } = useSettings.getState(); const llm = which ?? useSettings.getState().llm;
  if (!keys.custom) return; // gateway without a key (or key already on the server)
  for (const r of roles) {
    if (sentKeys.get(r) !== `${llm.custom_base}|${keys.custom}`) await connectCustom(r, which);
  }
}

// ---- generation
export interface LlmRequest {
  /** where the 'waiting for the generation' notice is shown: inside the Live Canvas chat, or above the bottom toolbar (default) */
  where?: NoticePlace;
  /** full system prompt (used when `style` and `refine` are not given) */
  system: string;
  /** let the server build the system prompt from the target model format / aesthetic / purpose (ONE STUDIO style) */
  style?: { model_format: string; aesthetic: string; purpose: string; extra_instructions: string };
  /** revise `prompt` according to this instruction instead of enhancing it */
  refine?: string;
  prompt: string;
  images?: Asset[];
  /** override a few sampler knobs per call */
  temperature?: number;
  max_tokens?: number;
  /** use these LLM settings instead of the main ones (Live Canvas has its own) */
  llm?: LlmSettings;
  /** a short name for the call in the LLM log (for example 'director') */
  tag?: string;
  /** set by runLlm: the number the server echoes in its events and its answer */
  callId?: string;
}

const toDataUrl = (b: Blob) => new Promise<string>((res, rej) => {
  const fr = new FileReader();
  fr.onload = () => res(String(fr.result));
  fr.onerror = () => rej(fr.error);
  fr.readAsDataURL(b);
});

/** Downscale to keep the request small (long edge ≤ 1280) and return a JPEG data URL. */
async function imageDataUrl(a: Asset, maxEdge = 1280): Promise<string> {
  const blob = await fetchBlob(a);
  const bmp = await createImageBitmap(blob);
  const k = Math.min(1, maxEdge / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(bmp.width * k)); c.height = Math.max(1, Math.round(bmp.height * k));
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
  ctx.drawImage(bmp, 0, 0, c.width, c.height);
  const out = await new Promise<Blob>((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error('encode failed'))), 'image/jpeg', 0.9));
  return toDataUrl(out);
}

// Thinking on / off is not sent: the server reads the shared switch itself (translateConfig.ts).
async function common(l: LlmSettings, req: LlmRequest) {
  // ComfyUI's own Generate Text takes its length / temperature / seed from the "native" details (Settings → LLM), the other backends from the slot
  const nat = l.backend === 'comfy' ? await nativeRequest() : null;
  return {
    call_id: req.callId,
    backend: l.backend,
    temperature: req.temperature ?? nat?.temperature ?? l.temperature,
    max_tokens: req.max_tokens ?? nat?.max_tokens ?? l.max_tokens,
    ...(nat ? { seed: nat.seed, native: nat.native } : {}),
    gguf_model: l.gguf_model, mmproj_file: l.mmproj_file,
    n_ctx: l.n_ctx, n_gpu_layers: l.n_gpu_layers,
    text_encoder_name: l.text_encoder_name, clip_loader_type: l.clip_loader_type,
    or_model: l.or_model_text,
    custom_base: l.custom_base, custom_model: l.custom_model, custom_ctx: l.custom_ctx || undefined,
  };
}

/** ComfyUI's progress hook reads `PromptServer.last_prompt_id`, which only exists after the first queued prompt since the server started.
 *  The ComfyUI-TextGenerate / local GGUF backends run the sampler outside a prompt, so right after a restart they fail with
 *  "'PromptServer' object has no attribute 'last_prompt_id'". One tiny no-op prompt sets it. */
let warmed = false;
async function warmUpServer(): Promise<void> {
  if (warmed) return; warmed = true;
  try {
    await postJson('/prompt', { prompt: { 1: { class_type: 'EmptyImage', inputs: { width: 64, height: 64, batch_size: 1, color: 0 } }, 2: { class_type: 'PreviewImage', inputs: { images: ['1', 0] } } } }, undefined, OURS);
    await new Promise((r) => setTimeout(r, 2500));
  } catch { /* the retry below reports the real error */ }
}

/** A local LLM never runs together with a generation or another local LLM (that can crash ComfyUI): it waits its turn, with a yellow notice. */
/** the settings a request runs with: a request with images uses the LLM (Vision) when it is set apart from the Brief LLM */
function llmFor(req: LlmRequest): LlmSettings {
  if (req.llm) return req.llm;
  const { llm } = useSettings.getState();
  return req.images?.length ? effectiveLlm('vision') : llm;
}

/** what the server reported for each call (by call id), read right after the call */
const usageOf = new Map<string, LlmUsage>();
let listening = false;
/** the server's `tj_llm_progress` events (start / end for the studio routes, more when the core LLM node streams) */
function listenOnce() {
  if (listening) return; listening = true;
  onSocket((m) => { if (m?.type === 'tj_llm_progress' && m.data) useLlmLog.getState().event(m.data as Record<string, unknown>); });
}

export async function runLlm(req: LlmRequest): Promise<string> {
  const l = llmFor(req);
  const missing = modelMissing(l);
  if (missing) { void notify(missing); throw new Error(missing); }
  const release = await acquireLocalLlm(l.backend, req.where);
  listenOnce();
  const callId = newCallId();
  const t0 = Date.now(); const inChars = (req.system?.length ?? 0) + (req.prompt?.length ?? 0) + (req.refine?.length ?? 0);
  const model = l.backend === 'local' ? l.gguf_model : l.backend === 'comfy' ? l.text_encoder_name : l.backend === 'openrouter' ? l.or_model_text : l.custom_model;
  try {
    useLlmLog.getState().begin({ callId, tag: req.tag ?? '', backend: l.backend, model: String(model ?? '') });
    const out = await runLlmNow({ ...req, llm: l, callId }, false);
    useLlmLog.getState().add({ tag: req.tag ?? '', backend: l.backend, model: String(model ?? ''), inChars, outChars: out.length, ms: Date.now() - t0, ok: true, usage: usageOf.get(callId) });
    return out;
  } catch (e) {
    useLlmLog.getState().add({ tag: req.tag ?? '', backend: l.backend, model: String(model ?? ''), inChars, outChars: 0, ms: Date.now() - t0, ok: false, error: (e as Error).message.slice(0, 200) });
    throw e;
  } finally { usageOf.delete(callId); useLlmLog.getState().end(callId); release(); }
}

async function runLlmNow(req: LlmRequest, retried: boolean): Promise<string> {
  const l = req.llm ?? useSettings.getState().llm;
  const images = req.images ?? [];
  // the vision route reads one picture per call: several pictures are asked one by one and the answers joined (One Studio does the same)
  if (images.length > 1) {
    const out: string[] = [];
    for (const im of images) out.push(await runLlmNow({ ...req, images: [im] }, retried));
    return out.filter(Boolean).join('\n');
  }
  // OpenRouter has no default model: nothing is sent until one is picked
  if (l.backend === 'openrouter' && !(images.length ? l.or_model_vision : l.or_model_text).trim()) {
    const msg = 'OpenRouter 모델이 선택되지 않았습니다. 설정 > LLM 에서 모델을 선택하세요.';
    void notify(msg); throw new Error(msg);
  }

  if (l.backend === 'custom') {
    if (!l.custom_base.trim()) throw new Error('Connect Custom: set the base URL in Settings → LLM');
    if (!l.custom_model.trim()) throw new Error('Connect Custom: pick a model in Settings → LLM');
    await ensureCustomKeys(images.length ? [ROLES.text, ROLES.vision] : [ROLES.text], req.llm);
  }

  // cloud: the browser gives up too, so a silent server never leaves a card running (a local model may well take longer). The server ends each request by itself (180 s, a model that thinks 650 s), so this only has to be longer
  const limit = isCloud() ? AbortSignal.timeout(700_000) : undefined;
  let res: { ok: boolean; result?: string; error?: string };
  if (images.length) {
    const b64 = await imageDataUrl(images[0]);
    const instruction = [req.system, req.prompt].filter(Boolean).join('\n\n');
    res = await postJson('/tj_studio_one/llm/image_to_prompt', {
      ...(await common(l, req)),
      or_model: l.or_model_vision,
      image_b64: b64,
      vision_task: 'Custom Instruction',
      custom_instruction: instruction,
      model_format: 'Universal Natural Language',
    }, limit, OURS);
  } else {
    res = await postJson('/tj_studio_one/llm/enhance', {
      ...(await common(l, req)),
      ...(req.refine ? { refine_instruction: req.refine, ...(req.style ?? {}) }
        : req.style ? { ...req.style }
        : { system_override: req.system || 'You are a helpful assistant. Answer concisely.' }),
      prompt: req.prompt,
    }, limit, OURS);
  }
  if (!res.ok && !retried && /last_prompt_id/.test(res.error ?? '')) { await warmUpServer(); return runLlmNow(req, true); }
  if (!res.ok) {
    // placeholder from a PC with no local model files: show a plain hint instead of the internal name
    if (/NO_GGUF_FILES|NO_TEXT_ENCODER|NO_[A-Z_]+_IN_MODELS/.test(res.error ?? '')) throw new Error('No local LLM model found in models/text_encoders. This backend needs a local model: put one there, or switch the backend to OpenRouter / Connect Custom in Settings → LLM (no local model needed).');
    throw new Error(res.error || 'LLM request failed');
  }
  const u = (res as { usage?: Record<string, unknown> }).usage;
  if (u && req.callId) {
    const n = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : undefined);
    usageOf.set(req.callId, { input: n(u.input_tokens) ?? n(u.prompt_tokens), output: n(u.output_tokens) ?? n(u.completion_tokens), tokPerSec: n(u.tok_per_sec), elapsedMs: n(u.elapsed_ms),
      finish: typeof u.finish_reason === 'string' ? u.finish_reason : undefined, thinkingChars: n(u.thinking_chars) ?? null, answerChars: n(u.answer_chars) ?? null, estimated: u.estimated === true });
  }
  return (res.result ?? '').trim();
}

export async function connectOpenRouterKey(key: string) {
  const r = await saveOpenRouter(key);
  useSettings.getState().setKey('openrouter', '');
  return r;
}

/** LLM settings for the Live Canvas chat: its own when chosen in Settings, otherwise undefined (= the main LLM). */
/** the LLM settings of the Director crew (undefined = follow the main LLM) */
export const directorLlmSettings = (): LlmSettings | undefined => { const st = useSettings.getState(); const k = resolveLlmKind(st, 'director'); return k === 'main' ? undefined : llmOfKind(st, k); };
export const liveLlmSettings = (): LlmSettings | undefined => { const st = useSettings.getState(); const k = resolveLlmKind(st, 'live'); return k === 'main' ? undefined : llmOfKind(st, k); };
