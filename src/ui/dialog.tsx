// In-app replacements for confirm() / prompt() / alert(): the desktop app's embedded browser auto-dismisses native dialogs.
import { useEffect, useRef, useState } from 'react';
import { create } from 'zustand';

type Req = { kind: 'confirm' | 'prompt' | 'alert'; message: string; yes?: string; no?: string; resolve: (v: any) => void };
const useDialog = create<{ req?: Req; open(r: Req): void; close(): void }>((set) => ({ open: (req) => set({ req }), close: () => set({ req: undefined }) }));

export const askConfirm = (message: string) => new Promise<boolean>((resolve) => useDialog.getState().open({ kind: 'confirm', message, resolve }));
export const askText = (message: string) => new Promise<string | null>((resolve) => useDialog.getState().open({ kind: 'prompt', message, resolve }));
export const notify = (message: string) => new Promise<void>((resolve) => useDialog.getState().open({ kind: 'alert', message, resolve }));

/** a confirm with its own button names; the message may have several lines */
export const askAction = (message: string, yes: string, no: string) => new Promise<boolean>((resolve) => useDialog.getState().open({ kind: 'confirm', message, yes, no, resolve }));
export const dialogOpen = () => !!useDialog.getState().req;

/** close an open question as if it was cancelled (the job that asked it was stopped) */
export function dropAsk(): void {
  const { req, close } = useDialog.getState();
  if (req?.kind === 'prompt') { close(); req.resolve(null); }
}

export function DialogHost() {
  const { req, close } = useDialog();
  const [text, setText] = useState('');
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => { if (req) { setText(''); setTimeout(() => ref.current?.focus(), 0); } }, [req]);
  if (!req) return null;
  const done = (v: any) => { close(); req.resolve(v); };
  const cancel = () => done(req.kind === 'confirm' ? false : req.kind === 'prompt' ? null : undefined);
  const ok = () => done(req.kind === 'confirm' ? true : req.kind === 'prompt' ? text : undefined);
  return (
    <div className="dlg-back dlg-top" onMouseDown={cancel}>
      <div className="dlg" role="dialog" onMouseDown={(e) => e.stopPropagation()} onKeyDown={(e) => { if (e.key === 'Escape') cancel(); if (e.key === 'Enter') ok(); }}>
        <p style={{ whiteSpace: 'pre-line' }}>{req.message}</p>
        {req.kind === 'prompt' && <input ref={ref} value={text} onChange={(e) => setText(e.target.value)} />}
        <div className="dlg-btns">
          {req.kind !== 'alert' && <button className="btn" onClick={cancel}>{req.no ?? '취소 / Cancel'}</button>}
          <button className="btn primary" autoFocus={req.kind !== 'prompt'} onClick={ok}>{req.yes ?? '확인 / OK'}</button>
        </div>
      </div>
    </div>
  );
}
