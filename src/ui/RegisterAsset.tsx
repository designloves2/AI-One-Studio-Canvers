// Right-click a result (image / video / music) in Canvas, Simple or the viewer -> "Register as asset" -> a dialog in the middle of the screen:
// the asset name (@tag), the category, Register. The Asset Library is where the Director (casting) and the H3 reference cards pick from.
import { useEffect, useRef, useState } from 'react';
import { create } from 'zustand';
import type { Asset } from '../types';
import { libCategories, listAssets, registerAsset, updateAsset, safeAssetName, resetMentionNames, type LibAsset } from '../backend/assetlib';
import { useT } from '../i18n';
import { ImageGalleryPickHost } from './ImageGalleryPick';
import { assetsNeed } from '../backend/installNeed';
import { notify } from './dialog';

interface State { menu: { x: number; y: number; asset: Asset } | null; dialog: Asset | null }
const useReg = create<State>(() => ({ menu: null, dialog: null }));

/** attach to onContextMenu of a result: shows the small menu at the pointer (text results have nothing to register) */
export function openAssetMenu(e: React.MouseEvent, asset: Asset) {
  if (asset.type === 'text') return;
  e.preventDefault(); e.stopPropagation();
  const need = assetsNeed();
  if (need) { void notify(need); return; }
  useReg.setState({ menu: { x: e.clientX, y: e.clientY, asset } });
}

const CAT_KEY = 'canvers.register.category';
const readCat = () => { try { return localStorage.getItem(CAT_KEY) ?? ''; } catch { return ''; } };

const fileNameOf = (a: Asset) => a.file?.filename ?? decodeURIComponent((/filename=([^&]+)/.exec(a.url)?.[1] ?? '').replace(/\+/g, ' '));

/** a readable default name from the file name ("MMH3_00012_.png" -> "MMH3_00012") */
export function defaultAssetName(a: Asset): string {
  return safeAssetName(fileNameOf(a).replace(/\.[^.]+$/, '').replace(/_+$/, '')) || '';
}

/** Numbered names (Face19) get the number after the highest one in use; other names get _2, _3, … (node asset_register.js) */
function freeName(typed: string, taken: LibAsset[]): string {
  const num = typed.match(/^(.*?\D)(\d+)$/);
  if (num && !/_$/.test(num[1])) {
    const low = num[1].toLowerCase();
    let max = 0, base = num[1];
    for (const x of taken) {
      const m = String(x.name).match(/^(.*?\D)(\d+)$/);
      if (m && m[1].toLowerCase() === low) { base = m[1]; max = Math.max(max, Number(m[2])); }
    }
    return `${base}${max + 1}`;
  }
  const base = typed.replace(/_\d+$/, '');
  const used = new Set(taken.map((x) => String(x.name).toLowerCase()));
  let i = 2; while (used.has(`${base}_${i}`.toLowerCase())) i++;
  return `${base}_${i}`;
}

function Dialog({ asset, onClose }: { asset: Asset; onClose: () => void }) {
  const T = useT();
  const [name, setName] = useState(() => defaultAssetName(asset));
  const [cats, setCats] = useState<string[]>(['character', 'background', 'prop', 'etc']);
  const [cat, setCat] = useState(() => readCat() || 'etc');
  const [sub, setSub] = useState('');
  const [tags, setTags] = useState('');
  const [note, setNote] = useState('');
  const [size, setSize] = useState('');
  const [taken, setTaken] = useState<LibAsset[]>([]);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    void libCategories().then((c) => { setCats(c); setCat((cur) => (c.includes(cur) ? cur : 'etc')); }).catch(() => undefined);
    void listAssets().then(setTaken).catch(() => undefined);
    setTimeout(() => { input.current?.focus(); input.current?.select(); }, 30);
  }, []);
  const tag = safeAssetName(name);
  const clashIn = (list: LibAsset[]) => (tag ? list.find((x) => String(x.name).toLowerCase() === tag.toLowerCase()) : undefined);
  const clash = msg?.ok ? undefined : clashIn(taken);   // after registering, the new name is of course taken
  const subs = [...new Set(taken.filter((x) => x.category === cat && x.subcategory).map((x) => x.subcategory!))].sort();
  const filename = fileNameOf(asset) || `${tag || 'result'}.${asset.type === 'video' ? 'mp4' : asset.type === 'audio' ? 'mp3' : 'png'}`;
  const register = async () => {
    if (!tag || busy || msg?.ok) return;
    setBusy(true); setMsg(null);
    try {
      const now = await listAssets();   // the library may have changed since the popup opened
      setTaken(now);
      if (clashIn(now)) return;
      const r = await fetch(asset.url);
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const blob = await r.blob();
      const lib = await registerAsset(new File([blob], filename, { type: blob.type || undefined }), cat, tag, sub.trim());
      resetMentionNames();
      // the library keeps one entry per picture: one registered before comes back under its old name, and is left as it is
      if (lib.name !== tag) { setMsg({ ok: false, text: `${T('This image was already registered as')} @${lib.name} (#${lib.id}, ${lib.category})` }); return; }
      const list = tags.split(',').map((x) => x.trim()).filter(Boolean);
      if (list.length || note.trim()) await updateAsset(lib.id, { name: tag, category: cat, subcategory: sub.trim(), tags: list, note: note.trim() });
      try { localStorage.setItem(CAT_KEY, cat); } catch { /* ignore */ }
      setMsg({ ok: true, text: `${T('Registered as')} #${lib.id} — "${cat}"` });
      setTimeout(onClose, 1100);
    } catch (e) { setMsg({ ok: false, text: (e as Error).message }); } finally { setBusy(false); }
  };
  return (
    <div className="dlg-back dlg-top" onMouseDown={onClose}>
      <div className="dlg regdlg" role="dialog" onMouseDown={(e) => e.stopPropagation()} onKeyDown={(e) => { if (e.key === 'Escape') onClose(); if (e.key === 'Enter' && (e.target as HTMLElement).tagName === 'INPUT') void register(); }}>
        <h3>📦 {T('Register in the Asset Library')}</h3>
        <div className="reg-cols">
          <div className="reg-left">
            <div className="reg-preview">
              {asset.type === 'image' && <img src={asset.url} alt="" onLoad={(e) => setSize(`${e.currentTarget.naturalWidth} × ${e.currentTarget.naturalHeight}`)} />}
              {asset.type === 'video' && <video src={asset.url} muted preload="metadata" onLoadedMetadata={(e) => setSize(`${e.currentTarget.videoWidth} × ${e.currentTarget.videoHeight}`)} />}
              {asset.type === 'audio' && <audio src={asset.url} controls />}
            </div>
            <p className="reg-hint">{filename}{size ? ` · ${size}` : ''}</p>
          </div>
          <div className="reg-right">
            <label className="reg-row"><span>{T('Name')}</span>
              <div className={`reg-name${clash ? ' bad' : ''}`}><em>@</em><input ref={input} value={name} onChange={(e) => { setName(e.target.value); setMsg(null); }} /></div></label>
            <p className="reg-hint">{tag ? <>{T('In a prompt:')} <b>@{tag}</b></> : T('Use letters, numbers, _ and Korean')}</p>
            <label className="reg-row"><span>{T('Category')}</span>
              <select value={cat} onChange={(e) => setCat(e.target.value)}>{cats.map((c) => <option key={c} value={c}>{c}</option>)}</select></label>
            <label className="reg-row"><span>{T('Sub-category')}</span>
              <input value={sub} list="canvers-asset-subs" placeholder={T('sub-category (folder, optional)')} onChange={(e) => setSub(e.target.value)} />
              <datalist id="canvers-asset-subs">{subs.map((v) => <option key={v} value={v} />)}</datalist></label>
            <label className="reg-row"><span>{T('Tags')}</span><input value={tags} placeholder="tag1, tag2" onChange={(e) => setTags(e.target.value)} /></label>
            <label className="reg-row"><span>{T('Note')}</span><textarea rows={3} value={note} placeholder={T('memo (optional)')} onChange={(e) => setNote(e.target.value)} /></label>
            {clash && <p className="status bad">⚠ {T('The name is already used')}: "{clash.name}" (#{clash.id}, {clash.category}). {T('Try')} "{freeName(tag, taken)}".</p>}
            {msg && <p className={`status ${msg.ok ? 'ok' : 'bad'}`}>{msg.text}</p>}
          </div>
        </div>
        <div className="dlg-btns">
          <button className="btn" onClick={onClose}>{T('Cancel')}</button>
          <button className="btn primary" disabled={!tag || busy || !!clash || !!msg?.ok} onClick={() => void register()}>{busy ? '…' : T('Register')}</button>
        </div>
      </div>
    </div>
  );
}

/** "📦 To Asset" under an image result */
export function ToAssetButton({ asset }: { asset: Asset }) {
  const T = useT();
  const need = assetsNeed();
  return <button className="btn small to-asset nodrag" disabled={!!need} title={need || T('Register this result in the Asset Library')} onClick={(e) => { e.stopPropagation(); useReg.setState({ dialog: asset }); }}>📦 {T('To Asset')}</button>;
}

/** mounted once in the app: the small right-click menu and the registration dialog */
export function AssetRegisterHost() {
  const T = useT();
  const { menu, dialog } = useReg();
  useEffect(() => {
    if (!menu) return;
    const close = () => useReg.setState({ menu: null });
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener('mousedown', close); window.addEventListener('scroll', close, true); window.addEventListener('keydown', key); window.addEventListener('resize', close);
    return () => { window.removeEventListener('mousedown', close); window.removeEventListener('scroll', close, true); window.removeEventListener('keydown', key); window.removeEventListener('resize', close); };
  }, [menu]);
  return (
    <>
      {menu && (
        <div className="ctx-menu reg-menu" style={{ left: Math.min(menu.x, window.innerWidth - 220), top: Math.min(menu.y, window.innerHeight - 60) }} onMouseDown={(e) => e.stopPropagation()}>
          <button onClick={() => useReg.setState({ menu: null, dialog: menu.asset })}>{T('Register as asset')}…</button>
        </div>)}
      <ImageGalleryPickHost />
      {dialog && <Dialog asset={dialog} onClose={() => useReg.setState({ dialog: null })} />}
    </>
  );
}
