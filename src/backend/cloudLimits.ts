// What cannot run in cloud mode (RunningHub): it needs the local server, a TJ-only node, a model that is not there, or is not connected yet.
// Only blocks choosing and running — saved cards and settings are never changed.
import { byId } from '../registry';
import { isCloud } from './cloud';

export const NA_TEXT = 'Not available on RunningHub';

const CATEGORIES_OFF = new Set(['Workflow', 'STUDIO ONE', 'TJ NODE']);   // saved workflows live on the local server
// of the video cards only Video Generate (H3 multi-reference) and Video Stitch are connected
const VIDEO_ON = new Set(['video-generate', 'video-stitch']);
const CARDS_OFF = new Set([
  'beat-detect',   // local node
  'character-sheet',   // MiniMax H3 video pipeline
  'h3-speed', 'video-preview',   // H3 option cards (Skin Retouch, Film Grain, RefMod, Audio Lock run on this computer: installNeed.ts)
  'controlnet', 'krea2-control', 'face-redraw', 'anima-control', 'camera-angle',   // their model / LoRA / preprocessor lists are not on RunningHub
]);
const ENGINES_OFF = new Set(['moss-depth', 'ltx25', 'h3lat', 'ltx', 'esrgan']);   // MoGe; LTX and latent upscales stay off; ESRGAN needs a local model list (the Upscale card runs SeedVR2 on RunningHub; VOSR runs on RunningHub too; Kandinsky runs on RunningHub too (node v1.93.0))

export const cardOff = (defId: string, cloud = isCloud()): boolean => {
  const cat = byId.get(defId)?.category ?? '';
  return cloud && (CARDS_OFF.has(defId) || CATEGORIES_OFF.has(cat) || (cat === 'Video' && !VIDEO_ON.has(defId)));
};
export const engineOff = (engineId: string | undefined, cloud = isCloud()): boolean => cloud && ENGINES_OFF.has(engineId ?? '');
/** the H3 turbo LoRAs offered in cloud mode (the user picks one) */
export const CLOUD_TURBO_LORAS = {
  fl: ['minimax_h3_fl2v_turbo_8step_v1.0_768p_comfyui_bf16.safetensors', 'pika_h3_flex_fl2va_v1_bf16.safetensors', 'MiniMax-H3-FL2VA-Acc-8Step_pruned_comfy.safetensors'],
  ref: ['minimax_h3_ref2v_turbo_8step_v1.0_768p_comfyui_bf16.safetensors', 'pika_h3_flex_ref2va_v1_bf16.safetensors', 'minimax_h3_ref2v_turbo_4step_v0.1_comfyui_bf16.safetensors', 'MiniMax-H3-Ref2VA-Acc-8Step_pruned_comfy.safetensors'],
};
/** GGUF files need TJ loader nodes, jkass_quality is a custom sampler, the other two turbo types need local nodes */
export const optionOff = (value: string, cloud = isCloud()): boolean => cloud && (/\.gguf$/i.test(value) || ['jkass_quality', 'larryvrh', 'lightx2v'].includes(value));
