// The body of the Camera Control card: the STUDIO_ONE camera panel (switch row + panel) mounted inside the card.
import { useEffect, useRef } from 'react';
import { createCameraPanel } from '../camera/camera_panel.js';
import { cameraOnOf, cameraStateOf, isApplied, promptReference } from '../backend/camera';
import { useGraph } from '../store/graph';
import { useLang } from '../i18n';

export function CameraBody({ id }: { id: string }) {
  const lang = useLang((s) => s.lang);
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const me = () => useGraph.getState().nodes.find((n) => n.id === id);
    const prompts = () => {
      const { nodes, edges } = useGraph.getState();
      return edges.filter((e) => e.source === id && e.targetHandle === 'camera').map((e) => nodes.find((n) => n.id === e.target)).filter((n) => n?.defId === 'prompt').map((n) => n!);
    };
    const reference = () => prompts().map((p) => promptReference(p.id)).find((r) => r.reference);
    const applied = () => prompts().filter((p) => isApplied(p.params.cameraApplied, cameraStateOf(me()?.params ?? {}), promptReference(p.id).reference, String(p.params.text ?? '')));
    const state = {
      get cameraOn() { return cameraOnOf(me()?.params ?? {}); },
      set cameraOn(v: boolean) { useGraph.getState().setParam(id, 'cameraOn', v); },
      get camera(): unknown { return cameraStateOf(me()?.params ?? {}); },
      set camera(v: unknown) { useGraph.getState().setParam(id, 'camera', JSON.stringify(v)); },
    };
    const panel = createCameraPanel(state, {
      getReference: () => !!reference(),
      getImageURL: () => reference()?.url ?? '',
      isApplied: () => applied().length > 0,
      onReappend: () => { for (const p of applied()) useGraph.getState().setParam(p.id, 'cameraApplied', ''); },
    });
    host.current?.append(panel.el, panel.panel);
    // connections, the prompt text or a reference picture changed
    let seen = '';
    const off = useGraph.subscribe(() => {
      const r = reference();
      const now = JSON.stringify([me()?.params, !!r, r?.url, prompts().map((p) => [p.params.text, p.params.cameraApplied])]);
      if (now !== seen) { seen = now; panel.refresh(); }
    });
    return () => { off(); panel.destroy(); panel.el.remove(); panel.panel.remove(); };
  }, [id, lang]);
  return <div ref={host} className="camera-body nodrag nowheel" />;
}
