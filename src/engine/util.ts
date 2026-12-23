import type { Asset, Primitive } from '../types';
import type { Ctx } from './run';
import { runContext, uid } from '../backend/comfy';

export const textAsset = (text: string, port?: string): Asset => ({ id: uid(), type: 'text', url: '', text, port });
export const num = (v: Primitive | undefined, d = 0) => (typeof v === 'number' ? v : parseFloat(String(v)) || d);
export const str = (v: Primitive | undefined, d = '') => (v === undefined ? d : String(v));
export function need<T>(v: T | undefined, what: string): T {
  if (v === undefined || (Array.isArray(v) && !v.length)) throw new Error(`${what} is not connected`);
  return v;
}
/** remembers the seed a run really uses (also a random one): it is kept with the result, and with the job in flight for a reload */
export function noteSeed(c: Ctx, seed: number): number {
  c.usedSeed = seed;
  const r = c.signal && runContext.get(c.signal); if (r) r.seed = seed;
  return seed;
}

/** Let go of an off-screen video/audio once it has been read. Without load() the browser keeps the half-read request open, and two of those stop ComfyUI (Windows) from sending any file at all. */
export function releaseMedia(m: HTMLMediaElement): void { m.onloadedmetadata = null; m.onseeked = null; m.onerror = null; try { m.pause(); m.removeAttribute('src'); m.load(); } catch { /* already gone */ } }

/** The same for the players on the page (hover previews, the big viewer, a card): once taken off the page they stop loading right away, not whenever the browser cleans up. */
export function releaseRemovedMedia(root: Node): void {
  new MutationObserver((list) => {
    const gone: HTMLMediaElement[] = [];
    for (const m of list) m.removedNodes.forEach((n) => { if (n instanceof HTMLMediaElement) gone.push(n); else if (n instanceof HTMLElement) gone.push(...n.querySelectorAll<HTMLMediaElement>('video,audio')); });
    if (gone.length) setTimeout(() => { for (const g of gone) if (!g.isConnected) releaseMedia(g); }, 0);
  }).observe(root, { childList: true, subtree: true });
}
