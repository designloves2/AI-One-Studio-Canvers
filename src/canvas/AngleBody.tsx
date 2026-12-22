// The ANGLE panel of the node (web/qwen2511/ui_angle_qe.js mountAngleLeft) inside the Camera Angle card:
// the sentence, the 3D view, the H / V / Z lists and the reset button. The source picture is the connected one.
import { useEffect, useRef, useState } from 'react';
import { H_OPTS, V_OPTS, Z_OPTS, createScene, nearestH, nearestV, nearestZ, type AngleOpt, type AngleState } from '../camera/angle_scene.js';
import { angleOf, anglePrompt, savedAngleLora } from '../backend/angle';
import { useSensitive } from '../backend/sensitive';
import { useGraph } from '../store/graph';
import { useT } from '../i18n';
import { shownAsset } from './helpers';

export const isAngleParam = (id: string) => id === 'angle_h' || id === 'angle_v' || id === 'angle_zoom';

export function AngleBody({ id, family }: { id: string; family: string }) {
  const T = useT();
  const nodes = useGraph((s) => s.nodes); const edges = useGraph((s) => s.edges); const setParam = useGraph((s) => s.setParam);
  const hidden = useSensitive((s) => s.items); const revealAll = useSensitive((s) => s.revealAll);
  const host = useRef<HTMLDivElement>(null);
  const live = useRef<{ st: AngleState; draw(): void } | null>(null);
  const [saved, setSaved] = useState('');
  const params = nodes.find((n) => n.id === id)?.params ?? {};
  const { h, v, z } = angleOf(params);
  const e = edges.find((x) => x.target === id && x.targetHandle === 'image');
  const src = e && nodes.find((n) => n.id === e.source);
  const a = src ? shownAsset(nodes, edges, src, e!.sourceHandle) : undefined;
  const aid = (a?.meta as { assetId?: number } | undefined)?.assetId;
  const url = a?.url && !(aid !== undefined && hidden.has(`reflib/${aid}`) && !revealAll) ? a.url : '';
  const noLora = family === 'qwen21' && (!params.angle_lora || params.angle_lora === 'none');

  useEffect(() => {
    const now = () => angleOf(useGraph.getState().nodes.find((n) => n.id === id)?.params ?? {});
    const st: AngleState = { get angleHorizontal() { return now().h; }, get angleVertical() { return now().v; }, get angleZoom() { return now().z; }, _imgEl: null };
    const scene = createScene(st, (axis, val) => {
      if (axis === 'h') setParam(id, 'angle_h', Math.round(val));
      else setParam(id, axis === 'v' ? 'angle_v' : 'angle_zoom', parseFloat(val.toFixed(1)));
    });
    host.current?.append(scene.el);
    live.current = { st, draw: scene.draw };
    return () => { live.current = null; scene.destroy(); scene.el.remove(); };
  }, [id, setParam]);
  useEffect(() => { live.current?.draw(); }, [h, v, z]);
  useEffect(() => {
    const l = live.current; if (!l) return;
    l.st._imgEl = null; l.draw();
    if (!url) return;
    let on = true; const img = new Image();
    img.onload = () => { if (on) { l.st._imgEl = img; l.draw(); } };
    img.src = url;
    return () => { on = false; };
  }, [url]);
  useEffect(() => {
    if (!noLora) { setSaved(''); return; }
    let on = true; void savedAngleLora().then((l) => { if (on) setSaved(l?.name ?? ''); });
    return () => { on = false; };
  }, [noLora]);

  const row = (label: string, color: string, opts: AngleOpt[], near: AngleOpt, key: string, shown: string, extra?: React.ReactNode) => (
    <div className="ang-row">
      <b style={{ color }}>{label}</b>
      <select value={near.value} onChange={(ev) => setParam(id, key, Number(ev.target.value))}>{opts.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>
      <span style={{ color }}>{shown}</span>{extra}
    </div>
  );
  return (
    <div className="angle-body nodrag nowheel">
      <div className="ang-prompt">{anglePrompt(params, family)}</div>
      <div ref={host} />
      {row('H', '#e91e8c', H_OPTS, nearestH(h), 'angle_h', `${Math.round(h)}°`)}
      {row('V', '#00e5c8', V_OPTS, nearestV(v), 'angle_v', `${v}°`)}
      {row('Z', '#ffd740', Z_OPTS, nearestZ(z), 'angle_zoom', String(z), <button type="button" title={T('Reset')} onClick={() => { setParam(id, 'angle_h', 0); setParam(id, 'angle_v', 0); setParam(id, 'angle_zoom', 5); }}>↺</button>)}
      {saved && <div className="ang-saved" title={saved}>{T('Angle LoRA saved in One Studio:')} {saved.split(/[\\/]/).pop()}</div>}
    </div>
  );
}
