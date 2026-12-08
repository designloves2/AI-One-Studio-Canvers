// "📦 Asset Library" on an image input: pick one library image; it is copied into ComfyUI's input folder as asset_{id}.{ext}
// and used like any loaded file (node ui_image_gallery_picker.js assetToInput).
import { useEffect, useState } from 'react';
import { create } from 'zustand';
import type { Asset } from '../types';
import { libFile, libThumb, listAssets, type LibAsset } from '../backend/assetlib';
import { assetFromFile, uploadToInput } from '../backend/comfy';
import { assetsNeed } from '../backend/installNeed';
import { useSensitive } from '../backend/sensitive';
import { useT } from '../i18n';

const useImagePick = create<{ done: ((a: Asset) => void) | null }>(() => ({ done: null }));

async function assetToInput(id: number): Promise<Asset> {
  const r = await fetch(`${libFile(id)}?t=${Date.now()}`);
  if (!r.ok) throw new Error(`asset ${id}: HTTP ${r.status}`);
  const blob = await r.blob();
  const ext = ({ 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif', 'image/bmp': 'bmp' } as Record<string, string>)[blob.type] ?? 'png';
  return assetFromFile(await uploadToInput(blob, `asset_${id}.${ext}`), 'image');
}

export function AssetImageButton({ onPick }: { onPick: (a: Asset) => void }) {
  const T = useT();
  const need = assetsNeed();
  return <button className="btn nodrag" disabled={!!need} title={need || undefined} onClick={() => useImagePick.setState({ done: onPick })}>📦 {T('Asset Library')}</button>;
}

function Picker({ done }: { done: (a: Asset) => void }) {
  const T = useT();
  const [assets, setAssets] = useState<LibAsset[] | null>(null);
  const [q, setQ] = useState(''); const [cat, setCat] = useState('');
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const hidden = useSensitive((st) => st.items);
  const revealAll = useSensitive((st) => st.revealAll);
  const close = () => useImagePick.setState({ done: null });
  useEffect(() => {
    void useSensitive.getState().load();
    void listAssets({ kind: 'image' }).then((a) => setAssets(a.filter((x) => x.kind === 'image')), (e) => { setAssets([]); setErr((e as Error).message); });
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
  const cats = [...new Set((assets ?? []).map((a) => a.category))];
  const shown = (assets ?? []).filter((a) => (!cat || a.category === cat) && (!q || a.name.toLowerCase().includes(q.toLowerCase())));
  const pick = async (a: LibAsset) => {
    if (busy) return;
    setBusy(true); setErr('');
    try { done(await assetToInput(a.id)); close(); } catch (e) { setErr(`${T('Could not load the asset')} — ${(e as Error).message}`); setBusy(false); }
  };
  return (
    <div className="viewer assetlib dlg-top" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="viewer-bar">
        <span>{T('Pick an image asset')}</span>
        <input placeholder={T('Search')} value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="lib-cats">
          <button className={`chip${cat ? '' : ' on'}`} onClick={() => setCat('')}>{T('All')}</button>
          {cats.map((c) => <button key={c} className={`chip${cat === c ? ' on' : ''}`} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        <span className="spacer" />
        {busy && <span className="muted">…</span>}
        <button onClick={close}>✕</button>
      </div>
      {err && <div className="error" style={{ margin: 12 }}>{err}</div>}
      <div className="asset-grid">
        {shown.map((a) => (
          <div key={a.id} className={`asset-tile${hidden.has(`reflib/${a.id}`) && !revealAll ? ' blurred' : ''}`} title={`@${a.name}`} onClick={() => void pick(a)}>
            <img src={libThumb(a.id)} alt="" loading="lazy" />
            <b>{a.name}</b><small>{a.category}</small>
          </div>
        ))}
        {assets && !shown.length && !err && <div className="empty">{T('No assets yet — register some files.')}</div>}
      </div>
    </div>
  );
}

export function AssetImagePickHost() {
  const done = useImagePick((s) => s.done);
  return done ? <Picker done={done} /> : null;
}
