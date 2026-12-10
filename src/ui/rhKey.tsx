// No RunningHub API key / workflow ID: say so on the backend lines and open a box with the two fields (node runninghub.js rhCheckKey / rhOpenKeyBox).
import { useState, useEffect } from 'react';
import { create } from 'zustand';
import { rhConfig, saveRhConfig, type RhConfig } from '../backend/rh';
import { t, useT } from '../i18n';

const useKey = create<{ noKey: boolean; noFlow: boolean; open: boolean }>(() => ({ noKey: false, noFlow: false, open: false }));
const names = (s: { noKey: boolean; noFlow: boolean }) => [s.noKey && t('API key'), s.noFlow && 'Workflow ID'].filter(Boolean).join(t(' and '));
export const openKeyBox = () => useKey.setState({ open: true });
/** settings that cannot be read are not the same as "no key"; the box opens by itself the first time */
export async function checkKey(): Promise<void> {
  const c = await rhConfig().catch(() => null);
  if (!c || c.hasKey === undefined) return;
  const was = useKey.getState();
  const noKey = !c.hasKey, noFlow = !c.workflowId;
  useKey.setState({ noKey, noFlow, ...((noKey || noFlow) && !was.noKey && !was.noFlow ? { open: true } : {}) });
}
/** the warning that replaces a backend line ('' = both are entered) */
export function useKeyWarning(): string {
  useT();
  const s = useKey();
  const n = names(s);
  return n ? t('⚠ RunningHub {x} missing — click to enter').replace('{x}', n) : '';
}

export function RhKeyBox() {
  const T = useT();
  const s = useKey();
  const [c, setC] = useState<RhConfig>({});
  const [key, setKey] = useState('');
  const [error, setError] = useState('');
  useEffect(() => { if (s.open) { setKey(''); setError(''); void rhConfig().then(setC, () => {}); } }, [s.open]);
  if (!s.open) return null;
  const save = async (patch: Record<string, string>) => {
    const d = await saveRhConfig(patch).catch((e) => ({ error: (e as Error).message } as RhConfig));
    if (d.error) setError(d.error); else { setC(d); setKey(''); setError(''); }
  };
  // the field saves itself on blur, so look again a moment later
  const close = () => setTimeout(() => { useKey.setState({ open: false }); void checkKey(); }, 600);
  return (
    <div className="dlg-back dlg-top" onKeyDown={(e) => e.stopPropagation()}>
      <div className="dlg rhkey">
        <b>{T('⚠ RunningHub {x} is not entered').replace('{x}', names(s) || T('API key') + T(' and ') + 'Workflow ID')}</b>
        <p>{T('You cannot generate with RunningHub until it is entered. Type it below and press Close.')}</p>
        <label>API Key<input type="password" autoComplete="off" value={key} placeholder={c.hasKey ? T('Saved (type only to change)') : ''} onChange={(e) => setKey(e.target.value)} onBlur={() => { if (key.trim()) void save({ apiKey: key.trim() }); }} /></label>
        <label>Workflow ID<input value={c.workflowId ?? ''} onChange={(e) => setC({ ...c, workflowId: e.target.value })} onBlur={() => void save({ workflowId: c.workflowId ?? '' })} /></label>
        {error && <p className="status bad">{error}</p>}
        <div className="dlg-btns"><button className="btn primary" onClick={close}>{T('Close')}</button></div>
      </div>
    </div>
  );
}
