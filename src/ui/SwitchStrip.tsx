// One icon row for the on / off switches of a card (STUDIO_ONE v1.100.0, web/shared/switch_strip.js):
// always Grain · Camera · Turbo in this order, plus CodecOPSD on the H3 video card; the ones that do not work on the card are greyed out, not hidden.
// The settings of a switch open only while it is on, on the side where the icons stay in place: above the row in the
// Simple mode composer (fixed at its bottom), under it on a canvas card (fixed at its top).
import { useEffect, useState } from 'react';
import { t, useT } from '../i18n';
import { cameraOnOf, cameraStateOf, isApplied, promptReference } from '../backend/camera';
import { CODEC_NODES, codecBlocked } from '../backend/codecopsd';
import { useInstall } from '../backend/installNeed';
import { useRhSide } from '../backend/rhSide';
import { useCloud } from '../backend/cloud';
import { useGraph } from '../store/graph';
import { useSettings } from '../store/settings';
import { Field } from './Controls';
import type { ParamDef, Primitive } from '../types';

type Kind = 'grain' | 'camera' | 'turbo' | 'codec';
const ORDER: Kind[] = ['grain', 'camera', 'turbo', 'codec'];
const LABELS: Record<Kind, string> = { grain: 'Grain', camera: 'Camera', turbo: 'Turbo', codec: 'CodecOPSD' };
const NAMES: Record<Kind, string> = { grain: 'Film Grain', camera: 'Camera Prompt', turbo: 'Turbo Mode', codec: 'CodecOPSD' };
const NOT_HERE: Record<Kind, string> = {
  grain: 'for images only (videos: Postprocess → Add Grain)', camera: 'for image generation only',
  turbo: 'not used on this screen', codec: 'MiniMax H3 Reference to Video only',
};
const ICONS: Record<Kind, React.ReactNode> = {
  grain: <g fill="currentColor" stroke="none"><circle cx="5" cy="6" r="1.5" /><circle cx="12" cy="4" r="1" /><circle cx="19" cy="7" r="1.6" /><circle cx="8" cy="12" r="1" /><circle cx="14.5" cy="11" r="1.7" /><circle cx="4" cy="18" r="1.2" /><circle cx="11" cy="18.5" r="1.6" /><circle cx="19" cy="17" r="1.1" /></g>,
  camera: <><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" /><circle cx="12" cy="13" r="3.5" /></>,
  turbo: <path d="M13 2 5 13.5h6L10 22l9-12h-6.5z" />,
  codec: <><path d="M4 7V4h3M17 4h3v3M20 17v3h-3M7 20H4v-3" /><rect x="8" y="8" width="8" height="8" rx="1" /></>,
};

export interface SwitchState { on: boolean; usable: boolean; title: string; note?: string; toggle(): void }

/** params the strip draws itself: the card leaves them out of its normal list */
export const isStripParam = (p: ParamDef) => /^(grain|codec)_/.test(p.id) || p.id === 'ig_turbo' || (p.id === 'turbo_mode' && !!p.turboFor);
/** cards with a strip: every image / upscale card with one of the switches, and the MiniMax H3 video engines */
export const hasStrip = (defId: string, engineId: string | undefined, params: ParamDef[]) => params.some(isStripParam) || (defId === 'video-generate' && (engineId === 'h3' || engineId === 'h3-ref'));

interface Props {
  defId: string; params: ParamDef[]; values: Record<string, Primitive>; set(key: string, v: Primitive): void; id?: string;
  /** the H3 Turbo switch and the wired Camera Prompt card live outside the card */
  turbo?: SwitchState; camera?: SwitchState;
  /** the H3 turbo card's values, for the AnyFlow2 rule of CodecOPSD */
  turboParams?: Record<string, Primitive>;
  /** open the settings under the row: a canvas card is fixed at its top, so that is where the icons do not move */
  below?: boolean;
}

export function SwitchStrip({ defId, params, values, set, id, turbo, camera, turboParams, below }: Props) {
  const T = useT();
  const missing = useInstall((s) => s.missing);
  const models = useSettings((s) => s.models);
  const codecMem = useSettings((s) => s.h3Turbo.codec);
  const cloud = useCloud((s) => s.cloud);
  const rh = useRhSide(id) || cloud;
  const has = (k: string) => params.some((p) => p.id === k);
  const states: Partial<Record<Kind, SwitchState>> = {};

  if (has('grain_on')) {
    const usable = !missing.has('TJ_FilmGrain'); const on = !!values.grain_on && usable;
    states.grain = { on, usable, toggle: () => set('grain_on', !values.grain_on),
      title: usable ? `Film Grain: ${on ? 'ON' : 'OFF'}. ${T('Adds film grain to the finished picture (and to the upscaled one). Local only — not available on RunningHub.')}` : T('Film Grain needs ComfyUI-TJ_NODE v2.40.0+') };
  }
  const tp = params.find((p) => p.id === 'turbo_mode' && p.turboFor);
  if (tp || has('ig_turbo')) {
    const key = tp ? 'turbo_mode' : 'ig_turbo';
    const m = models[tp ? tp.turboFor! : 'ideogram46'];
    // Ideogram EDIT finds its turbotime LoRA by itself (Settings: "(auto)"); T2I has to be picked
    const igEdit = !tp && !!params.find((p) => p.id === 'ig_turbo')?.default;
    const lora = tp || igEdit ? m?.turboLora : m?.turboLoraT2I;
    const usable = (!!lora && lora !== 'none') || igEdit; const on = !!values[key] && usable;
    states.turbo = { on, usable, toggle: () => set(key, !values[key]),
      title: usable ? `Turbo Mode: ${on ? 'ON' : 'OFF'}. Turbo LoRA: ${lora || T('(auto)')}` : T('Turbo Mode: pick a Turbo LoRA in Settings → Image models to enable this switch.') };
  }
  if (turbo) states.turbo = turbo;
  if (camera) states.camera = camera;
  const codecLora = String(values.codec_lora || codecMem || 'none');
  if (has('codec_on')) {
    const gone = CODEC_NODES.filter((n) => missing.has(n));
    const why = rh ? T('Not available on RunningHub') : gone.length ? T('CodecOPSD is not installed') : codecBlocked(turboParams) && T(codecBlocked(turboParams));
    const on = values.codec_on !== false && !why;
    states.codec = { on, usable: !why, toggle: () => set('codec_on', values.codec_on === false),
      title: why ? `CodecOPSD: ${why}` : `CodecOPSD: ${on ? 'ON' : 'OFF'}. ${T('Skips repeated reference data: 10–15% faster with 3 reference images. Best with the pika 5+1 setup; hand motion and small details can change. Non-commercial license.')}` };
  }

  const field = (p: ParamDef) => <Field key={p.id} def={p} value={p.id === 'codec_lora' ? codecLora : values[p.id] ?? p.default} onChange={(v) => set(p.id, v)} bil={id ? { id, params: values, set } : undefined} />;
  const opts = <>
    {states.grain?.on && <div className="sw-opts">{params.filter((p) => /^grain_/.test(p.id) && p.id !== 'grain_on').map(field)}</div>}
    {states.codec?.on && <div className="sw-opts">{params.filter((p) => p.id === 'codec_lora' || p.id === 'codec_strength').map(field)}{codecLora === 'none' && <div className="sw-warn">{T('⚠ Not used yet: pick the CodecOPSD LoRA (codecopsd_minimax_h3_ref2va).')}</div>}</div>}
  </>;
  return (
    <div className="sw-strip nodrag" data-card={defId}>
      {!below && opts}
      <div className="sw-row">
        {ORDER.filter((k) => k !== 'codec' || defId === 'video-generate').map((k) => {
          const s = states[k];
          return (
            <button key={k} type="button" data-switch={k} disabled={!s?.usable} aria-pressed={!!s?.on} aria-label={LABELS[k]} className={s?.on ? 'on' : ''}
              title={s ? s.title : `${T(NAMES[k])}: ${T(NOT_HERE[k])}`} onClick={() => s?.toggle()}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{ICONS[k]}</svg>
              <span>{s?.note || LABELS[k]}</span>
            </button>
          );
        })}
      </div>
      {below && opts}
    </div>
  );
}

const TURBO_NAME: Record<string, string> = { pdd: 'Turbo LoRA (Basic)', anyflow2: 'AnyFlow2' };

/** the strip of a canvas card: Turbo of an H3 card = the wired H3 Turbo card, Camera = the Camera Prompt card wired to its prompt */
export function CardSwitches({ id, defId, params }: { id: string; defId: string; params: ParamDef[] }) {
  const nodes = useGraph((s) => s.nodes); const edges = useGraph((s) => s.edges); const setParam = useGraph((s) => s.setParam);
  const [, tick] = useState(0);
  useEffect(() => { tick((n) => n + 1); }, [nodes, edges]);
  const node = nodes.find((n) => n.id === id);
  if (!node) return null;
  const from = (target: string, test: (h: string | null | undefined) => boolean) => edges.filter((e) => e.target === target && test(e.targetHandle)).map((e) => nodes.find((n) => n.id === e.source)).filter((n) => !!n).map((n) => n!);
  const h3 = defId === 'video-generate';
  let turbo: SwitchState | undefined, camera: SwitchState | undefined, turboParams: Record<string, Primitive> | undefined;
  if (h3) {
    const card = from(id, () => true).find((n) => n.defId === 'h3-turbo');
    turboParams = card?.params;
    const now = String(card?.params.turbo ?? 'none'); const on = !!TURBO_NAME[now]; const last = on ? now : String(card?.params._turbo_last ?? '');
    const usable = !!card && !!TURBO_NAME[last];
    turbo = { on, usable, toggle: () => { if (card) setParam(card.id, 'turbo', on ? 'none' : last); },
      title: usable ? `Turbo: ${on ? 'ON' : 'OFF'} (${t(TURBO_NAME[last])}). ${t('Settings are on the H3 Turbo card.')}` : t('Turbo: connect an H3 Turbo card and pick one there first.') };
  } else if (defId !== 'image-upscale' && defId !== 'upscale' && defId !== 'camera-angle') {
    const prompts = from(id, (h) => h === 'prompt').filter((n) => n.defId === 'prompt');
    const cams = prompts.flatMap((p) => from(p.id, (h) => h === 'camera').filter((n) => n.defId === 'camera-control').map((c) => ({ p, c })));
    const on = cams.some(({ c }) => cameraOnOf(c.params));
    const applied = on && cams.some(({ p, c }) => cameraOnOf(c.params) && isApplied(p.params.cameraApplied, cameraStateOf(c.params), promptReference(p.id).reference, String(p.params.text ?? '')));
    camera = { on, usable: cams.length > 0, note: applied ? '✓ Camera' : '', toggle: () => { for (const { c } of cams) setParam(c.id, 'cameraOn', !on); },
      title: cams.length ? `${t('Camera Prompt')}: ${applied ? t('already written into the prompt') : on ? 'ON' : 'OFF'}` : t('Camera Prompt: connect a Camera Prompt card to the Prompt card first.') };
  }
  return <SwitchStrip defId={defId} params={params} values={node.params} set={(k, v) => setParam(id, k, v)} id={id} turbo={turbo} camera={camera} turboParams={turboParams} below />;
}
