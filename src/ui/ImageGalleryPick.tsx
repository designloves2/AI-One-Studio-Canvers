// The one "Gallery" button of an image input: generated pictures, with the Asset Library at the top of the left menu (node v1.78.0).
// A library picture is copied into ComfyUI's input folder as asset_{id}.{ext} and used like any loaded file.
import { useEffect, useRef, useState } from 'react';
import { create } from 'zustand';
import type { Asset } from '../types';
import { libFile, libThumb, listAssets, type LibAsset } from '../backend/assetlib';
import { assetFromFile, uploadToInput } from '../backend/comfy';
import { assetsNeed } from '../backend/installNeed';
import { mediaKey, useSensitive } from '../backend/sensitive';
import { getGalleryScoped, getIdeogramGallery, getUpscaleGallery, type GalleryItem } from '../backend/studio';
import { useSettings } from '../store/settings';
import { useT } from '../i18n';

const useImagePick = create<{ done: ((a: Asset) => void) | null }>(() => ({ done: null }));

async function assetToInput(id: number): Promise<Asset> {
  const r = await fetch(`${libFile(id)}?t=${Date.now()}`);
  if (!r.ok) throw new Error(`asset ${id}: HTTP ${r.status}`);
  const blob = await r.blob();
  const ext = ({ 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif', 'image/bmp': 'bmp' } as Record<string, string>)[blob.type] ?? 'png';
  return assetFromFile(await uploadToInput(blob, `asset_${id}.${ext}`), 'image');
}

export function GalleryImageButton({ onPick }: { onPick: (a: Asset) => void }) {
  const T = useT();
  return <button className="btn nodrag" onClick={() => useImagePick.setState({ done: onPick })}>🖼 {T('Gallery')}</button>;
}

/** where the grid looks: generated pictures, or the Asset Library ('' = every category) */
type View = { at: 'gallery' } | { at: 'upscale' } | { at: 'ideogram' } | { at: 'assets'; cat: string };

function Picker({ done }: { done: (a: Asset) => void }) {
  const T = useT();
  const sub = useSettings((s) => s.saveSubfolder);
  const [view, setView] = useState<View>({ at: 'gallery' });
  const [items, setItems] = useState<GalleryItem[]>([]); const [total, setTotal] = useState(0); const [loading, setLoading] = useState(true);
  const [assets, setAssets] = useState<LibAsset[] | null>(null); const [unreachable, setUnreachable] = useState(false);
  const [q, setQ] = useState('');
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const hidden = useSensitive((st) => st.items);
  const revealAll = useSensitive((st) => st.revealAll);
  const [ups, setUps] = useState<GalleryItem[]>([]);
  useEffect(() => { void getUpscaleGallery(0, 200).then((r) => setUps(r.images), () => {}); }, []);
  const [igs, setIgs] = useState<GalleryItem[]>([]);
  useEffect(() => { void getIdeogramGallery(0, 200).then((r) => setIgs(r.images), () => {}); }, []);
  const need = assetsNeed();
  const close = () => useImagePick.setState({ done: null });
  const more = async (offset: number) => {
    setLoading(true);
    try { const r = await getGalleryScoped('klein', sub, offset, 40); setItems((p) => (offset ? [...p, ...r.images] : r.images)); setTotal(r.total); }
    catch (e) { setErr((e as Error).message); } finally { setLoading(false); }
  };
  // node v1.98.7: Load All, stopped when the window closes
  const open = useRef(true); useEffect(() => { open.current = true; return () => { open.current = false; }; }, []);
  const [all, setAll] = useState(false);
  const loadAll = async () => {
    setLoading(true); setAll(true); let list = items;
    try { for (;;) { const r = await getGalleryScoped('klein', sub, list.length, 40); if (!open.current) return; setTotal(r.total); if (!r.images.length) break; list = [...list, ...r.images]; setItems(list); if (list.length >= r.total) break; } }
    catch (e) { setErr((e as Error).message); } finally { setLoading(false); setAll(false); }
  };
  useEffect(() => {
    void useSensitive.getState().load();
    void more(0);
    if (!need) void listAssets({ kind: 'image' }).then((a) => setAssets(a.filter((x) => x.kind === 'image')), () => { setAssets([]); setUnreachable(true); });
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
  const cats = [...new Set((assets ?? []).map((a) => a.category))].sort();
  const count = (c: string) => (assets ?? []).filter((a) => a.category === c).length;
  const words = q.trim().toLowerCase();
  const shown = view.at === 'assets' ? (assets ?? []).filter((a) => (!view.cat || a.category === view.cat) && (!words || `${a.name} ${String(a.tags ?? '')}`.toLowerCase().includes(words))) : [];
  const pickAsset = async (a: LibAsset) => {
    if (busy) return;
    setBusy(true); setErr('');
    try { done(await assetToInput(a.id)); close(); } catch (e) { setErr(`${T('Could not load the asset')} — ${(e as Error).message}`); setBusy(false); }
  };
  const blur = (k: string) => (hidden.has(k) && !revealAll ? ' blurred' : '');
  const on = (v: boolean) => `gp-item${v ? ' on' : ''}`;
  return (
    <div className="viewer assetlib dlg-top" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="viewer-bar">
        <span>{T('Pick an image')}</span>
        {view.at === 'assets' && <input placeholder={T('Search name or tag…')} value={q} onChange={(e) => setQ(e.target.value)} />}
        <span className="spacer" />
        {busy && <span className="muted">…</span>}
        <button onClick={close}>✕</button>
      </div>
      {err && <div className="error" style={{ margin: 12 }}>{err}</div>}
      <div className="gp-body">
        <nav className="gp-side">
          <button className={on(view.at === 'assets' && !view.cat)} disabled={!!need} title={need || undefined} onClick={() => setView({ at: 'assets', cat: '' })}>📦 {T('Asset Library')}<em>{assets?.length ?? ''}</em></button>
          {cats.map((c) => <button key={c} className={`${on(view.at === 'assets' && view.cat === c)} gp-sub`} onClick={() => setView({ at: 'assets', cat: c })}>📁 {c}<em>{count(c)}</em></button>)}
          <hr />
          <button className={on(view.at === 'gallery')} onClick={() => setView({ at: 'gallery' })}>🖼 {T('Gallery')}<em>{total || ''}</em></button>
          <button className={on(view.at === 'upscale')} onClick={() => setView({ at: 'upscale' })}>🔍 Upscale<em>{ups.length || ''}</em></button>
          <button className={on(view.at === 'ideogram')} onClick={() => setView({ at: 'ideogram' })}>🖼 Ideogram 4.6<em>{igs.length || ''}</em></button>
        </nav>
        <div className="gp-main">
          <div className="asset-grid">
            {view.at === 'assets' && shown.map((a) => (
              <div key={a.id} className={`asset-tile${blur(`reflib/${a.id}`)}`} title={`${a.name} (#${a.id}, ${a.category})`} onClick={() => void pickAsset(a)}>
                <img src={libThumb(a.id)} alt="" loading="lazy" />
                <b>{a.name}</b>
              </div>
            ))}
            {(view.at === 'gallery' || view.at === 'upscale' || view.at === 'ideogram') && (view.at === 'gallery' ? items : view.at === 'ideogram' ? igs : ups).map((it) => (
              <div key={it.key ?? it.filename} className={`asset-tile${blur(mediaKey(it.filename, it.subfolder))}`} title={it.filename} onClick={() => { done(assetFromFile({ filename: it.filename, subfolder: it.subfolder, type: 'output' }, 'image')); close(); }}>
                <img src={`/tj_shared/thumb?filename=${encodeURIComponent(it.filename)}&subfolder=${encodeURIComponent(it.subfolder)}&root=output&t=${Math.round(it.mtime || 0)}`} alt="" loading="lazy" />
              </div>
            ))}
          </div>
          <div className="gp-foot">
            {view.at === 'assets'
              ? <span>{unreachable ? T('Asset Library is not reachable (ComfyUI-TJ_NODE).') : !assets ? '…' : shown.length ? `${shown.length} ${T('assets')}` : T('No image assets here.')}</span>
              : view.at === 'upscale' ? <span>{ups.length || T('Nothing here yet.')}</span> : <><span>{loading ? '…' : total ? `${items.length} / ${total}` : T('Nothing here yet.')}</span>{items.length < total && <><button className="btn small" disabled={loading} onClick={() => void more(items.length)}>+ more</button> <button className="btn small" disabled={loading} onClick={() => void loadAll()}>{T(all ? 'Loading…' : 'Load All')}</button></>}</>}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ImageGalleryPickHost() {
  const done = useImagePick((s) => s.done);
  return done ? <Picker done={done} /> : null;
}
