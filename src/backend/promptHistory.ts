// Prompt history (STUDIO_ONE "🕘 History"): the prompts the USER typed, kept per tool on the ComfyUI server (history/<node>.json).
// Only user text is kept: every model result is marked with markMachine() so it never fills the list.
import { byId, engineFor } from '../registry';
import { markMachine, recordPrompt, unmark } from '../ui/prompt_history.js';

/** The history list a card belongs to (same keys as STUDIO_ONE). '' = none. */
export function historyKeyOf(defId: string, engineId?: string): string {
  if (defId === 'h3-image') return 'minimax_h3';
  const def = byId.get(defId);
  const eng = def && engineFor(def, engineId);
  if (defId === 'video-generate' && eng?.family === 'h3') return 'minimax_h3_video';
  if (eng?.family === 'ltx25') return 'ltx25';
  const f = eng?.family;
  if (f === 'qwen') return 'qwen2511';
  return f && ['krea2', 'zimage', 'klein', 'sdxl', 'anima', 'moss', 'qwen21', 'ideogram46'].includes(f) ? f : '';
}

/** A prompt card has no tool of its own: use the tool it feeds, else one shared list. */
export const PROMPT_FALLBACK_KEY = 'canvers_prompt';

export { markMachine, recordPrompt, unmark };
