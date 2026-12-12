// Turbo step settings (node v1.95.0, web/shared/turbo_lora.js): while a card's Turbo Mode is on, its step field shows and
// uses the step count saved with the Turbo LoRA; when it goes off, the earlier count comes back.
import { byId, engineFor } from '../registry';
import { useSettings } from './settings';
import type { GraphNode, Primitive } from '../types';

export function syncTurboSteps(nodes: GraphNode[]): GraphNode[] {
  const models = useSettings.getState().models; let changed = false;
  const out = nodes.map((n) => {
    const def = byId.get(n.defId); const eng = def && engineFor(def, n.engineId);
    const params = eng?.params; if (!eng || !params) return n;
    const p = n.params; let patch: Record<string, Primitive> | null = null;
    if (eng.family === 'ideogram46') {   // its own Turbo field: filled from the settings (EDIT 2, T2I 4 unless saved there)
      const m = models.ideogram46; const edit = eng.id === 'ideogram46-edit';
      const count = (edit ? m?.turboSteps : m?.turboStepsT2I) || (edit ? 2 : 4);
      if (p.ig_turbo && p._turbo_n !== `${eng.id}:${count}`) patch = { turbo_steps: count, _turbo_n: `${eng.id}:${count}` };
    } else {
      const fam = params.find((x) => x.id === 'turbo_mode')?.turboFor;
      if (!fam || !params.some((x) => x.id === 'steps')) return n;
      const m = models[fam]; const on = !!p.turbo_mode && !!m?.turboLora && m.turboLora !== 'none';
      let prev: { e: string; n: number; steps: Primitive; cfg: Primitive } | null = null;
      try { prev = p._turbo_prev ? JSON.parse(String(p._turbo_prev)) : null; } catch { /* broken value = none saved */ }
      if (prev && prev.e !== eng.id) prev = null;
      const count = m?.turboSteps || 8; const anima = fam === 'anima';   // Anima's Turbo is also CFG 1
      const dflt = (id: string) => (params.find((x) => x.id === id)?.default ?? 0) as Primitive;
      if (on && (!prev || prev.n !== count)) {
        const keep = prev ?? { e: eng.id, steps: p.steps ?? dflt('steps'), cfg: p.cfg ?? dflt('cfg') };
        patch = { steps: count, ...(anima ? { cfg: 1 } : {}), _turbo_prev: JSON.stringify({ ...keep, n: count }) };
      } else if (!on && prev) patch = { steps: prev.steps, ...(anima ? { cfg: prev.cfg } : {}), _turbo_prev: '' };
    }
    if (!patch) return n;
    changed = true; return { ...n, params: { ...n.params, ...patch } };
  });
  return changed ? out : nodes;
}
