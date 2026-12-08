// Does this card's choice go to RunningHub? A generate card decides for itself; an option card (turbo, speed, continuity ...)
// follows the Video Generate card it is connected to, or the app's choice while it is not connected.
import { useGraph } from '../store/graph';
import { byId } from '../registry';
import { backendOf, BACKEND_PARAM, useRh } from './rh';

export function useRhSide(id: string | undefined): boolean {
  useRh((s) => s.def);
  return useGraph((s) => {
    const node = s.nodes.find((n) => n.id === id);
    if (!node || byId.get(node.defId)?.kind === 'generate') return backendOf(node?.params[BACKEND_PARAM]) === 'rh';
    const users = s.edges.filter((e) => e.source === id).map((e) => s.nodes.find((n) => n.id === e.target)).filter((n) => n?.defId === 'video-generate');
    return users.length ? users.some((n) => backendOf(n!.params[BACKEND_PARAM]) === 'rh') : backendOf(undefined) === 'rh';
  });
}
