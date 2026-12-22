// CodecOPSD (codec-guided token pruning for MiniMax H3, separate pack ComfyUI-CodecOPSD): an on / off layer of Reference
// (REF2VA) video — STUDIO_ONE v1.99.0 web/minimax/codecopsd.js. On: the reference conditioning node is replaced by the pack's
// encoder, which leaves out reference tokens that repeat, and the pack's LoRA goes after the turbo LoRA in both Split Sigma stages.
// Local only. The pack / LoRA are for non-commercial use and not bundled.
import { postJson } from './http';

export const CODEC_NODES = ['CodecOPSDRef2VAEncode', 'CodecOPSDLoRA'];
type L = [string, number];
export interface CodecOpt { lora: string; strength: number }

/** AnyFlow2 has only 3 LOW steps, so CodecOPSD saves time there with the Tiled upscaler only. Returns why it is off, or "". */
export const codecBlocked = (t?: { turbo?: unknown; hires?: unknown; hires_upscaler?: unknown }): string =>
  t?.turbo === 'anyflow2' && !(t.hires && t.hires_upscaler === 'tiled') ? 'with AnyFlow2 it saves time only with Split Sigma + H3 Latent Upscale Tiled (TJ)' : '';

export const codecLoraNode = (c: CodecOpt, model: L) => ({ class_type: 'CodecOPSDLoRA', inputs: { model, lora_name: c.lora, strength: Number(c.strength) || 1 } });

/** Swaps every core reference node of the graph. Returns true while Asset Library nodes (which hide their files) remain. */
export function swapCodecEncode(g: Record<string, any>): boolean {
  let left = false;
  for (const node of Object.values(g)) {
    if (node.class_type === 'TJ_H3Reference') left = true;
    if (node.class_type !== 'MiniMaxH3ReferenceToVideo') continue;
    const { ref_image_size: _drop, ...inputs } = node.inputs;
    node.class_type = 'CodecOPSDRef2VAEncode';
    node.inputs = { ...inputs, codec_pruning: 'default', drop_rate: 66, vlm_drop: true, picture_size: 'Adjusted (CodecOPSD)', video_size: 'Adjusted (CodecOPSD)', vlm_precision: 'bf16' };
  }
  return left;
}

/** Asset Library references: the server turns them into plain files + the core node first. */
export async function expandForCodec(graph: Record<string, any>): Promise<Record<string, any>> {
  const d = await postJson<{ ok?: boolean; graph: Record<string, any>; error?: string }>('/tj_studio_one/runninghub/expand', { graph });
  if (!d.ok) throw new Error(`CodecOPSD: could not read the Asset Library references — ${d.error || ''}`);
  if (swapCodecEncode(d.graph)) throw new Error('CodecOPSD: the Asset Library references could not be converted.');
  return d.graph;
}
