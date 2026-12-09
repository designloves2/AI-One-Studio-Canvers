import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useT } from '../i18n';
import { getJson } from '../backend/http';

/** which RunningHub resource list a model field can be searched in; 'name' kinds (text encoder, VAE) cannot be searched there */
export type PickKind = 'UNET' | 'LORA' | 'CHECKPOINT' | 'name';
type Rec = { id?: string | number; resourceName?: string | null; nodeModelName?: string; thumbnailUrl?: string; posterUrl?: string; versions?: { baseModel?: string; triggerWords?: string }[] };
type Page = { ok?: boolean; error?: string; data?: { records?: Rec[]; total?: number; hasNext?: boolean } };

/** the search window: opens with an empty search, then asks only when the button / Enter is used (RunningHub allows about 20 asks a minute) */
export function RhSearchModal({ kind, onPick, onClose }: { kind: Exclude<PickKind, 'name'>; onPick(file: string): void; onClose(): void }) {
  const T = useT();
  const [q, setQ] = useState('');
  const [recs, setRecs] = useState<Rec[]>([]);
  const [total, setTotal] = useState(0);
  const [more, setMore] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const page = useRef(1);
  const run = async (next: boolean) => {
    setBusy(true); setErr('');
    page.current = next ? page.current + 1 : 1;
    try {
      const r = await getJson<Page>(`/aos/cloud/search?type=${kind}&q=${encodeURIComponent(q.trim())}&page=${page.current}`);
      if (!r.ok || !r.data) throw new Error(r.error || 'search failed');
      setRecs((p) => (next ? [...p, ...(r.data!.records ?? [])] : r.data!.records ?? []));
      setTotal(r.data.total ?? 0); setMore(!!r.data.hasNext);
    } catch (e) { setErr((e as Error).message); }
    setBusy(false);
  };
  useEffect(() => { void run(false); const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, []);   // eslint-disable-line react-hooks/exhaustive-deps
  return createPortal(
    <div className="dlg-back dlg-top" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="dlg rh-search">
        <h3>{kind === 'LORA' ? T('Search LoRA') : T('Search models')}</h3>
        <p className="status">{T('Finds the public items on RunningHub. Files you uploaded privately may not appear.')}</p>
        <div className="rh-row">
          <input autoFocus value={q} placeholder={T('Name (e.g. qwen, turbo)')} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && !busy && void run(false)} />
          <button className="btn" disabled={busy} onClick={() => void run(false)}>{busy ? T('Searching…') : T('Search')}</button>
        </div>
        <div className="status">{total.toLocaleString()}</div>
        {err && <div className="status" style={{ color: 'var(--bad, #e66)' }}>{err}</div>}
        <div className="rh-list">
          {recs.map((r, i) => {
            const v = r.versions?.[0]; const img = r.thumbnailUrl || r.posterUrl;
            return (
              <button key={`${r.id}-${i}`} className="rh-item" disabled={!r.nodeModelName} onClick={() => { onPick(r.nodeModelName!); onClose(); }}>
                {img ? <img src={img} loading="lazy" referrerPolicy="no-referrer" alt="" /> : <span className="rh-thumb" />}
                <span><b>{r.resourceName || r.nodeModelName}</b><br />{r.nodeModelName}<br /><small>{v?.baseModel ?? ''}{v?.triggerWords ? ` · ${T('Trigger')}: ${v.triggerWords}` : ''}</small></span>
              </button>
            );
          })}
          {!busy && !recs.length && !err && <div className="status">{T('Nothing found.')}</div>}
          {more && <button className="btn" disabled={busy} onClick={() => void run(true)}>{T('Show more')}</button>}
        </div>
        <div className="dlg-btns"><button className="btn" onClick={onClose}>{T('Close')}</button></div>
      </div>
    </div>, document.body);
}

/** a model field: the list when there is one, a search button for what RunningHub can search, type-to-filter + free typing for the rest */
export function RhPick({ kind, value, options, blank, onChange, plain }: { kind: PickKind; value: string; options: string[]; blank?: string; onChange(v: string): void; plain: React.ReactNode }) {
  const T = useT();
  const [open, setOpen] = useState(false);
  const id = useRef(`rhp${Math.random().toString(36).slice(2)}`).current;
  if (kind === 'name') {
    return (
      <>
        <input list={id} value={value} placeholder={blank} onChange={(e) => onChange(e.target.value.trim())} />
        <datalist id={id}>{options.filter((o) => o && o !== 'none').map((o) => <option key={o} value={o} />)}</datalist>
      </>
    );
  }
  return (
    <div style={{ display: 'flex', gap: 6 }}>
      <div style={{ flex: 1, minWidth: 0 }}>{plain}</div>
      <button className="btn" title={T('Search on RunningHub')} onClick={() => setOpen(true)}>🔍</button>
      {open && <RhSearchModal kind={kind} onPick={onChange} onClose={() => setOpen(false)} />}
    </div>
  );
}
