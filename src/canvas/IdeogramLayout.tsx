// The Layout (bbox) switch of an Ideogram 4.6 card. The section and the full-screen editor are the node's own (src/ideogram46/layout.js);
// this gives them a `state` that reads and writes the card's parameters and the prompt card wired into it.
import { useEffect, useRef } from 'react';
import { mountLayoutSection } from '../ideogram46/layout.js';
import { igBoxes, igEnhance, igSize } from '../backend/ideogram46';
import { markMachine, recordPrompt } from '../backend/promptHistory';
import { putEnglish } from '../backend/translate';
import { useGraph } from '../store/graph';
import { byId, paramsFor } from '../registry';

const promptCard = (id: string) => {
  const { nodes, edges } = useGraph.getState();
  const edge = edges.find((e) => e.target === id && e.targetHandle === 'prompt');
  return edge ? nodes.find((n) => n.id === edge.source && n.defId === 'prompt') : undefined;
};
const params = (id: string) => {
  const n = useGraph.getState().nodes.find((x) => x.id === id)!;
  return { ...Object.fromEntries(paramsFor(byId.get(n.defId)!, n.engineId).map((d) => [d.id, d.default])), ...n.params };
};

export function IdeogramLayout({ id }: { id: string }) {
  const host = useRef<HTMLDivElement>(null);
  const size = useGraph((s) => { const p = s.nodes.find((n) => n.id === id)?.params; return p ? `${p.resolution}|${p.width}|${p.height}` : ''; });
  useEffect(() => {
    const el = host.current; if (!el) return;
    el.textContent = '';
    const p = params(id); const { width, height } = igSize(p);
    const prompt = () => String(promptCard(id)?.params.text ?? params(id).ig_prompt ?? '');
    const setPrompt = (v: string) => { const src = promptCard(id); if (src) putEnglish(src.id, 'text', v); else useGraph.getState().setParam(id, 'ig_prompt', v); };
    const state: Record<string, any> = {
      width, height, layoutOn: !!p.ig_layout, boxes: igBoxes(p), palette: String(p.ig_palette ?? ''), paletteMedium: String(p.ig_medium || 'photograph'),
      get promptsByMode() { return { t2i: prompt() }; },
    };
    const persist = () => {
      const g = useGraph.getState();
      for (const [k, v] of [['ig_layout', state.layoutOn], ['ig_boxes', JSON.stringify(state.boxes)], ['ig_boxsize', `${width}x${height}`], ['ig_palette', state.palette], ['ig_medium', state.paletteMedium]] as const) if (params(id)[k] !== v) g.setParam(id, k, v);
    };
    const enhance = async () => {
      const text = prompt().trim();
      if (!text) throw new Error('Nothing to enhance yet — write a prompt first.');
      void recordPrompt('ideogram46', text, 't2i');
      const out = await igEnhance({ mode: 't2i', params: params(id), text, images: [] });
      void markMachine('ideogram46', out); setPrompt(out);
    };
    mountLayoutSection(el, state, { persist, setPrompt, magic: { enhance } });
  }, [id, size]);
  return <div className="ig-layout nodrag" ref={host} />;
}
