import { CLOUD_TURBO_LORAS } from './cloudLimits';
import { isCloud } from './cloud';
import { rhActive } from './rh';
import { styleCatalog } from './promptStyle';
// Dynamic option lists for `select` controls whose values come from the backend.
import { useEffect, useState } from 'react';
import { getJson } from './http';
import { objectInfo } from './comfy';
import { clearStudioCache, getModels, FAMILIES, type Family } from './studio';

/** SeedVR2 names RunningHub's loaders accept (the node server checks them for free and caches a day); null when it cannot say */
export async function rhSeedvr2(): Promise<{ dit: string[]; vae: string[] } | null> {
  try { const r = await getJson<any>(isCloud() ? '/aos/cloud/seedvr2' : '/tj_studio_one/runninghub/seedvr2'); return r?.ok && Array.isArray(r.dit) && Array.isArray(r.vae) ? { dit: r.dit, vae: r.vae } : null; } catch { return null; }
}

// shown until ComfyUI own list arrives (and kept if it cannot): the complete KSampler lists, not a short selection
const FALLBACK: Record<string, string[]> = {
  samplers: ['euler', 'euler_cfg_pp', 'euler_ancestral', 'euler_ancestral_cfg_pp', 'heun', 'heunpp2', 'exp_heun_2_x0', 'exp_heun_2_x0_sde', 'dpm_2', 'dpm_2_ancestral', 'lms', 'dpm_fast', 'dpm_adaptive', 'dpmpp_2s_ancestral', 'dpmpp_2s_ancestral_cfg_pp', 'dpmpp_sde', 'dpmpp_sde_gpu', 'dpmpp_2m', 'dpmpp_2m_cfg_pp', 'dpmpp_2m_sde', 'dpmpp_2m_sde_gpu', 'dpmpp_2m_sde_heun', 'dpmpp_2m_sde_heun_gpu', 'dpmpp_3m_sde', 'dpmpp_3m_sde_gpu', 'ddpm', 'lcm', 'ipndm', 'ipndm_v', 'deis', 'cfgpp_ud10_ab', 'res_multistep', 'res_multistep_cfg_pp', 'res_multistep_ancestral', 'res_multistep_ancestral_cfg_pp', 'gradient_estimation', 'gradient_estimation_cfg_pp', 'er_sde', 'seeds_2', 'seeds_3', 'sa_solver', 'sa_solver_pece', 'ddim', 'uni_pc', 'uni_pc_bh2', 'legacy_rk', 'rk', 'rk_beta', 'deis_3m_ode', 'deis_2m_ode', 'deis_3m', 'deis_2m', 'res_6s_ode', 'res_5s_ode', 'res_3s_ode', 'res_2s_ode', 'res_3m_ode', 'res_2m_ode', 'res_6s', 'res_5s', 'res_3s', 'res_2s', 'res_3m', 'res_2m', 'jkass_fast', 'jkass_quality'],
  schedulers: ['simple', 'sgm_uniform', 'karras', 'exponential', 'ddim_uniform', 'beta', 'normal', 'linear_quadratic', 'kl_optimal', 'beta57', 'bong_tangent'],
};

// a node's list of choices: [[...]] on older nodes, ['COMBO', { options: [...] }] on newer ones
const combo = (o: any): string[] | undefined => (Array.isArray(o?.[0]) ? o[0] : o?.[1]?.options);

const memo = new Map<string, Promise<string[]>>();

async function load(source: string): Promise<string[]> {
  if (source === 'loras:h3turbo') return isCloud() ? ['none', ...new Set([...CLOUD_TURBO_LORAS.fl, ...CLOUD_TURBO_LORAS.ref])] : load('loras:h3');
  // AnyFlow2 reads the original .pt files only (the safetensors conversions are for another program)
  if (source === 'loras:codecopsd') return ['none', ...(await load('loras:h3')).filter((x) => /codecopsd/i.test(x) && !/image/i.test(x.split(/[\\/]/).pop()!))];
  if (source === 'loras:refvsr') return ['none', ...(await load('loras:h3')).filter((x) => /refvsr/i.test(x))];
  if (source === 'taoupsamplers') { const l = await getJson<{ latent_upscale_models?: string[] }>('/minimax_h3_one/models'); return ['none', ...(l.latent_upscale_models ?? []).filter((x) => /taomate/i.test(x))]; }
  if (source === 'loras:anyflow2') return ['none', ...(await load('loras:h3')).filter((x) => /\.pt$/i.test(x))];
  if (source === 'samplers' || source === 'schedulers') {
    const info = await objectInfo('KSampler');
    const req = info?.KSampler?.input?.required;
    return (source === 'samplers' ? combo(req?.sampler_name) : combo(req?.scheduler)) ?? FALLBACK[source];
  }
  if (source === 'loras:all') {
    const lists = await Promise.all([...Object.keys(FAMILIES).map((f) => getModels(f as Family).then((m) => m.loras ?? []).catch(() => [] as string[])), getJson<{ loras: string[] }>('/minimax_h3_one/models').then((l) => l.loras ?? []).catch(() => [] as string[])]);
    return ['none', ...new Set(lists.flat().filter((x) => x && x !== 'none'))];
  }
  if (source === 'h3unets') { const l = await getJson<{ diffusion_models?: string[] }>('/minimax_h3_one/models'); return ['none', ...(l.diffusion_models ?? []).filter((x) => x && x !== 'none')]; }
  if (source === 'refmods') { const l = await getJson<{ name?: string }[]>('/refmods/library').catch(() => []); return ['none', ...(Array.isArray(l) ? l.map((m) => m.name ?? '').filter(Boolean) : [])]; }   // ComfyUI-MiniMaxH3Mod: saved reference mods
  if (source === 'recavsr') { const l = await getJson<{ recavsr_models?: string[] }>('/minimax_h3_one/models'); return ['none', ...(l.recavsr_models ?? []).filter((x) => /transformer/i.test(x))]; }   // models/recavsr: only the transformer files
  if (source === 'relayvsr_unets') { const l = await getJson<{ diffusion_models?: string[] }>('/minimax_h3_one/models'); return ['none', ...(l.diffusion_models ?? []).filter((x) => /relayvsr/i.test(x))]; }
  if (source === 'relayvsr_vaes') { const l = await getJson<{ vaes?: string[] }>('/minimax_h3_one/models'); return ['none', ...(l.vaes ?? []).filter((x) => /relayvsr/i.test(x))]; }
  if (source === 'vaes') { const l = await getJson<{ vaes?: string[] }>('/minimax_h3_one/models'); return ['none', ...(l.vaes ?? []).filter((x) => x && x !== 'none')]; }
  if (source === 'tinyvaes') { const i = await objectInfo('ModelPreviewOverrideKJ'); return combo(i?.ModelPreviewOverrideKJ?.input?.optional?.tiny_vae) ?? ['none']; }
  if (source === 'tinyvaes+auto') return ['auto', ...(await loadOptions('tinyvaes'))];
  if (!isCloud() && rhActive() && (source === 'seedvr2dit' || source === 'seedvr2vae')) { const r = await rhSeedvr2(); if (r) return ['none', ...(source === 'seedvr2dit' ? r.dit : r.vae)]; }
  if (isCloud() && (source === 'seedvr2dit' || source === 'seedvr2vae')) { const r = await rhSeedvr2(); if (r) return ['none', ...(source === 'seedvr2dit' ? r.dit : r.vae)]; }
  if (isCloud() && source === 'seedvr2dit') return ['none', 'seedvr2_ema_3b_fp8_e4m3fn.safetensors'];   // the files RunningHub was checked to run
  if (isCloud() && source === 'seedvr2vae') return ['none', 'ema_vae_fp16.safetensors'];
  if (source === 'seedvr2dit') { const i = await objectInfo('SeedVR2LoadDiTModel'); return ['none', ...(combo(i?.SeedVR2LoadDiTModel?.input?.required?.model) ?? [])]; }
  if (source === 'seedvr2vae') { const i = await objectInfo('SeedVR2LoadVAEModel'); return ['none', ...(combo(i?.SeedVR2LoadVAEModel?.input?.required?.model) ?? [])]; }
  if (source === 'preprocessors') { const i = await objectInfo('AIO_Preprocessor'); return combo(i?.AIO_Preprocessor?.input?.required?.preprocessor) ?? ['DepthAnythingPreprocessor']; }
  if (source === 'promptformats') { const c = await styleCatalog(); return ['auto', ...c.formats]; }
  if (source === 'promptaesthetics') { return (await styleCatalog()).aesthetics; }
  if (source === 'modelpatches') { const i = await objectInfo('ModelPatchLoader'); return ['none', ...(combo(i?.ModelPatchLoader?.input?.required?.name) ?? [])]; }
  if (source === 'moge') { const i = await objectInfo('LoadMoGeModel'); return ['none', ...(combo(i?.LoadMoGeModel?.input?.required?.model_name) ?? [])]; }
  if (source === 'editformats') { const i = await objectInfo('TextEncodeMOSSImageEdit'); const l = combo(i?.TextEncodeMOSSImageEdit?.input?.required?.edit_format) ?? []; return l.length ? l : ['Moss-Image-Edit', 'ai-toolkit', 'ai-toolkit (kv_cache off)']; }
  if (source === 'bboxdetectors') { const i = await objectInfo('UltralyticsDetectorProvider'); return ['none', ...(combo(i?.UltralyticsDetectorProvider?.input?.required?.model_name) ?? [])]; }
  if (source === 'facedetectors') {
    const l = await getJson<{ face_detectors?: string[] }>('/minimax_h3_one/models');
    return ['none', ...(l.face_detectors ?? []).filter((x) => x && x !== 'none')];
  }
  if (source.startsWith('loras:')) {
    const fam = source.slice(6) as string;
    if (fam === 'h3' || fam === 'ltx25') { const l = await getJson<{ loras: string[] }>('/minimax_h3_one/models'); return ['none', ...(l.loras ?? []).filter((x) => x && x !== 'none')]; }
    if (!(fam in FAMILIES)) return ['none'];
    const m = await getModels(fam as Family);
    return ['none', ...(m.loras ?? []).filter((x) => x && x !== 'none')];
  }
  if (source === 'bgmodels') {
    const r = await getJson<{ models: string[] }>(`${FAMILIES.klein.prefix}/bgremoval_models`);
    return r.models?.length ? r.models : ['birefnet.safetensors'];
  }
  if (source === 'kdmodels') {   // node v1.93.0: the files of ComfyUI-KandinskySR; the RunningHub ones are added when that is the backend
    const i = await objectInfo('KandinskyImageSRLoader'); const l = combo(i?.KandinskyImageSRLoader?.input?.required?.model) ?? [];
    const cloud = isCloud() || rhActive() ? ['kandinsky_image_sr_2.0_int8_convrot.safetensors', 'kandinsky_image_sr_2.0_bf16.safetensors'] : [];
    return ['none', ...new Set([...l, ...cloud])];
  }
  if (source === 'kdvaes') {
    const i = await objectInfo('VAELoader'); const l = combo(i?.VAELoader?.input?.required?.vae_name) ?? [];
    return ['none', ...new Set([...l, ...(isCloud() || rhActive() ? ['ae.safetensors'] : [])])];
  }
  if (source === 'vosrmodels') { const i = await objectInfo('VOSR2ModelLoader'); return combo(i?.VOSR2ModelLoader?.input?.required?.model) ?? ['VOSR2']; }
  if (source === 'upscalers') {
    const info = await objectInfo('UpscaleModelLoader');
    const list = combo(info?.UpscaleModelLoader?.input?.required?.model_name) ?? [];
    return list.length ? list : ['none'];
  }
  return [];
}

export function loadOptions(source: string): Promise<string[]> {
  if (!memo.has(source)) memo.set(source, load(source).catch(() => { memo.delete(source); return FALLBACK[source] ?? []; }));
  return memo.get(source)!;
}
export const resetOptions = () => memo.clear();

// Fresh lists: ComfyUI reads the model folders on every request, so a list is fetched again when a drop-down is pointed at / focused
// and when the window comes back. All drop-downs share one 3 s window; the cards redraw only when a list really changed.
const listeners = new Set<() => void>();
let lastRefresh = 0; let refreshing: Promise<void> | null = null;
export function refreshOptions(): Promise<void> {
  if (refreshing) return refreshing;
  if (Date.now() - lastRefresh < 3000) return Promise.resolve();
  lastRefresh = Date.now();
  const sources = [...memo.keys()];
  refreshing = (async () => {
    clearStudioCache();
    const before = new Map(await Promise.all(sources.map(async (k) => [k, JSON.stringify(await memo.get(k)!.catch(() => []))] as const)));
    let changed = false;
    await Promise.all(sources.map(async (k) => {
      try { const l = await load(k); if (JSON.stringify(l) !== before.get(k)) { memo.set(k, Promise.resolve(l)); changed = true; } } catch { /* keep the old list */ }
    }));
    if (changed) for (const f of listeners) f();
  })().finally(() => { refreshing = null; });
  return refreshing;
}
if (typeof window !== 'undefined') {
  window.addEventListener('focus', () => { void refreshOptions(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') void refreshOptions(); });
}

/** options for a select control: static list, or fetched (with `fallback` shown meanwhile); follows refreshOptions */
export function useOptions(source: string | undefined, fallback: string[]): string[] {
  const [opts, setOpts] = useState<string[]>(source ? (FALLBACK[source] ?? fallback) : fallback);
  useEffect(() => {
    if (!source) { setOpts(fallback); return; }
    let live = true;
    const get = () => void loadOptions(source).then((o) => { if (live && o.length) setOpts((prev) => (JSON.stringify(prev) === JSON.stringify(o) ? prev : o)); });
    get(); listeners.add(get);
    return () => { live = false; listeners.delete(get); };
  }, [source]);
  return opts;
}
