import { BACKEND_PARAM } from '../backend/rh';
import { GalleryImageButton } from '../ui/ImageGalleryPick';
import { BackendSwitch } from '../ui/BackendSwitch';
import { cardNeed, engineNeed, useInstall } from '../backend/installNeed';
import { CLOUD_TURBO_LORAS } from '../backend/cloudLimits';
import { cardOff, engineOff, NA_TEXT } from '../backend/cloudLimits';
import { useCloud } from '../backend/cloud';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useGraph } from '../store/graph';
import { byId, engineFor, defaultParams, paramsFor } from '../registry';
import { Field } from '../ui/Controls';
import { SwitchStrip, hasStrip, isStripParam } from '../ui/SwitchStrip';
import { saveCodecPick } from '../backend/turboMemory';
import { AssetView } from '../canvas/AssetView';
import { runComposer, stopNode, download, addImports } from '../engine/actions';
import { importFile } from '../engine/run';
import type { Asset, Primitive } from '../types';
import { runLlm } from '../backend/llm';
import { formatFor, NO_AESTHETIC } from '../backend/promptStyle';
import { enhanceWithImages } from '../backend/refEnhance';
import { runRefine } from '../ui/refine';
import { useT } from '../i18n';
import { useOptions } from '../backend/options';
import { openLightbox } from '../ui/Lightbox';
import { routeFirstMessage, setPendingLive } from './route';
import { useDirector } from '../store/director';
import { notify } from '../ui/dialog';

const MODELS = ['image-generate', 'image-edit', 'outpaint', 'video-generate'];

/** Simple mode: a Higgsfield-style composer on top of a feed. Runs a throw-away graph behind the scenes. */
export function SimpleView() {
  const T = useT();
  const runs = useGraph((s) => s.composerRuns);
  const cloud = useCloud((s) => s.cloud);
  useInstall((x) => x.missing);
  const [defId, setDefId] = useState('image-generate');
  const def = byId.get(defId)!;
  const [engineId, setEngineId] = useState(engineFor(def)!.id);
  const [prompt, setPrompt] = useState('');
  const [params, setParams] = useState<Record<string, Primitive>>(() => defaultParams(def, engineFor(def)!.id));
  const [refs, setRefs] = useState<Asset[]>([]);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  const file = useRef<HTMLInputElement>(null);

  const pickNode = (id: string) => { const d = byId.get(id)!; const e = engineOff(engineFor(d)!.id) ? d.engines!.find((x) => !engineOff(x.id))! : engineFor(d)!; setDefId(id); setEngineId(e.id); setParams(defaultParams(d, e.id)); };
  const pickEngine = (id: string) => { setEngineId(id); setParams({ ...defaultParams(def, id) }); };
  const allParams = useMemo(() => paramsFor(def, engineId), [def, engineId]);
  const strip = hasStrip(defId, engineId, allParams);
  const shown = useMemo(() => paramsFor(def, engineId).filter((p) => (!p.when || p.when(params))), [def, engineId, params]);
  const needsImage = def.inputs.some((i) => i.type === 'image' && !i.optional);

  const styleNow = () => ({ ...formatFor(defId, engineId), aesthetic: NO_AESTHETIC, extra_instructions: '' });
  const enhance = async () => {
    if (!prompt.trim()) return; setBusy(true); setNote('');
    try {
      const style = styleNow();
      const imgs = refs.filter((r) => r.type === 'image');
      setPrompt(imgs.length
        ? await enhanceWithImages({ idea: prompt, images: imgs, purpose: style.purpose, modelStyle: style })
        : await runLlm({ system: '', prompt, style }));
    } catch (e) { setNote((e as Error).message); } finally { setBusy(false); }
  };
  const refine = async () => {
    if (!prompt.trim()) return; setNote('');
    const style = styleNow(); const cur = prompt;
    const accepted = await runRefine(cur, (instruction) => runLlm({ system: '', prompt: cur, refine: instruction, style }));
    if (accepted) setPrompt(accepted.text);
  };
  // H3 speed-up (Turbo LoRA + optional 7+1 hi-res finish) rides along as an option card
  const [turbo, setTurbo] = useState({ on: false, lora: 'none', hires: true });
  const [steps, setSteps] = useState(8);
  const loras = useOptions('loras:h3', ['none']);
  const isH3 = defId === 'video-generate' && engineId !== 'ltx25';
  // the very first sentence of a fresh feed may be a request for a whole canvas or a Director production: open that mode and hand the sentence over
  const handOff = async (to: 'canvas' | 'director', text: string) => {
    const g = useGraph.getState();
    if (to === 'canvas') { setPendingLive(text); g.setMode('canvas'); g.setPanel('live'); setPrompt(''); return; }
    const d = useDirector.getState();
    if (d.project) {
      if (d.file) { try { await d.save(); } catch { /* keep going: the project stays open */ } d.close(); }
      else { g.setMode('director'); await notify(T('A Director project is open and not saved yet. Continue it there, or save it first.')); return; }
    }
    g.setMode('director'); setPrompt('');
    void useDirector.getState().send(text);
  };
  const [side, setSide] = useState(() => localStorage.getItem('canvers.rh.simple') ?? '');
  const go = () => {
    if (!runs.length && !refs.length) { const to = routeFirstMessage(prompt); if (to) { void handOff(to, prompt.trim()); return; } }
    const cards = isH3 && turbo.on ? [{ def: 'h3-turbo', params: (cloud ? { turbo: 'pdd', [engineId === 'h3-ref' ? 'turbo_lora_ref' : 'turbo_lora']: turbo.lora, turbo_steps: steps, hires: turbo.hires } : { turbo: 'pdd', turbo_lora: turbo.lora, hires: turbo.hires }) as Record<string, string | number | boolean> }] : [];
    void runComposer({ defId, engineId, prompt, params: { ...params, [BACKEND_PARAM]: side }, refs, cards });
  };

  return (
    <div className="simple">
      <div className="feed">
        {!runs.length && !open && <div className="hint"><h2>AI ONE Studio Canvers</h2><p>{T('Describe what you want below and press Generate.')}</p><p className="muted">{T('If your first sentence asks for a canvas, it opens the canvas; if it asks for a drama, ad, music video or other production, it opens the Director.')}</p></div>}
        {runs.map((r) => (
          <article key={r.id} className="sim-run">
            <div className="bubble user"><p className="run-prompt">{r.prompt}</p><time>{new Date(r.createdAt).toLocaleTimeString()}</time></div>
            <div className="bubble bot">
              <header><b>{r.engineLabel}</b>{r.results[0]?.meta?.seed !== undefined && <span className="muted">{T('Seed')} {String(r.results[0].meta.seed)}</span>}<span className="spacer" />{r.status === 'running' && <button className="btn small" onClick={() => stopNode(r.id)}>■ {T('Stop')}</button>}<button className="x" title={T('Delete')} onClick={() => useGraph.getState().removeComposerRun(r.id)}>✕</button></header>
              {r.status === 'running' && <div className="bar big"><b style={{ width: `${Math.max(6, r.pct)}%` }} /><em>{r.pct}%</em></div>}
              {r.status === 'error' && <div className="error">{T(r.error ?? "")}</div>}
              <div className="run-results">
                {r.results.map((a) => (
                  <RunImg key={a.id} a={a} onRef={() => setRefs((p) => [...p, a])} />
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="composer">
        {refs.length > 0 && <div className="refs">{refs.map((a, i) => <figure key={a.id}><img src={a.url} alt="" /><button onClick={() => setRefs(refs.filter((_, j) => j !== i))}>✕</button></figure>)}</div>}
        <textarea value={prompt} placeholder={defId === 'video-generate' ? T('Describe your video…') : T('Describe your image…')} onChange={(e) => setPrompt(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) go(); }} rows={2} />
        <div className="composer-bar">
          <select value={defId} onChange={(e) => pickNode(e.target.value)}>{MODELS.map((id) => <option key={id} value={id} disabled={cardOff(id, cloud) || !!cardNeed(id)}>{T(byId.get(id)!.title)}{cardOff(id, cloud) ? ` — ${T(NA_TEXT)}` : cardNeed(id) ? ` — ${cardNeed(id)}` : ''}</option>)}</select>
          {def.engines && <select value={engineId} onChange={(e) => pickEngine(e.target.value)}>{def.engines.filter((e) => e.id !== 'moss-r2i').map((e) => <option key={e.id} value={e.id} disabled={engineOff(e.id, cloud) || !!engineNeed(defId, e.id)}>{e.label}{engineNeed(defId, e.id) ? ` — ${engineNeed(defId, e.id)}` : ''}</option>)}</select>}
          <input ref={file} type="file" accept="image/*" multiple hidden onChange={async (e) => { const fs = [...(e.target.files ?? [])]; const as = await Promise.all(fs.map(importFile)); setRefs((p) => [...p, ...as]); e.target.value = ''; }} />
          <button className="btn" onClick={() => file.current?.click()}>＋ {T('Reference')}</button>
          <GalleryImageButton onPick={(a) => setRefs((p) => [...p, a])} />
          <button className="btn" onClick={() => setOpen((o) => !o)}>⚙ {T('Options')}</button>
          <button className="btn" disabled={busy || !prompt.trim()} onClick={() => void enhance()} title="LLM (Settings)">✨ {T('Enhance')}</button>
          <button className="btn" disabled={busy || !prompt.trim()} onClick={() => void refine()}>✎ {T('Refine')}</button>
          <span className="spacer" />
          {note && <span className="error-inline">{note}</span>}
          <BackendSwitch value={side} onChange={(v) => { localStorage.setItem('canvers.rh.simple', v); setSide(v); }} />
          <button className="btn primary big" disabled={!prompt.trim() && !needsImage} onClick={go}>{T('Generate')}</button>
        </div>
        {open && isH3 && (
          <div className="composer-opts turbo-opts">
            {<label className="field"><span className="field-label">{T('Turbo LoRA')}</span><select className="nodrag" value={turbo.lora} onChange={(e) => setTurbo({ ...turbo, lora: e.target.value })}>{(cloud ? ['none', ...CLOUD_TURBO_LORAS[engineId === 'h3-ref' ? 'ref' : 'fl']] : loras).map((o) => <option key={o}>{o}</option>)}</select></label>}
            {turbo.on && cloud && <label className="field"><span className="field-label">{T('Turbo steps')}</span><input type="number" min={1} max={16} value={steps} onChange={(e) => setSteps(Number(e.target.value) || 1)} /></label>}
            {turbo.on && <label className="field"><span className="field-label">{T('Split Sigma')}</span><input type="checkbox" checked={turbo.hires} onChange={(e) => setTurbo({ ...turbo, hires: e.target.checked })} /></label>}
          </div>
        )}
        {open && strip && <SwitchStrip defId={defId} params={allParams} values={params} set={(k, v) => { setParams({ ...params, [k]: v }); if (k === 'codec_lora') saveCodecPick(v === 'none' ? '' : String(v)); }}
          turbo={isH3 ? { on: turbo.on && turbo.lora !== 'none', usable: turbo.lora !== 'none', toggle: () => setTurbo({ ...turbo, on: !turbo.on }), title: turbo.lora !== 'none' ? `Turbo: ${turbo.on ? 'ON' : 'OFF'} (${T('Turbo LoRA (Basic)')})` : T('Turbo: pick a Turbo LoRA below first.') } : undefined}
          camera={!isH3 && defId !== 'upscale' ? { on: false, usable: false, toggle: () => undefined, title: T('Camera Prompt: use the Camera Prompt card in Canvas mode.') } : undefined} />}
        {open && <div className="composer-opts">{shown.filter((p) => !(strip && isStripParam(p))).map((p) => <Field key={p.id} def={p} value={params[p.id] ?? p.default} onChange={(v) => setParams({ ...params, [p.id]: v })} />)}</div>}
      </div>
    </div>
  );
}
export { addImports };

/** One result of a simple-mode run. When its file is gone (deleted from the gallery / disk) the actions are disabled. */
function RunImg({ a, onRef }: { a: Asset; onRef(): void }) {
  const T = useT();
  const [gone, setGone] = useState(false);
  useEffect(() => {
    let live = true;
    if (a.type === 'text' || !a.url) return;
    fetch(a.url, { method: 'HEAD' }).then((r) => { if (live && r.status === 404) setGone(true); }).catch(() => undefined);
    return () => { live = false; };
  }, [a.url]);
  return (
    <div className={`run-img${gone ? ' gone' : ''}`}>
      <div className={`run-media${gone || a.type === 'text' || a.type === 'audio' ? '' : ' zoomable'}`} title={gone ? undefined : T('Click to enlarge')} onClick={() => { if (!gone && (a.type === 'image' || a.type === 'video')) openLightbox({ url: a.url, type: a.type, name: a.file?.filename ?? (a.type === 'video' ? 'result.mp4' : 'result.png') }); }}>
        <AssetView asset={a} controls={false} onBroken={() => setGone(true)} />
        {a.type === 'video' && !gone && <span className="play-badge">▶</span>}
      </div>
      <div className="run-actions">
        <button className="btn" disabled={gone} onClick={() => download(a.url, a.file?.filename ?? 'result.png')}>{T('Download')}</button>
        <button className="btn" disabled={gone} onClick={onRef}>{T('Use as reference')}</button>
        <button className="btn" disabled={gone} onClick={() => { const g = useGraph.getState(); const id = g.addNode(a.type === 'video' ? 'import-video' : 'import', 100, 100); g.setResults(id, [a]); g.setMode('canvas'); }}>{T('To canvas')}</button>
      </div>
    </div>
  );
}
