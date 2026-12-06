// Asset > Mods: the saved RefMods (ComfyUI-MiniMaxH3Mod) — list, details, Use, Register, Import, Delete.
// The screen itself is the node pack's own (src/refmod, ported from refmod_browser.js / refmod_create.js); this only hosts it.
import { useEffect, useRef } from 'react';
import { mountRefModBrowser } from '../refmod/browser.js';
import { useGraph } from '../store/graph';
import { useSettings } from '../store/settings';
import { resolveH3Models } from '../backend/h3';
import { askConfirm, notify } from '../ui/dialog';
import { useT } from '../i18n';

const SLOTS = [1, 2, 3, 4, 5, 6, 7, 8];

/** "Use in RefMod": the first empty slot of the (selected) H3 RefMod card; no card → offer to make one. */
async function useMod(name: string, T: (s: string) => string) {
  const g = useGraph.getState();
  const cards = g.nodes.filter((n) => n.defId === 'h3-refmod');
  let card: (typeof cards)[number] | undefined = cards.find((n) => g.selected.includes(n.id)) ?? cards[0];
  if (!card) {
    if (!(await askConfirm(T('There is no H3 RefMod card on the canvas. Create one?')))) return;
    const id = g.addNode('h3-refmod', 200, 200);
    card = useGraph.getState().nodes.find((n) => n.id === id);
  }
  if (!card) return;
  const p = card.params;
  const used = SLOTS.find((i) => p[`mod_${i}`] === name);
  const slot = used ?? SLOTS.find((i) => !p[`mod_${i}`] || p[`mod_${i}`] === 'none');
  if (!slot) { await notify(T('All 8 slots of the RefMod card are full.')); return; }
  g.setParam(card.id, `mod_${slot}`, name);
}

export function ModsPanel() {
  const T = useT();
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const b = mountRefModBrowser({
      onUse: (m: { name: string }) => { void useMod(m.name, T); },
      ask: (q: string) => askConfirm(q),
      getState: async () => { const m = await resolveH3Models(useSettings.getState().video, 'reference'); return { vaeVideo: m.vaeVideo, vaeAudio: m.vaeAudio }; },
    });
    host.current?.append(b.el); b.show(true);
    void b.reload();
    return () => b.el.remove();
  }, []);
  return <div ref={host} className="mods-host" />;
}
