// Client for the routes that ComfyUI-TJ_NODE_STUDIO_ONE adds to ComfyUI.
import { getJson, postJson } from './http';

export type Family = 'klein' | 'zimage' | 'krea2' | 'sdxl' | 'anima' | 'qwen' | 'qwen21' | 'moss' | 'ideogram46';

export const FAMILIES: Record<Family, { prefix: string; label: string; match: RegExp }> = {
  klein: { prefix: '/flux_klein', label: 'Flux.2 Klein', match: /klein/i },
  zimage: { prefix: '/z_image_turbo', label: 'Z-Image Turbo', match: /z[_-]?image/i },
  krea2: { prefix: '/krea2_one', label: 'Krea 2', match: /krea/i },
  qwen: { prefix: '/qwen2511_one', label: 'Qwen Image Edit 2511', match: /qwen.*(image|edit)/i },
  qwen21: { prefix: '/qwenimage21_one', label: 'Qwen Image 2.1', match: /qwen.*(image|2\.?1)/i },
  ideogram46: { prefix: '/ideogram46_one', label: 'Ideogram 4.6', match: /ideogram_4\.6/i },
  anima: { prefix: '/anima_one', label: 'Anima', match: /anima/i },
  moss: { prefix: '/moss_one', label: 'Moss Image', match: /moss/i },
  sdxl: { prefix: '/sdxl_one', label: 'SDXL', match: /xl|juggernaut|pony|illustrious/i },
};

export interface ModelLists {
  diffusion_models: string[];
  /** SDXL: all-in-one checkpoints */
  checkpoints?: string[];
  text_encoders: string[];
  vaes: string[];
  loras: string[];
}

const cache = new Map<string, Promise<any>>();
const memo = <T,>(key: string, fn: () => Promise<T>): Promise<T> => {
  if (!cache.has(key)) cache.set(key, fn().catch((e) => { cache.delete(key); throw e; }));
  return cache.get(key)!;
};
export const clearStudioCache = () => cache.clear();

export const getModels = (f: Family): Promise<ModelLists> => memo(`models:${f}`, () => getJson(`${FAMILIES[f].prefix}/models`));
export const getConfig = (f: Family): Promise<Record<string, any>> => memo(`config:${f}`, () => getJson(`${FAMILIES[f].prefix}/config`));

/** API-format workflow template served by STUDIO_ONE (deep-copied on every call). */
export async function getWorkflow(f: Family, name: string): Promise<Record<string, any>> {
  const wf = await memo(`wf:${f}:${name}`, () => getJson(`${FAMILIES[f].prefix}/workflow_${name}`));
  return JSON.parse(JSON.stringify(wf));
}

export interface GalleryItem { filename: string; subfolder: string; mtime: number; key: string; favorite?: boolean }
export const getGallery = (f: Family, subfolder: string, offset = 0, limit = 40): Promise<{ images: GalleryItem[]; total: number }> =>
  getJson(`${FAMILIES[f].prefix}/gallery?subfolder=${encodeURIComponent(subfolder)}&offset=${offset}&limit=${limit}`);

/**
 * The image gallery without / with only the clips' extracted last frames (`frames/` folders: continuation seeds, not generated images).
 * The server's gallery route lists every PNG below the folder, so the split is made here (node v1.54: the H3 image gallery hides them, a picker has a "Video frames" tab).
 */
const inFrames = (it: GalleryItem) => `${it.subfolder}/`.split('/').includes('frames');
export async function getGalleryScoped(f: Family, subfolder: string, offset = 0, limit = 40, scope: 'images' | 'frames' = 'images'): Promise<{ images: GalleryItem[]; total: number }> {
  const want = scope === 'frames'; const out: GalleryItem[] = [];
  let raw = 0, total = Infinity;
  while (out.length < offset + limit + 1 && raw < total) {
    const r = await getGallery(f, subfolder, raw, 200);
    total = r.total; if (!r.images.length) break;
    raw += r.images.length; out.push(...r.images.filter((i) => inFrames(i) === want));
  }
  return { images: out.slice(offset, offset + limit), total: raw >= total ? out.length : Math.max(out.length, offset + limit + 1) };
}

/** node v1.94.0: Ideogram 4.6 pictures have their own folder and routes */
export const IDEOGRAM_FOLDER = 'one_ideogram46';
export const getIdeogramGallery = (offset = 0, limit = 40): Promise<{ images: GalleryItem[]; total: number }> =>
  getJson(`/ideogram46_one/gallery?subfolder=${IDEOGRAM_FOLDER}&offset=${offset}&limit=${limit}&favonly=0`);

/** node v1.92.0: upscaled pictures have their own folder and routes */
export const UPSCALE_FOLDER = 'one_upscale';
export const getUpscaleGallery = (offset = 0, limit = 40): Promise<{ images: GalleryItem[]; total: number }> =>
  getJson(`/upscale_one/gallery?subfolder=${UPSCALE_FOLDER}&offset=${offset}&limit=${limit}&favonly=0`);
export const deleteUpscale = (filename: string, subfolder: string) => postJson('/upscale_one/delete', { filename, subfolder });
/** the line the node's viewer shows under an upscaled picture (studio_upscale.js metaLine) */
export async function upscaleLine(filename: string, subfolder: string): Promise<string> {
  const d = await getJson<{ ok?: boolean; meta?: Record<string, any> }>(`/upscale_one/meta?filename=${encodeURIComponent(filename)}&subfolder=${encodeURIComponent(subfolder)}`).catch(() => null);
  const m = d?.ok ? d.meta : null;
  if (!m?.method) return '';
  const how = m.method === 'kandinsky' ? `${m.kdScale} · creativity ${m.kdCreativity}` : m.method === 'vosr' ? `x${m.vosrScale}` : `${m.upscaleResolution}px · ${m.upscaleDitModel}`;
  const label = ({ kandinsky: 'Kandinsky', vosr: 'VOSR', seedvr2: 'SeedVR2' } as Record<string, string>)[m.method] ?? m.method;
  return `${label} · ${how} · ${m.sourceWidth}×${m.sourceHeight} → ${m.width}×${m.height} · ${m.seconds}s`;
}

/** Videos of an output folder (newest first). VHS writes `x.mp4` next to `x-audio.mp4`; only the one with sound is kept. */
export async function getVideoGallery(subfolder: string, offset = 0, limit = 40): Promise<{ images: GalleryItem[]; total: number }> {
  const r = await getJson<{ images: GalleryItem[]; total: number }>(`/tj_shared/output_gallery_video?subfolder=${encodeURIComponent(subfolder)}&offset=${offset}&limit=${limit}`);
  const names = new Set(r.images.map((i) => i.filename));
  const images = r.images.filter((i) => !names.has(i.filename.replace(/\.([^.]+)$/, '-audio.$1'))).map((i) => ({ ...i, key: `${i.subfolder}/${i.filename}` }));
  return { images, total: r.total - (r.images.length - images.length) };
}

export const deleteOutput = (f: Family, filename: string, subfolder: string) =>
  postJson(`${FAMILIES[f].prefix}/delete`, { filename, subfolder });

export const copyToInput = (f: Family, filename: string, subfolder: string, type = 'output'): Promise<{ ok: boolean; filename: string }> =>
  postJson(`${FAMILIES[f].prefix}/copy_to_input`, { filename, subfolder, type });

/** Resolve the model files to use for a family: user override → STUDIO_ONE's saved choice (if installed) → best name match. */
export async function pickModels(f: Family, override?: { model?: string; textEncoder?: string; vae?: string }) {
  const [lists, cfg] = await Promise.all([getModels(f).catch(() => null), getConfig(f).catch(() => ({} as Record<string, any>))]);
  if (f === 'ideogram46') {   // only the official 4.6 files: other Ideogram / Qwen files fail in the sampler
    const one = (given: string | undefined, saved: string | undefined, list: string[] | undefined, re: RegExp) => given || (saved && (!list?.length || list.includes(saved)) ? saved : list?.find((x) => re.test(x)) ?? '');
    return {
      model: one(override?.model, cfg.selected_model, lists?.diffusion_models, /ideogram_4\.6_int8_convrot/i),
      textEncoder: one(override?.textEncoder, cfg.selected_text_encoder, lists?.text_encoders, /qwen3vl_8b_int8_convrot/i),
      vae: one(override?.vae, cfg.selected_vae, lists?.vaes, /flux2-vae/i), negative: '', suffix: '', lists,
    };
  }
  const real = (a?: string[]) => (a ?? []).filter((x) => x && x !== 'none');
  const pick = (given: string | undefined, saved: string | undefined, list: string[] | undefined, re?: RegExp) => {
    const have = real(list);
    // a saved choice only counts when the file is really installed (the default config names files you may not have)
    const savedOk = saved && (!have.length || have.includes(saved)) ? saved : '';
    return given || savedOk || (re ? have.find((x) => re.test(x)) : undefined) || have[0] || '';
  };
  // Qwen Image 2.1 needs its own files: the 2511 model / encoder / VAE also match the loose patterns and fail in the sampler
  const m = f === 'qwen21' ? /qwen.*2[._]1/i : FAMILIES[f].match;
  const modelList = f === 'sdxl' ? lists?.checkpoints : lists?.diffusion_models;
  const savedModel = f === 'sdxl' ? (cfg.selected_checkpoint || cfg.checkpoint) : cfg.selected_model;
  return {
    model: pick(override?.model, savedModel, modelList, f === 'sdxl' ? undefined : m),
    textEncoder: pick(override?.textEncoder, cfg.selected_text_encoder, lists?.text_encoders, f === 'klein' ? /qwen.*8b/i : f === 'moss' ? /qwen3\.5/i : f === 'krea2' ? /qwen3vl/i : f === 'anima' ? /qwen_3_06b/i : f === 'qwen21' ? /qwen3vl_8b/i : f === 'qwen' ? /qwen_2\.5_vl|qwen.*vl|qwen3/i : /qwen.*4b/i),
    vae: pick(override?.vae, cfg.selected_vae, lists?.vaes, f === 'klein' || f === 'moss' ? /flux2/i : f === 'krea2' || f === 'anima' || f === 'qwen' ? /qwen_image/i : f === 'qwen21' ? /qwen_image.*2[._]1/i : /^ae/i),
    negative: (cfg.negative_prompt as string) ?? '',
    suffix: (cfg.prompt_suffix as string) ?? '',
    lists,
  };
}
