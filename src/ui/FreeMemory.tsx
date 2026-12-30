// "Free memory": unload every model from VRAM and RAM and drop ComfyUI's cached results (One Studio web/shared/free_memory.js, same steps and texts).
import { useState } from 'react';
import { create } from 'zustand';
import { systemStats } from '../backend/comfy';
import { getJson, url } from '../backend/http';
import { t as tr, useT } from '../i18n';

const TITLE = "Free memory — unload all models from VRAM and RAM and clear ComfyUI's cache";
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const gb = (n: number) => (n / 1024 ** 3).toFixed(1);

async function used(): Promise<{ vram: number; ram: number }> {
  const s = await systemStats(), d = s.devices?.[0];
  return { vram: d ? d.vram_total - d.vram_free : 0, ram: s.system.ram_total - s.system.ram_free };
}

const useNote = create<{ text: string }>(() => ({ text: '' }));
let noteTimer: ReturnType<typeof setTimeout> | undefined;
export function say(text: string, ms = 0) {
  clearTimeout(noteTimer);
  useNote.setState({ text });
  if (ms) noteTimer = setTimeout(() => useNote.setState({ text: '' }), ms);
}

async function freeAllMemory(): Promise<void> {
  try {
    say(tr('Freeing memory…'));
    const [before, q] = await Promise.all([used(), getJson<{ queue_running: unknown[] }>('/queue')]);
    // not postJson: ComfyUI answers with an empty body, and a bare POST (no JSON) frees nothing
    const r = await fetch(url('/free'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ unload_models: true, free_memory: true }) });
    if (!r.ok) throw new Error(`ComfyUI answered ${r.status}`);
    // ComfyUI only unloads between jobs
    if (q.queue_running.length) { say(tr('A job is running. The memory is freed when it ends.'), 6000); return; }
    let now = before;
    for (let i = 0, same = 0; i < 20 && same < 2; i++) {   // large models take a few seconds to leave the RAM
      await wait(1000);
      const next = await used();
      same = i > 1 && Math.abs(next.vram - now.vram) + Math.abs(next.ram - now.ram) < 2e8 ? same + 1 : 0;
      now = next;
    }
    say(`${tr('Memory freed.')}  VRAM ${gb(before.vram)} → ${gb(now.vram)} GB   ·   RAM ${gb(before.ram)} → ${gb(now.ram)} GB ${tr('in use')}`, 8000);
  } catch (e) {
    say(`${tr('Could not free the memory')}: ${(e as Error)?.message || e}`, 8000);
  }
}

/** The top bar's 🗑 button (off while ComfyUI is not connected) and its message at the bottom of the window. */
export function FreeMemory({ up }: { up: boolean }) {
  const T = useT();
  const text = useNote((s) => s.text);
  const [busy, setBusy] = useState(false);
  const run = async () => { if (busy) return; setBusy(true); try { await freeAllMemory(); } finally { setBusy(false); } };
  return (
    <>
      <button className="restart-btn" disabled={!up || busy} onClick={() => void run()} title={T(TITLE)} aria-label={T('Free memory')}>🗑</button>
      {text && <div className="free-note" role="status">{text}</div>}
    </>
  );
}
