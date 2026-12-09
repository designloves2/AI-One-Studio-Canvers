import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useT } from '../i18n';
import { getJson, postJson } from '../backend/http';
import { clearStudioCache } from '../backend/studio';
import { resetOptions } from '../backend/options';

/** what a model field holds: RunningHub can search UNET / LORA / CHECKPOINT / GGUF; text encoders and VAEs only have a list of known names */
export type PickKind = 'UNET' | 'LORA' | 'CHECKPOINT' | 'GGUF' | 'text_encoders' | 'vaes';
type Item = { name: string; file: string; base: string; words: string; thumb: string };
type Page = { ok?: boolean; error?: string; total?: number; hasNext?: boolean; items?: Item[] };
type Files = { lists?: Record<string, string[]>; missing?: string[] };
const KINDS: [PickKind, string][] = [['UNET', 'UNet'], ['LORA', 'LoRA'], ['CHECKPOINT', 'Checkpoint'], ['GGUF', 'GGUF'], ['text_encoders', 'Text encoder'], ['vaes', 'VAE']];
const LIST_OF: Record<string, string> = { UNET: 'diffusion_models', CHECKPOINT: 'checkpoints', GGUF: 'diffusion_models', LORA: 'loras', text_encoders: 'text_encoders', vaes: 'vaes' };

/** "pick from the RunningHub list": the whole RunningHub library, not only the local files. Asks only on the button / Enter / type change. */
export function RhSearchModal({ kind: start, onPick, onClose }: { kind: PickKind; onPick(file: string): void; onClose(): void }) {
  const T = useT();
  const [kind, setKind] = useState<PickKind>(start);
  const [q, setQ] = useState('');
  const [items, setItems] = useState<Item[]>([]);
  const [total, setTotal] = useState(0);
  const [more, setMore] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [files, setFiles] = useState<Files>({});
  const page = useRef(1);
  const ticket = useRef(0);   // the newest search wins; one typed while another loads runs right after it
  const waiting = useRef<{ next: boolean; k: PickKind } | null>(null);
  const qNow = useRef('');
  qNow.current = q;
  const busyRef = useRef(false);
  const isList = kind === 'text_encoders' || kind === 'vaes';
  const run = async (next: boolean, k = kind) => {
    if (k === 'text_encoders' || k === 'vaes') return;
    if (busyRef.current) { waiting.current = { next, k }; return; }
    busyRef.current = true; setBusy(true); setErr('');
    const mine = ++ticket.current;
    page.current = next ? page.current + 1 : 1;
    try {
      const r = await getJson<Page>(`/aos/cloud/search?type=${k}&q=${encodeURIComponent(qNow.current.trim())}&page=${page.current}`);
      if (!r.ok) throw new Error(r.error || 'search failed');
      if (mine === ticket.current) { setItems((p) => (next ? [...p, ...(r.items ?? [])] : r.items ?? [])); setTotal(r.total ?? 0); setMore(!!r.hasNext); }
    } catch (e) { setErr((e as Error).message); }
    busyRef.current = false; setBusy(false);
    const w = waiting.current; waiting.current = null;
    if (w) void run(w.next, w.k);
  };
  useEffect(() => {
    void getJson<Files>('/aos/cloud/files').then(setFiles).catch(() => undefined);
    void run(false);
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, []);   // eslint-disable-line react-hooks/exhaustive-deps
  // typed names: ask RunningHub (a free check) before using one
  const typed = async (name: string) => {
    setBusy(true); setErr('');
    try {
      const r = await getJson<{ ok?: boolean; exists?: boolean; error?: string }>(`/aos/cloud/exists?kind=${LIST_OF[kind]}&name=${encodeURIComponent(name)}`);
      if (!r.ok) throw new Error(r.error || 'check failed');
      if (!r.exists) { setErr(T('Not a name RunningHub has.')); setBusy(false); return; }
      setBusy(false); await pick(name);
    } catch (e) { setErr((e as Error).message); setBusy(false); }
  };
  const pick = async (file: string) => {
    try { await postJson('/aos/cloud/files', { add: { kind: LIST_OF[kind], name: file } }); clearStudioCache(); resetOptions(); } catch { /* the name still goes into the setting */ }
    onPick(file); onClose();
  };
  const defaults = kind === 'vaes' ? ['ae.safetensors'] : kind === 'text_encoders' ? ['qwen3vl_4b_bf16.safetensors', 'qwen3.5_9b_bf16.safetensors'] : [];
  const known = [...new Set([...defaults, ...(files.lists?.[LIST_OF[kind]] ?? [])])].filter((n) => !q.trim() || q.trim().toLowerCase().split(/\s+/).every((w) => n.toLowerCase().includes(w)));
  const gone = new Set(files.missing ?? []);
  return createPortal(
    <div className="dlg-back dlg-top" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="dlg rh-search">
        <h3>{T('Pick from the RunningHub list')}</h3>
        <p className="status">{T('Finds the public items on RunningHub. Files you uploaded privately may not appear.')}</p>
        <div className="rh-row">
          <select value={kind} onChange={(e) => { const k = e.target.value as PickKind; setKind(k); setItems([]); setTotal(0); setMore(false); void run(false, k); }}>
            {KINDS.map(([k, l]) => <option key={k} value={k}>{T(l)}</option>)}
          </select>
          <input autoFocus value={q} placeholder={T('Name (e.g. qwen, turbo)')} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && void run(false)} />
          {!isList && <button className="btn" onClick={() => void run(false)}>{busy ? T('Searching…') : T('Search')}</button>}
        </div>
        {!isList && <div className="status">{total.toLocaleString()}</div>}
        {isList && <div className="status">{T('RunningHub cannot search this kind: pick a name the app knows, or type the file name.')}</div>}
        {err && <div className="status" style={{ color: 'var(--bad, #e66)' }}>{err}</div>}
        <div className="rh-list">
          {isList && q.trim() && !known.includes(q.trim()) && <button className="rh-item" disabled={busy} onClick={() => void typed(q.trim())}><span><b>{T('Type it in')}: {q.trim()}</b><br /><small>{T('Checks that RunningHub has it, then uses it.')}</small></span></button>}
          {isList ? known.map((n) => (
            <button key={n} className="rh-item" disabled={gone.has(n)} onClick={() => void pick(n)}><span><b>{n}</b>{gone.has(n) && <><br /><small>{T('Not on RunningHub')}</small></>}</span></button>
          )) : items.map((r, i) => (
            <button key={`${r.file}-${i}`} className="rh-item" disabled={!r.file} onClick={() => void pick(r.file)}>
              {r.thumb ? <img src={r.thumb} loading="lazy" referrerPolicy="no-referrer" alt="" /> : <span className="rh-thumb" />}
              <span><b>{r.name || r.file}</b><br />{r.file}<br /><small>{r.base}{r.words ? ` · ${T('Trigger')}: ${r.words}` : ''}</small></span>
            </button>
          ))}
          {!busy && !err && !(isList ? known.length : items.length) && <div className="status">{T('Nothing found.')}</div>}
          {!isList && more && <button className="btn" disabled={busy} onClick={() => void run(true)}>{T('Show more')}</button>}
        </div>
        <div className="dlg-btns"><button className="btn" onClick={onClose}>{T('Close')}</button></div>
      </div>
    </div>, document.body);
}

/** a model field while RunningHub is on: the dropdown, plus the orange "pick from RunningHub" button */
export function RhPick({ kind, onChange, plain }: { kind: PickKind; onChange(v: string): void; plain: React.ReactNode }) {
  const T = useT();
  const [open, setOpen] = useState(false);
  return (
    <div style={{ display: 'flex', gap: 6 }}>
      <div style={{ flex: 1, minWidth: 0 }}>{plain}</div>
      <button className="btn rh-btn" title={T('Pick from the RunningHub list')} onClick={() => setOpen(true)}>🔎 RunningHub</button>
      {open && <RhSearchModal kind={kind} onPick={onChange} onClose={() => setOpen(false)} />}
    </div>
  );
}
