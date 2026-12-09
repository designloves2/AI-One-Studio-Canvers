// RunningHub points left: asked at most every 20 s when idle, every 5 s while a task runs; an unanswered call keeps the old number.
import { useEffect } from 'react';
import { create } from 'zustand';
import { getJson } from '../backend/http';
import { LOW_POINTS, warnLowPoints } from './money';
import { t } from '../i18n';

const usePoints = create<{ n: number | null; type: string; at: number }>(() => ({ n: null, type: '', at: 0 }));
function load(now = false) {
  if (!now && Date.now() - usePoints.getState().at < 20_000) return;
  usePoints.setState({ at: Date.now() });
  void getJson<{ ok?: boolean; coins?: number | string; type?: unknown }>('/tj_studio_one/runninghub/account')
    .then((d) => { if (d.ok && d.coins != null && Number.isFinite(Number(d.coins))) { usePoints.setState({ n: Number(d.coins), type: d.type == null ? '' : String(d.type) }); warnLowPoints(Number(d.coins)); } })
    .catch(() => {});
}
export const refreshPoints = () => load(true);
/** a task ended (done, failed or stopped): the charge can show a moment later */
export const pointsAfterTask = () => { load(true); setTimeout(() => load(true), 8000); };
/** what a backend line adds after "RunningHub" */
export const pointsLine = (n: number | null, type = '') => (n === null ? '' : `${type ? ` · ${t('account')} ${type}` : ''} · ${t('points left')} ${n.toLocaleString()}P${n < LOW_POINTS ? ` ⚠ ${t('Recharge needed')}` : ''}`);
/** null = RunningHub is off, or no answer yet */
export const useRhAccountType = (): string => usePoints((s) => s.type);
export function useRhPoints(on: boolean): number | null {
  const n = usePoints((s) => s.n);
  useEffect(() => {
    if (!on) return;
    load();
    const timer = setInterval(() => load(), 21_000);
    return () => clearInterval(timer);
  }, [on]);
  return on ? n : null;
}
