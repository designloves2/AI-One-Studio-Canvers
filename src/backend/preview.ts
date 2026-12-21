import { getJson } from './http';
// Live sampling preview for the video cards and Image Generate (H3) (the Model Preview card).
import { loadOptions } from './options';
import { hasNode } from './post';
import { backendOf, BACKEND_PARAM } from './rh';
export interface PreviewCfg { key: string; maxResolution: number; quality: number; frames: number; fps: number; tinyVae: string; audio: boolean }
/** Model Preview card: ModelPreviewOverrideKJ wraps the model and streams the decoded frames over the `kj_preview_override` socket event, tagged with this node's id (no colon: ComfyUI truncates those). */
export function addPreview(g: Record<string, any>, model: [string, number], pv: PreviewCfg | undefined, has: (n: string) => boolean, audioVae?: [string, number]): [string, number] {
  if (!pv || !has('ModelPreviewOverrideKJ')) return model;
  const inputs: Record<string, any> = { model, max_resolution: pv.maxResolution, jpeg_quality: pv.quality, suppress_default_preview: true, preview_frames: Math.max(1, pv.frames), preview_fps: pv.fps, cache_tag: pv.key };
  if (pv.tinyVae && pv.tinyVae !== 'none') inputs.tiny_vae = pv.tinyVae;
  if (pv.audio && audioVae) inputs.audio_vae = audioVae;
  g[pv.key] = { class_type: 'ModelPreviewOverrideKJ', inputs };
  return [pv.key, 0];
}

/** Image graphs (node web/shared/live_preview.js): the preview node goes in front of every sampler's (or guider's) model. Returns the socket key, or nothing when KJNodes is not installed. */
export async function addImagePreview(g: Record<string, any>, nodeId: string): Promise<string | undefined> {
  if (!(await hasNode('ModelPreviewOverrideKJ'))) return undefined;
  const key = `cvprev_${nodeId}`;
  const links = new Map<string, string>();   // one preview node per distinct model link
  for (const node of Object.values(g)) {
    const model = node?.inputs?.model;
    if (!/Sampler|Guider|^Krea2EfficientEdit$/.test(node?.class_type ?? '') || !Array.isArray(model)) continue;
    let id = links.get(model.join());
    if (!id) {
      id = `${key}_${links.size}`; links.set(model.join(), id);
      g[id] = { class_type: 'ModelPreviewOverrideKJ', inputs: { model, max_resolution: 1024, jpeg_quality: 100, suppress_default_preview: true, preview_frames: 1, preview_fps: 1, cache_tag: id } };
    }
    node.inputs.model = [id, 0];
  }
  return links.size ? key : undefined;
}

/**
 * The Model Preview card wired into a card (if any): the settings for ModelPreviewOverrideKJ, with a socket key made from the card's id.
 * The card sits below this one and takes its "Live preview" output; it only holds the settings. Without one, the video node's own
 * defaults are used and the preview shows on the card itself. `stillOnly` = one still frame (an image card).
 */
export async function previewFor(nodeId: string, tiny: 'taeh3' | 'taeltx2_3', stillOnly = false, ltxUpscale = false): Promise<PreviewCfg | undefined> {
  let j: Record<string, any> | undefined;
  try {
    const { useGraph } = await import('../store/graph');
    const g = useGraph.getState();
    const to = g.edges.find((e) => e.source === nodeId && e.sourceHandle === 'preview' && g.nodes.find((n) => n.id === e.target)?.defId === 'video-preview')?.target;
    j = g.nodes.find((n) => n.id === to)?.params;
    if (!j) {   // no card wired: the node's defaults (8 frames, 512 px); never added to a RunningHub run
      const own = g.nodes.find((n) => n.id === nodeId);
      if (!own || backendOf(own.params[BACKEND_PARAM]) === 'rh') return undefined;
      // the node's Live preview settings: H3 and the LTX upscale live in the H3 config (preview_* / ltx_preview_*), LTX 2.5 generation in its own
      const file = tiny === 'taeh3' || ltxUpscale ? 'minimax_h3_one' : 'ltx25_one';
      const v = await getJson<Record<string, any>>(`/${file}/config`).catch(() => ({} as Record<string, any>));
      const pre = ltxUpscale ? 'ltx_' : '';
      if (v[`${pre}preview_enabled`] === false) return undefined;
      const at = (k: string, d: number) => v[`${pre}preview_${k}`] ?? d;
      j = { preview_frames: at('frames', 8), preview_fps: at('fps', 12), max_resolution: at('max_res', 512), jpeg_quality: at('quality', 85), tiny_vae: v[ltxUpscale ? 'ltx_tiny_vae' : 'preview_tiny_vae'] || 'none' };
    }
  } catch { /* headless: no preview */ }
  if (!j) return undefined;
  // 'auto': the tiny decoder of the model family (without one the latent has no colour preview)
  const have = await loadOptions('tinyvaes');
  const auto = have.find((x) => x.startsWith(tiny)) ?? 'none';
  const n = (v: unknown, d: number) => (Number.isFinite(Number(v)) && v !== '' && v != null ? Number(v) : d);
  const tv = String(j.tiny_vae ?? 'auto');
  return { key: `cvprev_${nodeId}`, maxResolution: n(j.max_resolution, 1024), quality: n(j.jpeg_quality, 85), frames: stillOnly ? 1 : n(j.preview_frames, 1024), fps: n(j.preview_fps, 8), tinyVae: tv === 'auto' ? auto : tv, audio: !stillOnly && !!j.with_audio };
}
