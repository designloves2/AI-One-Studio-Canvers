import { useGraph } from '../store/graph';
import { useSensitive } from '../backend/sensitive';
import { libThumb } from '../backend/assetlib';
import { shownAsset } from './helpers';

// Layout and wording of the node's EDIT tab (web/krea2/ui_identity_krea2.js, v1.98.4). The panel text is English only, as in the node.

/** the connected picture, big for the source and small for the reference */
function Box({ nodeId, port, index, size, title }: { nodeId: string; port: string; index: number; size: number; title: string }) {
  const edges = useGraph((s) => s.edges);
  const nodes = useGraph((s) => s.nodes);
  const hidden = useSensitive((s) => s.items);
  const revealAll = useSensitive((s) => s.revealAll);
  // a canvas saved before the reference had its own port carries both pictures on "image"
  const onImage = edges.filter((e) => e.target === nodeId && e.targetHandle === 'image');
  const e = port === 'image' ? onImage[index] : edges.find((x) => x.target === nodeId && x.targetHandle === port) ?? onImage[1];
  const src = e && nodes.find((n) => n.id === e.source);
  const a = src ? shownAsset(nodes, edges, src, e!.sourceHandle) : undefined;
  const libId = src?.defId === 'asset-library' ? String(src.params.ids ?? '').split(/[,\s]+/).filter(Boolean)[0] : undefined;
  const url = a?.url ?? (libId ? libThumb(libId) : '');
  const aid = (a?.meta as { assetId?: number } | undefined)?.assetId ?? libId;
  return (
    <div className="k2e-box" style={{ height: size }}>
      {url ? <img className={aid !== undefined && hidden.has(`reflib/${aid}`) && !revealAll ? 'blurred' : ''} src={url} alt="" /> : <span>{title}</span>}
    </div>
  );
}

/** what goes above / below one field of the Region Edit card */
export function krea2EditAround(nodeId: string, field: string): { before?: React.ReactNode; after?: React.ReactNode } {
  if (field === 'ed_width') return { before: <Box nodeId={nodeId} port="image" index={0} size={260} title="Source image" /> };
  if (field === 'ed_height') return {
    after: <>
      <p className="k2e-note">Write PROMPT as an <b>instruction</b>: only that part changes, the rest stays as the source.<br />e.g. "recolor the coat to deep red", "add glasses".</p>
      <span className="field-label k2e-wide">Reference image (optional)</span>
      <Box nodeId={nodeId} port="image_b" index={1} size={150} title="Reference (optional)" />
      <p className="k2e-note">Only needed to place a person or object from another image into the source.</p>
    </>,
  };
  if (field === 'ed_max_crop') return { after: <><p className="k2e-note">Pixels outside the edited box stay the original. A bigger change (relight, new background) runs on the whole frame.</p><p className="k2e-note">Turbo: 8 steps, CFG 1 (~1 min). Removals need the Raw model at CFG ~3, ~20 steps.</p></> };
  return {};
}
