import { useEffect, useMemo, useRef, useState } from 'react';
import { askConfirm, askText } from '../ui/dialog';
import { useSensitive } from '../backend/sensitive';
import { useGraph } from '../store/graph';
import { useUpstream } from './helpers';
import { useT } from '../i18n';
import { categoryCounts, loadCategories, onCategoriesChanged, deleteProject, saveProject, deleteAsset, libThumb, listAssets, listProjects, registerAsset, type LibAsset, type LibProject } from '../backend/assetlib';
import { frRange, parsePoint, scanFaces, videoInfo, type FaceShot } from '../backend/faceRefine';
import { ensureInput } from '../backend/comfy';
import { byId } from '../registry';
import { useRh } from '../backend/rh';
import type { Asset } from '../types';

/** Asset Library: choose characters / places / props (or a whole project) for the Asset Library card. */
export function AssetPicker() {
  const T = useT();
  const id = useGraph((s) => s.assetPicker);
  const node = useGraph((s) => s.nodes.find((n) => n.id === s.assetPicker));
  const [assets, setAssets] = useState<LibAsset[]>([]);
  const [projects, setProjects] = useState<LibProject[]>([]);
  const [q, setQ] = useState(''); const [cat, setCat] = useState('');
  const [sel, setSel] = useState<string[]>([]); const [project, setProject] = useState('');
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const hiddenSet = useSensitive((st) => st.items);
  const revealAll = useSensitive((st) => st.revealAll);
  useEffect(() => { void useSensitive.getState().load(); }, []);
  const file = useRef<HTMLInputElement>(null);
  const [newCat, setNewCat] = useState('character');
  const close = () => useGraph.getState().openAssetPicker(null);
  const load = async () => { try { setAssets(await listAssets()); setProjects(await listProjects()); setErr(''); } catch (e) { setErr(`${(e as Error).message} — is ComfyUI-TJ_NODE installed?`); } };
  useEffect(() => { if (id) { void load(); setSel(String(node?.params.ids ?? '').split(/[,\s]+/).filter(Boolean)); setProject(String(node?.params.project ?? '')); } }, [id]);
  const [libCats, setLibCats] = useState<string[]>([]);
  useEffect(() => { void loadCategories().then(setLibCats); return onCategoriesChanged(() => setLibCats(categoryCounts().map((c) => c.name))); }, []);
  const cats = useMemo(() => [...new Set([...libCats, ...assets.map((a) => a.category)])], [assets, libCats]);
  const shown = assets.filter((a) => (!cat || a.category === cat) && (!q || a.name.toLowerCase().includes(q.toLowerCase())));
  if (!id || !node) return null;
  const toggle = (a: LibAsset) => { setProject(''); setSel((s) => (s.includes(String(a.id)) ? s.filter((x) => x !== String(a.id)) : [...s, String(a.id)])); };
  const apply = () => { const g = useGraph.getState(); g.setParam(id, 'project', project); g.setParam(id, 'ids', project ? '' : sel.join(',')); g.clearResults(id); close(); };
  const upload = async (files: FileList | null) => {
    if (!files) return; setBusy(true);
    try { for (const f of [...files]) await registerAsset(f, newCat); await load(); } catch (e) { setErr((e as Error).message); }
    setBusy(false);
  };
  return (
    <div className="viewer assetlib" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="viewer-bar">
        <span>{T('Asset Library')}</span>
        <input placeholder={T('Search')} value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={cat} onChange={(e) => setCat(e.target.value)}><option value="">{T('All categories')}</option>{cats.map((c) => <option key={c}>{c}</option>)}</select>
        <select value={project} onChange={(e) => { setProject(e.target.value); if (e.target.value) setSel([]); }}><option value="">{T('— pick assets below —')}</option>{projects.map((p) => <option key={p.id} value={p.id}>{T('Project')}: {p.name}</option>)}</select>
        <button className="btn" disabled={!sel.length} title={T('Save the chosen assets as a project')} onClick={async () => { const n = await askText(T('Project name')); if (n?.trim()) void saveProject(n.trim(), sel).then((r) => { if (!r.ok) setErr(r.detail ?? r.code ?? 'save failed'); else void load(); }).catch((e) => setErr(String(e))); }}>{T('Save as project')}</button>
        {project && <button className="btn" onClick={async () => { if (await askConfirm(T('Delete this project?'))) void deleteProject(project).then(() => { setProject(''); void load(); }).catch((e) => setErr(String(e))); }}>{T('Delete project')}</button>}
        <span className="spacer" />
        <input ref={file} type="file" multiple hidden accept="image/*,video/*,audio/*" onChange={(e) => { void upload(e.target.files); e.target.value = ''; }} />
        <input className="narrow" value={newCat} onChange={(e) => setNewCat(e.target.value)} title={T('Category for new assets')} />
        <button className="btn" disabled={busy} onClick={() => file.current?.click()}>{T('Register files…')}</button>
        <button className="btn primary" onClick={apply}>{T('Use')} ({project ? T('project') : sel.length})</button>
        <button onClick={close}>✕</button>
      </div>
      {err && <div className="error" style={{ margin: 12 }}>{err}</div>}
      <div className="asset-grid">
        {shown.map((a) => (
          <div key={a.id} className={`asset-tile ${sel.includes(String(a.id)) ? 'on' : ''}${hiddenSet.has(`reflib/${a.id}`) && !revealAll ? ' blurred' : ''}`} onClick={() => toggle(a)} title={`@${a.name}`}>
            <button className="eye" title={T(hiddenSet.has(`reflib/${a.id}`) ? 'Reveal this item' : 'Hide this item')} onClick={(e) => { e.stopPropagation(); useSensitive.getState().toggle(`reflib/${a.id}`); }}>{hiddenSet.has(`reflib/${a.id}`) ? '⊘' : '👁︎'}</button>
            <img src={libThumb(a.id)} alt="" loading="lazy" />
            <b>{a.name}</b><small>{a.kind} · {a.category}</small>
            <button className="mini" onClick={async (e) => { e.stopPropagation(); if (await askConfirm(`${T('Delete')} ${a.name}?`)) void deleteAsset(a.id).then(load).catch((x) => setErr(String(x))); }}>✕</button>
          </div>
        ))}
        {!shown.length && !err && <div className="empty">{T('No assets yet — register some files.')}</div>}
      </div>
    </div>
  );
}

/** Face Refine "Pick faces": scan the connected video, then click the face(s) to refine. */
export function FacePicker() {
  const T = useT();
  const id = useGraph((s) => s.facePicker);
  const node = useGraph((s) => s.nodes.find((n) => n.id === s.facePicker));
  const vid = useUpstream(id ?? '', 'video');
  const [shots, setShots] = useState<FaceShot[]>([]);
  const [picks, setPicks] = useState<number[]>([]);
  const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false);
  const close = () => useGraph.getState().openFacePicker(null);
  const down = useRh((s) => s.down);
  useEffect(() => { setShots([]); setPicks([]); setMsg(''); }, [id]);
  if (!id || !node) return null;
  if (down) return <FaceClick key={id} id={id} vid={vid} saved={node.params.pick_mode === 'xy' ? String(node.params.picks ?? '') : ''} start={Number(node.params.fr_start || 0)} len={Number(node.params.fr_length || 0)} close={close} />;
  const single = shots.length === 1;
  const scan = async () => {
    if (!vid) { setMsg(T('Connect a video first')); return; }
    setBusy(true); setMsg(T('Scanning… (nothing else should be rendering)'));
    try {
      const p = node.params;
      const d = await scanFaces({ video: await ensureInput(vid), detector: p.detector, confidence: p.confidence ?? 0.35, cut_detection: p.cuts ? 'auto (pyscenedetect)' : 'none', cut_threshold: p.cut_threshold ?? 3, skip_first_frames: frRange(p).skip, frame_load_cap: frRange(p).cap, select_every_nth: 1, select: 'manual' });
      if ((d as any).error) throw new Error((d as any).error);
      setShots(d.shots ?? []); setPicks((d.shots ?? []).length === 1 ? [] : (d.shots ?? []).map(() => -2)); setMsg('');
    } catch (e) { setMsg((e as Error).message); }
    setBusy(false);
  };
  const ready = single ? picks.length > 0 : shots.length > 0 && picks.every((x) => x !== -2);
  const apply = () => { const g = useGraph.getState(); g.setParam(id, 'picks', picks.join(',')); g.setParam(id, 'pick_mode', single ? 'chain' : 'shots'); g.setParam(id, 'pick_range', `${node.params.fr_start || 0},${node.params.fr_length || 0}`); close(); };
  const click = (si: number, fi: number) => setPicks((cur) => { if (single) return cur.includes(fi) ? cur.filter((x) => x !== fi) : [...cur, fi]; const c = [...cur]; c[si] = fi; return c; });
  return (
    <div className="viewer facepick" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="viewer-bar"><span>{T('Pick faces')}</span><button className="btn" disabled={busy} onClick={() => void scan()}>{T('Scan video')}</button><span className="muted">{msg}</span><span className="spacer" />
        <span className="muted">{single ? T('Click faces in the order to refine') : T('Click a face per shot')}</span>
        <button className="btn primary" disabled={!ready} onClick={apply}>{T('Use')}</button><button onClick={close}>✕</button></div>
      <div className="face-grid">
        {shots.map((s, si) => (
          <div key={si} className="face-shot">
            <div className="face-img">{s.jpg ? <img src={`data:image/jpeg;base64,${s.jpg}`} alt="" /> : <em>{T('no face found')}</em>}
              {(s.boxes ?? []).map((b, fi) => <i key={fi} className={(single ? picks.includes(fi) : picks[si] === fi) ? 'on' : ''} title={`${fi}`} onClick={() => click(si, fi)} style={{ left: `${b[0] * 100}%`, top: `${b[1] * 100}%`, width: `${(b[2] - b[0]) * 100}%`, height: `${(b[3] - b[1]) * 100}%` }}>{single ? (picks.indexOf(fi) >= 0 ? picks.indexOf(fi) + 1 : fi) : fi}</i>)}</div>
            {!single && <button className={`btn ${picks[si] === -1 ? 'primary' : ''}`} onClick={() => click(si, -1)}>{T('not in this shot')}</button>}
          </div>
        ))}
      </div>
    </div>
  );
}
/** No local ComfyUI to scan with: stop the video on a scene and click the face. One person. */
function FaceClick({ id, vid, saved, start, len, close }: { id: string; vid: Asset | undefined; saved: string; start: number; len: number; close: () => void }) {
  const { skip, cap } = frRange({ fr_start: start, fr_length: len });
  const ranged = !!(skip || cap);
  const T = useT();
  const video = useRef<HTMLVideoElement>(null);
  const [info, setInfo] = useState<{ fps: number; frames: number }>();
  const [point, setPoint] = useState(() => parsePoint(saved));
  const [msg, setMsg] = useState('');
  const [time, setTime] = useState(0); const [length, setLength] = useState(0); const [size, setSize] = useState([0, 0]);
  useEffect(() => {
    if (!vid) { setMsg(T('Connect a video first')); return; }
    void ensureInput(vid).then(videoInfo).then((d) => { if (!d.fps) throw new Error(d.error ?? 'video info failed'); setInfo({ fps: d.fps, frames: d.frames ?? 0 }); }).catch((e) => setMsg((e as Error).message));
  }, [vid?.url]);
  const from = skip / 24, to = cap ? Math.min(length, (skip + cap) / 24) : length;
  // with a range the clip is read at 24 fps and frames count from the range start
  const frameNow = () => {
    const now = video.current?.currentTime ?? 0;
    if (ranged) { const f = Math.max(0, Math.round(now * 24) - skip); return cap ? Math.min(f, cap - 1) : f; }
    const f = Math.round(now * (info?.fps ?? 0)); return info?.frames ? Math.min(f, info.frames - 1) : f;
  };
  const click = (e: React.MouseEvent<HTMLVideoElement>) => {
    const v = e.currentTarget; if (!info || !v.videoWidth) return;
    v.pause();
    if (ranged && (v.currentTime < from - 0.02 || v.currentTime > to + 0.02)) return;
    // the picture inside the element, without the letterbox margins
    const r = v.getBoundingClientRect(); const k = Math.min(r.width / v.videoWidth, r.height / v.videoHeight);
    const x = (e.clientX - r.left - (r.width - v.videoWidth * k) / 2) / k; const y = (e.clientY - r.top - (r.height - v.videoHeight * k) / 2) / k;
    if (x < 0 || y < 0 || x >= v.videoWidth || y >= v.videoHeight) return;
    setPoint({ x: Math.round(x), y: Math.round(y), frame: frameNow() });
  };
  const apply = () => { if (!point) return; const g = useGraph.getState(); g.setParam(id, 'picks', `${point.x},${point.y},${point.frame}`); g.setParam(id, 'pick_mode', 'xy'); g.setParam(id, 'pick_range', `${start},${len}`); close(); };
  const shownMark = point && size[0] && Math.abs(frameNow() - point.frame) <= 1;
  return (
    <div className="viewer facepick" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="viewer-bar"><span>{T('Pick faces')}</span><span className="muted">{msg || T('Stop on a scene and click the face (one person)')}</span><span className="spacer" />
        {point && <span className="muted">{T('clicked at frame')} {point.frame}</span>}
        <button className="btn primary" disabled={!point} onClick={apply}>{T('Use')}</button><button onClick={close}>✕</button></div>
      {vid && <div className="face-click">
        <div className="face-stage">
          <video ref={video} src={vid.url} muted playsInline preload="auto" onClick={click} onTimeUpdate={(e) => { const v = e.currentTarget; if (ranged && !v.paused && v.currentTime >= to) v.pause(); setTime(v.currentTime); }} onSeeked={(e) => setTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => { setLength(e.currentTarget.duration); setSize([e.currentTarget.videoWidth, e.currentTarget.videoHeight]); if (from) e.currentTarget.currentTime = from; }} />
          {shownMark && <b style={{ left: `${(point.x / size[0]) * 100}%`, top: `${(point.y / size[1]) * 100}%` }} />}
        </div>
        <div className="face-seek">
          <button className="btn" onClick={() => { const v = video.current; if (v) void (v.paused ? v.play() : v.pause()); }}>▶ / ❚❚</button>
          <input type="range" min={from} max={to || 0} step={info ? 1 / info.fps : 0.04} value={time} onChange={(e) => { const v = video.current; if (v) { v.pause(); v.currentTime = Number(e.target.value); } setTime(Number(e.target.value)); }} />
        </div>
      </div>}
    </div>
  );
}
void byId;
