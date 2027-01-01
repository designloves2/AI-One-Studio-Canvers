// The line at the bottom center that says what the local LLM server on this PC is doing while ComfyUI has the GPU
// (ComfyUI-TJ_NODE web/local_llm_idle_tj.js: same texts, colors and place; English only, like there).
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { keepSocket, onSocket, onSocketOpen } from '../backend/comfy';
import { getJson } from '../backend/http';
import { useGraph } from '../store/graph';
import { say } from './FreeMemory';

interface Detail { state: string; label?: string; elapsed?: number; seconds?: number; queue?: boolean; text?: string }
const LINE: Record<string, (s: number, d: Detail) => string> = {
  unloading: (s) => `unloading · ${s} s`,
  waiting: (s) => `finishing its answer, the queue waits · ${s} s`,
  held: () => 'unloaded while ComfyUI works',
  countdown: (s, d) => `queue finished, loading again in ${Math.max(0, (d.seconds ?? 0) - s)} s`,
  loading: (s, d) => `loading${d.queue ? ', the queue waits' : ''} · ${s} s`,
  in_use: (s) => `answering an LLM node · ${s} s`,
  loaded: () => 'loaded',
  retry: () => 'could not be loaded, trying again',
};

// what sits at the bottom of the window in the three modes: the line goes above it
const AVOID = '.toolbar, .composer, .dirx-input, .dirx-approve, .dx-livellm, .llm-notice, .free-note';
function place(box: HTMLElement): void {
  // Director: the chat is on the left, so the middle of the window is the edge of the result page; the line goes to the bottom center of that page
  const page = document.querySelector('.dirx-result')?.getBoundingClientRect();
  box.style.left = page ? `${(page.left + page.right) / 2}px` : '';
  box.style.maxWidth = page ? `min(720px, ${page.width - 24}px)` : '';
  const floor = page ? innerHeight - page.bottom + 12 : 12;
  const { left, right, height } = box.getBoundingClientRect(), gap = 6;
  const things = [...document.querySelectorAll(AVOID)].map((e) => e.getBoundingClientRect()).filter((r) => r.width && r.height && r.left < right + gap && r.right > left - gap);
  let bottom = floor;
  for (let i = 0; i <= things.length; i++) {
    const low = innerHeight - bottom, hit = things.find((r) => r.top < low + gap && r.bottom > low - height - gap);
    if (!hit) break;
    bottom = innerHeight - hit.top + gap + 1;
  }
  box.style.bottom = `${bottom + height > innerHeight - 90 ? floor : bottom}px`;   // no room above (an opened options box fills the window)
}

export function IdleLine() {
  useGraph((s) => s.mode);   // another mode has other things at the bottom
  const [line, setLine] = useState<{ detail: Detail; start: number } | null>(null);
  const [, tick] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let events = 0;
    const show = (d: Detail) => setLine(LINE[d.state] ? { detail: d, start: Date.now() - (d.elapsed || 0) * 1000 } : null);
    const handle = (d?: Detail) => { if (d?.state === 'trouble') say(d.text ?? '', 12000); else if (d?.state) show(d); };
    const offs = [
      onSocket((m) => { if (m?.type === 'tj_local_llm_idle') { events++; handle(m.data); } }),
      onSocketOpen(() => {   // an older node pack (404, or no `line`) or no ComfyUI: nothing is shown
        const before = events;
        void getJson<{ line?: Detail }>('/tj_shared/basalt').then((r) => { if (before === events) handle(r.line); }).catch(() => undefined);
      }),
    ];
    const t = setInterval(keepSocket, 5000);
    return () => { clearInterval(t); offs.forEach((f) => f()); };
  }, []);

  useEffect(() => { if (!line) return; const t = setInterval(() => tick((n) => n + 1), 1000); return () => clearInterval(t); }, [line]);

  const age = line ? Date.now() - line.start : 0;
  const shown = line && !(line.detail.state === 'loaded' && age > 5000) ? line.detail : null;
  useEffect(() => { if (line && !shown) setLine(null); });
  useLayoutEffect(() => { if (box.current) place(box.current); });
  if (!shown) return null;
  return <div ref={box} className={`idle-line ${shown.state}`}>{`💤 ${shown.label} · ${LINE[shown.state](Math.round(age / 1000), shown)}`}</div>;
}
