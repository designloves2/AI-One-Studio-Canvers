// Runners for the card-style nodes: LoRA / H3 option cards / Asset Library, the Postprocess steps,
// Face Refine and Character Sheet.  Every node here talks to ComfyUI through the STUDIO_ONE / TJ_NODE API.
import { t } from '../i18n';
import { CLOUD_TURBO_LORAS } from '../backend/cloudLimits';
import { isCloud } from '../backend/cloud';
import { historyKeyOf, recordPrompt } from '../backend/promptHistory';
import { withCamera } from '../backend/camera';
import { migrateTiledParams } from '../backend/tiledMigrate';
import type { Asset, Primitive } from '../types';
import type { Ctx } from './run';
import { assetFromFile, clearPlan, ensureInput, fetchBlob, recoverPrompt, runPrompt, takeResume, uploadToInput, viewUrl, writePlan, type RunOptions } from '../backend/comfy';
import { getJson } from '../backend/http';
import { DEFAULT_OPT, ONE_TAKE_OVERLAP_SEC, copyToInput, type H3Options } from '../backend/h3';
import { buildPostGraph, type PostStep, type RecaVsrParams, type RelayVsrParams, type RtxSize, type TaoMateParams } from '../backend/post';
import { loadOptions } from '../backend/options';
import { buildH3ImageGraph } from '../backend/h3Image';
import { applyGrain } from '../backend/grain';
import { previewFor } from '../backend/preview';
import { runLlm } from '../backend/llm';
import { formatFor, NO_AESTHETIC } from '../backend/promptStyle';
import { buildLtxGraph, ltxSize } from '../backend/ltx';
import { loadBitmap } from '../editing/ops';
import { beatDetect, bridgeClip, itdaFileUrl, itdaUpload, sceneDetect } from '../backend/itda';
import { buildRefineGraph } from '../backend/ltxRefine';
import { h3Availability, resolveH3Models, stitchClips, deleteOutput } from '../backend/h3';
import { videoInfo } from '../backend/faceRefine';
import { CODEC_NODES, codecBlocked, type CodecOpt } from '../backend/codecopsd';
import { addVideoLoad, addVideoSave } from '../backend/post';
import { buildFaceRefineGraph, frRange, parsePoint, spliceBack } from '../backend/faceRefine';
import { CHARSHEET_PROMPT, CHARSHEET_DEFAULT_FRAMES, buildSheetGridGraph, buildSheetVideoGraph } from '../backend/charSheet';
import { libFile, listAssets, resolveRefs, type LibAsset } from '../backend/assetlib';
import { useSettings } from '../store/settings';
import { runH3Lat, runLtxUpscale } from './ppLat';
import { need, noteSeed, num, str, textAsset } from './util';
import { notify } from '../ui/dialog';
import { uid } from '../backend/comfy';

type Runner = (c: Ctx) => Promise<Asset[]>;
type Lora = { name: string; strength: number };

const parse = (a: Asset | undefined): any => { try { return a?.text ? JSON.parse(a.text) : null; } catch { return null; } };
const real = (l: Lora) => !!l.name && l.name !== 'none' && l.strength !== 0;

/** every LoRA delivered by LoRA cards wired into this node (cards can be chained) */
export function cardLoras(c: Ctx): Lora[] {
  return c.inputs('loras').flatMap((a) => (parse(a)?.items ?? []) as Lora[]).filter(real);
}

export interface H3Cards { turbo?: any; speed?: any; lock?: any; cont?: any; refmod?: any }
/** the H3 option cards wired into this node, merged by kind */
export function h3Cards(c: Ctx): H3Cards {
  const out: H3Cards = {};
  for (const a of c.inputs('cards')) { const j = parse(a); if (j?.kind === 'turbo') out.turbo = j; else if (j?.kind === 'speed') out.speed = j; else if (j?.kind === 'lock') out.lock = j; else if (j?.kind === 'cont') out.cont = j; else if (j?.kind === 'refmod') out.refmod = j; }
  return out;
}

export function optFromCards(cards: H3Cards): H3Options {
  const t = cards.turbo ? migrateTiledParams(cards.turbo) : cards.turbo, s = cards.speed;
  const rm = cards.refmod;
  const refMod = rm ? { retention: Number(rm.retention ?? 1), slots: [1, 2, 3, 4, 5, 6, 7, 8].map((i) => ({ name: String(rm[`mod_${i}`] ?? 'none'), strength: Number(rm[`strength_${i}`] ?? 1), copies: Math.round(Number(rm[`copies_${i}`] ?? 1)) })).filter((x) => x.name && x.name !== 'none') } : undefined;
  return {
    ...DEFAULT_OPT,
    ...(refMod?.slots.length ? { refMod } : {}),
    ...(s ? { attnBackend: s.attn_backend, attnForward: s.attn_forward, optimizer: s.optimizer, blockCache: s.block_cache, spectrum: !!s.spectrum, fusedModulation: !!s.fused_mod, shiftVideo: s.shift_video, shiftAudio: s.shift_audio } : {}),
    // AnyFlow2 keeps its own file / strength / steps; the removed methods (larryvrh, SLA Turbo) run as None
    ...(t ? { turbo: t.turbo === 'larryvrh' || t.turbo === 'lightx2v' ? 'none' : t.turbo, ...(t.turbo === 'anyflow2' ? { turboLora: t.anyflow_file, turboStrength: Number(t.anyflow_strength ?? 1), turboSteps: Math.max(1, Math.round(Number(t.anyflow_steps) || 4)) } : { turboLora: t.turbo_lora, turboStrength: t.turbo_strength, turboSteps: t.turbo_steps }), hiresUpscaleDim: t.hires_upscale_dim === '2d' ? '2d' : '3d', hires: !!t.hires, hiresUpscaler: t.hires_upscaler === 'tiled' ? 'tiled' : 'h3', hiresTiledUp: t.hires_tiled_up === 'bicubic' || t.hires_tiled_up === 'trilinear' ? t.hires_tiled_up : 'neural', hiresStartMp: t.hires_upscaler === 'tiled' ? t.hires_tiled_start_mp : t.hires_start_mp, hiresFinalMp: t.hires_upscaler === 'tiled' ? t.hires_tiled_final_mp : t.hires_final_mp, hiresLastFixed: t.hires_last === 'fixed', hiresLastModel: t.hires_last_model, hiresNoOpt: !!t.hires_no_opt, hiresChunkRows: t.hires_chunk_rows, hiresHighSteps: t.hires_high_steps != null ? Number(t.hires_high_steps) : t.hires_split_step != null ? Math.max(1, 8 - Number(t.hires_split_step)) : 1 } : {}),
  };
}

/** optFromCards + the turbo LoRA saved in One Studio: a Turbo card whose LoRA is still "none" would silently run the slow full-step path (no 7+1). */
export async function h3Opt(cards: H3Cards, ref = false): Promise<H3Options> {
  const o = optFromCards(cards);
  if (!cards.turbo) return o;
  // cloud: only the LoRA picked on the card, never a saved or default one
  if (isCloud()) {
    if (o.turbo === 'none') return { ...o, hires: false };
    if (o.turbo === 'anyflow2') throw new Error(t('AnyFlow2 is local only. Change Turbo or switch the backend to Local.'));
    const picked = String((ref ? cards.turbo.turbo_lora_ref : cards.turbo.turbo_lora) ?? '');
    const ok = CLOUD_TURBO_LORAS[ref ? 'ref' : 'fl'];
    if (o.turbo !== 'pdd' || !ok.includes(picked)) throw new Error(`${t(ref ? 'Choose a turbo LoRA on the H3 Turbo card (Turbo LoRA, reference)' : 'Choose a turbo LoRA on the H3 Turbo card (Turbo LoRA, first/last)')}: ${ok.join(' / ')}`);
    return { ...o, turboLora: picked };
  }
  const cfg = await getJson<Record<string, any>>('/minimax_h3_one/config').catch(() => ({} as Record<string, any>));
  // "Fixed model" with no file picked on the card: use the 7+1 last-step model saved in One Studio's settings
  const last = o.hiresLastFixed && (!o.hiresLastModel || o.hiresLastModel === 'none') && cfg.hires_last_model ? { hiresLastModel: String(cfg.hires_last_model) } : {};
  if (o.turbo === 'none') return { ...o, ...last };
  if (o.turbo === 'anyflow2') {   // .pt files only, one per mode
    const key = ref ? 'anyflow_file_reference' : 'anyflow_file';
    const file = [cards.turbo[key], cfg[key]].map((x) => String(x ?? '')).find((x) => x && x !== 'none');
    return { ...o, ...last, turboLora: file ?? 'none' };
  }
  // two LoRA types: first/last-frame videos use `turbo_lora`, multi-reference videos use `turbo_lora_ref`
  const own = String((ref ? cards.turbo.turbo_lora_ref : cards.turbo.turbo_lora) ?? '');
  if (own && own !== 'none') return { ...o, ...last, turboLora: own };
  const mem = useSettings.getState().h3Turbo[ref ? 'ref' : 'fl'];
  if (o.turbo === 'pdd' && mem) return { ...o, ...last, turboLora: mem };
  const pick = o.turbo === 'pdd' ? [ref ? cfg.pdd_file_reference || cfg.pdd_file : cfg.pdd_file, cfg.pdd_lora_strength]
    : [cfg.turbo_lora, cfg.turbo_lora_strength];
  return pick[0] ? { ...o, ...last, turboLora: String(pick[0]), turboStrength: typeof pick[1] === 'number' ? pick[1] : o.turboStrength } : { ...o, ...last };
}

/** CodecOPSD of a reference clip, or undefined when it is off, has no LoRA, is not installed or would not help (node codecActive) */
export async function codecFor(p: Record<string, Primitive>, turbo: Record<string, any> | undefined): Promise<CodecOpt | undefined> {
  if (isCloud() || p.codec_on === false || codecBlocked(turbo)) return undefined;
  const lora = str(p.codec_lora) || useSettings.getState().h3Turbo.codec;
  if (!lora || lora === 'none') return undefined;
  const avail = await h3Availability();
  return CODEC_NODES.every((n) => avail[n]) ? { lora, strength: num(p.codec_strength, 1) || 1 } : undefined;
}

// ---- helpers
/** the stitcher reads ComfyUI's output folder: bring a video there first when it lives elsewhere */
async function asOutputClip(a: Asset, c: Ctx): Promise<{ filename: string; subfolder: string }> {
  if (a.file?.type === 'output') return { filename: a.file.filename, subfolder: a.file.subfolder };
  const g: Record<string, any> = {}; await addVideoLoad(g, await ensureInput(a), 'L');
  const save = await addVideoSave(g, ['L', 0], ['L', 2], 24, `${useSettings.getState().saveSubfolder}/stitch_src`, 'T');
  const r = await runPrompt(g, { signal: c.signal }); const f = outFile(r.raw, save);
  return { filename: f.filename, subfolder: f.subfolder };
}

async function videoSize(url: string): Promise<{ w: number; h: number }> {
  return new Promise((resolve) => {
    const v = document.createElement('video');
    const done = (w = 1280, h = 720) => { v.removeAttribute('src'); resolve({ w: w || 1280, h: h || 720 }); };
    v.preload = 'metadata'; v.muted = true;
    v.onloadedmetadata = () => done(v.videoWidth, v.videoHeight);
    v.onerror = () => done();
    setTimeout(() => done(), 6000);
    v.src = url;
  });
}

/** estimate the frame rate of a video by timing a few decoded frames (browser); null when it cannot be told */
async function videoFps(url: string): Promise<number | null> {
  return new Promise((resolve) => {
    const v = document.createElement('video') as HTMLVideoElement & { requestVideoFrameCallback?: (cb: (now: number, meta: { mediaTime: number }) => void) => void };
    if (!v.requestVideoFrameCallback) return resolve(null);
    const times: number[] = []; let ended = false;
    const finish = () => {
      if (ended) return; ended = true; v.pause(); v.removeAttribute('src');
      const d = times.slice(1).map((t, i) => t - times[i]).filter((x) => x > 0.001);
      if (d.length < 3) return resolve(null);
      d.sort((a, b) => a - b); const med = d[Math.floor(d.length / 2)];
      const fps = 1 / med; const common = [8, 12, 15, 16, 20, 24, 25, 30, 48, 50, 60];
      const near = common.find((c) => Math.abs(c - fps) < 0.6);
      // a page that is hidden / throttled reports frames far apart (a 24 fps clip measured as 1 fps): that is not a frame rate, so the caller falls back to 24
      if (!near && (fps < 8 || fps > 120)) return resolve(null);
      resolve(near ?? Math.round(fps * 100) / 100);
    };
    const tick = (_: number, m: { mediaTime: number }) => { times.push(m.mediaTime); if (times.length >= 14) finish(); else v.requestVideoFrameCallback!(tick); };
    v.muted = true; v.playsInline = true; v.onerror = () => finish();
    v.onloadeddata = () => { v.requestVideoFrameCallback!(tick); void v.play().catch(finish); };
    setTimeout(finish, 5000); v.src = url;
  });
}

const outFile = (raw: Record<string, any>, node: string) => {
  const o = raw[node] ?? {};
  const f = (o.gifs ?? o.images ?? o.videos ?? [])[0];
  if (!f) throw new Error('ComfyUI returned no file');
  return { filename: f.filename as string, subfolder: (f.subfolder ?? '') as string, type: (f.type ?? 'output') as 'output' };
};

type OutFile = ReturnType<typeof outFile>;
/**
 * A card that sends several jobs one after another: after a reload the finished ones are not made again and the one in flight is followed
 * (the same plan as the H3 clips). `jobs.run(i, …)` = job number i; the plan is removed when the card ends, also on Stop or an error.
 */
async function inJobs(c: Ctx, kind: string, body: (jobs: { seed?: number; keep(seed: number): void; run(i: number, g: { graph: Record<string, unknown>; save: string }, opts: RunOptions): Promise<OutFile> }) => Promise<Asset[]>): Promise<Asset[]> {
  const r = takeResume(c.node.id); const old = r?.kind === kind ? r : undefined;
  const done = (old?.done ?? []) as OutFile[]; let seed = old?.seed as number | undefined; let follow = old?.promptId ?? '';
  const save = (promptId?: string) => writePlan(c.node.id, { kind, seed, done, promptId });
  try {
    return await body({
      seed, keep: (s) => { seed = s; },
      run: async (i, g, opts) => {
        if (done[i]) return done[i];
        if (c.signal?.aborted) throw new Error('cancelled');
        let attach: string | undefined;
        if (follow) { const p = await recoverPrompt(follow); if (p === 'failed') throw new Error(`step ${i + 1} failed while the page was closed`); attach = p === null ? undefined : follow; follow = ''; }
        save(attach);
        const res = await runPrompt(g.graph, { signal: c.signal, ...opts, attach, onQueued: (id) => save(id) });
        done[i] = outFile(res.raw, g.save); save();
        return done[i];
      },
    });
  } finally { clearPlan(c.node.id); }
}

/** a finished clip that went through postprocessing keeps what the clip was made with; not the 7+1 switch or the latent of the clip before */
function postMeta(v: Asset, seed?: number): Record<string, unknown> {
  const { hiresFinish: _h, checkpoint: _c, postSeed: _s, ...own } = (v.meta ?? {}) as Record<string, unknown>;
  return { ...own, postProcess: true, ...(seed === undefined ? {} : { postSeed: seed }) };
}
const videoOf = (f: OutFile, meta: Record<string, unknown>): Asset => ({ ...assetFromFile(f, 'video', 'video'), meta });

const rtxOf = (p: Record<string, any>, pre: string): RtxSize => ({
  mode: str(p[`${pre}mode`], 'scale'), scale: num(p[`${pre}scale`], 2), short: num(p[`${pre}short`], 1080), long: num(p[`${pre}long`], 1920),
  w: num(p[`${pre}w`], 1920), h: num(p[`${pre}h`], 1080), anchor: str(p[`${pre}anchor`], 'center'), quality: str(p[`${pre}quality`], 'ULTRA'),
});

function post(stepOf: (c: Ctx, size: { w: number; h: number }) => PostStep, seed?: number): Runner {
  return async (c) => {
    const v = need(c.inputs('video')[0], 'Video');
    c.progress(2, 'uploading video…');
    const file = await ensureInput(v);
    const size = await videoSize(v.url);
    const step = stepOf(c, size); const meta = postMeta(v, seed);
    const tao = step.kind === 'upscale' && step.method === 'taomate' ? step.taomate : undefined;
    const info = isCloud() ? null : await videoInfo(file).catch(() => null);   // the file's own frame count, size and rate (the browser's guess of the rate can be wrong in a hidden page)
    const fps = num(c.p.fps, 0) > 0 ? num(c.p.fps, 24) : (Number(info?.fps) > 0 ? Number(info!.fps) : (await videoFps(v.url)) ?? 24);
    const folder = useSettings.getState().saveSubfolder;
    let cap = Math.max(0, Math.round(num(c.p.preview_frames, 0)));
    // a clip too big to hold in RAM runs in pieces (not on RunningHub, which has its own machine)
    let pieces: { skip: number; cap: number }[] | null = null;
    if (tao) {   // one piece always: the load check needs the clip's real size and length (at 24 fps)
      const total = Number(info?.frames) || 0;
      tao.srcW = Number(info?.width) || size.w; tao.srcH = Number(info?.height) || size.h;
      tao.frames = Math.round((cap ? Math.min(cap, total || cap) : total) * 24 / fps); tao.hasAudio = info?.has_audio !== false;
    } else if (!isCloud()) {
      const total = info?.ok ? Number(info.frames) || 0 : 0;
      const fw = Number(info?.width) || size.w, fh = Number(info?.height) || size.h;   // the file's own size (the browser's is stretched by a non-square pixel shape)
      if (total && fw && fh) {
        // float32 RGB per frame in + out (an upscale makes the out side bigger) against an 8 GiB piece budget
        const up = step.kind === 'upscale' ? Math.max(1, step.method === 'rtx' ? step.rtx.scale : step.flashvsr.scale) || 2 : 1;
        const cf = Math.max(8, Math.min(240, Math.floor(8 * 1024 ** 3 / (fw * fh * 12 * (1 + up * up)))));
        const want = cap ? Math.min(cap, total) : total;
        if (want > cf * 1.2) {
          if (cap) { cap = cf; void notify(t(`This clip is large ({w}x{h}, {n} frames): Preview shows only the first {cf} frames. Generate runs the whole clip in pieces.`).replace('{w}', String(fw)).replace('{h}', String(fh)).replace('{n}', String(want)).replace('{cf}', String(cf))); }
          else {
            const n = Math.ceil(want / cf), per = Math.ceil(want / n);
            pieces = Array.from({ length: n }, (_, k) => ({ skip: k * per, cap: Math.min(per, want - k * per) }));
            void notify(t('This clip is large ({w}x{h}, {n} frames), so it is processed in {p} pieces and joined at the end.').replace('{w}', String(fw)).replace('{h}', String(fh)).replace('{n}', String(want)).replace('{p}', String(n)));
          }
        }
      }
    }
    if (!pieces) {
      const g = await buildPostGraph({ fps, cap, file, step, folder, stem: 'canvers' });
      const res = await runPrompt(g.graph, { onProgress: tao ? (pct, l) => c.progress(pct, l ? `TaoMate-RefVSR ${l}` : l) : c.progress, signal: c.signal, meta });
      return [videoOf(outFile(res.raw, g.save), meta)];
    }
    const list = pieces;
    return inJobs(c, `post:${step.kind}:${list.length}`, async (jobs) => {
    const parts: { filename: string; subfolder: string }[] = [];
    for (const [i, pc] of list.entries()) {
      const label = `piece ${i + 1}/${list.length}`;
      c.progress(Math.round((i / list.length) * 100), label);
      const g = await buildPostGraph({ fps, skip: pc.skip, cap: pc.cap, file, step, folder, stem: `canvers_c${String(i).padStart(3, '0')}` });
      const f = await jobs.run(i, g, { onProgress: (pct, l) => c.progress(Math.round(((i + pct / 100) / list.length) * 100), `${label}${l ? ` · ${l}` : ''}`) }); parts.push({ filename: f.filename, subfolder: f.subfolder });
    }
    c.progress(99, 'joining the pieces…');
    // pieces keep their own sound and are stream-copied (the source sound would go through -shortest and lose the last frame or two); trim 0, no overlap
    const st = await stitchClips(parts, `${folder}/canvers_${step.kind}`, undefined, undefined, 0);
    if (!st.ok || !st.filename) throw new Error(`stitch failed: ${st.error ?? 'unknown'}`);
    for (const q of parts) { try { await deleteOutput(q.filename, q.subfolder); } catch { /* scratch */ } }
    return [videoOf({ filename: st.filename, subfolder: st.subfolder ?? '', type: 'output' }, meta)];
    });
  };
}

const withLegacySeed = (c: Ctx) => { const si = c.inputs('seed_in')[0]; const sv = si ? num(si.text, -1) : num(c.p.seed, -1); return noteSeed(c, sv < 0 ? Math.floor(Math.random() * 2 ** 40) : sv); };

/** a ReCaVSR / RelayVSR file left on "none" uses the first one found (RelayVSR: the x2 pair - the x4 pair is too big for a 16GB card) */
async function firstOf(source: string, now: Primitive | undefined, prefer?: RegExp): Promise<string> {
  const v = str(now, 'none'); if (v && v !== 'none') return v;
  const all = (await loadOptions(source)).filter((x) => x && x !== 'none');
  return (prefer && all.find((x) => prefer.test(x))) || all[0] || '';
}
/** TaoMate-RefVSR: the three files saved in the settings (One Studio's own config), the H3 text encoder / VAEs and the clip's own reference pictures */
async function taoParams(c: Ctx): Promise<TaoMateParams> {
  const p = c.p; const cfg = await getJson<Record<string, any>>('/minimax_h3_one/config').catch(() => ({} as Record<string, any>));
  const m = await resolveH3Models(useSettings.getState().video, 'reference');
  const own = (c.inputs('video')[0]?.meta as { refImages?: string[] } | undefined)?.refImages;
  let refs = p.tao_use_refs !== false && Array.isArray(own) ? own.filter(Boolean).slice(0, 3) : [];
  const there = await Promise.all(refs.map((f) => fetch(viewUrl({ filename: f, subfolder: '', type: 'input' }), { method: 'HEAD' }).then((r) => r.ok).catch(() => false)));
  refs = refs.filter((_, k) => there[k]);
  return { unet: str(cfg.tao_unet), lora: str(cfg.tao_lora), upsampler: str(cfg.tao_upsampler), scale: num(p.tao_scale, 2), steps: num(p.tao_steps, 2), seed: Math.max(0, Math.round(num(p.tao_seed, 42))),
    maxMp: Math.max(0.5, num(p.tao_max_mp, 2.7)), shortEdge: Math.min(2048, Math.max(512, num(p.tao_short_edge, 768))), refs, clipName: m.clip, vaeVideo: m.vaeVideo, vaeAudio: m.vaeAudio, srcW: 0, srcH: 0, frames: 0, hasAudio: true };
}
const ppUpscale: Runner = async (c) => {
  const p = c.p; const method = (c.engineId ?? 'flashvsr') as 'flashvsr' | 'recavsr' | 'relayvsr' | 'taomate' | 'rtx' | 'model';
  const seedAt = (k: string) => Math.max(0, Math.round(num(p[k], 42)));   // One Studio: 42 by default, never below 0
  const seedKey = ({ flashvsr: 'fv_seed', recavsr: 'rc_seed', relayvsr: 'rl_seed', taomate: 'tao_seed' } as Record<string, string>)[method];
  let recavsr: RecaVsrParams | undefined, relayvsr: RelayVsrParams | undefined;
  const taomate = method === 'taomate' ? await taoParams(c) : undefined;
  if (method === 'recavsr') recavsr = { transformer: await firstOf('recavsr', p.rc_transformer, /int8/i), vae: str(p.rc_vae, 'none') === 'none' ? (await loadOptions('vaes')).find((x) => /wan2?\.?2.*vae/i.test(x)) : str(p.rc_vae), scale: num(p.rc_scale, 2), colorFix: str(p.rc_color, 'wavelet'), seed: seedAt('rc_seed'), decoder: str(p.rc_decoder, 'flashdecoder'), kernels: str(p.rc_kernels, 'fast'), kvOffload: !!p.rc_kv, encoder: str(p.rc_encoder, 'auto') };
  if (method === 'relayvsr') relayvsr = { unet: await firstOf('relayvsr_unets', p.rl_unet, /x2/i), vae: await firstOf('relayvsr_vaes', p.rl_vae, /x2/i), seed: seedAt('rl_seed') };
  if (method === 'relayvsr' && /x4/i.test(relayvsr!.unet)) c.progress(1, 'RelayVSR x4 is very heavy — on a 16GB card use the x2 pair');
  return post((_cc, s) => ({ kind: 'upscale', method, srcW: s.w, srcH: s.h, recavsr, relayvsr, taomate,
      flashvsr: { model: str(p.fv_model, 'FlashVSR-v1.1'), mode: str(p.fv_mode, 'tiny'), scale: num(p.fv_scale, 2), colorFix: p.fv_color !== false, tileSize: num(p.fv_tile, 384), tileOverlap: num(p.fv_overlap, 32), seed: seedAt('fv_seed') },
      rtx: rtxOf(p, 'rtx_'), modelName: str(p.model_name, 'none'), twoPass: !!p.two_pass, pass2: rtxOf(p, 'p2_') }), seedKey ? seedAt(seedKey) : undefined)(c);
};

export const EXTRA_RUNNERS: Record<string, Runner> = {
  // ---------------- cards
  'lora-card': async (c) => {
    const upstream = c.inputs('lora_in').flatMap((a) => (parse(a)?.items ?? []) as Lora[]);
    const mine: Lora = { name: str(c.p.lora, 'none'), strength: num(c.p.strength, 1) };
    return [textAsset(JSON.stringify({ kind: 'lora', items: [...upstream, ...(real(mine) ? [mine] : [])] }), 'lora')];
  },
  'h3-turbo': async (c) => [textAsset(JSON.stringify({ kind: 'turbo', ...c.p }), 'card')],
  'video-preview': async (c) => [textAsset(JSON.stringify({ kind: 'vpreview', ...c.p }), 'card')],
  'clip-continuity': async (c) => {
    const v = need(c.inputs('video')[0], 'Previous video');
    const f = v.file; if (!f) throw new Error('The previous video has no file');
    return [textAsset(JSON.stringify({ kind: 'cont', mode: str(c.p.mode, 'lastframe'), filename: f.filename, subfolder: f.subfolder ?? '', checkpoint: (v.meta as { checkpoint?: string } | undefined)?.checkpoint }), 'card')];
  },
  'h3-refmod': async (c) => [textAsset(JSON.stringify({ kind: 'refmod', ...c.p }), 'card')],
  'h3-speed': async (c) => [textAsset(JSON.stringify({ kind: 'speed', ...c.p }), 'card')],
  'moss-bboxes': async (c) => [textAsset(JSON.stringify({ kind: 'mossboxes', ...c.p }), 'card')],
  'h3-audiolock': async (c) => {
    const a = need(c.inputs('audio')[0], 'Audio');
    return [textAsset(JSON.stringify({ kind: 'lock', file: await ensureInput(a), mode: str(c.p.lock_mode, 'lock'), strength: num(c.p.lock_strength, 0.5), fit: str(c.p.lock_fit, 'pad_silence') }), 'card')];
  },
  'asset-library': async (c) => {
    const project = str(c.p.project).trim();
    const ids = str(c.p.ids).split(/[,\s]+/).filter(Boolean);
    if (!project && !ids.length) throw new Error('Pick assets or a project on the Asset Library card first');
    const r = await resolveRefs(project ? 'project' : 'assets', project || undefined, ids);
    if (r.errors?.length) throw new Error(r.errors.map((e) => e.message).join('; '));
    const all: LibAsset[] = await listAssets().catch(() => []);
    const byId = new Map(all.map((a) => [String(a.id), a]));
    const attached: { id: number; alias?: string; kind: string; name: string; label: string; mention?: string | null }[] = r.attached ?? ids.map((id) => ({ id: Number(id), kind: byId.get(id)?.kind ?? 'image', name: byId.get(id)?.name ?? id, label: '', mention: null }));
    const images: Asset[] = attached.filter((a) => a.kind === 'image' || a.kind === 'set').map((a) => ({ id: uid(), type: 'image' as const, url: libFile(a.id), port: 'image', meta: { assetId: a.id, name: a.name } }));
    const mentions = attached.map((a) => `@${a.mention || a.alias || a.id}`).join(' ');
    const sel = project ? { project, ids: attached.map((a) => String(a.id)) } : { ids: attached.map((a) => String(a.id)) };
    return [...images, textAsset(mentions, 'mentions'), textAsset(JSON.stringify({ kind: 'assetlib', ...sel }), 'assets')];
  },

  // ---------------- postprocess steps
  'pp-deblur': post((c) => ({ kind: 'deblur', strength: str(c.p.strength, 'MEDIUM') })),
  'pp-denoise': post((c) => ({ kind: 'denoise', strength: str(c.p.strength, 'MEDIUM') })),
  'pp-upscale': async (c) => (c.engineId === 'h3lat' ? runH3Lat(c) : c.engineId === 'ltx' ? runLtxUpscale(c) : ppUpscale(c)),
  'pp-skin': post((c) => ({ kind: 'skin', evenness: num(c.p.evenness), smoothing: num(c.p.smoothing), redness: num(c.p.redness), shine: num(c.p.shine), blemish: str(c.p.blemish, 'off'), preserveMarks: c.p.preserve !== false, microtexture: num(c.p.microtexture) })),
  'pp-grain': post((c) => ({ kind: 'grain', amount: num(c.p.amount, 0.25), size: num(c.p.size, 1), color: num(c.p.color), lumBias: num(c.p.lum_bias), noise: str(c.p.noise, 'smooth') as 'smooth', animated: c.p.animated !== false })),
  'pp-interpolate': post((c) => ({ kind: 'interpolate', targetFps: num(c.p.target_fps, 48), scale: num(c.p.scale, 1), modelName: str(c.p.model_name, 'flownet.pkl'), batchSize: num(c.p.batch, 8), fp16: c.p.fp16 !== false })),
  'pp-motion': post((c) => ({ kind: 'motion', fixTiming: c.p.fix_timing !== false, motionBlur: c.p.motion_blur !== false, blurStrength: num(c.p.blur_strength, 1) })),
  'pp-resize': post((c) => ({ kind: 'resize', mode: str(c.p.mode, 'Long side'), method: str(c.p.method, 'lanczos'), targetPx: num(c.p.target_px, 1920), ratioW: num(c.p.ratio_w, 16), ratioH: num(c.p.ratio_h, 9), megapixels: num(c.p.megapixels, 1), width: num(c.p.width, 1280), height: num(c.p.height, 720), crop: str(c.p.crop, 'crop') })),

  // ---------------- H3 still image
  'h3-image': async (c) => {
    const p = c.p; const s = useSettings.getState();
    const refs: string[] = []; const refLines: string[] = [];
    let tags: [string, string][] = [];   // library @token -> <Picture N> (node v1.61.0)
    const lib = (() => { try { const t = c.inputs('assets')[0]?.text; const j = t ? JSON.parse(t) : null; return j?.kind === 'assetlib' ? j as { project?: string; ids?: string[] } : null; } catch { return null; } })();
    if (lib) {   // Asset Library source: its pictures replace the image port (each uploaded to input as h3img_asset_<id>.<ext>)
      c.progress(1, 'loading library references…');
      const r = await resolveRefs(lib.project ? 'project' : 'assets', lib.project || undefined, lib.ids ?? []);
      if (r.errors?.length) throw new Error(r.errors.map((e) => e.message).join('; '));
      const att = r.attached ?? [];
      const bad = att.find((a) => a.kind !== 'image' && a.kind !== 'set'); if (bad) throw new Error(`Image Generate (H3) takes pictures only — "${bad.name}" is a ${bad.kind}`);
      if (att.length > 9) throw new Error('At most 9 reference pictures fit in one H3 image');
      for (const [i, a] of att.entries()) {
        const blob = await fetchBlob(libFile(a.id));
        const ext = blob.type.includes('jpeg') ? 'jpg' : blob.type.includes('webp') ? 'webp' : 'png';
        refs.push((await uploadToInput(blob, `h3img_asset_${a.id}.${ext}`)).filename);
        const label = a.label || `<Picture ${i + 1}>`;
        for (const n of [a.mention, a.alias, a.name]) if (n) tags.push([`@${n}`, label]);
        refLines.push(`Reference Media: ${label}, aspect_ratio unavailable. (Image pixels are not attached on this route; it shows: ${a.name}.)`);
      }
      tags = tags.sort((x, y) => y[0].length - x[0].length);
      if (c.inputs('image').length) c.progress(1, 'the Asset Library is connected: the image port is not used');
    } else {
      for (const a of c.inputs('image').slice(0, 9)) refs.push(await ensureInput(a));
      refs.forEach((_, i) => refLines.push(`Reference Media: <Picture ${i + 1}>, aspect_ratio unavailable. (Image pixels are not attached on this route.)`));
    }
    const toTags = (t: string) => tags.reduce((acc, [tok, lab]) => acc.replace(new RegExp(tok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\p{L}\\p{N}_])', 'gu'), lab), t);
    let prompt = toTags(c.text('prompt'));
    if (prompt) void recordPrompt(historyKeyOf(c.def.id, c.engineId), c.text('prompt'), refs.length ? 'R2I' : 'T2I');
    if (p.auto_enhance && prompt) {   // Prompt Enhance with the format of the mode (T2I / R2I), right before generating
      c.progress(1, 'enhancing prompt…');
      // the server swaps in the official H3 Image system prompt and drops extra_instructions, so R2I goes in the official input shape
      const ar = str(p.aspect, '1:1').split(' ')[0] || 'adaptive';
      const input = refs.length ? [...refLines, `User Editing Instruction: "${prompt}"`, `User Aspect Ratio Selection: ${ar}`].join('\n') : prompt;
      const style = { ...formatFor(c.def.id, c.engineId, refs.length > 0), aesthetic: NO_AESTHETIC, extra_instructions: refs.length ? refLines.join('\n') : 'Dialogue: sentences wrapped in <d> </d> are spoken lines in their original language. Use the text inside <d> </d> exactly as it is - never translate, never rewrite, never remove the <d> </d> markers.' };
      prompt = toTags((await runLlm({ system: '', prompt: input, style, where: 'bottom' })) || prompt);
    }
    const cam = await withCamera(c.inputs('prompt'), c.text('prompt'), prompt, refs.length > 0);
    prompt = cam.prompt;
    const pvCfg = await previewFor(c.node.id, 'taeh3', true);   // the Model Preview card on this card's Live preview output (one still frame)
    const g = await buildH3ImageGraph({
      refs, prompt, aspect: str(p.aspect, '1:1'), megapixels: num(p.official_mp, 16), refMp: num(p.ref_mp, 1), steps: num(p.steps, 6),
      sampler: str(p.sampler, 'euler'), scheduler: str(p.scheduler, 'simple'), cfg: num(p.cfg, 1), shiftOn: !!p.shift_on, shift: num(p.shift, 3), promptWeight: p.prompt_weight !== false,
      loras: cardLoras(c), seed: withLegacySeed(c), models: s.video, saveSubfolder: s.saveSubfolder, stem: 'MMH3', preview: pvCfg,
    });
    await applyGrain(g.graph, p, c.signal);
    const res = await runPrompt(g.graph, { onProgress: c.progress, signal: c.signal, previewKey: pvCfg?.key, onPreview: c.preview });
    const out = assetFromFile(outFile(res.raw, g.save), 'image', 'image');
    return [cam.record ? { ...out, meta: { ...out.meta, ...cam.record } } : out];
  },

  // ---------------- LTX Director (timeline)
  'ltx-director': async (c) => {
    const p = c.p; const s = useSettings.getState();
    const imgs = c.inputs('image');
    const times = str(p.image_times, '0').split(/[,\s]+/).filter(Boolean).map(Number);
    const files: string[] = []; for (const a of imgs) files.push(await ensureInput(a));
    const beats = str(p.beats).split('\n').map((l) => l.trim()).filter(Boolean).map((l, i) => {
      const m = /^\s*([\d.]+)\s*[-–~]\s*([\d.]+)\s*[:：]\s*(.+)$/.exec(l);
      if (!m) throw new Error(`Beat ${i + 1}: write it as  start-end: prompt  (for example  0-4: a man walks in)`);
      return { startSec: Number(m[1]), endSec: Number(m[2]), prompt: m[3].trim() };
    });
    let size: { width: number; height: number } | undefined;
    if (imgs[0] && str(p.aspect) === 'auto') { const bm = await loadBitmap(imgs[0]); size = ltxSize(`${bm.width}:${bm.height}`, num(p.megapixels, 1)); }
    const seconds = num(p.seconds, 8);
    const aud = c.inputs('audio')[0], mot = c.inputs('video')[0];
    const audio = aud ? { file: await ensureInput(aud), startSec: num(p.audio_start, 0) } : undefined;
    const motion = mot ? { file: await ensureInput(mot), startSec: num(p.motion_start, 0), strength: num(p.motion_strength, 1) } : undefined;
    const graph = await buildLtxGraph({
      prompt: c.text('prompt'), seconds, aspect: str(p.aspect, '16:9'), megapixels: num(p.megapixels, 1), seed: withLegacySeed(c),
      steps: num(p.steps, 12), cfg: num(p.cfg, 1), sampler: str(p.sampler, 'euler_ancestral'), scheduler: str(p.scheduler, 'linear_quadratic'), stage2Sigmas: str(p.stage2, '0.85, 0.7250, 0.4219, 0.0'),
      loras: cardLoras(c), models: s.video, saveSubfolder: s.saveSubfolder, size,
      timeline: { texts: beats, images: files.map((file, i) => ({ file, startSec: i === files.length - 1 && p.last_at_end ? seconds : (times[i] ?? 0), end: i === files.length - 1 && !!p.last_at_end })), audio, motion },
    });
    const res = await runPrompt(graph, { onProgress: c.progress, signal: c.signal });
    const f = res.videos[0] ?? res.images[0]; if (!f) throw new Error('ComfyUI returned no video');
    return [assetFromFile(f, 'video', 'video')];
  },

  // ---------------- Video edit (LTX 2.5 refine) and stitch
  'video-refine': async (c) => {
    const p = c.p; const s = useSettings.getState();
    const v = need(c.inputs('video')[0], 'Video'); c.progress(2, 'uploading video…');
    const g = await buildRefineGraph({ file: await ensureInput(v), prompt: c.text('prompt'), negative: str(p.negative, 'bad anatomy, inconsistent look, low resolution,'), steps: num(p.steps, 4), denoise: num(p.denoise, 0.15), sampler: str(p.sampler, 'euler_ancestral'), scheduler: str(p.scheduler, 'simple'), seed: withLegacySeed(c), loras: cardLoras(c), models: s.video, saveSubfolder: s.saveSubfolder, stem: 'MMH3' });
    const res = await runPrompt(g.graph, { onProgress: c.progress, signal: c.signal });
    return [assetFromFile(outFile(res.raw, g.save), 'video', 'video')];
  },
  'video-stitch': async (c) => {
    const vids = c.inputs('videos'); if (vids.length < 2) throw new Error('Connect at least two videos to stitch');
    const s = useSettings.getState();
    const clips: { filename: string; subfolder: string }[] = [];
    for (let i = 0; i < vids.length; i++) { c.progress(Math.round((i / vids.length) * 40), `preparing clip ${i + 1}…`); clips.push(await asOutputClip(vids[i], c)); }
    c.progress(60, 'stitching…');
    // One-Take: every clip after the first starts with the tail of the one before it - trim exactly that overlap
    const ov = str(c.p.mode, 'concat') === 'onetake' ? ONE_TAKE_OVERLAP_SEC : num(c.p.overlap, 0);
    const st = await stitchClips(clips, `${s.saveSubfolder}/stitch`, ov > 0 ? ov : undefined);
    if (!st.ok || !st.filename) throw new Error(`stitch failed: ${st.error ?? 'unknown'}`);
    return [assetFromFile({ filename: st.filename, subfolder: st.subfolder ?? '', type: 'output' }, 'video', 'video')];
  },
  'video-audio': async (c) => {
    const v = need(c.inputs('video')[0], 'Video'); const a = need(c.inputs('audio')[0], 'Audio');
    const s = useSettings.getState();
    c.progress(10, 'preparing…');
    const clip = await asOutputClip(v, c);
    const audioFile = await ensureInput(a);
    c.progress(50, 'mixing…');
    const st = await stitchClips([clip], `${s.saveSubfolder}/withaudio`, undefined, { filename: audioFile, type: 'input', start: num(c.p.start, 0) });
    if (!st.ok || !st.filename) throw new Error(`could not add the audio: ${st.error ?? 'unknown'}`);
    return [assetFromFile({ filename: st.filename, subfolder: st.subfolder ?? '', type: 'output' }, 'video', 'video')];
  },

  // ---------------- ITDA analysis
  'scene-detect': async (c) => {
    const v = need(c.inputs('video')[0], 'Video'); c.progress(10, 'uploading…');
    const r = await sceneDetect(await itdaUpload(v), num(c.p.threshold, 0.3));
    if (!r.ok) throw new Error(r.error ?? 'scene detection failed');
    const secs = (r.frames ?? []).map((f) => +(f / 24).toFixed(2));
    return [textAsset(secs.length ? `cuts at (s): ${secs.join(', ')}\nframes: ${(r.frames ?? []).join(', ')}` : 'no cuts found')];
  },
  'beat-detect': async (c) => {
    const a = c.inputs('media')[0]; if (!a) throw new Error('Media is not connected'); c.progress(10, 'uploading…');
    const r = await beatDetect(await itdaUpload(a));
    if (!r.ok) throw new Error(r.error ?? 'beat detection failed');
    const secs = (r.frames ?? []).map((f) => +(f / 24).toFixed(2));
    return [textAsset(`BPM ${r.bpm ?? '?'}\nbeats at (s): ${secs.join(', ')}`)];
  },

  'video-bridge': async (c) => {
    const a = need(c.inputs('a')[0], 'Clip A (before)'); const b = need(c.inputs('b')[0], 'Clip B (after)');
    c.progress(10, 'uploading…'); const pa = await itdaUpload(a); const pb = await itdaUpload(b);
    c.progress(50, 'building the transition…');
    const r = await bridgeClip(pa, pb, str(c.p.mode, 'interpolate') as 'interpolate', num(c.p.frames, 8));
    if (!r.ok || !r.path) throw new Error(r.error ?? 'could not build the transition');
    return [{ id: uid(), type: 'video', url: itdaFileUrl(r.path), port: 'video' }];
  },

  // ---------------- Face Refine
  'face-refine': async (c) => {
    const p = c.p; const s = useSettings.getState();
    const v = need(c.inputs('video')[0], 'Video');
    c.progress(2, 'uploading video…');
    const file = await ensureInput(v);
    const refs: string[] = []; for (const a of c.inputs('image').slice(0, 9)) refs.push(await ensureInput(a));
    const cards = h3Cards(c);
    // several faces picked in one shot = refine them one after another, each pass on the previous result
    const picks = str(p.picks).split(',').map((x) => x.trim()).filter(Boolean);
    if (p.select === 'manual' && p.pick_mode === 'xy' && !parsePoint(p.picks)) throw new Error('Press "Pick faces" on the card and click the face first');
    const passes = p.select === 'manual' && p.pick_mode === 'chain' && picks.length > 1 ? picks : [str(p.picks)];
    const range = frRange(p);
    return inJobs(c, `face:${passes.length}`, async (jobs) => {
    const seed = jobs.seed === undefined ? withLegacySeed(c) : noteSeed(c, jobs.seed); jobs.keep(seed);
    const meta = { ...postMeta(v, seed), seed };
    let cur = file; let out: OutFile | undefined;
    for (let i = 0; i < passes.length; i++) {
      const g = await buildFaceRefineGraph({
        ...(i ? {} : range),   // later passes work on the already cut result
        file: cur, prompt: c.text('prompt'), refs, detector: str(p.detector, 'none'), fallback: str(p.fallback, 'none'), confidence: num(p.confidence, 0.35),
        select: str(p.select, 'largest_face'), confirmedPick: passes[i], point: p.pick_mode === 'xy' ? parsePoint(p.picks) : undefined, cutDetection: !!p.cuts, cutThreshold: num(p.cut_threshold, 3),
        identityTrack: p.identity !== false, identityThreshold: num(p.identity_threshold, 0.45), identityModel: str(p.identity_model, 'insightface'),
        cropFactor: num(p.crop_factor, 2.5), canvasMode: str(p.canvas_mode, 'auto_capped_768'), canvasW: num(p.canvas_w, 768), canvasH: num(p.canvas_h, 768), smooth: num(p.smooth, 21),
        denoise: num(p.denoise, 0.3),
        steps: num(p.steps, 8), sampler: str(p.sampler, 'euler'), scheduler: str(p.scheduler, 'simple'),
        paste: str(p.paste, 'face_only'), blend: num(p.blend, 1), undetected: str(p.undetected, 'fade_out'),
        opt: await h3Opt(cards, true), loras: cardLoras(c), models: s.video, seed: seed + i, saveSubfolder: s.saveSubfolder, stem: 'MMH3',
      });
      out = await jobs.run(i, g, { onProgress: (pct, l) => c.progress(Math.round((i + pct / 100) / passes.length * 100), `face ${i + 1}/${passes.length} ${l ?? ''}`), meta });
      if (i < passes.length - 1) cur = (await copyToInput(out)).filename;
    }
    if (range.skip || range.cap) {
      c.progress(99, 'joining with the source…');
      const r = await spliceBack(file, { filename: out!.filename, subfolder: out!.subfolder }, range.skip, range.cap).catch((e) => ({ ok: false, error: (e as Error).message, skipped: false, filename: '', subfolder: '' }));
      if (r.ok && r.filename) return [videoOf({ filename: r.filename, subfolder: r.subfolder ?? '', type: 'output' }, meta)];
      if (!r.ok) void notify(`${t('The refined part could not be joined back, so only that part is shown.')}\n${r.error ?? ''}`);
    }
    return [videoOf(out!, meta)];
    });
  },

  // ---------------- Character Sheet
  'character-sheet': (c) => inJobs(c, 'sheet', async (jobs) => {
    const p = c.p; const s = useSettings.getState();
    const refs: string[] = []; for (const a of need(c.inputs('image'), 'Character reference').slice(0, 9)) refs.push(await ensureInput(a));
    const frames = str(p.frames).split(/[,\s]+/).map(Number).filter((n) => Number.isFinite(n) && n >= 0);
    const seed = jobs.seed === undefined ? withLegacySeed(c) : noteSeed(c, jobs.seed); jobs.keep(seed);
    const v = await buildSheetVideoGraph({
      refs, refImageSize: str(p.ref_size, 'max'), prompt: c.text('prompt') || CHARSHEET_PROMPT, aspect: str(p.aspect, '3:4'), megapixels: num(p.megapixels, 0.9),
      firstPassMp: num(p.first_mp, 0.36), latentUpscale: !!p.latent_up, secondPassSteps: num(p.pass2, 3),
      deblur: str(p.deblur, 'none'), rtx: !!p.rtx, rtxSupersample: !!p.supersample, loras: cardLoras(c), seed,
      models: s.video, saveSubfolder: s.saveSubfolder, stem: 'MMH3',
    });
    const vf = await jobs.run(0, v, { onProgress: (pct, l) => c.progress(Math.round(pct * 0.85), l) });
    c.progress(88, 'assembling the sheet…');
    const inName = (await copyToInput(vf)).filename;
    const gg = await buildSheetGridGraph({ video: inName, ref: refs[0], frames: frames.length ? frames : CHARSHEET_DEFAULT_FRAMES, cellW: v.width, cellH: v.height, maxDim: num(p.max_dim, 2048), saveEach: !!p.save_frames, folder: s.saveSubfolder, stem: 'MMH3' });
    const sheet = await jobs.run(1, gg, { onProgress: (pct, l) => c.progress(88 + Math.round(pct * 0.12), l) });
    return [assetFromFile(sheet, 'image', 'image'), assetFromFile(vf, 'video', 'video')];
  }),
};
