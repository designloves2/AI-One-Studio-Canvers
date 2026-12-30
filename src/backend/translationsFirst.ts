// A generation waits for the translations that are still running, when they are written by Basalt (node web/shared/bilingual.js translationsFirst).
let active = 0;
let first = () => false;
/** `fn()` says whether running translations have to finish before a generation is sent (translate.ts: Basalt writes them, and it leaves the GPU for the generation) */
export function setTranslationsFirst(fn: () => boolean) { first = fn; }
export async function translationsFirst(cancelled: () => boolean = () => false): Promise<void> {
  while (active && first() && !cancelled()) await new Promise((r) => setTimeout(r, 100));
}
/** counts `run` as a running translation */
export async function countTranslation<T>(run: () => Promise<T>): Promise<T> {
  active++;
  try { return await run(); } finally { active--; }
}
