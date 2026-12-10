// [Local | RunningHub] above Generate: which side this card / screen generates on.
import { backendOf, chooseBackend, useRh, type Backend } from '../backend/rh';
import { useCloud } from '../backend/cloud';
import { useT } from '../i18n';
import { openKeyBox, useKeyWarning } from './rhKey';

export function BackendSwitch({ value, onChange }: { value: unknown; onChange(v: Backend): void }) {
  const T = useT();
  useCloud((s) => s.cloud); useRh((s) => s.def);
  const cur = backendOf(value);
  const warn = useKeyWarning();
  const pick = async (b: Backend) => { if (b !== cur && await chooseBackend(b)) onChange(b); };
  return (
    <>
    {cur === 'rh' && warn && <button type="button" className="rhwarn nodrag" onClick={openKeyBox}>{warn}</button>}
    <div className="bswitch nodrag">
      <button type="button" className={cur === 'local' ? 'on' : ''} onClick={() => void pick('local')}>{T('Local')}</button>
      <button type="button" className={cur === 'rh' ? 'on rh' : ''} title={T('Costs RunningHub points')} onClick={() => void pick('rh')}>RunningHub</button>
    </div>
    </>
  );
}
