// Camera Control card (STUDIO_ONE v1.67.0): the card's state, and how its sentence travels with a prompt card.
// The sentence is written only by ComfyUI-TJ_NODE (POST /tj/camera/preview); nothing here assembles it.
import { preview } from '../camera/camera_panel.js';
import { normalizeState, type CameraState } from '../camera/camera_scene.js';
import { useGraph } from '../store/graph';
import { downstreamImages } from './refEnhance';
import { libThumb } from './assetlib';
import type { Asset, Primitive } from '../types';

const parse = (s: unknown): any => { try { return s ? JSON.parse(String(s)) : null; } catch { return null; } };

export const cameraStateOf = (params: Record<string, Primitive>): CameraState => normalizeState(parse(params.camera));
export const cameraOnOf = (params: Record<string, Primitive>) => params.cameraOn !== false;

/** The camera wired into a prompt card, or null (nothing wired, or the camera card is switched off). */
export function linkedCamera(promptId: string): CameraState | null {
  const { nodes, edges } = useGraph.getState();
  for (const e of edges) {
    if (e.target !== promptId || e.targetHandle !== 'camera') continue;
    const src = nodes.find((n) => n.id === e.source);
    if (src?.defId === 'camera-control' && cameraOnOf(src.params)) return cameraStateOf(src.params);
  }
  return null;
}

/** Does the generation fed by this prompt card work from input / reference images? */
export function promptReference(promptId: string): { reference: boolean; url: string } {
  const { images } = downstreamImages(promptId);
  const { edges } = useGraph.getState();
  const library = edges.some((e) => e.source === promptId && edges.some((a) => a.target === e.target && a.targetHandle === 'assets'));
  return { reference: images.length > 0 || library, url: images[0]?.asset.url ?? libraryPicture(promptId) };
}

/** the first Asset Library picture of a generation this prompt feeds (for the 3D board) */
function libraryPicture(promptId: string): string {
  const { nodes, edges } = useGraph.getState();
  for (const e of edges.filter((x) => x.source === promptId)) {
    for (const a of edges.filter((x) => x.target === e.target && x.targetHandle === 'assets')) {
      const first = String(nodes.find((n) => n.id === a.source)?.params.ids ?? '').split(/[,\s]+/).filter(Boolean)[0];
      if (first) return libThumb(first);
    }
  }
  return '';
}

const sig = (state: CameraState, reference: boolean) => JSON.stringify([normalizeState(state), reference]);
const words = (text: string) => new Set(text.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 2));
/** "still the same prompt": at least half of the words the LLM wrote are still there */
function similar(marked: string, current: string): boolean {
  const a = words(marked), b = words(current);
  if (!a.size) return false;
  let hit = 0;
  for (const w of a) if (b.has(w)) hit++;
  return hit / a.size >= 0.5;
}

/** the LLM already wrote this camera into this prompt (mark = the prompt card's `cameraApplied`) */
export function isApplied(mark: unknown, state: CameraState, reference: boolean, prompt: string): boolean {
  const m = parse(mark);
  return !!m && m.sig === sig(state, reference) && similar(String(m.text), prompt);
}

/** for an LLM request from the prompt card: the sentence ('' without a camera) and how to mark the accepted result */
export async function cameraForLlm(promptId: string): Promise<{ sentence: string; mark(text: string): void }> {
  const state = linkedCamera(promptId);
  if (!state) return { sentence: '', mark: () => undefined };
  const { reference } = promptReference(promptId);
  const sentence = await cameraSentence(state, reference);
  return { sentence, mark: (text) => useGraph.getState().setParam(promptId, 'cameraApplied', JSON.stringify({ sig: sig(state, reference), text })) };
}

export async function cameraSentence(state: CameraState, reference: boolean): Promise<string> {
  try { return await preview(state, reference); }
  catch (e) { throw new Error(`Camera Control: could not get the camera sentence from /tj/camera/preview (${(e as Error).message}). ComfyUI-TJ_NODE v2.32.0 or later is needed.`); }
}

/**
 * Right before an image is generated: add the camera that came with the prompt input.
 * `written` = the prompt as the prompt card handed it over, `prompt` = what is about to be sent (maybe enhanced).
 */
export async function withCamera(inputs: Asset[], written: string, prompt: string, reference: boolean): Promise<{ prompt: string; record?: Record<string, unknown> }> {
  const meta = inputs.map((a) => a.meta as { camera?: CameraState; cameraApplied?: unknown } | undefined).find((m) => m?.camera);
  if (!meta?.camera) return { prompt };
  const state = meta.camera;
  const record = (sentence: string, sent: string) => ({ camera: state, cameraSentence: sentence, sentPrompt: sent });
  if (isApplied(meta.cameraApplied, state, reference, written)) return { prompt, record: record('', prompt) };
  const sentence = await cameraSentence(state, reference);
  if (prompt.includes(sentence)) return { prompt, record: record(sentence, prompt) };
  const sent = [prompt.trim(), sentence].filter(Boolean).join('\n\n');
  return { prompt: sent, record: record(sentence, sent) };
}
