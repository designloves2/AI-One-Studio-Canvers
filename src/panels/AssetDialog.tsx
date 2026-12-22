// Asset Library popups: register a new asset (upload or pick from the gallery, name, category, tags) and edit / delete an existing one.
import { useEffect, useRef, useState } from 'react';
import { deleteAsset, libFile, libPreview, registerAsset, safeAssetName, replaceAssetMedia, updateAsset, type LibAsset } from '../backend/assetlib';
import { getGalleryScoped, type GalleryItem } from '../backend/studio';
import { fetchBlob, viewUrl } from '../backend/comfy';
import { assetKey, mediaKey, useIsBlurred, useSensitive } from '../backend/sensitive';
import { useSettings } from '../store/settings';
import { askConfirm } from '../ui/dialog';
import { useT } from '../i18n';

const tagsOf = (a?: LibAsset): string => { const t = (a as { tags?: unknown } | undefined)?.tags; return Array.isArray(t) ? t.join(', ') : String(t ?? ''); };
const stem = (n: string) => n.replace(/\.[^.]+$/, '');

/** Gallery images to choose from (blurred ones stay blurred and can't be picked). */
function GalleryPick({ onPick, onClose }: { onPick(f: File): void; onClose(): void }) {
  const T = useT();
  const sub = useSettings((s) => s.saveSubfolder);
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [total, setTotal] = useState(0);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [scope, setScope] = useState<'images' | 'frames'>('images');   // the picker also has the clips' last frames (closing the dialog resets it)
  useEffect(() => { void useSensitive.getState().load(); }, []);
  const load = async (offset = 0) => {
    setBusy(true);
    try { const r = await getGalleryScoped('klein', sub, offset, 40, scope); setItems((p) => (offset ? [...p, ...r.images] : r.images)); setTotal(r.total); setErr(''); }
    catch (e) { setErr((e as Error).message); } finally { setBusy(false); }
  };
  const turn = useRef(0); const [busyAll, setBusyAll] = useState(false);   // node v1.98.7: Load All, stopped when the tab changes or the window closes
  const loadAll = async () => {
    const my = turn.current; setBusy(true); setBusyAll(true); let list = items;
    try { for (;;) { const r = await getGalleryScoped('klein', sub, list.length, 40, scope); if (my !== turn.current) return; setTotal(r.total); if (!r.images.length) break; list = [...list, ...r.images]; setItems(list); if (list.length >= r.total) break; } }
    catch (e) { setErr((e as Error).message); } finally { setBusy(false); setBusyAll(false); }
  };
  useEffect(() => { turn.current++; setItems([]); void load(); return () => { turn.current++; }; }, [sub, scope]);
  const pick = async (it: GalleryItem) => {
    try { const blob = await fetchBlob(viewUrl({ filename: it.filename, subfolder: it.subfolder, type: 'output' })); onPick(new File([blob], it.filename, { type: blob.type || 'image/png' })); }
    catch (e) { setErr((e as Error).message); }
  };
  return (
    <div className="dlg-back" onMouseDown={onClose}>
      <div className="dlg gallery-pick" role="dialog" onMouseDown={(e) => e.stopPropagation()}>
        <h3>{T('Pick from gallery')} <small className="muted">{sub}</small></h3>
        <div className="gal-tabs"><button className={scope === 'images' ? 'on' : ''} onClick={() => setScope('images')}>{T('Images')}</button><button className={scope === 'frames' ? 'on' : ''} onClick={() => setScope('frames')}>{T('Video frames')}</button></div>
        {err && <div className="error">{err}</div>}
        <div className="gp-grid">{items.map((it) => <GpTile key={it.key ?? it.filename} it={it} onPick={() => void pick(it)} />)}</div>
        {!items.length && !err && !busy && <p className="muted">{T('Nothing here yet.')}</p>}
        <div className="dlg-btns">
          {items.length < total && <><button className="btn" disabled={busy} onClick={() => void load(items.length)}>+ more</button><button className="btn" disabled={busy} onClick={() => void loadAll()}>{T(busyAll ? 'Loading…' : 'Load All')}</button></>}
          <button className="btn" onClick={onClose}>{T('Close')}</button>
        </div>
      </div>
    </div>
  );
}
function GpTile({ it, onPick }: { it: GalleryItem; onPick(): void }) {
  const blurred = useIsBlurred(mediaKey(it.filename, it.subfolder));
  return <img className={blurred ? 'blurred' : ''} src={viewUrl({ filename: it.filename, subfolder: it.subfolder, type: 'output' })} alt="" loading="lazy" title={it.filename} onClick={blurred ? undefined : onPick} />;
}

/** `asset` given = edit that asset; omitted = register a new one. */
export function AssetDialog({ asset, cats, onClose, onChanged }: { asset?: LibAsset; cats: string[]; onClose(): void; onChanged(): void }) {
  const T = useT();
  const editing = !!asset;
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>('');
  const [name, setName] = useState(asset?.name ?? '');
  const [category, setCategory] = useState(asset?.category ?? 'character');
  const [tags, setTags] = useState(tagsOf(asset));
  const [note, setNote] = useState(String((asset as { note?: string } | undefined)?.note ?? ''));
  const [tIn, setTIn] = useState(String(asset?.settings?.start ?? 0));   // in / out of a video or audio (seconds, out 0 = to the end), used by H3 and RefMod when the asset is used
  const [tOut, setTOut] = useState(String(asset?.settings?.end ?? 0));
  const [gallery, setGallery] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const hideKey = asset ? assetKey(asset.id) : '';
  const hidden = useIsBlurred(hideKey);
  const marked = useSensitive((st) => hideKey ? st.items.has(hideKey) : false);
  const catList = cats.includes(category) || !category ? cats : [category, ...cats];

  useEffect(() => { if (!file) { setPreview(''); return; } const u = URL.createObjectURL(file); setPreview(u); return () => URL.revokeObjectURL(u); }, [file]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape' && !gallery) onClose(); };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, [gallery, onClose]);

  const choose = (f: File | undefined | null) => { if (!f) return; setFile(f); if (!editing && !name.trim()) setName(stem(f.name).replace(/[^\wㄱ-힝-]+/g, '_')); };
  const isVideo = (file?.type ?? '').startsWith('video/') || (!file && asset?.kind === 'video');
  const isAudio = (file?.type ?? '').startsWith('audio/') || (!file && asset?.kind === 'audio');
  const media = preview || (asset ? libFile(asset.id) : '');
  const shown = preview || (asset ? libPreview(asset.id) : '');

  const run = async (fn: () => Promise<void>) => { setBusy(true); setErr(''); try { await fn(); onChanged(); onClose(); } catch (e) { setErr((e as Error).message); setBusy(false); } };
  const save = () => run(async () => {
    if (editing && asset) { if (file) await replaceAssetMedia(asset.id, file); const start = Math.max(0, Number(tIn) || 0), end = Math.max(0, Number(tOut) || 0); if (end > 0 && end <= start) throw new Error(T('out must be later than in (0 = to the end)')); await updateAsset(asset.id, { name: name.trim(), category, tags, note, ...(asset.kind === 'video' || asset.kind === 'audio' ? { settings: { ...(asset.settings ?? {}), start, end } } : {}) }); }
    else if (file) { const a = await registerAsset(file, category, name.trim() || undefined); if (tags.trim() || note.trim()) await updateAsset(a.id, { tags, note }); }
  });
  const remove = async () => { if (asset && await askConfirm(`${T('Delete')} @${asset.name}?`)) await run(async () => { await deleteAsset(asset.id); }); };

  return (
    <>
      <div className="dlg-back" onMouseDown={() => !busy && onClose()}>
        <div className="dlg asset-dlg" role="dialog" onMouseDown={(e) => e.stopPropagation()}>
          <h3>{editing ? `@${asset!.name}` : T('Register asset')}</h3>
          <div className="ad-body">
            <div className="ad-image">
              <div className={`ad-preview${hidden && !file ? ' blurred' : ''}`} onClick={() => input.current?.click()} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); choose(e.dataTransfer.files?.[0]); }}>
                {isAudio && media ? <audio src={media} controls onClick={(e) => e.stopPropagation()} /> : shown && !isAudio ? (isVideo ? <video src={media} controls loop onClick={(e) => e.stopPropagation()} /> : <img src={shown} alt="" />) : <span className="muted">{T('Click or drop an image here')}</span>}
              </div>
              <input ref={input} type="file" hidden accept="image/*,video/*,audio/*" onChange={(e) => { choose(e.target.files?.[0]); e.target.value = ''; }} />
              <div className="panel-row">
                <button className="btn" onClick={() => input.current?.click()}>⬆ {T(editing ? 'Replace file' : 'Upload')}</button>
                <button className="btn" onClick={() => setGallery(true)}>🖼 {T('From gallery')}</button>
              </div>
              {editing && <button className="btn" onClick={() => useSensitive.getState().toggle(hideKey)}>{marked ? '⊘ ' + T('Reveal this item') : '👁︎ ' + T('Hide this item')}</button>}
              {file && <small className="muted">{file.name}</small>}
              {editing && asset && !file && <small className="muted">{asset.kind} · {asset.width && asset.height ? `${asset.width}×${asset.height}` : ''}{asset.duration ? ` · ${asset.duration.toFixed?.(1) ?? asset.duration}s` : ''} · #{asset.id}</small>}
            </div>
            <div className="ad-form">
              <label className="field-label">{T('Name')} <small className="muted">(@{name.trim() || '…'})</small><input value={name} onChange={(e) => setName(safeAssetName(e.target.value))} autoFocus /></label>
              <label className="field-label">{T('Category')}<select value={category} onChange={(e) => setCategory(e.target.value)}>{catList.map((c) => <option key={c}>{c}</option>)}</select></label>
              {editing && (asset?.kind === 'video' || asset?.kind === 'audio') && <div className="row"><label className="field-label">{T('In (s)')}<input type="number" min={0} step={0.01} value={tIn} onChange={(e) => setTIn(e.target.value)} /></label><label className="field-label" title={T('0 = to the end')}>{T('Out (s)')}<input type="number" min={0} step={0.01} value={tOut} onChange={(e) => setTOut(e.target.value)} /></label></div>}
              <label className="field-label">{T('Tags')}<input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="a, b" /></label>
              <label className="field-label">{T('Note')}<textarea value={note} onChange={(e) => setNote(e.target.value)} /></label>
            </div>
          </div>
          {err && <div className="error">{err}</div>}
          <div className="dlg-btns">
            {editing && <button className="btn danger" disabled={busy} onClick={() => void remove()}>{T('Delete')}</button>}
            <span className="spacer" />
            <button className="btn" disabled={busy} onClick={onClose}>{T('Cancel')}</button>
            <button className="btn primary" disabled={busy || (!editing && !file) || (editing && !name.trim())} onClick={() => void save()}>{busy ? '…' : T(editing ? 'Save' : 'Register')}</button>
          </div>
        </div>
      </div>
      {gallery && <GalleryPick onClose={() => setGallery(false)} onPick={(f) => { choose(f); setGallery(false); }} />}
    </>
  );
}
