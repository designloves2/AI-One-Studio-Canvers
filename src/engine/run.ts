import { rhPlus, rhRuns } from '../backend/comfy';
import { cardDown, engineDown, engineLocal, optionDown } from '../backend/installNeed';
import { backendOf, BACKEND_PARAM, GPU_PARAM, isH3Card, loadComfy } from '../backend/rh';
// Graph executor: walks the nodes upstream of a target and runs each one.
// Generators/LLMs run on the backend (ComfyUI + STUDIO_ONE); edit nodes run in the browser.
import type { H3Options } from '../backend/h3';
import { askConfirm, notify } from '../ui/dialog';
import { isCloud } from '../backend/cloud';
import { postJson } from '../backend/http';
import { resolveH3Models } from '../backend/h3';
import { t } from '../i18n';
import { anglePrompt, savedAngleLora } from '../backend/angle';
import { cardOff, engineOff, NA_TEXT } from '../backend/cloudLimits';
import { historyKeyOf, recordPrompt } from '../backend/promptHistory';
import type { Asset, GraphEdge, GraphNode, NodeDef, Primitive } from '../types';
import { byId, engineFor, paramsFor } from '../registry';
import { assetFromFile, clearPlan, ensureInput, fetchBlob, recoverPrompt, runPrompt, takeResume, uid, uploadToInput, writePlan } from '../backend/comfy';
import { buildEditGraph, igCheck, igEnhance, igState, isCaption } from '../backend/ideogram46';
import { buildT2IGraph } from '../ideogram46/graph.js';
import { markMachine } from '../backend/promptHistory';
import { putEnglish } from '../backend/translate';
import { useGraph } from '../store/graph';
import { buildImageGraph, type ImageJob, type ImageMode, type MossBox } from '../backend/imageGen';
import { FAMILIES, pickModels, type Family } from '../backend/studio';
import { runLlm } from '../backend/llm';
import { loadOptions, rhSeedvr2 } from '../backend/options';
import { getJson } from '../backend/http';
import { buildMusicGraph } from '../backend/music';
import { buildLtxGraph, ltxSize } from '../backend/ltx';
import { applyGrain } from '../backend/grain';
import { addImagePreview, previewFor, type PreviewCfg } from '../backend/preview';
import { buildH3Graph, h3Frames, pickChainFrame, copyToInput, clipLastFrame, stitchClips, ONE_TAKE_OVERLAP_FRAMES, ONE_TAKE_OVERLAP_SEC } from '../backend/h3';
import { parseWorkflow, setField, VIDEO_EXT } from '../backend/workflow';
import { useSettings } from '../store/settings';
import { textAsset, num, str, need, noteSeed } from './util';
import { EXTRA_RUNNERS, cardLoras, codecFor, h3Cards, h3Opt } from './more';
import { downstreamImages, enhanceWithImages } from '../backend/refEnhance';
import { styleOf, formatFor, NO_AESTHETIC } from '../backend/promptStyle';
import { cameraOnOf, cameraStateOf, withCamera } from '../backend/camera';
import { autoPromptH3, autoPromptLtx } from '../backend/autoPrompt';
import { deleteAsset, listAssets, registerAsset } from '../backend/assetlib';

const TEMP_MARK = 'canvers-temp';   // subcategory of the temporary library assets made for mixed image + asset references
import { applyOp, blendOp, canvasToAsset, channelOp, invertMask, loadBitmap, maskGrow, palette, videoFrame } from '../editing/ops';

export interface GraphLike { nodes: GraphNode[]; edges: GraphEdge[] }

export interface Hooks {
  start?(id: string): void;
  progress?(id: string, pct: number, label?: string): void;
  preview?(id: string, dataUrl: string): void;
  done?(id: string, assets: Asset[], mode: 'append' | 'replace'): void;
  error?(id: string, message: string): void;
}

export interface Ctx {
  node: GraphNode;
  def: NodeDef;
  p: Record<string, Primitive>;
  engineId?: string;
  inputs(handle: string): Asset[];
  text(handle: string): string;
  progress(pct: number, label?: string): void;
  preview(dataUrl: string): void;
  signal?: AbortSignal;
  /** the seed this run used (noteSeed) */
  usedSeed?: number;
}


const portOf = (def: NodeDef, a: Asset) => a.port ?? def.outputs[0]?.id;

function nodeAssets(node: GraphNode, handle: string, local: Map<string, Asset[]>): Asset | undefined {
  const def = byId.get(node.defId);
  if (!def) return undefined;
  const all = local.get(node.id) ?? node.results;
  const mine = all.filter((a) => portOf(def, a) === handle || def.outputs.length === 1);
  if (!mine.length) return undefined;
  return mine[Math.min(node.activeResult, mine.length - 1)] ?? mine[0];
}

export function upstream(g: GraphLike, targetId: string): GraphNode[] {
  const nodes = new Map(g.nodes.map((n) => [n.id, n]));
  const order: GraphNode[] = []; const seen = new Set<string>();
  const visit = (id: string, stack: Set<string>) => {
    if (seen.has(id)) return;
    if (stack.has(id)) throw new Error('The graph has a loop');
    stack.add(id);
    for (const e of g.edges) if (e.target === id) visit(e.source, stack);
    stack.delete(id); seen.add(id);
    const n = nodes.get(id); if (n) order.push(n);
  };
  visit(targetId, new Set());
  return order;
}

// edit-node results are cached by input identity + params so re-running a chain is instant
const editCache = new Map<string, { key: string; assets: Asset[] }>();

export async function executeGraph(g: GraphLike, targetId: string, hooks: Hooks, runSignal?: AbortSignal): Promise<void> {
  const signal = runSignal ?? new AbortController().signal;
  const local = new Map<string, Asset[]>();
  let failing = targetId;
  try {
    for (const node of upstream(g, targetId)) {
      if (signal?.aborted) throw new Error('cancelled');
      const def = byId.get(node.defId);
      if (!def) throw new Error(`Unknown node type ${node.defId}`);
      failing = node.id;
      const isTarget = node.id === targetId;
      const heavy = def.kind === 'generate' || def.kind === 'llm';

      if (heavy && !isTarget && node.results.length) { local.set(node.id, node.results); continue; }
      if (def.id === 'import' || def.id === 'import-audio' || def.id === 'import-video') { local.set(node.id, node.results); continue; }

      const inputs = (handle: string): Asset[] => {
        const out: Asset[] = [];
        for (const e of g.edges) {
          if (e.target !== node.id || e.targetHandle !== handle) continue;
          const src = g.nodes.find((n) => n.id === e.source); if (!src) continue;
          // a Video Stitch takes the clips picked on the video card (in the order picked); without a pick, only the shown clip
          if (node.defId === 'video-stitch' && src.pick?.length) {
            const all = local.get(src.id) ?? src.results;
            const list = src.pick.map((pid) => all.find((x) => x.id === pid)).filter((x): x is Asset => !!x);
            if (list.length) { out.push(...list); continue; }
          }
          const a = nodeAssets(src, e.sourceHandle, local); if (a) out.push(a);
        }
        return out;
      };
      const ctx: Ctx = {
        node, def, p: node.params, engineId: node.engineId, inputs, signal,
        text: (h) => inputs(h).map((a) => a.text ?? '').filter(Boolean).join(', '),
        progress: (pct, label) => hooks.progress?.(node.id, pct, label),
        preview: (u) => hooks.preview?.(node.id, u),
      };

      // cheap, deterministic nodes: reuse when nothing changed
      let cacheKey = '';
      if (def.kind === 'edit') {
        cacheKey = JSON.stringify([node.defId, node.params, def.inputs.map((i) => inputs(i.id).map((a) => a.id))]);
        const hit = editCache.get(node.id);
        if (hit && hit.key === cacheKey && node.results.length) { local.set(node.id, node.results); continue; }
      }

      if (cardOff(def.id) || engineOff(node.engineId)) throw new Error(t(NA_TEXT));
      // an item that runs on this computer while RunningHub is selected is not sent when this computer's ComfyUI is gone
      const onRhSide = backendOf(node.params[BACKEND_PARAM]) === 'rh';
      const usesLocal = () => cardDown(def.id, onRhSide) || engineDown(engineFor(def, node.engineId)?.id, onRhSide) || paramsFor(def, node.engineId).some((q) => (!q.when || q.when(node.params)) && optionDown(q.id, String(node.params[q.id] ?? q.default), onRhSide));
      if (usesLocal()) { await loadComfy(); if (usesLocal()) throw new Error(t('The local backend is not connected, so this was not run.')); }
      if (heavy || def.kind === 'edit') hooks.start?.(node.id);
      // in the server's cloud mode every graph already goes through the server
      if (def.kind === 'generate' && !isCloud() && backendOf(node.params[BACKEND_PARAM]) === 'rh' && !engineLocal(engineFor(def, node.engineId)?.id, true)) rhRuns.add(signal); else rhRuns.delete(signal);
      if (isH3Card(def.id, node.engineId) && node.params[GPU_PARAM] === 'plus' && backendOf(node.params[BACKEND_PARAM]) === 'rh') rhPlus.add(signal); else rhPlus.delete(signal);
      const assets = await RUNNERS[def.id]?.(ctx) ?? [];
      if (ctx.usedSeed !== undefined) for (const a of assets) if (a.type !== 'text' && a.meta?.seed === undefined) a.meta = { ...a.meta, seed: ctx.usedSeed };
      local.set(node.id, assets.length || def.kind === 'generate' ? assets : node.results);
      if (cacheKey) editCache.set(node.id, { key: cacheKey, assets });
      if (heavy || def.kind === 'edit' || def.kind === 'source') hooks.done?.(node.id, assets, heavy ? 'append' : 'replace');
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    hooks.error?.(failing, msg);
    throw err;
  }
}

// ------------------------------------------------------------------ runners
type Runner = (c: Ctx) => Promise<Asset[]>;


/** custom width x height (snapped to multiples of 16, 256..4096) */
function sizeCustom(w: number, h: number): { w: number; h: number } {
  const s = (v: number) => Math.max(256, Math.min(4096, Math.round(v / 16) * 16));
  return { w: s(w), h: s(h) };
}

function sizeFrom(aspect: string, mp: number): { w: number; h: number } {
  const [a, b] = aspect.split(':').map(Number);
  const r = a && b ? a / b : 1;
  const px = mp * 1_000_000;
  const round16 = (v: number) => Math.max(256, Math.round(v / 16) * 16);
  return { w: round16(Math.sqrt(px * r)), h: round16(Math.sqrt(px / r)) };
}

/**
 * Krea2EfficientEdit samples twice (whole picture, then the edited box): node web/one_node_krea2.js counts both passes as one run,
 * never paints the step-0 frame of a pass and keeps the whole picture while the second pass (only the box) runs.
 */
function twoPass(c: Ctx, steps: number) {
  const pass = () => { let last = 0, total = 0, done = 0; return (step: number, max: number) => { if (step <= last) done += total; last = step; total = max; return { at: done + step, of: Math.max(steps, done + max), second: done > 0 }; }; };
  const bar = pass(), frame = pass();
  return {
    onProgress: (pct: number, label?: string) => {
      const [v, m] = String(label ?? '').split('/').map(Number);
      if (!v || !m) return c.progress(pct, label);
      const p = bar(v, m); c.progress(Math.round((p.at / p.of) * 100), `${p.at}/${p.of}`);
    },
    onPreview: (url: string, step?: number, total?: number) => {
      if (total && !step) return;
      if (step && total) {
        const p = frame(step, total); c.progress(Math.round((p.at / p.of) * 100), `${p.at}/${p.of}`);   // the node's step bar follows the preview frames
        if (p.second) return;
      }
      c.preview?.(url);
    },
  };
}

async function runGraph(c: Ctx, graph: Record<string, unknown>, previewKey?: string): Promise<Asset[]> {
  const edit = Object.values(graph as Record<string, any>).find((n) => n?.class_type === 'Krea2EfficientEdit');
  const res = await runPrompt(graph, { signal: c.signal, previewKey, ...(edit ? twoPass(c, edit.inputs.steps) : { onProgress: c.progress, onPreview: c.preview }) });
  const files = [...res.images, ...res.videos];
  if (!files.length && !res.audios.length) throw new Error('ComfyUI finished but returned no image, video or audio');
  // SaveVideo reports mp4 files under `images`; sort by extension
  const audios = res.audios.map((f) => assetFromFile(f, 'audio', 'audio'));
  if (audios.length && !files.length) return audios;
  return [...audios, ...files.map((f) => (VIDEO_EXT.test(f.filename) ? assetFromFile(f, 'video', 'video') : assetFromFile(f, 'image', 'image')))];
}

const KD_CLOUD_MODEL = 'kandinsky_image_sr_2.0_int8_convrot.safetensors', KD_VAE = 'ae.safetensors';

/** node v1.92.0 UPSCALE tab (web/upscale/studio_upscale.js): the same graphs, save prefix, saved settings and error texts */
async function upscaleTab(c: Ctx, src: Asset): Promise<Asset[]> {
  const p = c.p; const method = c.engineId === 'vosr' || c.engineId === 'seedvr2' ? c.engineId : 'kandinsky';
  const si = c.inputs('seed_in')[0]; const sv = si ? num(si.text, 42) : num(p.seed, 42);
  const seed = noteSeed(c, sv < 0 ? Math.floor(Math.random() * 4294967295) : sv % 4294967295);
  let graph: (file: string) => Record<string, any>; let set: Record<string, unknown>;
  const save = { class_type: 'SaveImage', inputs: { images: ['UP:run', 0], filename_prefix: 'one_upscale/UP' } };
  const load = (file: string) => ({ class_type: 'LoadImage', inputs: { image: file } });
  if (method === 'kandinsky') {
    // node v1.93.0: ComfyUI-KandinskySR; on RunningHub nothing has to be installed here, the same file names exist there
    const rh = isCloud() || (!!c.signal && rhRuns.has(c.signal));
    const list = async (source: string) => (await loadOptions(source)).filter((x) => x !== 'none');
    let model = str(p.kd_model); if (!model.endsWith('.safetensors')) model = '';   // a value saved by the earlier node (a bundle folder) is not a model file
    if (!model) { const l = await list('kdmodels'); model = l.length === 1 ? l[0] : rh ? KD_CLOUD_MODEL : ''; }
    let vae = str(p.kd_vae); if (!vae || vae === 'none') vae = rh || (await list('kdvaes')).includes(KD_VAE) ? KD_VAE : '';
    if (!model) throw new Error('Kandinsky 모델 파일을 선택하세요 (models/diffusion_models/kandinsky-sr).');
    if (!vae) throw new Error('Kandinsky VAE(ae.safetensors)를 선택하세요.');
    set = { kdModel: model, kdVae: vae, kdScale: str(p.kd_scale) === 'x4' ? 'x4' : 'x2', kdCreativity: num(p.kd_creativity, 4) };
    graph = (file) => ({
      'UP:load': load(file),
      'UP:model': { class_type: 'KandinskyImageSRLoader', inputs: { model } },
      'UP:vae': { class_type: 'VAELoader', inputs: { vae_name: vae } },
      'UP:run': { class_type: 'KandinskyImageSRUpscale', inputs: { model: ['UP:model', 0], vae: ['UP:vae', 0], image: ['UP:load', 0], scale: set.kdScale === 'x4' ? '4x' : '2x', creativity: set.kdCreativity, tile_batch_size: 1, kernels: 'fast' } },
      'UP:save': save,
    });
  } else if (method === 'vosr') {
    set = { vosrModel: str(p.vosr_model, 'VOSR2'), vosrDtype: str(p.vosr_dtype, 'default'), vosrScale: Math.max(1, Math.round(num(p.vosr_scale, 4))), vosrColorAlignment: str(p.vosr_color, 'wavelet'), vosrTileSize: num(p.vosr_tile, 512), vosrTileOverlap: num(p.vosr_overlap, 32), vosrVaeTileSize: num(p.vosr_vae_tile, 1024), vosrVaeTileOverlap: num(p.vosr_vae_overlap, 32), seed };
    graph = (file) => ({
      'UP:vosrModel': { class_type: 'VOSR2ModelLoader', inputs: { model: set.vosrModel, dtype: set.vosrDtype } },
      'UP:load': load(file),
      'UP:run': { class_type: 'VOSR2Upscale', inputs: { model: ['UP:vosrModel', 0], image: ['UP:load', 0], upscale: set.vosrScale, seed, color_alignment: set.vosrColorAlignment, tile_size: set.vosrTileSize, tile_overlap: set.vosrTileOverlap, vae_tile_size: set.vosrVaeTileSize, vae_tile_overlap: set.vosrVaeTileOverlap } },
      'UP:save': save,
    });
  } else {
    if (!str(p.sv_dit) || p.sv_dit === 'none') throw new Error('SeedVR2 DiT 모델을 선택하세요.');
    if (!str(p.sv_vae) || p.sv_vae === 'none') throw new Error('SeedVR2 VAE 모델을 선택하세요.');
    if (isCloud() || (c.signal && rhRuns.has(c.signal))) {   // RunningHub's loaders refuse some names the library search shows
      const ok = await rhSeedvr2();
      const bad = ok ? [str(p.sv_dit), str(p.sv_vae)].filter((n) => !ok.dit.includes(n) && !ok.vae.includes(n)) : [];
      if (bad.length) throw new Error(`RunningHub에 없는 모델입니다: ${bad.join(', ')}. 카드에서 RunningHub가 받는 SeedVR2 모델을 골라 주세요.`);
    }
    const off = str(p.sv_offload, 'cpu');
    set = { upscaleDitModel: str(p.sv_dit), upscaleVaeModel: str(p.sv_vae), upscaleResolution: num(p.sv_res, 2048), upscaleMaxResolution: num(p.sv_max, 4096), upscaleBatchSize: num(p.sv_batch, 1), upscaleBlocksToSwap: num(p.sv_swap, 0), upscaleAttentionMode: str(p.sv_attn, 'sdpa'), upscaleColorCorrection: str(p.sv_color, 'lab'), upscaleOffloadDevice: off, upscaleInputNoiseScale: num(p.sv_in_noise, 0), upscaleLatentNoiseScale: num(p.sv_lat_noise, 0), seed };
    graph = (file) => ({
      'UP:dit': { class_type: 'SeedVR2LoadDiTModel', inputs: { model: set.upscaleDitModel, device: 'cuda:0', blocks_to_swap: set.upscaleBlocksToSwap, swap_io_components: false, offload_device: off, cache_model: true, attention_mode: set.upscaleAttentionMode } },
      'UP:vae': { class_type: 'SeedVR2LoadVAEModel', inputs: { model: set.upscaleVaeModel, device: 'cuda:0', encode_tiled: true, encode_tile_size: 1024, encode_tile_overlap: 128, decode_tiled: true, decode_tile_size: 1024, decode_tile_overlap: 128, tile_debug: 'false', offload_device: off, cache_model: false } },
      'UP:load': load(file),
      'UP:run': { class_type: 'SeedVR2VideoUpscaler', inputs: { image: ['UP:load', 0], dit: ['UP:dit', 0], vae: ['UP:vae', 0], seed, resolution: set.upscaleResolution, max_resolution: set.upscaleMaxResolution, batch_size: set.upscaleBatchSize, uniform_batch_size: false, color_correction: set.upscaleColorCorrection, temporal_overlap: 0, prepend_frames: 0, input_noise_scale: set.upscaleInputNoiseScale, latent_noise_scale: set.upscaleLatentNoiseScale, offload_device: off, enable_debug: false } },
      'UP:save': save,
    });
  }
  const file = await ensureInput(src); const t0 = Date.now();
  const ugraph = graph(file); await applyGrain(ugraph, p, c.signal);
  const assets = await runGraph(c, ugraph);
  const seconds = Math.round((Date.now() - t0) / 1000);
  const size = (url: string) => new Promise<[number, number]>((res) => { const i = new Image(); i.onload = () => res([i.naturalWidth, i.naturalHeight]); i.onerror = () => res([0, 0]); i.src = url; });
  for (const a of assets) {
    if (!a.file) continue;
    const [[w, h], [sw, sh]] = await Promise.all([size(a.url), size(src.url)]);
    const meta = { mode: 'upscale', method, upscaleImage: file, sourceWidth: sw, sourceHeight: sh, width: w, height: h, seconds, date: new Date().toISOString(), ...set };
    a.meta = { ...meta, sourceUrl: src.url };   // the card compares each method's own result with this source
    await postJson('/upscale_one/save_meta', { filename: a.file.filename, subfolder: a.file.subfolder || '', meta }).catch(() => {});
  }
  return assets;
}

/** Ideogram 4.6 (node one_node_ideogram46.js Generate): Auto Prompt writes first and its JSON stays in the prompt box; on RunningHub it runs inside the graph. */
async function ideogramRun(c: Ctx, mode: 't2i' | 'edit'): Promise<Asset[]> {
  const p = c.p;
  const seedIn = c.inputs('seed_in')[0];
  const seedParam = seedIn ? num(seedIn.text, -1) : num(p.seed, -1);
  const seed = noteSeed(c, seedParam < 0 ? Math.floor(Math.random() * 1e15) : seedParam);
  const imgs = c.inputs('image');
  if (mode === 'edit' && !imgs.length) throw new Error('No source image uploaded for EDIT.');
  const files: string[] = [];
  if (mode === 'edit') for (const a of imgs.slice(0, 4)) files.push(await ensureInput(a));
  const loras = [...[1, 2, 3].map((n) => ({ name: str(p[`ig_lora${n}`], 'none'), strength: num(p[`ig_lora${n}_strength`], 1) })), ...cardLoras(c)];
  const own = String(c.text('prompt') || c.text('text') || (c.inputs('prompt').length ? '' : p.ig_prompt ?? '')).trim();
  const boxed = mode === 't2i' && !!p.ig_layout && String(p.ig_boxes || '[]') !== '[]';
  if (own && !isCaption(own)) void recordPrompt('ideogram46', own, mode);
  const cam = await withCamera(c.inputs('prompt'), c.text('prompt'), own, mode === 'edit');
  let prompt = cam.prompt;
  const rh = isCloud() || backendOf(p[BACKEND_PARAM]) === 'rh';
  if (p.auto_prompt && !boxed && prompt && !isCaption(prompt) && !rh) {
    c.progress(1, 'Writing prompt…');
    prompt = await igEnhance({ mode, params: p, text: prompt, images: imgs, signal: c.signal });
    void markMachine('ideogram46', prompt);
    // the JSON stays in the prompt card's box when that box is exactly what was written from
    const { nodes, edges } = useGraph.getState();
    const edge = edges.find((e) => e.target === c.node.id && e.targetHandle === 'prompt');
    const src = edge && nodes.find((n) => n.id === edge.source && n.defId === 'prompt');
    if (src && String(src.params.text ?? '').trim() === c.text('prompt').trim()) putEnglish(src.id, 'text', prompt);
  }
  const state = await igState(mode, p, prompt, files, loras, seed);
  let graph: Record<string, any> = {};
  igCheck(() => { graph = mode === 'edit' ? buildEditGraph(state) : buildT2IGraph(state); });
  await applyGrain(graph, p, c.signal);
  const out = await runGraph(c, graph, rh ? undefined : await addImagePreview(graph, c.node.id));
  for (const a of out) {
    if (!a.file) continue;
    const meta = { ...state, mode, ...(cam.record || {}) };
    await postJson('/ideogram46_one/save_meta', { filename: a.file.filename, subfolder: a.file.subfolder || '', meta }).catch(() => {});
    if (cam.record) a.meta = { ...a.meta, ...cam.record };
  }
  return out;
}

function imageRunner(mode: (c: Ctx) => ImageMode): Runner {
  return async (c) => {
    const eng = engineFor(c.def, c.engineId)!;
    const family = eng.family as Family;
    const m = mode(c);
    const p = c.p;
    const isAngle = c.def.id === 'camera-angle';
    if (isAngle && !c.inputs('image').length) throw new Error('No source image uploaded for ANGLE.');
    // Qwen Image 2.1 without a LoRA on the card uses the one saved in One Studio's settings
    let angleLora = { name: str(p.angle_lora, 'none'), strength: num(p.angle_strength, 1) };
    if (isAngle && family === 'qwen21' && angleLora.name === 'none') { const l = await savedAngleLora(); if (l) angleLora = { name: l.name, strength: angleLora.strength === 1 ? l.strength : angleLora.strength }; }
    if (isAngle && family === 'qwen21' && angleLora.name === 'none') throw new Error(t('Select the Camera Angle LoRA on the card (Angle LoRA).'));
    if (family === 'ideogram46') return ideogramRun(c, c.def.id === 'image-edit' ? 'edit' : 't2i');
    const settings = useSettings.getState();
    const seedIn = c.inputs('seed_in')[0];
    const seedParam = seedIn ? num(seedIn.text, -1) : num(p.seed, -1);
    const seed = m === 'removebg' ? 0 : noteSeed(c, seedParam < 0 ? Math.floor(Math.random() * 2 ** 40) : seedParam);

    const imgs = m === 'regionedit' ? [...c.inputs('image'), ...c.inputs('image_b')] : c.inputs('image');
    const refs = m === 'faceswap' ? [...imgs, ...c.inputs('face')] : imgs;
    const inputFiles: string[] = [];
    for (const a of refs.slice(0, 10)) inputFiles.push(await ensureInput(a));
    const maskA = c.inputs('mask')[0];
    const maskFile = maskA ? await ensureInput(maskA) : undefined;

    let { w, h } = typeof p.aspect === 'string' && (m === 't2i' || m === 'r2i' || m === 'krea2control' || m === 'identity' || m === 'animactrl')
      ? (p.size_mode === 'wh' ? sizeCustom(num(p.width, 1024), num(p.height, 1024)) : sizeFrom(String(p.aspect), num(p.megapixels, 1))) : { w: 0, h: 0 };
    // node EDIT tab: the output is the source's own size (≤2MP, multiple of 8); one side typed = the other follows the source ratio
    if (m === 'regionedit' && imgs[0]) {
      const bm = await loadBitmap(imgs[0]); const k = Math.min(1, Math.sqrt((2 * 1024 * 1024) / (bm.width * bm.height)));
      const snap8 = (v: number) => Math.max(8, Math.round(v / 8) * 8);
      const ew = num(p.ed_width, 0), eh = num(p.ed_height, 0);
      w = snap8(ew || (eh ? eh * bm.width / bm.height : bm.width * k)); h = snap8(eh || (ew ? ew * bm.height / bm.width : bm.height * k));
    }
    // Moss I2I / inpaint work at the source's own size (multiple of 16)
    if (family === 'moss' && (m === 'i2i' || m === 'inpaint' || m === 'mossdepth') && imgs[0]) { const bm = await loadBitmap(imgs[0]); ({ w, h } = sizeCustom(bm.width, bm.height)); }
    // Moss R2I: the boxes were drawn on the card's own canvas; scale them to the size that is rendered
    let mossBoxes: MossBox[] = [];
    let mossChars = '';
    if (m === 'r2i') {
      const card = c.inputs('layout').map((a) => { try { return JSON.parse(a.text ?? ''); } catch { return null; } }).find((j) => j?.kind === 'mossboxes');
      if (!card) throw new Error('Wire a Moss Boxes card into this card (R2I)');
      let raw: MossBox[] = []; try { raw = JSON.parse(String(card.boxes || '[]')); } catch { throw new Error('Moss Boxes card: the boxes JSON is not valid'); }
      const sx = w / Math.max(16, num(card.width, 1024)), sy = h / Math.max(16, num(card.height, 1024));
      mossBoxes = raw.map((b) => ({ ...b, x: Math.round(b.x * sx), y: Math.round(b.y * sy), width: Math.round(b.width * sx), height: Math.round(b.height * sy) }));
      mossChars = String(card.characters ?? '');
    }
    const tm = settings.models[family];
    const turbo = p.turbo_mode && tm?.turboLora && tm.turboLora !== 'none' ? [{ name: tm.turboLora, strength: tm.turboStrength ?? 1 }] : [];
    const lora = (n: string, s: string) => ({ name: str(p[n], 'none'), strength: num(p[s], 1) });

    const job: ImageJob = {
      family, mode: m,
      prompt: [c.text('prompt') || c.text('text')].filter(Boolean).join(', '),
      negative: str(p.negative),
      width: w, height: h,
      steps: num(p.steps, 8), cfg: num(p.cfg, 1), sampler: str(p.sampler, 'euler'), scheduler: str(p.scheduler, 'simple'),
      seed, denoise: num(p.denoise, 1), batch: Math.max(1, num(p.batch, 1)),
      images: inputFiles, mask: maskFile,
      pad: { left: num(p.left), top: num(p.top), right: num(p.right), bottom: num(p.bottom) },
      loras: m === 'faceswap' ? [lora('lora1', 'lora1_strength')] : [...(isAngle ? [angleLora] : []), ...turbo, lora('lora1', 'lora1_strength'), lora('lora2', 'lora2_strength'), ...cardLoras(c)],
      models: settings.models[family], saveSubfolder: settings.saveSubfolder,
      bgModel: str(p.bg_model),
      control: { preprocessor: str(p.cn_pre, 'DepthAnythingPreprocessor'), resolution: num(p.cn_res, 1024), strength: num(p.cn_strength, 1), patch: str(p.cn_patch, 'none') },
      kcontrol: { type: str(p.kc_type, 'depth') as 'depth', lora: str(p.kc_lora, 'none'), strength: num(p.kc_strength, 1), resolution: num(p.kc_res, 512), depthCkpt: '', cannyLow: num(p.canny_low, 100), cannyHigh: num(p.canny_high, 200) },
      identity: { lora: str(p.id_lora, 'none'), strength: num(p.id_strength, 1), fit: str(p.id_fit, 'fit'), refBoost: num(p.id_boost, 1), groundingPx: num(p.id_ground, 768), width: w || 1024, height: h || 1024 },
      redit: { lora: str(p.id_lora, 'none'), strength: num(p.id_strength, 1), refBoost: num(p.ed_boost, 4), groundingPx: num(p.ed_ground, 768), region: str(p.ed_region, 'crop'), cropAfter: num(p.ed_crop_after, 0.25), maxCrop: num(p.ed_max_crop, 0.7), width: w || 1024, height: h || 1024 },
      anima: { type: str(p.an_type, 'anycontrol') as 'anycontrol', patch: str(p.an_patch, 'none'), strength: num(p.an_strength, 1), start: num(p.an_start, 0), end: num(p.an_end, 1), depthCkpt: '', resolution: num(p.an_res, 512) },
      face: { detector: str(p.fr_detector, 'none'), threshold: num(p.fr_threshold, 0.5), dilation: num(p.fr_dilation, 4), context: num(p.fr_context, 1.8), size: num(p.fr_size, 1024) },
      moss: { slg: !!p.slg, boxes: mossBoxes, characters: mossChars },
    };
    if (m === 'mossdepth' || m === 'mossedit') {
      const ed = m === 'mossedit';
      const loraOf = async (v: Parameters<typeof str>[0], re: RegExp) => { const s = str(v, 'none'); if (s !== 'none') return s; return (await loadOptions('loras:moss')).find((x) => re.test(x)) ?? 'none'; };
      const mogeOf = async () => { const s = str(p.md_moge, 'none'); if (s !== 'none' || ed) return s; const l = (await loadOptions('moge')).filter((x) => x !== 'none'); return l.find((x) => /vitg/i.test(x)) ?? l[0] ?? 'none'; };
      job.mossx = {
        lora: ed ? await loraOf(p.me_lora, /moss_image_edit_lora/i) : await loraOf(p.md_lora, /color_depth_control/i),
        loraStrength: num(ed ? p.me_lora_strength : p.md_lora_strength, 1),
        moge: await mogeOf(), output: str(p.md_output, 'mask'), strength: num(p.md_strength, 1), start: num(p.md_start, 0), end: num(p.md_end, 0.6),
        editFormat: str(p.me_format, 'Moss-Image-Edit'), imageStrength: num(p.me_img_strength, 1), mp: num(p.me_mp, 1),
      };
    }
    if ((m === 't2i' || m === 'edit' || m === 'mossdepth' || m === 'mossedit' || m === 'i2i' || m === 'inpaint' || m === 'outpaint') && !job.prompt && !isAngle && m !== 'outpaint') throw new Error('Prompt is empty');
    if (job.prompt && m !== 'outpaint' && m !== 'removebg') void recordPrompt(historyKeyOf(c.def.id, c.engineId), c.text('prompt'), m);   // what the user typed, before the model changes it
    if (p.auto_enhance && job.prompt && m !== 'outpaint' && m !== 'removebg') {
      c.progress(1, 'enhancing prompt…');
      // sentences wrapped in <d>..</d> are dialogue in its original language: they must stay exactly as they are, never translated
      const style = { ...formatFor(c.def.id, c.engineId), aesthetic: NO_AESTHETIC, extra_instructions: 'Dialogue: sentences wrapped in <d> </d> are spoken lines in their original language (a Korean line stays Korean, a Japanese line stays Japanese). Use the text inside <d> </d> exactly as it is - never translate, never rewrite, never remove the <d> </d> markers.' };
      job.prompt = (await runLlm({ system: '', prompt: job.prompt, style, where: 'bottom' })) || job.prompt;
    }
    let camera: Record<string, unknown> | undefined;
    if (isAngle) job.prompt = [anglePrompt(p, family), job.prompt].filter(Boolean).join(', ');   // the user's own text goes after the camera sentence; no Camera Prompt here
    else if (m !== 'removebg' && m !== 'faceswap') {
      const cam = await withCamera(c.inputs('prompt'), c.text('prompt'), job.prompt, inputFiles.length > 0);
      job.prompt = cam.prompt; camera = cam.record;
    }
    const built = await buildImageGraph(job);
    c.progress(2, built.hint);
    const onRh = isCloud() || backendOf(p[BACKEND_PARAM]) === 'rh' || (!!c.signal && rhRuns.has(c.signal));
    await applyGrain(built.graph, p, c.signal);
    const out = await runGraph(c, built.graph, onRh ? undefined : await addImagePreview(built.graph, c.node.id));
    return camera ? out.map((a) => ({ ...a, meta: { ...a.meta, ...camera } })) : out;
  };
}

/** The Model Preview card wired into this video card (if any): see previewFor. */
const previewOf = (c: Ctx, tiny: 'taeh3' | 'taeltx2_3') => previewFor(c.node.id, tiny);

/** Auto Prompt: the written prompt goes back into the Prompt card wired to this card (when there is one). */
async function putIntoPromptCard(c: Ctx, text: string) {
  try {
    const { useGraph } = await import('../store/graph');
    const g = useGraph.getState();
    const e = g.edges.find((x) => x.target === c.node.id && x.targetHandle === 'prompt');
    const src = g.nodes.find((n) => n.id === e?.source);
    if (src?.defId === 'prompt') g.setParam(src.id, 'text', text);
  } catch { /* headless: nothing to update */ }
}

async function autoWrite(c: Ctx, write: () => Promise<string>, current: string): Promise<string> {
  c.progress(1, 'writing the prompt…');
  let out: string;
  try { out = await write(); } catch (e) { throw new Error(`Auto Prompt failed: ${e instanceof Error ? e.message : String(e)}`); }
  if (out && out !== current) await putIntoPromptCard(c, out);
  return out || current;
}

const textOnlySystem = (c: Ctx) => str(c.p.system);

export function enhanceInstruction(purpose: string, style: string, english = true): string {
  const forVideo = purpose === 'Video';
  return [
    `You rewrite a short idea into a richer text-to-${forVideo ? 'video' : 'image'} prompt.`,
    '- Output ONLY the rewritten prompt: no preamble, no quotes, no markdown.',
    '- Keep the user\'s subject and intent; add concrete detail (composition, light, materials, mood, lens, style).',
    forVideo ? '- Describe motion and camera movement across time.' : '',
    english ? '- Always write the result in English, even if the input is another language.' : '',
    style ? `- Guidelines: ${style}` : '',
  ].filter(Boolean).join('\n');
}

const TASKS: Record<string, string> = {
  'Plain description': 'Describe the image plainly and accurately in a few sentences.',
  'Generation prompt': 'Write a detailed text-to-image prompt that would recreate this image.',
  'Booru-style tags': 'List comma-separated booru-style tags for this image.',
  'Pose & anatomy': 'Describe the pose, body position and anatomy of the subject in detail.',
};

const parseCard = (a: Asset | undefined): any => { try { return a?.text ? JSON.parse(a.text) : null; } catch { return null; } };

/** Reference clips accept either Asset Library assets or image files, never both at once. To mix them (image 1, asset, asset, image 2 ...) the plain images are registered as temporary library assets for the run, in the order of the chips, and removed afterwards. */
async function runH3(c: Ctx): Promise<Asset[]> {
  const temp: number[] = [];
  try { return await runH3Core(c, temp); }
  finally { clearPlan(c.node.id); for (const id of temp) { try { await deleteAsset(id); } catch { /* the temporary asset stays in the library */ } } }
}

/** cloud video costs points, and no model is used that the user has not seen: show both and start only on "OK" */
async function confirmCloudH3(saved: Record<string, string>, clips: number, seconds: number, cardSteps: number, opt: H3Options, ref: boolean, note: string): Promise<void> {
  const m = await resolveH3Models(saved, ref ? 'reference' : 'firstlast');
  if (!m.unet || !m.clip || !m.vaeVideo || !m.vaeAudio) throw new Error(t('Choose the models first: Settings → Video models → MiniMax H3.'));
  const turbo = opt.turbo !== 'none' && !!opt.turboLora && opt.turboLora !== 'none';
  const steps = turbo && opt.hires ? '7+1' : turbo ? Math.max(1, Math.round(opt.turboSteps)) : cardSteps;
  const rows = [m.unet, m.clip, m.vaeVideo, m.vaeAudio, ...(turbo ? [`${opt.turboLora}  (turbo)`] : [])];
  const text = [
    ...(note ? [note] : []),
    t('Make this video on RunningHub? It costs points, and video costs far more than an image.'),
    ...(turbo ? [t('Turbo steps: 8 for an 8-step LoRA, 4 for the 4-step LoRA, 7 for pika.')] : [t('Without a turbo LoRA it runs the full steps and costs the most.')]),
    `${t('Clips')} ${clips} · ${(h3Frames(seconds) / 24).toFixed(1)} s · ${t('Steps')} ${steps}`,
    `${t('Models used')}:`, ...rows,
  ].join('\n');
  if (!(await askConfirm(text))) throw new Error('cancelled');
}

/** "Upscaling — tile n/N · ETA" of the TJ Tiled step (node one_node_minimax_h3.js); text() is empty outside that step */
function tileProgress(total: number) {
  let done = 0, mark = Date.now(), on = false;
  const durs: number[] = [];
  const mmss = (ms: number) => { const s = Math.round(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const text = (): string | undefined => {
    if (!on) return undefined;
    let out = `Upscaling — tile ${Math.min(done + 1, total)}/${total}`;
    if (durs.length && done < total) out += ` · ETA ~${mmss(Math.max(0, durs.reduce((a, b) => a + b, 0) / durs.length * (total - done) - (Date.now() - mark)))}`;
    return out;
  };
  return {
    text,
    step(value: number, max: number, node: string, show: (s: string) => void) {
      if (node === 'hrTiled') { on = true; if (max === 1 && value >= 1) { durs.push(Date.now() - mark); mark = Date.now(); done++; } show(text()!); }
      else if (node === 'samp') { on = value >= max && max > 0; if (on) { mark = Date.now(); show(text()!); } }   // stage 1 is done: show tile 1/N while the upscale starts
      else on = false;
    },
  };
}

async function runH3Core(c: Ctx, temp: number[]): Promise<Asset[]> {
  const p = c.p;
  const resume = takeResume(c.node.id) as Record<string, any> | undefined;   // set when the page was reloaded in the middle of this run
  const assetCard = parseCard(c.inputs('assets')[0]);
  let assetRef = assetCard?.kind === 'assetlib' ? { project: assetCard.project as string | undefined, ids: (assetCard.ids ?? []) as string[] } : undefined;
  const ref = c.engineId === 'h3-ref' || !!assetRef;
  const si = c.inputs('seed_in')[0]; const sv = si ? num(si.text, -1) : num(p.seed, -1);
  const seed0 = noteSeed(c, typeof resume?.seed0 === 'number' ? resume.seed0 : sv < 0 ? Math.floor(Math.random() * 2 ** 40) : sv);
  const settings = useSettings.getState();
  let imgs = c.inputs('image'); const lastA = c.inputs('last')[0];
  const tempImages: Record<string, Asset> = {};   // temporary library id -> the plain image it stands for (described for the prompt writer)
  const libOf = (a: Asset) => (a.meta as { assetId?: number } | undefined)?.assetId;
  if (ref && imgs.some((a) => libOf(a) === undefined) && (imgs.some((a) => libOf(a) !== undefined) || assetRef)) {
    if (assetRef?.project) throw new Error('A library project cannot be mixed with image cards: pick the assets one by one, or remove the image cards');
    // temporary assets left by an earlier run that was cut short (page reload) are removed first
    for (const old of (await listAssets()).filter((x) => x.subcategory === TEMP_MARK)) { try { await deleteAsset(old.id); } catch { /* stays */ } }
    const ids: string[] = []; let k = 0;
    // a library card hands over only its shown image through the port: take every picked asset of it, in the order of the connections
    const { useGraph } = await import('../store/graph');
    const gs = useGraph.getState();
    const plainLeft = imgs.filter((a) => libOf(a) === undefined);
    const order: ({ lib: string[] } | { plain: Asset })[] = [];
    for (const e of gs.edges.filter((x) => x.target === c.node.id && x.targetHandle === 'image')) {
      const src = gs.nodes.find((n) => n.id === e.source);
      if (src?.defId === 'asset-library') order.push({ lib: String(src.params.ids ?? '').split(/[,\s]+/).filter(Boolean) });
      else { const a = plainLeft.shift(); if (a) order.push({ plain: a }); }
    }
    for (const item of order) {
      if ('lib' in item) { ids.push(...item.lib); continue; }
      const a = item.plain;
      k++;
      const blob = await fetchBlob(a);
      const reg = await registerAsset(new File([blob], `image${k}.png`, { type: blob.type || 'image/png' }), 'etc', `image${k}`, TEMP_MARK);   // named image1, image2 ... so @image1 works in the prompt
      temp.push(reg.id); tempImages[String(reg.id)] = a; ids.push(String(reg.id));
    }
    ids.push(...(assetRef?.ids ?? []));
    if (ids.length > 9) throw new Error('At most 9 references (images + library assets) fit in one reference clip');
    assetRef = { project: undefined, ids }; imgs = [];
  }
  let promptSrc = resume ? String(resume.promptSrc) : c.text('prompt');
  if (!resume) void recordPrompt('minimax_h3_video', promptSrc, ref ? 'Reference' : 'Video');   // the user's own text, before Auto Prompt
  if (p.auto_prompt && !resume) promptSrc = await autoWrite(c, () => autoPromptH3({ prompt: promptSrc, seconds: num(p.seconds, 8), mode: ref ? 'reference' : (imgs[0] || lastA) ? 'firstlast' : 't2v', images: ref ? imgs : [imgs[0], lastA].filter((x): x is Asset => !!x), assetRef, tempImages, warn: (m) => c.progress(2, m), oneTake: !ref && str(p.continuity, 'lastframe') === 'onetake' && !(isCloud() || (!!c.signal && rhRuns.has(c.signal))), clips: promptSrc.split(/\n\s*-{3,}\s*\n/).filter((x) => x.trim()).length }), promptSrc);
  const prompts = promptSrc.split(/\n\s*-{3,}\s*\n/).map((x) => x.trim()).filter(Boolean);
  if (!prompts.length) throw new Error('Prompt is empty');
  const cards = h3Cards(c);
  // RunningHub: options it cannot take are left out of this run (the cards keep their values)
  const onRh = isCloud() || (!!c.signal && rhRuns.has(c.signal));
  const left: string[] = [];
  if (onRh) {
    if (cards.lock) { cards.lock = undefined; left.push('Audio lock'); }
    if (cards.refmod) { cards.refmod = undefined; left.push('RefMod'); }
    if (cards.cont?.mode === 'latent') { cards.cont = { ...cards.cont, mode: 'lastframe' }; left.push('One-Take'); }
  }
  // auto = the first picture's own ratio; the graph builder makes the size(s) from it (Split Sigma: start and final size from the same ratio)
  let aspect = str(p.aspect, '16:9');
  if (aspect === 'auto') { aspect = '16:9'; if (imgs[0]) { const bm = await loadBitmap(imgs[0]); aspect = `${bm.width}:${bm.height}`; } }
  const refFiles: string[] = []; if (ref) for (const a of imgs.slice(0, 9)) refFiles.push(await ensureInput(a));
  let first = !ref && imgs[0] ? await ensureInput(imgs[0]) : undefined;
  const lastFile = !ref && lastA ? await ensureInput(lastA) : undefined;
  const lockFile: string | undefined = cards.lock?.file;
  // "Continuity between clips" card: carry on from the previous Video Generate card (a reference clip has no first frame, so only the latent route applies)
  const cont = ref && cards.cont?.mode !== 'latent' ? undefined : cards.cont;
  // when this card's Video output feeds a Continuity card set to Latent, the latent of its last clip is saved automatically (= One-Take)
  const { useGraph: ug } = await import('../store/graph');
  const gs0 = ug.getState();
  const feedsLatent = !onRh && gs0.edges.some((e) => e.source === c.node.id && e.sourceHandle === 'video' && gs0.nodes.some((n) => n.id === e.target && n.defId === 'clip-continuity' && n.params.mode === 'latent'));
  const chosen = cont ? (cont.mode === 'latent' ? 'onetake' : 'lastframe') : str(p.continuity, 'lastframe');
  const kept = onRh && chosen === 'onetake' ? 'lastframe' : chosen;
  if (kept !== chosen && prompts.length > 1) left.push('One-Take');
  const continuity: string = feedsLatent ? 'onetake' : ref && kept === 'lastframe' ? 'none' : kept;
  let prevCheckpoint: string | undefined;
  if (cont?.mode === 'latent') { if (!cont.checkpoint) throw new Error('Continuity (latent): the previous card has no saved latent. Run it first in this session, or pick "Last frame"'); prevCheckpoint = cont.checkpoint; }
  else if (cont) { const lf = await clipLastFrame(cont.filename, cont.subfolder); if (!lf.ok || !lf.filename) throw new Error(`Continuity: could not take the last frame (${lf.error ?? 'unknown'})`); first = lf.filename; }
  const startAt = resume ? Number(resume.startAt ?? 0) : prevCheckpoint ? 1 : 0;
  if (resume) { if (resume.first) first = String(resume.first); prevCheckpoint = resume.prevCheckpoint ? String(resume.prevCheckpoint) : undefined; }
  const lora = (n: string, s2: string) => ({ name: str(p[n], 'none'), strength: num(p[s2], 1) });
  const seconds = num(p.seconds, 8);
  const runId = resume ? String(resume.runId) : uid('ot').slice(0, 10);
  const opt = await h3Opt(cards, ref);
  if (c.engineId === 'h3-ref' && !onRh) opt.codec = await codecFor(p, cards.turbo);   // CodecOPSD: local only, left out on RunningHub without a notice
  if (onRh) {
    if (opt.hires && opt.hiresUpscaler === 'tiled') { opt.hiresUpscaler = 'h3'; left.push('H3 Latent Upscale Tiled (TJ)'); }
    if (opt.blockCache === 'fbcache') { opt.blockCache = 'none'; left.push('H3 FirstBlockCache'); }
    if (opt.optimizer === 'memory_sparse') { opt.optimizer = 'memory'; left.push('H3 Memory Opt + Sparse'); }
    // dropping AnyFlow2 would silently run (and charge) the full step count: stop instead
    if (opt.turbo === 'anyflow2') throw new Error(t('AnyFlow2 is local only. Change Turbo or switch the backend to Local.'));
    if (opt.hiresUpscaleDim === '2d') { opt.hiresUpscaleDim = '3d'; left.push('2D latent upscaler'); }
  }
  const note = left.length ? `${t('Not available on RunningHub, generating without')}: ${[...new Set(left)].join(', ')}` : '';
  let askPoints = onRh && !resume?.confirmed;
  const pvCfg = await previewOf(c, 'taeh3');
  const clips: { filename: string; subfolder: string }[] = resume?.clips ?? [];
  const plan = (i: number, promptId?: string) => writePlan(c.node.id, { kind: 'h3', promptSrc, seed0, runId, startAt, i, clips, first, prevCheckpoint, promptId, confirmed: !askPoints });
  for (let i = Number(resume?.i ?? 0); i < prompts.length; i++) {
    if (c.signal?.aborted) throw new Error('cancelled');
    // after a reload: follow the clip that was in flight (queued or already finished) instead of making it again
    let attach: string | undefined;
    if (resume && i === Number(resume.i) && resume.promptId) { const r = await recoverPrompt(String(resume.promptId)); if (r === 'failed') throw new Error(`clip ${i + 1} failed while the page was closed`); attach = r === null ? undefined : String(resume.promptId); }
    plan(i);
    const checkpoint = continuity === 'onetake' ? `canvers_${runId}_${i}` : undefined;
    const mode = ref ? 'reference' : (first || (i === prompts.length - 1 && lastFile) ? 'firstlast' : 't2v');
    const built = await buildH3Graph({
      mode, prompt: prompts[i], seconds, aspect, megapixels: num(p.megapixels, 0.9),
      first: first, last: i === prompts.length - 1 ? lastFile : undefined, refs: refFiles,
      seed: seed0 + i, steps: num(p.steps, 20), sampler: str(p.sampler, 'er_sde'), scheduler: str(p.scheduler, 'simple'),
      loras: [lora('lora1', 'lora1_strength'), lora('lora2', 'lora2_strength'), ...cardLoras(c)].filter((l) => l.name && l.name !== 'none'),
      assetRef,
      opt: { ...opt, audioLock: lockFile ? { file: lockFile, startSec: i * (h3Frames(seconds) / 24), mode: str(cards.lock.mode, 'lock'), strength: num(cards.lock.strength, 0.5), fit: str(cards.lock.fit, 'pad_silence') } : undefined },
      models: settings.video, saveSubfolder: settings.saveSubfolder, upscaleModel: str(p.upscale_model, 'none'),
      clipIndex: i + startAt, prevCheckpoint, checkpoint, saveLastFrame: continuity === 'lastframe' && i < prompts.length - 1, stem: 'MMH3', preview: pvCfg,
    });
    if (askPoints) {   // a job only this computer can run costs no points: ask only when it goes to RunningHub
      askPoints = false;
      const r = await postJson<{ local?: string }>('/tj_studio_one/runninghub/check', { graph: built.graph });
      if (!r.local) await confirmCloudH3(settings.video, prompts.length, seconds, num(p.steps, 20), opt, ref, note);
      else if (note) void notify(note);
      plan(i);
    }
    const base = i / prompts.length;
    const report = (pct: number, label?: string) => c.progress(Math.round((base + pct / 100 / prompts.length) * 100), `clip ${i + 1}/${prompts.length} ${label ?? ''}`);
    // Split Sigma Tiled: one 1-step sampler per tile, so each finished tile is one 1/1 tick of the Tiled node
    const tiles = built.tiles ? tileProgress(built.tiles) : undefined;
    const res = await runPrompt(built.graph, { onProgress: (pct, label) => report(pct, tiles?.text() ?? label), onStep: tiles && ((value, max, node) => tiles.step(value, max, node, (text) => report(50, text))), signal: c.signal, previewKey: pvCfg?.key, onPreview: c.preview, attach, onQueued: (pid) => plan(i, pid) }).catch((e) => {
      const msg = e instanceof Error ? e.message : String(e);
      throw /doesn't match the broadcast shape/.test(msg) && opt.hires ? new Error(`${msg}
If this happened on the last step of Split Sigma, H3 Memory Optimization does not work with this model: tick "Bypass H3 Memory Optimization on the last step" on the H3 Turbo card and run again.`) : e;
    });
    const vout = res.raw[built.videoNode]; const vf = (vout?.gifs ?? vout?.images ?? vout?.videos ?? [])[0];
    if (!vf) throw new Error(`clip ${i + 1}: ComfyUI returned no video`);
    clips.push({ filename: vf.filename, subfolder: vf.subfolder ?? '' });
    prevCheckpoint = checkpoint;
    if (built.lastFrameNode && i < prompts.length - 1) {
      // continue the next clip from this one's last frame that still has a picture in it
      const lf = (res.raw[built.lastFrameNode]?.images ?? [])[0];
      const tail = (res.raw[built.tailNode ?? '']?.images ?? []) as { filename: string; subfolder?: string; type?: string }[];
      let pick = lf ? { filename: lf.filename, subfolder: lf.subfolder ?? '', type: lf.type ?? 'output' } : undefined;
      try { const r = await pickChainFrame(tail.map((t) => ({ filename: t.filename, subfolder: t.subfolder ?? '', type: t.type ?? 'temp' }))); if (r.ok && r.picked) pick = r.picked; } catch { /* use the saved last frame */ }
      if (!pick) throw new Error('could not find a frame to continue from');
      first = (await copyToInput(pick)).filename;
    }
  }
  plan(prompts.length);   // every clip is done: a reload from here only has the stitch left
  const assets = clips.map((f) => assetFromFile({ filename: f.filename, subfolder: f.subfolder, type: 'output' }, 'video', 'video'));
  // the clip keeps its prompt (a later Latent Upscale (Use H3) reads it) and, for One-Take, its latent name
  const tag = (a: Asset[]) => { if (a[0]) a[0].meta = { ...a[0].meta, ...(prevCheckpoint ? { checkpoint: prevCheckpoint } : {}), ...(prompts.length === 1 && !ref ? { prompt: prompts[0] } : {}) };
    // reference clips keep their pictures (TaoMate-RefVSR uses the first 3) and the CodecOPSD settings
    if (ref) for (const x of a) x.meta = { ...x.meta, ...(refFiles.length && !assetRef ? { refImages: refFiles } : {}), codecOpsd: opt.codec ?? null };
    return a; };   // lets a Continuity card pick up the latent
  if (clips.length > 1 && p.stitch !== false) {
    c.progress(98, 'stitching…');
    const st = await stitchClips(clips, `${settings.saveSubfolder}/MMH3_full`, continuity === 'onetake' ? ONE_TAKE_OVERLAP_SEC : undefined);
    if (!st.ok || !st.filename) throw new Error(`stitch failed: ${st.error ?? 'unknown'}`);
    return tag([assetFromFile({ filename: st.filename, subfolder: st.subfolder ?? '', type: 'output' }, 'video', 'video'), ...assets]);
  }
  return tag(assets);
}

/** LTX 2.5: one clip per `---` block of the prompt; each clip can start from the last frame of the one before; the clips are stitched at the end. */
async function runLtx(c: Ctx): Promise<Asset[]> {
  try { return await runLtxCore(c); } finally { clearPlan(c.node.id); }
}

async function runLtxCore(c: Ctx): Promise<Asset[]> {
  const resume = takeResume(c.node.id) as Record<string, any> | undefined;   // set when the page was reloaded in the middle of this run
  const p = c.p; const si = c.inputs('seed_in')[0]; const sv = si ? num(si.text, -1) : num(p.seed, -1);
  const seed0 = noteSeed(c, typeof resume?.seed0 === 'number' ? resume.seed0 : sv < 0 ? Math.floor(Math.random() * 2 ** 40) : sv);
  const settings = useSettings.getState();
  const first = c.inputs('image')[0], last = c.inputs('last')[0];
  const seconds = num(p.seconds, 5);
  const split = (t: string) => t.split(/\n\s*-{3,}\s*\n/).map((x) => x.trim()).filter(Boolean);
  let promptSrc = resume ? String(resume.promptSrc) : c.text('prompt');
  if (!resume) void recordPrompt('ltx25', promptSrc, 'LTX');
  if (p.auto_prompt && !resume) {
    // one request per clip: each `---` block is written on its own
    promptSrc = await autoWrite(c, async () => {
      const out: string[] = [];
      for (const part of split(promptSrc).length ? split(promptSrc) : [promptSrc]) out.push(await autoPromptLtx({ prompt: part, seconds, images: out.length ? [] : [first, last].filter((x): x is Asset => !!x) }));
      return out.join('\n---\n');
    }, promptSrc);
  }
  const prompts = split(promptSrc);
  if (!prompts.length) throw new Error('Prompt is empty');
  let size: { width: number; height: number } | undefined;
  if (first && str(p.aspect) === 'auto') { const bm = await loadBitmap(first); size = ltxSize(`${bm.width}:${bm.height}`, num(p.megapixels, 1)); }
  const lora = (n: string, s2: string) => ({ name: str(p[n], 'none'), strength: num(p[s2], 1) });
  let firstFile = first ? await ensureInput(first) : undefined;
  const lastFile = last ? await ensureInput(last) : undefined;
  const cont = parseCard(c.inputs('cards').find((a) => parseCard(a)?.kind === 'cont'));   // Continuity card: LTX only continues from the last frame
  if (cont) { const lf = await clipLastFrame(cont.filename, cont.subfolder); if (!lf.ok || !lf.filename) throw new Error(`Continuity: could not take the last frame (${lf.error ?? 'unknown'})`); firstFile = lf.filename; }
  const chain = p.chain_last !== false;
  const pvCfg = await previewOf(c, 'taeltx2_3');
  const clips: { filename: string; subfolder: string }[] = resume?.clips ?? [];
  if (resume?.firstFile) firstFile = String(resume.firstFile);
  const plan = (i: number, promptId?: string) => { if (prompts.length > 1) writePlan(c.node.id, { kind: 'ltx', promptSrc, seed0, i, clips, firstFile, promptId }); };
  for (let i = Number(resume?.i ?? 0); i < prompts.length; i++) {
    if (c.signal?.aborted) throw new Error('cancelled');
    // after a reload: follow the clip that was in flight (queued or already finished) instead of making it again
    let attach: string | undefined;
    if (resume && i === Number(resume.i) && resume.promptId) { const r = await recoverPrompt(String(resume.promptId)); if (r === 'failed') throw new Error(`clip ${i + 1} failed while the page was closed`); attach = r === null ? undefined : String(resume.promptId); }
    plan(i);
    const graph = await buildLtxGraph({
      prompt: prompts[i], seconds, aspect: str(p.aspect, '16:9'), megapixels: num(p.megapixels, 1),
      first: firstFile, last: i === prompts.length - 1 ? lastFile : undefined,
      seed: seed0 + i, steps: num(p.steps, 12), cfg: num(p.cfg, 1),
      sampler: str(p.sampler, 'euler_ancestral'), scheduler: str(p.scheduler, 'linear_quadratic'), stage2Sigmas: str(p.stage2, '0.85, 0.7250, 0.4219, 0.0'),
      loras: [...(p.turbo_mode && str(p.turbo_lora, 'none') !== 'none' ? [lora('turbo_lora', 'turbo_strength')] : []), lora('lora1', 'lora1_strength'), lora('lora2', 'lora2_strength'), ...cardLoras(c)], models: settings.video, saveSubfolder: settings.saveSubfolder, size, preview: pvCfg,
    });
    if (prompts.length === 1) return runGraph(c, graph, pvCfg?.key);
    const base = i / prompts.length;
    const res = await runPrompt(graph, { onProgress: (pct, label) => c.progress(Math.round((base + pct / 100 / prompts.length) * 100), `clip ${i + 1}/${prompts.length} ${label ?? ''}`), signal: c.signal, previewKey: pvCfg?.key, onPreview: c.preview, attach, onQueued: (pid) => plan(i, pid) });
    const vf = [...res.videos, ...res.images].find((f) => VIDEO_EXT.test(f.filename));
    if (!vf) throw new Error(`clip ${i + 1}: ComfyUI returned no video`);
    clips.push({ filename: vf.filename, subfolder: vf.subfolder ?? '' });
    if (chain && i < prompts.length - 1) {
      // the next clip starts from this one's last frame
      const lf = await clipLastFrame(vf.filename, vf.subfolder ?? '');
      if (!lf.ok || !lf.filename) throw new Error(`clip ${i + 1}: could not take the last frame (${lf.error ?? 'unknown'})`);
      firstFile = lf.filename;
    }
  }
  plan(prompts.length);   // every clip is done: a reload from here only has the stitch left
  const assets = clips.map((f) => assetFromFile({ filename: f.filename, subfolder: f.subfolder, type: 'output' }, 'video', 'video'));
  if (p.stitch !== false) {
    c.progress(98, 'stitching…');
    const st = await stitchClips(clips, `${settings.saveSubfolder}/LTX25_full`);
    if (!st.ok || !st.filename) throw new Error(`stitch failed: ${st.error ?? 'unknown'}`);
    return [assetFromFile({ filename: st.filename, subfolder: st.subfolder ?? '', type: 'output' }, 'video', 'video'), ...assets];
  }
  return assets;
}

const RUNNERS: Record<string, Runner> = {
  ...EXTRA_RUNNERS,
  // ---- sources / data
  prompt: async (c) => {
    const extra = c.inputs('vars').map((a) => a.text ?? '').filter(Boolean);
    const out = textAsset([str(c.p.text), ...extra].filter(Boolean).join('\n'));
    const camera = c.inputs('camera').map(parseCard).find((j) => j?.kind === 'camera' && j.on);
    if (camera) out.meta = { camera: camera.state, cameraApplied: c.p.cameraApplied };   // added to the prompt by the image card
    return [out];
  },
  'camera-control': async (c) => [textAsset(JSON.stringify({ kind: 'camera', on: cameraOnOf(c.p), state: cameraStateOf(c.p) }), 'camera')],
  'melody-editor': async (c) => {
    const abc = str(c.p.abc);
    if (!abc.trim()) throw new Error('Open the editor (double-click the node) and play or draw a melody first');
    return [textAsset(abc, 'abc')];
  },
  'text-data': async (c) => [textAsset(str(c.p.text))],
  concat: async (c) => {
    const out = textAsset(c.inputs('texts').map((a) => a.text ?? '').filter(Boolean).join(str(c.p.separator, ', ')));
    const camera = c.inputs('texts').find((a) => a.meta?.camera);
    if (camera) out.meta = { camera: camera.meta!.camera, cameraApplied: camera.meta!.cameraApplied };
    return [out];
  },
  number: async (c) => [textAsset(String(num(c.p.value)), 'value')],
  'seed-node': async (c) => [textAsset(String(num(c.p.value, 0)), 'value')],
  toggle: async (c) => [textAsset(c.p.value ? 'true' : 'false', 'value')],

  // ---- LLM (four backends, chosen in Settings)
  'llm-tj': async (c) => {
    const t = c.text('text');
    const prompt = [t, str(c.p.prompt)].filter(Boolean).join('\n\n');
    const images = c.inputs('image');
    if (!prompt && !images.length) throw new Error('Give the LLM some text or an image');
    c.progress(10, 'asking the model…');
    const temperature = num(c.p.temperature, 0);
    return [textAsset(await runLlm({ system: textOnlySystem(c), prompt, images, temperature: temperature > 0 ? temperature : undefined }))];
  },
  'prompt-enhancer': async (c) => {
    const t = need(c.text('text') || undefined, 'Text');
    c.progress(10, 'enhancing…');
    // reference images: connected straight to this card, or else the ones wired to the card this prompt feeds
    const own = c.inputs('image'); const down = own.length ? null : downstreamImages(c.node.id);
    const imgs = own.length ? own : down!.images.map((x) => x.asset);
    const ms = styleOf(c.node.id, { fmt: c.p.fmt, aes: c.p.aes, extra: c.p.style, purpose_sel: c.p.purpose }, { model_format: 'Universal Natural Language', purpose: str(c.p.purpose) || down?.purpose || 'Image' });
    if (imgs.length) return [textAsset(await enhanceWithImages({ idea: t, images: imgs, purpose: ms.purpose, modelStyle: ms, progress: c.progress }))];
    return [textAsset(await runLlm({ system: '', prompt: t, style: ms }))];
  },
  'music-writer': async (c) => {
    const t = need(c.text('text') || undefined, 'Text');
    const key = ({ 'lyrics from theme': 'lyrics_from_theme', 'lyrics from title': 'lyrics_from_title', 'enhance lyrics': 'lyrics_enhance', 'style caption — Ace-Step': 'caption_acestep', 'style caption — MiniMax Music': 'caption_minimax', 'style caption — YuE2': 'caption_yue2', 'cover prompt': 'cover_prompt', 'song title': 'title' } as Record<string, string>)[str(c.p.task)] ?? 'lyrics_from_theme';
    c.progress(10, 'loading prompt…');
    const lib = await getJson<{ prompts: Record<string, string> }>('/music_one/llm/prompts');
    const system = lib.prompts?.[key]; if (!system) throw new Error(`The MusicMaker prompt "${key}" was not found on the server`);
    c.progress(30, 'writing…');
    return [textAsset(await runLlm({ system, prompt: t }))];
  },
  'image-describer': async (c) => {
    const images = need(c.inputs('image'), 'Image');
    c.progress(10, 'looking at the image…');
    const system = ['You describe images.', TASKS[str(c.p.task)] ?? TASKS['Plain description'], 'Output ONLY the description, no preamble.', str(c.p.guidelines)].filter(Boolean).join('\n');
    return [textAsset(await runLlm({ system, prompt: 'Describe this image.', images }))];
  },

  // ---- image generation
  'image-generate': imageRunner((c) => (c.engineId === 'moss-r2i' ? 'r2i' : 't2i')),
  'camera-angle': imageRunner(() => 'edit'),
  controlnet: imageRunner(() => 'controlnet'),
  'krea2-control': imageRunner(() => 'krea2control'),
  'krea2-edit': imageRunner(() => 'regionedit'),
  'krea2-identity': imageRunner(() => 'identity'),
  'anima-control': imageRunner(() => 'animactrl'),
  'face-redraw': imageRunner(() => 'facedraw'),
  'image-edit': imageRunner((c) => (c.engineId === 'moss-depth' ? 'mossdepth' : c.engineId === 'moss-edit' ? 'mossedit' : c.engineId === 'klein-edit' || c.engineId === 'qwen-edit' || c.engineId === 'qwen21-edit' || c.engineId === 'ideogram46-edit' || !c.engineId ? 'edit' : 'i2i')),
  inpaint: imageRunner(() => 'inpaint'),
  outpaint: imageRunner(() => 'outpaint'),
  'face-swap': imageRunner(() => 'faceswap'),
  'remove-bg': imageRunner(() => 'removebg'),
  upscale: async (c) => {
    const src = need(c.inputs('image')[0], 'Image');
    if (c.engineId !== 'esrgan') return upscaleTab(c, src);
    let model = str(c.p.upscale_model);
    if (!model || model === 'none') model = (await loadOptions('upscalers')).find((x) => x !== 'none') ?? '';
    if (!model) throw new Error('No upscale model found in ComfyUI/models/upscale_models');
    const file = await ensureInput(src);
    const sub = useSettings.getState().saveSubfolder;
    const g: Record<string, any> = {
      u1: { class_type: 'LoadImage', inputs: { image: file } },
      u2: { class_type: 'UpscaleModelLoader', inputs: { model_name: model } },
      u3: { class_type: 'ImageUpscaleWithModel', inputs: { upscale_model: ['u2', 0], image: ['u1', 0] } },
    };
    let last: [string, number] = ['u3', 0];
    const by = num(c.p.scale_by, 1);
    if (by !== 1) { g.u4 = { class_type: 'ImageScaleBy', inputs: { image: last, upscale_method: 'lanczos', scale_by: by } }; last = ['u4', 0]; }
    g.u5 = { class_type: 'SaveImage', inputs: { images: last, filename_prefix: `${sub}/upscale` } };
    return runGraph(c, g);
  },
  'music-generate': async (c) => {
    const p = c.p; const si = c.inputs('seed_in')[0]; const sv = si ? num(si.text, -1) : num(p.seed, -1);
    const stages = c.engineId === 'minimax' || c.engineId === 'yue2' ? [num(p.steps1, 30)] : [num(p.steps1, 30), num(p.steps2, 20), num(p.steps3, 15)];
    const graph = await buildMusicGraph({
      engine: (c.engineId === 'minimax' ? 'minimax' : c.engineId === 'yue2' ? 'yue2' : 'acestep') as 'minimax',
      melodyAbc: c.text('melody') || undefined, coverAudio: c.inputs('cover')[0] ? await ensureInput(c.inputs('cover')[0]) : undefined, temperature: num(p.temperature, 1), topP: num(p.top_p, 0.95), topK: num(p.top_k, 100), repetition: num(p.repetition, 1.2), caption: c.text('prompt'), lyrics: c.text('lyrics'),
      seconds: num(p.seconds, 60), seed: noteSeed(c, sv < 0 ? Math.floor(Math.random() * 2 ** 40) : sv), bpm: num(p.bpm, 120), keyscale: str(p.keyscale, 'A minor'),
      timesignature: str(p.timesignature, '4'), language: str(p.language, 'en'), format: str(p.format, 'flac') as 'flac', stageSteps: stages, cfg: num(p.cfg, 1),
      models: useSettings.getState().music, saveSubfolder: useSettings.getState().saveSubfolder,
    });
    return runGraph(c, graph);
  },
  'comfy-workflow': async (c) => {
    const { graph, error } = parseWorkflow(str(c.p.workflow));
    if (error) throw new Error(error);
    if (!graph) throw new Error('Load a workflow JSON first (open the node\'s advanced section)');
    const g = JSON.parse(JSON.stringify(graph));
    const prompt = c.text('prompt');
    if (prompt && str(c.p.prompt_target)) setField(g, str(c.p.prompt_target), prompt);
    const imgs = c.inputs('image');
    if (imgs[0] && str(c.p.image_target)) setField(g, str(c.p.image_target), await ensureInput(imgs[0]));
    if (imgs[1] && str(c.p.image2_target)) setField(g, str(c.p.image2_target), await ensureInput(imgs[1]));
    const vid = c.inputs('video')[0];
    if (vid && str(c.p.video_target)) setField(g, str(c.p.video_target), await ensureInput(vid));
    if (str(c.p.seed_target)) {
      const si = c.inputs('seed_in')[0]; const sv = si ? num(si.text, -1) : num(c.p.seed, -1);
      setField(g, str(c.p.seed_target), noteSeed(c, sv < 0 ? Math.floor(Math.random() * 2 ** 40) : sv));
    }
    return runGraph(c, g);
  },
  'video-generate': async (c) => {
    if (c.engineId === 'h3' || c.engineId === 'h3-ref') return runH3(c);
    return runLtx(c);
  },

  // ---- browser-side edits
  crop: opRunner('crop'), resize: opRunner('resize'), blur: opRunner('blur'), levels: opRunner('levels'),
  'rotate-flip': opRunner('rotate-flip'), 'color-correct': opRunner('color-correct'), sharpen: opRunner('sharpen'),
  grayscale: opRunner('grayscale'), threshold: opRunner('threshold'), posterize: opRunner('posterize'),
  'hue-rotate': opRunner('hue-rotate'), vignette: opRunner('vignette'), pixelate: opRunner('pixelate'), invert: opRunner('invert'),
  channels: async (c) => {
    const img = await loadBitmap(need(c.inputs('image')[0], 'Image'));
    const { image, mask } = channelOp(img, str(c.p.channel));
    return [await canvasToAsset(image, 'image'), await canvasToAsset(mask, 'mask')];
  },
  blend: async (c) => {
    const base = await loadBitmap(need(c.inputs('base')[0], 'Base'));
    const top = await loadBitmap(need(c.inputs('top')[0], 'Top'));
    const m = c.inputs('mask')[0];
    return [await canvasToAsset(blendOp(base, top, m ? await loadBitmap(m) : null, c.p))];
  },
  'mask-grow': async (c) => {
    const img = await loadBitmap(need(c.inputs('mask')[0], 'Mask'));
    return [await canvasToAsset(maskGrow(img, num(c.p.amount, 8), num(c.p.feather)), 'mask')];
  },
  'invert-mask': async (c) => [await canvasToAsset(invertMask(await loadBitmap(need(c.inputs('mask')[0], 'Mask'))), 'mask')],
  'color-palette': async (c) => {
    const img = await loadBitmap(need(c.inputs('image')[0], 'Image'));
    return [textAsset(palette(img, num(c.p.count, 5)).join(', '))];
  },
  'extract-frame': async (c) => {
    const v = need(c.inputs('video')[0], 'Video');
    return [await canvasToAsset(await videoFrame(v, num(c.p.position, 100)))];
  },
  painter: async (c) => {
    // the Painter editor stores its drawing in node.results; the runner just hands it on
    if (!c.node.results.length) throw new Error('Open the Painter (double-click the preview) and draw first');
    return c.node.results;
  },
  router: async (c) => c.inputs('image').slice(0, 1).map((a) => ({ ...a, port: 'image' })),

  // ---- sinks: nothing to compute
  export: async () => [], preview: async (c) => c.inputs('image').slice(0, 1).map((a) => ({ ...a, port: 'out' })), compare: async () => [], note: async () => [],
};

function opRunner(op: string): Runner {
  return async (c) => {
    const img = await loadBitmap(need(c.inputs('image')[0], 'Image'));
    c.progress(30, op);
    return [await canvasToAsset(applyOp(op, img, c.p))];
  };
}

export async function importFile(file: File): Promise<Asset> {
  const isVideo = file.type.startsWith('video/');
  if (file.type.startsWith('audio/') || /\.(flac|mp3|wav|ogg|opus|m4a)$/i.test(file.name)) {
    return assetFromFile(await uploadToInput(file, `canvers_${uid('')}_${file.name.replace(/[^\w.\-]+/g, '_')}`), 'audio', 'audio');
  }
  const ref = await uploadToInput(file, `canvers_${uid('')}_${file.name.replace(/[^\w.\-]+/g, '_')}`);
  return assetFromFile(ref, isVideo ? 'video' : 'image');
}

export async function importBlob(blob: Blob): Promise<Asset> {
  return assetFromFile(await uploadToInput(blob), blob.type.startsWith('video/') ? 'video' : 'image');
}

export { fetchBlob, pickModels, FAMILIES };
