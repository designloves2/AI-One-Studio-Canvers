// Asset Library category manager (node v1.64.0): add, rename, reorder and delete categories. Every action goes to the server at once.
import { useEffect, useState } from 'react';
import { FIXED_CATEGORY, addCategory, categoryCounts, deleteCategory, loadCategories, onCategoriesChanged, orderCategories, renameCategory } from '../backend/assetlib';
import { useT } from '../i18n';

export function CategoryManager({ onChange, onClose }: { onChange(): void; onClose(): void }) {
  const T = useT();
  const [list, setList] = useState(categoryCounts());
  const [msg, setMsg] = useState('');
  const [renaming, setRenaming] = useState<{ name: string; value: string } | null>(null);
  const [deleting, setDeleting] = useState<{ name: string; to: string } | null>(null);
  const [adding, setAdding] = useState('');
  const [drag, setDrag] = useState<string | null>(null);

  useEffect(() => { void loadCategories(); const off = onCategoriesChanged(() => setList(categoryCounts())); setList(categoryCounts()); return off; }, []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, [onClose]);

  const run = async (p: Promise<{ ok: boolean; code?: string; detail?: string }>) => {
    const r = await p;
    setMsg(r.ok ? '' : `${r.code ?? 'ERROR'}${r.detail ? `: ${r.detail}` : ''}`);
    if (r.ok) onChange();
    return r.ok;
  };
  const move = (name: string, to: number) => {
    const names = list.map((c) => c.name); const from = names.indexOf(name);
    if (from < 0 || to < 0 || to >= names.length || to === from) return;
    names.splice(to, 0, names.splice(from, 1)[0]);
    void run(orderCategories(names));
  };

  return (
    <div className="dlg-back dlg-top" onMouseDown={onClose}>
      <div className="dlg catmgr" role="dialog" onMouseDown={(e) => e.stopPropagation()}>
        <h3>{T('Manage categories')}</h3>
        <p className="muted">{T('Drag to reorder. etc is fixed (it cannot be renamed or deleted). Names: a-z, 0-9, _ (up to 32).')}</p>
        <div className="cm-list">
          {list.map((c, i) => (
            <div key={c.name} className={`cm-row${drag === c.name ? ' drag' : ''}`} draggable onDragStart={() => setDrag(c.name)} onDragEnd={() => setDrag(null)} onDragOver={(e) => e.preventDefault()} onDrop={() => { if (drag && drag !== c.name) move(drag, i); setDrag(null); }}>
              <div className="cm-main">
                <span className="cm-grip">⠿</span>
                {renaming?.name === c.name
                  ? <><input autoFocus value={renaming.value} onChange={(e) => setRenaming({ name: c.name, value: e.target.value })} onKeyDown={(e) => { if (e.key === 'Enter') void run(renameCategory(c.name, renaming.value.trim())).then((ok) => ok && setRenaming(null)); }} /><button className="btn" onClick={() => void run(renameCategory(c.name, renaming.value.trim())).then((ok) => ok && setRenaming(null))}>OK</button><button className="btn" onClick={() => setRenaming(null)}>✕</button></>
                  : <><b className="cm-name">{c.name}</b><span className="muted cm-count">{c.name === FIXED_CATEGORY ? `🔒 ${c.count}` : c.count}</span>
                    <button className="btn" disabled={i === 0} onClick={() => move(c.name, i - 1)}>▲</button>
                    <button className="btn" disabled={i === list.length - 1} onClick={() => move(c.name, i + 1)}>▼</button>
                    {c.name !== FIXED_CATEGORY && <><button className="btn" title={T('Rename')} onClick={() => { setDeleting(null); setRenaming({ name: c.name, value: c.name }); }}>✎</button>
                      <button className="btn" title={T('Delete')} onClick={() => { setRenaming(null); setDeleting({ name: c.name, to: FIXED_CATEGORY }); }}>🗑</button></>}</>}
              </div>
              {deleting?.name === c.name && (
                <div className="cm-del">
                  <span>{c.count ? `${T('Delete')} "${c.name}" — ${T('move')} ${c.count} ${T('to')}` : `${T('Delete')} "${c.name}"`}</span>
                  {c.count > 0 && <select value={deleting.to} onChange={(e) => setDeleting({ name: c.name, to: e.target.value })}>{list.filter((x) => x.name !== c.name).map((x) => <option key={x.name} value={x.name}>{x.name}</option>)}</select>}
                  <button className="btn primary" onClick={() => void run(deleteCategory(c.name, deleting.to)).then((ok) => ok && setDeleting(null))}>{T('Delete')}</button>
                  <button className="btn" onClick={() => setDeleting(null)}>✕</button>
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="panel-row">
          <input placeholder={T('New category')} value={adding} onChange={(e) => setAdding(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && adding.trim()) void run(addCategory(adding.trim())).then((ok) => ok && setAdding('')); }} />
          <button className="btn" disabled={!adding.trim()} onClick={() => void run(addCategory(adding.trim())).then((ok) => ok && setAdding(''))}>＋ {T('Add')}</button>
        </div>
        {msg && <p className="status bad">{msg}</p>}
        <div className="dlg-btns"><button className="btn" onClick={onClose}>{T('Close')}</button></div>
      </div>
    </div>
  );
}
