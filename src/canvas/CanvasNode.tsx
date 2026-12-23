import { backendOf, BACKEND_PARAM, GPU_PARAM, isH3Card, useRh } from '../backend/rh';
import { BackendSwitch } from '../ui/BackendSwitch';
import { SearchSelect } from '../ui/SearchSelect';
import { cardNeed, engineNeed, engineLocal, cardLocal, cardDown, engineDown, optionDown, cardRhOff, useInstall } from '../backend/installNeed';
import { useRhSide } from '../backend/rhSide';
import { cardOff, engineOff, NA_TEXT } from '../backend/cloudLimits';
import { useCloud } from '../backend/cloud';
import { Fragment, memo, useEffect, useMemo, useRef, useState } from 'react';
import { parseWorkflow, candidates } from '../backend/workflow';
import { libThumb } from '../backend/assetlib';
import { krea2EditAround } from './Krea2Edit';
import { Handle, Position, NodeResizer, type NodeProps } from '@xyflow/react';
import { useGraph } from '../store/graph';
import { byId, engineFor, paramsFor } from '../registry';
import { PORT_COLORS, type Asset, type GraphNode, type PortDef } from '../types';
import { Field, AutoText, ImeTextarea } from '../ui/Controls';
import { CardSwitches, hasStrip, isStripParam } from '../ui/SwitchStrip';
import { TaoMateInfo } from './TaoMateInfo';
import { AssetView } from './AssetView';
import { ToAssetButton } from '../ui/RegisterAsset';
import { GalleryImageButton } from '../ui/ImageGalleryPick';
import { activeAsset, portAssets, shownAsset, useUpstream } from './helpers';
import { runNode, stopNode, addImports, download } from '../engine/actions';
import { importFile, enhanceInstruction } from '../engine/run';
import { runLlm } from '../backend/llm';
import { PromptTools, NoteTools } from './PromptTools';
import { IdeogramLayout } from './IdeogramLayout';
import { CameraBody } from './CameraBody';
import { AngleBody, isAngleParam } from './AngleBody';
import { PairApply } from '../director/PairApply';
import { useSensitive } from '../backend/sensitive';
import { useSettings } from '../store/settings';
import { t, useT } from '../i18n';
import { HostCard } from '../host/HostCard';

const KIND_COLOR: Record<string, string> = { source: '#8b7bff', edit: '#4f8dff', generate: '#34c98e', llm: '#c08bff', output: '#ff9d3d', note: '#e6c34a' };

/** Numbered strip for a multi-image input: shows which connection is @image1, @image2 … and lets you reorder them. */
function RefOrder({ nodeId, inp }: { nodeId: string; inp: PortDef }) {
  const T = useT();
  const edges = useGraph((s) => s.edges);
  const nodes = useGraph((s) => s.nodes);
  const hiddenSet = useSensitive((st) => st.items);
  const revealAll = useSensitive((st) => st.revealAll);
  const list = edges.filter((e) => e.target === nodeId && e.targetHandle === inp.id);
  // Asset Library images are named by their @name, plain images by @image1, @image2 …
  const [libNames, setLibNames] = useState<Record<string, string>>({});
  const hasLib = list.some((e) => nodes.find((n) => n.id === e.source)?.defId === 'asset-library');
  // the tag a library image answers to is the alias / name the library can read, else its id (a name with "-" is not readable, so that asset is @<id>)
  const libIds = list.flatMap((e) => { const n = nodes.find((x) => x.id === e.source); return n?.defId === 'asset-library' ? String(n.params.ids ?? '').split(/[,\s]+/).filter(Boolean) : []; });
  const libKey = libIds.join(',');
  useEffect(() => { if (libIds.length) void import('../backend/assetlib').then((m) => m.resolveRefs('assets', undefined, libIds)).then((r) => setLibNames(Object.fromEntries((r.attached ?? []).map((a) => [String(a.id), String(a.mention || a.alias || a.id)])))).catch(() => undefined); }, [libKey]);
  if (!list.length) return null;
  // one chip per image: an Asset Library card hands over every picked image, other cards their shown result
  type Chip = { e: (typeof list)[number]; thumb: string; aid?: number; first: boolean };
  const chips: Chip[] = list.flatMap((e): Chip[] => {
    const src = nodes.find((n) => n.id === e.source);
    if (!src) return [{ e, thumb: '', first: true }];
    if (src.defId === 'asset-library') {
      const ran = portAssets(src, e.sourceHandle).filter((x) => x.type === 'image');
      const ids = String(src.params.ids ?? '').split(/[,\s]+/).filter(Boolean);   // not run yet: the picked library images
      const n = Math.max(ran.length, ran.length ? 0 : ids.length, 1);
      return Array.from({ length: n }, (_, k) => {
        const aid = (ran[k]?.meta as { assetId?: number } | undefined)?.assetId ?? (ids[k] !== undefined ? Number(ids[k]) : undefined);
        return { e, first: k === 0, aid, thumb: ran[k]?.url || (ids[k] !== undefined ? libThumb(ids[k]) : '') };
      });
    }
    const a = shownAsset(nodes, edges, src, e.sourceHandle);
    return [{ e, first: true, thumb: a?.url ?? '', aid: (a?.meta as { assetId?: number } | undefined)?.assetId }];
  });
  return (
    <div className="ref-order" title={T('Order of the connected images — use @image1, @image2 … in the prompt')}>
      {chips.map((c, i) => {
        const ei = list.findIndex((x) => x.id === c.e.id);
        const lib = c.aid !== undefined && nodes.find((n) => n.id === c.e.source)?.defId === 'asset-library';
        const plainNo = chips.slice(0, i + 1).filter((x) => !(x.aid !== undefined && nodes.find((n) => n.id === x.e.source)?.defId === 'asset-library')).length;
        return (
          <div key={`${c.e.id}:${i}`} className="ref-chip nodrag">
            {c.thumb ? <img className={c.aid !== undefined && hiddenSet.has(`reflib/${c.aid}`) && !revealAll ? 'blurred' : ''} src={c.thumb} alt="" onError={(ev) => { ev.currentTarget.style.visibility = 'hidden'; }} /> : <i />}
            <b className="goto" title={T('Go to this image card')} onClick={() => useGraph.getState().focusNode(c.e.source)}>{lib ? `@${libNames[String(c.aid)] ?? c.aid}` : `@image${plainNo}`}</b>
            {list.length > 1 && c.first && <span className="mv"><button disabled={ei === 0} onClick={() => useGraph.getState().moveEdge(c.e.id, -1)}>◀</button><button disabled={ei === list.length - 1} onClick={() => useGraph.getState().moveEdge(c.e.id, 1)}>▶</button></span>}
          </div>
        );
      })}
    </div>
  );
}

function PortRow({ nodeId, inp, out }: { nodeId: string; inp?: PortDef; out?: PortDef }) {
  return (
    <div className="port-row">
      <div className="port in">
        {inp && <>
          <Handle id={inp.id} type="target" position={Position.Left} style={{ background: PORT_COLORS[inp.type] }} />
          <span className={inp.optional ? 'opt' : ''}>{t(inp.label)}{inp.multi ? ' +' : ''}</span>
        </>}
      </div>
      <div className="port out">
        {out && <>
          <span>{t(out.label)}</span>
          <Handle id={out.id} type="source" position={Position.Right} style={{ background: PORT_COLORS[out.type] }} />
        </>}
      </div>
    </div>
  );
}

/** Pick several of a card's stacked clips and send them, in the order picked, to the Video Stitch it is wired to. */
function ClipPicker({ node, clips }: { node: GraphNode; clips: Asset[] }) {
  const T = useT();
  const setPick = useGraph((s) => s.setPick);
  const pick = node.pick ?? [];
  const toggle = (a: Asset) => setPick(node.id, pick.includes(a.id) ? pick.filter((x) => x !== a.id) : [...pick, a.id]);
  return (
    <div className="clip-pick nodrag nowheel">
      <div className="clip-pick-head">
        <b>{T('Clips for the stitch')}</b>
        <span className="muted">{pick.length ? `${pick.length} ${T('picked, sent in this order')}` : T('none picked: only the shown clip is sent')}</span>
        <button onClick={() => setPick(node.id, clips.map((a) => a.id))}>{T('All')}</button>
        <button onClick={() => setPick(node.id, [])}>{T('Clear')}</button>
      </div>
      <div className="clip-pick-row">
        {clips.map((a, i) => {
          const n = pick.indexOf(a.id); const f = a.file;
          return (
            <button key={a.id} className={`clip-tile${n >= 0 ? ' on' : ''}`} onClick={() => toggle(a)} title={f?.filename}>
              {f && <img loading="lazy" draggable={false} alt="" src={`/ltx25_one/thumb?filename=${encodeURIComponent(f.filename)}&subfolder=${encodeURIComponent(f.subfolder)}`} />}
              <span className="clip-idx">{i + 1}</span>
              {n >= 0 && <span className="clip-num">{n + 1}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Results({ id }: { id: string }) {
  const node = useGraph((s) => s.nodes.find((n) => n.id === id))!;
  const openViewer = useGraph((s) => s.openViewer);
  const setActive = useGraph((s) => s.setActive);
  const def = byId.get(node.defId)!;
  const main = portAssets(node, def.outputs[0]?.id);
  const stitchLinked = useGraph((s) => s.edges.some((e) => e.source === id && s.nodes.find((n) => n.id === e.target)?.defId === 'video-stitch'));
  let others = def.outputs.slice(1).map((o) => ({ o, a: activeAsset(node, o.id) })).filter((x) => x.a);
  let cur = activeAsset(node, def.outputs[0]?.id);
  if (!cur && def.id === 'comfy-workflow' && others.length) { cur = others[0].a; others = []; } // video-only result
  // node v1.92.0 UPSCALE: each method keeps its own result; switching the method shows that one against the source, at the same bar position
  const [split, setSplit] = useState(50);
  const method = def.id === 'upscale' ? engineFor(def, node.engineId)?.id : undefined;
  useEffect(() => {
    if (!method) return;
    const i = main.map((a) => a.meta?.method).lastIndexOf(method);
    if (i >= 0 && main[node.activeResult]?.meta?.method !== method) setActive(id, i);
  }, [method]);
  const before = def.id === 'upscale' && typeof cur?.meta?.sourceUrl === 'string' ? cur.meta.sourceUrl : '';
  if (!cur && !others.length) return null;
  return (
    <div className="results">
      {cur && before && (
        <div className="compare nodrag" onDoubleClick={() => openViewer(id)} onMouseMove={(e) => { if (e.buttons === 1) { const r = e.currentTarget.getBoundingClientRect(); setSplit(Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100))); } }}>
          <img src={cur.url} alt="" draggable={false} />
          <div className="compare-top" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}><img src={before} alt="" draggable={false} /></div>
          <input type="range" min={0} max={100} value={split} onChange={(e) => setSplit(+e.target.value)} />
          <div className="compare-tags"><span>Before</span><span>After · {engineFor(def, String(cur.meta!.method))?.label.split(' ')[0]}</span></div>
          {main.length > 1 && (
            <div className="pager">
              <button onClick={() => setActive(id, node.activeResult - 1)} disabled={node.activeResult <= 0}>‹</button>
              <span>{Math.min(node.activeResult, main.length - 1) + 1}/{main.length}</span>
              <button onClick={() => setActive(id, node.activeResult + 1)} disabled={node.activeResult >= main.length - 1}>›</button>
            </div>)}
        </div>)}
      {cur && !before && (
        <div className="result-frame nodrag" onDoubleClick={() => openViewer(id)}>
          <AssetView asset={cur} />
          {main.length > 1 && (
            <div className="pager">
              <button onClick={() => setActive(id, node.activeResult - 1)} disabled={node.activeResult <= 0}>‹</button>
              <span>{Math.min(node.activeResult, main.length - 1) + 1}/{main.length}</span>
              <button onClick={() => setActive(id, node.activeResult + 1)} disabled={node.activeResult >= main.length - 1}>›</button>
            </div>
          )}
        </div>
      )}
      {def.kind === 'generate' && cur?.type === 'image' && <ToAssetButton asset={cur} />}
      {stitchLinked && main.length > 1 && main[0]?.type === 'video' && <ClipPicker node={node} clips={main} />}
      {others.length > 0 && <div className="mini-results">{others.map(({ o, a }) => <figure key={o.id}><AssetView asset={a!} controls={false} /><figcaption>{t(o.label)}</figcaption></figure>)}</div>}
    </div>
  );
}

function ImportBody({ id }: { id: string }) {
  const node = useGraph((s) => s.nodes.find((n) => n.id === id))!;
  const ref = useRef<HTMLInputElement>(null);
  const T = useT();
  return (
    <div className="import-body">
      <input ref={ref} type="file" accept={node.defId === 'import-audio' ? 'audio/*' : node.defId === 'import-video' ? 'video/*' : 'image/*'} multiple hidden onChange={(e) => { void addImports([...(e.target.files ?? [])].slice(1), { x: node.x + 340, y: node.y }); const f = e.target.files?.[0]; if (f) void replaceImport(id, f); e.target.value = ''; }} />
      <button className="btn nodrag" onClick={() => ref.current?.click()}>{node.results.length ? T('Replace…') : T('Choose file…')}</button>
      {node.defId === 'import' && <GalleryImageButton onPick={(a) => useGraph.getState().setResults(id, [a])} />}
      <span className="muted">{T('or drop a file on the canvas')}</span>
    </div>
  );
}

async function replaceImport(id: string, f: File) {
  const g = useGraph.getState();
  g.setRuntime(id, { status: 'running', pct: 30, label: 'uploading…' });
  try { g.setResults(id, [await importFile(f)]); g.setRuntime(id, { status: 'idle', pct: 100 }); }
  catch (e) { g.setRuntime(id, { status: 'error', error: (e as Error).message }); }
}

/** @names of the Asset Library cards wired into this prompt, as clickable chips (cut the wire and the chips go away). */
function MentionBar({ id }: { id: string }) {
  const T = useT();
  const nodes = useGraph((s) => s.nodes);
  const edges = useGraph((s) => s.edges);
  const libs = edges.filter((e) => e.target === id).map((e) => nodes.find((n) => n.id === e.source)).filter((n) => n?.defId === 'asset-library');
  const key = libs.map((n) => `${n!.id}:${n!.params.ids ?? ''}:${n!.results.length}`).join('|');
  const [names, setNames] = useState<string[]>([]);
  useEffect(() => {
    let live = true;
    const fromRuns = libs.flatMap((n) => n!.results.filter((a) => a.port === 'mentions').flatMap((a) => (a.text ?? '').split(/\s+/).filter(Boolean).map((t) => t.replace(/^@/, ''))));
    if (fromRuns.length || !libs.length) { setNames([...new Set(fromRuns)]); return; }
    // not run yet: look the chosen ids up in the library
    const ids = new Set(libs.flatMap((n) => String(n!.params.ids ?? '').split(/[,\s]+/).filter(Boolean)));
    void import('../backend/assetlib').then((m) => m.listAssets()).then((a) => { if (live) setNames(a.filter((x) => ids.has(String(x.id)) && x.kind !== 'audio').map((x) => x.name)); }).catch(() => undefined);
    return () => { live = false; };
  }, [key]);
  if (!libs.length || !names.length) return null;
  const add = (n: string) => { const g = useGraph.getState(); const cur = String(g.nodes.find((x) => x.id === id)?.params.text ?? ''); g.setParam(id, 'text', `${cur}${cur && !/\s$/.test(cur) ? ' ' : ''}@${n} `); };
  return <div className="mentions nodrag" title={T('Asset Library names — click to add')}>{names.map((n) => <button key={n} className="chip" onClick={() => add(n)}>@{n}</button>)}</div>;
}

function WorkflowBody({ id }: { id: string }) {
  const T = useT();
  const node = useGraph((s) => s.nodes.find((n) => n.id === id))!;
  const set = useGraph((s) => s.setParam);
  const ref = useRef<HTMLInputElement>(null);
  const src = String(node.params.workflow ?? '');
  const parsed = useMemo(() => parseWorkflow(src), [src]);
  const cand = useMemo(() => (parsed.graph ? candidates(parsed.graph) : null), [parsed.graph]);
  const load = async (f: File) => {
    const text = await f.text();
    const p = parseWorkflow(text);
    set(id, 'workflow', text);
    if (p.graph) {
      const c = candidates(p.graph);
      set(id, 'prompt_target', c.text[0]?.key ?? ''); set(id, 'image_target', c.image[0]?.key ?? ''); set(id, 'image2_target', c.image[1]?.key ?? '');
      set(id, 'video_target', c.video[0]?.key ?? ''); set(id, 'seed_target', c.seed[0]?.key ?? '');
    }
  };
  const pick = (param: string, label: string, list: { key: string; label: string }[]) => (
    <label className="field"><span className="field-label">{T(label)}</span>
      <select className="nodrag" value={String(node.params[param] ?? '')} onChange={(e) => set(id, param, e.target.value)}>
        <option value="">—</option>{list.map((f) => <option key={f.key} value={f.key}>{f.label}</option>)}
      </select></label>
  );
  return (
    <div className="params">
      <input ref={ref} type="file" accept=".json,application/json" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) void load(f); e.target.value = ''; }} />
      <button className="btn nodrag" onClick={() => ref.current?.click()}>{src ? T('Replace workflow…') : T('Load workflow (API JSON)…')}</button>
      {parsed.error && <div className="error">{parsed.error}</div>}
      {cand && <>
        <small className="muted">{Object.keys(parsed.graph!).length} nodes</small>
        {pick('prompt_target', 'Prompt field', cand.text)}{pick('image_target', 'Image 1 field', cand.image)}{pick('image2_target', 'Image 2 field', cand.image)}
        {pick('video_target', 'Video field', cand.video)}{pick('seed_target', 'Seed field', cand.seed)}
      </>}
    </div>
  );
}

function MelodyBody({ id }: { id: string }) {
  const T = useT();
  const node = useGraph((s) => s.nodes.find((n) => n.id === id))!;
  const info = useMemo(() => { try { const j = JSON.parse(String(node.params.melody || '{}')); return j.notes ? `${j.notes.length} ${T('notes')} · ${j.bpm} BPM · ${j.key}` : ''; } catch { return ''; } }, [node.params.melody]);
  return (
    <div className="import-body">
      <button className="btn nodrag" onClick={() => useGraph.getState().openMelody(id)}>🎹 {T('Open melody editor')}</button>
      <span className="muted">{info || T('empty — open the editor')}</span>
    </div>
  );
}

function AssetLibBody({ id }: { id: string }) {
  const T = useT();
  const node = useGraph((s) => s.nodes.find((n) => n.id === id))!;
  const ids = String(node.params.ids ?? '').split(/[,\s]+/).filter(Boolean);
  const project = String(node.params.project ?? '');
  const [proj, setProj] = useState<{ ids: string[]; name: string } | null>(null);
  const [names, setNames] = useState<Record<string, string>>({});
  useEffect(() => {
    let live = true;
    void import('../backend/assetlib').then(async (m) => {
      const all = await m.listAssets(); if (live) setNames(Object.fromEntries(all.map((a) => [String(a.id), a.name])));
      if (project) { const p = (await m.listProjects()).find((x) => String(x.id) === project); if (live) setProj(p ? { name: p.name, ids: (p.items ?? []).map((i) => String(i.asset_id)) } : null); } else if (live) setProj(null);
    }).catch(() => undefined);
    return () => { live = false; };
  }, [project, node.params.ids]);
  const shown = project ? proj?.ids ?? [] : ids;
  const hiddenSet = useSensitive((st) => st.items);
  const revealAll = useSensitive((st) => st.revealAll);
  useEffect(() => { void useSensitive.getState().load(); }, []);
  return (
    <div className="import-body">
      <button className="btn nodrag" onClick={() => useGraph.getState().openAssetPicker(id)}>📚 {T('Choose from library…')}</button>
      <span className="muted">{project ? `${T('Project')}: ${proj?.name ?? '#' + project}` : ids.length ? `${ids.length} ${T('assets')}` : T('nothing chosen yet')}</span>
      {shown.length > 0 && (
        <div className="asset-chosen nodrag">
          {shown.map((i) => (
            <figure key={i} title={`@${names[i] ?? i}`} className={hiddenSet.has(`reflib/${i}`) && !revealAll ? 'blurred' : ''}>
              <img src={`/tj_node/reflib/thumb/${i}`} alt="" loading="lazy" />
              <figcaption>@{names[i] ?? i}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}

function FacePickBody({ id }: { id: string }) {
  const T = useT();
  const node = useGraph((s) => s.nodes.find((n) => n.id === id))!;
  const url = useUpstream(id, 'video')?.url;
  const { fr_start, fr_length, fr_source, picks, pick_range } = node.params;
  const range = `${fr_start || 0},${fr_length || 0}`;
  // a new source starts over (whole clip); another range makes the picked faces wrong
  useEffect(() => {
    const set = (k: string, v: string | number) => useGraph.getState().setParam(id, k, v);
    if (url && url !== fr_source) {
      if (fr_source) { set('fr_start', 0); set('fr_length', 0); set('picks', ''); set('pick_range', '0,0'); }
      set('fr_source', url);
    } else if (pick_range === undefined) { if (picks) set('pick_range', range); }
    else if (picks && pick_range !== range) set('picks', '');
  }, [url, range, picks]);
  if (node.params.select !== 'manual') return null;
  return (
    <div className="import-body">
      <button className="btn nodrag" onClick={() => useGraph.getState().openFacePicker(id)}>🙂 {T('Pick faces')}</button>
      <span className="muted">{node.params.pick_mode === 'xy' && node.params.picks ? `${T('clicked at frame')} ${String(node.params.picks).split(',')[2]}` : String(node.params.picks || '') || T('none picked')}</span>
    </div>
  );
}

function DisplayBody({ id, defId }: { id: string; defId: string }) {
  const a = useUpstream(id, defId === 'compare' ? 'a' : 'image');
  const b = useUpstream(id, 'b');
  const openViewer = useGraph((s) => s.openViewer);
  const name = useGraph((s) => String(s.nodes.find((n) => n.id === id)?.params.name ?? 'canvers'));
  const T = useT();
  const [pos, setPos] = useState(50);
  if (defId === 'compare') {
    if (!a || !b) return <div className="empty">{T('Connect A and B')}</div>;
    return (
      <div className="compare nodrag" onMouseMove={(e) => { if (e.buttons === 1) { const r = e.currentTarget.getBoundingClientRect(); setPos(Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100))); } }}>
        <img src={b.url} alt="" draggable={false} />
        <div className="compare-top" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}><img src={a.url} alt="" draggable={false} /></div>
        <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(+e.target.value)} />
      </div>
    );
  }
  if (!a) return <div className="empty">{T('Nothing connected yet')}</div>;
  return (
    <div className="result-frame nodrag" onDoubleClick={() => openViewer(id)}>
      <AssetView asset={a} />
      {defId === 'export' && a.type !== 'text' && (
        <button className="btn primary dl" onClick={() => download(a.url, `${name}.${a.type === 'video' ? 'mp4' : 'png'}`)}>{T('Download')}</button>
      )}
    </div>
  );
}

/** the seed the shown result was made with (a random one too); a click puts it into the seed field */
function LastSeed({ node, set }: { node: GraphNode; set: (n: number) => void }) {
  const T = useT();
  const m = node.results[Math.min(node.activeResult, node.results.length - 1)]?.meta as { seed?: number; postSeed?: number; postProcess?: boolean } | undefined;
  const n = m?.postProcess ? m.postSeed : m?.seed;
  if (typeof n !== 'number' || Number(node.params.seed) === n) return null;
  return <button type="button" className="last-seed nodrag" title={T('Use this seed again')} onClick={() => set(n)}>{T('Seed of this result')}: {n}</button>;
}

export const CanvasNode = memo(function CanvasNode(props: NodeProps) {
  const isHost = useGraph((s) => s.nodes.find((n) => n.id === props.id)?.defId.startsWith('host:') ?? false);
  return isHost ? <HostCard id={props.id} selected={props.selected} /> : <PlainNode {...props} />;
});

/** the live preview: an animated clip (video/mp4) while a video is being sampled, a still image otherwise */
function PreviewMedia({ src, className }: { src: string; className: string }) {
  // click = play / pause; the frames keep arriving as new clips, so the choice is kept across them
  const [paused, setPaused] = useState(false);
  if (!src.startsWith('data:video')) return <img className={className} src={src} alt="" />;
  return <video className={className} src={src} autoPlay={!paused} loop muted playsInline title={paused ? 'Play' : 'Pause'} style={{ cursor: 'pointer' }}
    onClick={(e) => { const v = e.currentTarget; if (v.paused) { void v.play(); setPaused(false); } else { v.pause(); setPaused(true); } }} />;
}

const boxCount = (s: unknown): number => { try { const j = JSON.parse(String(s || '[]')); return Array.isArray(j) ? j.length : 0; } catch { return 0; } };

const PlainNode = memo(function PlainNode({ id, selected }: NodeProps) {
  const node = useGraph((s) => s.nodes.find((n) => n.id === id));
  const rt = useGraph((s) => s.runtime[id]);
  const setParam = useGraph((s) => s.setParam);
  const setEngine = useGraph((s) => s.setEngine);
  const setTitle = useGraph((s) => s.setTitle);
  const openPainter = useGraph((s) => s.openPainter);
  const openBoxEditor = useGraph((s) => s.openBoxEditor);
  const llmBackend = useSettings((s) => s.llm.backend);
  const [adv, setAdv] = useState(false);
  const [editing, setEditing] = useState(false);
  const T = useT();
  const cloud = useCloud((s) => s.cloud);
  // every hook stays above the early returns: a card being removed renders once without its node
  useInstall((s) => s.missing);   // redraw when the installed node list arrives
  useRh((s) => s.def);
  useRh((s) => s.down);
  const optRh = useRhSide(id);
  if (!node) return null;
  const def = byId.get(node.defId);
  if (!def) return null;

  const color = KIND_COLOR[def.kind] ?? '#888';
  const params = paramsFor(def, node.engineId);
  const strip = hasStrip(def.id, engineFor(def, node.engineId)?.id, params);   // Grain · Camera · Turbo · CodecOPSD icon row
  const shown = params.filter((p) => !(def.id === 'camera-angle' && isAngleParam(p.id)) && !(strip && isStripParam(p)) && (adv || !p.advanced) && (!p.when || p.when(node.params)) && !(def.id === 'comfy-workflow' && /target$|^workflow$/.test(p.id)) && !(def.id === 'melody-editor') && !(def.id === 'asset-library') && !(def.id === 'face-refine' && (p.id === 'picks' || p.id === 'pick_mode')));
  const hasAdv = params.some((p) => p.advanced);
  const rows = Math.max(def.inputs.length, def.outputs.length);
  const running = rt?.status === 'running';
  const runnable = def.kind === 'generate' || def.kind === 'llm' || def.kind === 'edit' && def.id !== 'router';
  const engine = engineFor(def, node.engineId);
  const off = cardOff(def.id, cloud) || engineOff(engine?.id, cloud);
  const rh = backendOf(node.params[BACKEND_PARAM]) === 'rh';
  const need = cardNeed(def.id) || engineNeed(def.id, engine?.id);
  const dead = cardDown(def.id, rh);
  const blocked = dead || engineDown(engine?.id, rh) || params.some((p) => (!p.when || p.when(node.params)) && optionDown(p.id, String(node.params[p.id] ?? p.default), rh));
  // result cards can be made as big or as small as you like
  const viewerCard = def.id === 'preview' || def.id === 'compare' || def.id === 'export' || def.id === 'prompt';

  if (def.kind === 'note') {
    return (
      <div className={`cnode note ${selected ? 'sel' : ''}`}>
        <NodeResizer minWidth={160} minHeight={90} isVisible={selected} />
        {/* a plain textarea that fills the card: text stays inside, long notes scroll */}
        <ImeTextarea className="note-text nodrag nowheel" value={String(node.params.text ?? '')} onChange={(v) => setParam(id, 'text', v)} placeholder="…" />
        <NoteTools id={id} />
      </div>
    );
  }

  return (
    <div className={`cnode ${viewerCard ? 'vc' : ''} ${def.id === 'prompt' && node.h ? 'pc' : ''} ${selected ? 'sel' : ''} ${running ? 'running' : ''} ${rt?.status === 'error' ? 'err' : ''} ${dead ? 'dead' : ''}`} style={{ width: node.w ?? 300, ...(viewerCard && node.h ? { height: node.h } : {}), ['--k' as string]: color, ...(node.color ? { background: node.color } : {}), ...(node.textColor ? { color: node.textColor, ['--fg' as string]: node.textColor, ['--muted' as string]: `color-mix(in srgb, ${node.textColor} 68%, transparent)` } : {}) }}>
      {running && <div className="run-overlay"><span className="spin" /><b>RUNNING…</b>{rt?.label && <em>{rt.label}</em>}</div>}
      <div className="cnode-head">
        <i className="dot" />
        {editing
          ? <input className="title-edit nodrag" autoFocus defaultValue={node.title ?? t(def.title)} onBlur={(e) => { setTitle(id, e.target.value); setEditing(false); }} onKeyDown={(e) => { e.stopPropagation(); if (e.key === 'Enter') (e.target as HTMLInputElement).blur(); }} />
          : <span className="title" onDoubleClick={() => setEditing(true)} title={def.description}>{node.title ?? t(def.title)}</span>}
        {def.id === 'llm-tj' && <span className="chip" title="Change in Settings → LLM">{llmBackend}</span>}
        {def.planned && <span className="chip warn">{T('planned')}</span>}
        <span className="spacer" />
        {cardLocal(def.id, rh) && <i className="ldot" title="Local Backend" />}
        {runnable && (running
          ? <button className="run stop nodrag" title={T('Stop')} onClick={() => stopNode(id)}>■</button>
          : <button className="run nodrag" disabled={off || !!need || blocked} title={off ? T(NA_TEXT) : need || T('Run')} onClick={() => void runNode(id)}>▶</button>)}
      </div>

      {def.kind === 'generate' && !def.planned && <BackendSwitch value={node.params[BACKEND_PARAM]} onChange={(v) => setParam(id, BACKEND_PARAM, v)} />}
      {isH3Card(def.id, engine?.id) && backendOf(node.params[BACKEND_PARAM]) === 'rh' && (
        <select className="engine nodrag" title={T('RunningHub GPU (H3 only). 15 s at 2.0 MP needs 48 GB. 48 GB costs more points.')} value={node.params[GPU_PARAM] === 'plus' ? 'plus' : ''} onChange={(e) => setParam(id, GPU_PARAM, e.target.value)}>
          <option value="">GPU 24GB</option><option value="plus">GPU 48GB</option>
        </select>
      )}
      {(off || need || cardRhOff(def.id, optRh)) && <div className="na-note">{off || cardRhOff(def.id, optRh) ? T(NA_TEXT) : need}</div>}
      {def.engines && def.engines.length > 1 && def.engines.some((e) => engineLocal(e.id, rh)) && (
        <SearchSelect className="engine" value={engine?.id ?? ''} options={def.engines.map((e) => e.id)} labels={Object.fromEntries(def.engines.map((e) => [e.id, e.label]))} onChange={(v) => setEngine(id, v)}
          need={(v) => (engineOff(v, cloud) ? T(NA_TEXT) : engineNeed(def.id, v))} local={(v) => engineLocal(v, rh)} off={(v) => engineDown(v, rh)} />
      )}
      {def.engines && def.engines.length > 1 && !def.engines.some((e) => engineLocal(e.id, rh)) && (
        <select className="engine nodrag" value={engine?.id} onChange={(e) => setEngine(id, e.target.value)}>
          {def.engines.map((e) => <option key={e.id} value={e.id} disabled={engineOff(e.id, cloud) || !!engineNeed(def.id, e.id)}>{e.label}{engineOff(e.id, cloud) ? ` — ${T(NA_TEXT)}` : engineNeed(def.id, e.id) ? ` — ${engineNeed(def.id, e.id)}` : ''}</option>)}
        </select>
      )}
      {def.engines && def.engines.length === 1 && <div className="engine-fixed">{engine?.label}</div>}

      {rows > 0 && <div className="ports">{Array.from({ length: rows }, (_, i) => <PortRow key={i} nodeId={id} inp={def.inputs[i]} out={def.outputs[i]} />)}</div>}
      {def.inputs.filter((i) => i.multi && i.type === 'image').map((i) => <RefOrder key={i.id} nodeId={id} inp={i} />)}

      {(def.id === 'import' || def.id === 'import-audio' || def.id === 'import-video') && <ImportBody id={id} />}
      {(def.id === 'export' || def.id === 'preview' || def.id === 'compare') && <DisplayBody id={id} defId={def.id} />}

      {def.id === 'comfy-workflow' && <WorkflowBody id={id} />}
      {def.id === 'camera-angle' && <AngleBody id={id} family={engine?.family ?? ''} />}
      {shown.length > 0 && (
        <div className="params">
          {shown.map((p) => {
            const around = def.id === 'krea2-edit' ? krea2EditAround(id, p.id) : {};
            return <Fragment key={p.id}>{around.before}{strip && p.id === 'seed' && <CardSwitches id={id} defId={def.id} params={params} />}<Field def={p} value={node.params[p.id] ?? p.default} onChange={(v) => setParam(id, p.id, v)} bil={{ id, params: node.params, set: (k, v) => setParam(id, k, v) }} />{p.id === 'seed' && <LastSeed node={node} set={(n) => setParam(id, 'seed', n)} />}{around.after}</Fragment>;
          })}
        </div>
      )}
      {def.id === 'image-generate' && engine?.id === 'ideogram46' && <IdeogramLayout id={id} />}
      {def.id === 'prompt' && <MentionBar id={id} />}
      {def.id === 'prompt' && <PromptTools id={id} />}
      {def.id === 'prompt' && <PairApply id={id} />}
      {engine?.id === 'taomate' && <TaoMateInfo />}
      {strip && !shown.some((p) => p.id === 'seed') && <CardSwitches id={id} defId={def.id} params={params} />}
      {hasAdv && <button className="adv-toggle nodrag" onClick={() => setAdv((v) => !v)}>{adv ? '▾' : '▸'} {T('Advanced')}</button>}

      {def.id === 'camera-control' && <CameraBody id={id} />}
      {def.id === 'melody-editor' && <MelodyBody id={id} />}
      {def.id === 'asset-library' && <AssetLibBody id={id} />}
      {def.id === 'face-refine' && <FacePickBody id={id} />}
      {def.id === 'painter' && <button className="btn nodrag open-painter" onClick={() => openPainter(id)}>{T('Open painter')}</button>}
      {def.id === 'video-preview' && (rt?.preview ? <PreviewMedia src={rt.preview} className="vp-img nodrag" /> : <div className="vp-empty">{T('The live video appears here while it is generated')}</div>)}
      {def.id === 'moss-bboxes' && <button className="btn nodrag open-painter" onClick={() => openBoxEditor(id)}>{T('Edit boxes')} ({boxCount(node.params.boxes)})</button>}

      {running && rt?.preview && def.id !== 'video-preview' && <div className="live-own"><PreviewMedia src={rt.preview} className="vp-img nodrag" /></div>}
      {running && <div className="bar"><b style={{ width: `${Math.max(4, rt!.pct)}%` }} /><em>{rt!.label ?? `${rt!.pct}%`}</em></div>}
      {rt?.status === 'error' && <div className="error">{T(rt.error ?? "")}</div>}

      {def.kind !== 'output' && (def.kind !== 'source' || def.id === 'import' || def.id === 'import-audio' || def.id === 'import-video') && <Results id={id} />}
      <NodeResizer minWidth={viewerCard ? 120 : 240} maxWidth={viewerCard ? undefined : 720} isVisible={selected} handleStyle={{ width: 8, height: 8 }} lineStyle={{ opacity: 0 }} onResizeEnd={(_, p) => useGraph.getState().setSize(id, p.width, p.height)} keepAspectRatio={false} />
    </div>
  );
});
