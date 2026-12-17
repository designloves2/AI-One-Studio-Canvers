// Film Grain on the finished picture of an image card (STUDIO_ONE v1.96.13, web/shared/film_grain.js — same graph, same limits).
// One TJ_FilmGrain node (ComfyUI-TJ_NODE v2.40.0+) goes in front of every final SaveImage / PreviewImage. Local only.
import { hasNode } from './post';
import { isCloud } from './cloud';
import { rhRuns } from './comfy';
import type { Primitive } from '../types';

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const n = (v: unknown, d: number) => (Number.isFinite(Number(v)) && v !== '' && v !== null && v !== undefined ? Number(v) : d);

/** Puts the grain node in front of every final picture node of `graph` (mutates it) when the card's Film Grain switch is on. */
export async function applyGrain(graph: Record<string, any>, p: Record<string, Primitive>, signal?: AbortSignal): Promise<void> {
  if (!p.grain_on) return;
  if (isCloud() || (!!signal && rhRuns.has(signal))) throw new Error('RunningHub에는 Film Grain (TJ) 노드가 없습니다. 끄거나 로컬 GPU로 실행하세요.');
  if (!(await hasNode('TJ_FilmGrain'))) throw new Error('Film Grain needs ComfyUI-TJ_NODE v2.40.0+ (Film Grain node).');
  for (const [id, node] of Object.entries(graph)) {
    if (!node || (node.class_type !== 'SaveImage' && node.class_type !== 'PreviewImage')) continue;
    if (/^PP:/.test(id) || /(^|:)(samSave|poseRender)/i.test(id)) continue;
    if (/\/pose\//i.test(String(node.inputs?.filename_prefix || ''))) continue;
    const src = node.inputs?.images;
    if (!Array.isArray(src)) continue;
    const gid = `${id}:grain`;
    graph[gid] = { class_type: 'TJ_FilmGrain', inputs: {
      images: src, amount: clamp(n(p.grain_amount, 0.25), 0, 1), size: clamp(n(p.grain_size, 0.1) || 0.1, 0.01, 3),
      color: clamp(n(p.grain_color, 0), 0, 1), lum_bias: clamp(n(p.grain_lum, 0), 0, 1),
      noise_mode: p.grain_noise === 'grainy' ? 'grainy' : 'smooth', seed: 0, animated: false,
    } };
    node.inputs.images = [gid, 0];
  }
}
