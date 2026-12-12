// Under the Prompt card's text: ⌨️ Save Prompt, ✨ Prompt Enhance (model-aware, sees the connected reference images), ✎ Refine (change an
// existing prompt from a typed instruction) and ⚙ options (target model format / aesthetic / extra instructions).
import { useEffect, useState } from 'react';
import { useGraph } from '../store/graph';
import { runLlm } from '../backend/llm';
import { downstreamImages, enhanceWithImages } from '../backend/refEnhance';
import { AUTO, NO_AESTHETIC, downstreamTarget, styleCatalog, styleOf, type StyleCatalog } from '../backend/promptStyle';
import { runRefine } from '../ui/refine';
import { cameraForLlm } from '../backend/camera';
import { ensureCardEnglish, fillKoLater, putEnglish } from '../backend/translate';
import { openSaveDialog } from '../camera/save_prompt.js';
import { historyKeyOf, markMachine, recordPrompt, unmark, PROMPT_FALLBACK_KEY } from '../backend/promptHistory';
import { openHistory } from '../ui/prompt_history.js';
import { byId } from '../registry';
import { useT } from '../i18n';
import { igEnhance } from '../backend/ideogram46';
import { paramsFor } from '../registry';

const POOLS: Record<string, string> = { krea2: 'krea2', zimage: 'zimage', klein: 'klein', sdxl: 'sdxl', anima: 'anima', moss: 'moss', ideogram46: 'ideogram46', qwen21: 'qwen21', qwen2511: 'qwen2511' };

export function PromptTools({ id }: { id: string }) {
  const T = useT();
  const node = useGraph((s) => s.nodes.find((n) => n.id === id));
  const [busy, setBusy] = useState(false);
  const [prev, setPrev] = useState<string | null>(null);
  const [err, setErr] = useState('');
  const [open, setOpen] = useState(false);
  const [useExisting, setUseExisting] = useState(() => { try { return localStorage.getItem('canvers.enhance_use_existing') === '1'; } catch { return false; } });
  const [cat, setCat] = useState<StyleCatalog | null>(null);
  useEffect(() => { if (open && !cat) void styleCatalog().then(setCat).catch((e) => setErr((e as Error).message)); }, [open, cat]);
  if (!node) return null;
  const p = node.params;
  const set = (k: string, v: string) => useGraph.getState().setParam(id, k, v);
  const autoLabel = (() => { const t = downstreamTarget(id); return t ? `${T('Auto')} — ${t.model_format}` : T('Auto'); })();

  const withBusy = async (label: string, fn: () => Promise<void>) => {
    setBusy(true); setErr(''); useGraph.getState().setRuntime(id, { status: 'running', pct: 0, label });
    try { await fn(); } catch (e) { setErr((e as Error).message); } finally { setBusy(false); useGraph.getState().setRuntime(id, { status: 'idle', pct: 100 }); }
  };
  const current = () => String(useGraph.getState().nodes.find((n) => n.id === id)?.params.text ?? '');

  // the preset list of the image tool this prompt feeds (STUDIO_ONE "Prompt Preset" pools)
  // the tool this prompt feeds: its Prompt Preset list (pool) and its history list (key)
  const target = (() => {
    const { nodes, edges } = useGraph.getState();
    for (const e of edges.filter((x) => x.source === id)) {
      const t = nodes.find((n) => n.id === e.target); const key = t ? historyKeyOf(t.defId, t.engineId) : '';
      if (key) return key;
    }
    return '';
  })();
  const pool = target === 'minimax_h3' ? 'minimax_h3' : POOLS[target] ?? '';
  const histKey = target || PROMPT_FALLBACK_KEY;
  const keep = (text: string, mode: string) => { void recordPrompt(histKey, text, mode); };   // the user's own text, before a model changes it
  const result = (text: string) => { markMachine(histKey, text); };
  const savePrompt = async () => {
    setErr('');
    try { await ensureCardEnglish(id, 'text'); } catch (e) { setErr((e as Error).message); return; }   // presets hold the English prompt
    if (!current().trim()) { setErr('Nothing to save yet — write a prompt first.'); return; }
    openSaveDialog(pool, current().trim());
  };

  const enhance = async () => {
    setErr('');
    try { await ensureCardEnglish(id, 'text'); } catch (e) { setErr((e as Error).message); return; }
    const cur = current();
    keep(cur, 'Enhance');
    const hasImages = downstreamImages(id).images.length > 0;
    if (target === 'ideogram46') {   // node v1.94.0: the model's own Magic Prompt, never the LLM backends
      if (!cur.trim()) { setErr('Nothing to enhance yet — write a prompt first.'); return; }
      const { nodes, edges } = useGraph.getState();
      const card = edges.filter((e) => e.source === id).map((e) => nodes.find((n) => n.id === e.target)).find((n) => n && historyKeyOf(n.defId, n.engineId) === 'ideogram46')!;
      const def = byId.get(card.defId)!;
      const params = { ...Object.fromEntries(paramsFor(def, card.engineId).map((d) => [d.id, d.default])), ...card.params };
      await withBusy('Magic Prompt is writing…', async () => {
        const cam = await cameraForLlm(id);
        const out = await igEnhance({ mode: card.defId === 'image-edit' ? 'edit' : 't2i', params, text: [cur, cam.sentence].filter(Boolean).join('\n\n'), images: downstreamImages(id).images.map((x) => x.asset) });
        setPrev(cur); putEnglish(id, 'text', out); cam.mark(out); result(out);
      });
      return;
    }
    if (!hasImages && !cur.trim()) { setErr('Nothing to enhance yet — write a prompt first.'); return; }
    await withBusy('Prompt: Enhance…', async () => {
      const style = styleOf(id, useGraph.getState().nodes.find((n) => n.id === id)!.params);
      const { images } = downstreamImages(id);
      const cam = await cameraForLlm(id);   // a wired Camera Control card goes with the request
      const join = (text: string) => [text, cam.sentence].filter(Boolean).join('\n\n');
      const out = images.length
        ? await enhanceWithImages({ idea: join(useExisting ? cur : ''), images: images.map((x) => x.asset), purpose: style.purpose, modelStyle: style, progress: (pct, label) => useGraph.getState().setRuntime(id, { status: 'running', pct, label }) })
        : await runLlm({ system: '', prompt: join(cur), style });
      if (out) { setPrev(cur); putEnglish(id, 'text', out); cam.mark(out); result(out); void fillKoLater(id, 'text'); }
    });
  };

  const refine = async () => {
    const cur = current();
    if (!cur.trim()) { setErr(T('Write a prompt first.')); return; }
    setErr('');
    keep(cur, 'Refine');
    const style = styleOf(id, useGraph.getState().nodes.find((n) => n.id === id)!.params);
    let cam: Awaited<ReturnType<typeof cameraForLlm>>;
    try { cam = await cameraForLlm(id); } catch (e) { setErr((e as Error).message); return; }
    const accepted = await runRefine(cur, (instruction) => runLlm({ system: '', prompt: [cur, cam.sentence].filter(Boolean).join('\n\n'), refine: instruction, style }));
    if (accepted) { setPrev(cur); putEnglish(id, 'text', accepted.text, accepted.ko); cam.mark(accepted.text); result(accepted.text); void fillKoLater(id, 'text'); }
  };

  return (
    <div className="prompt-tools nodrag">
      <div className="enhance-row">
        <button className="btn" title={T('Prompts you typed before (not the LLM results)')} onClick={() => void openHistory(histKey, { onPick: (text: string) => { unmark(histKey, text); putEnglish(id, 'text', text); void fillKoLater(id, 'text'); } })}>🕘 {T('History')}</button>
        <button className="btn" disabled={busy} onClick={() => void enhance()}>{busy ? '…' : '✨ ' + T('Prompt Enhance')}</button>
        {target !== 'ideogram46' && <button className="btn" disabled={busy} onClick={() => void refine()}>✎ {T('Refine')}</button>}
        {target !== 'ideogram46' && <button className={`btn${open ? ' active' : ''}`} title={T('Prompt options')} onClick={() => setOpen(!open)}>⚙</button>}
        {pool && <button className="btn" disabled={busy} title={T('Save the current prompt into Prompt Preset')} onClick={() => void savePrompt()}>⌨️ Save Prompt</button>}
        {prev !== null && <button className="btn" onClick={() => { putEnglish(id, 'text', prev); if (p.cameraApplied) set('cameraApplied', ''); void fillKoLater(id, 'text'); setPrev(null); }}>{T('Restore')}</button>}
        {downstreamImages(id).images.length > 0 && <label className="switch-note" title={T('Use the existing text (merge the box with the images)')}><input type="checkbox" checked={useExisting} onChange={(e) => { setUseExisting(e.target.checked); try { localStorage.setItem('canvers.enhance_use_existing', e.target.checked ? '1' : '0'); } catch { /* not remembered */ } }} /> {T('Use the existing text (merge the box with the images)')}</label>}
        {err && <span className="error-inline">{err}</span>}
      </div>
      {open && target !== 'ideogram46' && (
        <div className="prompt-opts">
          <span className="field-label">{T('Write for')}</span>
          <select value={String(p.fmt ?? AUTO)} onChange={(e) => set('fmt', e.target.value)}>
            <option value={AUTO}>{autoLabel}</option>
            {(cat?.formats ?? []).map((f) => <option key={f} value={f}>{f}</option>)}
          </select>
          <span className="field-label">{T('Aesthetic')}</span>
          <select value={String(p.aes ?? NO_AESTHETIC)} onChange={(e) => set('aes', e.target.value)}>
            {(cat?.aesthetics ?? [NO_AESTHETIC]).map((a) => <option key={a} value={a}>{a}</option>)}
          </select>
          <span className="field-label">{T('Extra instructions')}</span>
          <textarea value={String(p.extra ?? '')} onChange={(e) => set('extra', e.target.value)} placeholder={T('e.g. keep it under 80 words')} />
        </div>
      )}
    </div>
  );
}

// ---- Sticky note: ✨ tidy / improve the note with the LLM, ✎ change it from a typed instruction
const NOTE_SYSTEM = 'You are an editor for working notes on a creative production canvas (briefs, shot lists, ideas, to-dos, meeting notes). '
  + 'Always keep the author\'s language, the facts, names, numbers and intent. Never add information the author did not imply unless it is an obvious gap you are asked to fill. '
  + 'Output ONLY the resulting note text: no preamble, no explanation, no quotes, no code fences.';
const NOTE_POLISH = ' Polish the note: fix spelling and wording, make it clear and concise, group related points, put steps or items on numbered / bulleted lines, give sections short headings when it helps, and remove repetition. Do not make it longer than needed.';

export function NoteTools({ id }: { id: string }) {
  const T = useT();
  const [busy, setBusy] = useState(false);
  const [prev, setPrev] = useState<string | null>(null);
  const [err, setErr] = useState('');
  const current = () => String(useGraph.getState().nodes.find((n) => n.id === id)?.params.text ?? '');
  const set = (v: string) => useGraph.getState().setParam(id, 'text', v);

  const enhance = async () => {
    const cur = current(); if (!cur.trim()) { setErr(T('Write a note first.')); return; }
    setBusy(true); setErr('');
    try {
      const out = await runLlm({ system: `${NOTE_SYSTEM}${NOTE_POLISH}`, prompt: cur, max_tokens: 1500 });
      if (out) { setPrev(cur); putEnglish(id, 'text', out); void fillKoLater(id, 'text'); }
    } catch (e) { setErr((e as Error).message); } finally { setBusy(false); }
  };
  const refine = async () => {
    const cur = current(); if (!cur.trim()) { setErr(T('Write a note first.')); return; }
    setErr('');
    const accepted = await runRefine(cur, (instruction) => runLlm({
      system: `${NOTE_SYSTEM} Apply the change request to the note. Change only what it asks for and keep everything else as it is.`,
      prompt: `Current note:\n${cur}\n\nChange request:\n${instruction}`, max_tokens: 1500,
    }));
    if (accepted) { setPrev(cur); putEnglish(id, 'text', accepted.text, accepted.ko); void fillKoLater(id, 'text'); }
  };
  return (
    <div className="note-tools nodrag">
      <button className="btn" disabled={busy} onClick={() => void enhance()}>{busy ? '…' : '✨ ' + T('Polish note')}</button>
      <button className="btn" disabled={busy} onClick={() => void refine()}>✎ {T('Refine')}</button>
      {prev !== null && <button className="btn" onClick={() => { putEnglish(id, 'text', prev); void fillKoLater(id, 'text'); setPrev(null); }}>{T('Restore')}</button>}
      {err && <span className="error-inline">{err}</span>}
    </div>
  );
}
