import type { EngineDef, NodeDef, ParamDef, PortDef } from '../types';

// ---------------------------------------------------------------- param helpers
const sel = (id: string, label: string, options: string[], def: string, extra: Partial<ParamDef> = {}): ParamDef =>
  ({ id, label, control: { kind: 'select', options }, default: def, ...extra });
const dyn = (id: string, label: string, source: string, def = 'none', extra: Partial<ParamDef> = {}): ParamDef =>
  ({ id, label, control: { kind: 'select', options: [def], source }, default: def, ...extra });
const slider = (id: string, label: string, min: number, max: number, step: number, def: number, extra: Partial<ParamDef> = {}): ParamDef =>
  ({ id, label, control: { kind: 'slider', min, max, step }, default: def, ...extra });
const num = (id: string, label: string, def: number, extra: Partial<ParamDef> = {}, min?: number, max?: number, step?: number): ParamDef =>
  ({ id, label, control: { kind: 'number', min, max, step }, default: def, ...extra });
const text = (id: string, label: string, def = '', multiline = false, extra: Partial<ParamDef> = {}): ParamDef =>
  ({ id, label, control: { kind: 'text', multiline }, default: def, ...extra });
const toggle = (id: string, label: string, def = false, extra: Partial<ParamDef> = {}): ParamDef =>
  ({ id, label, control: { kind: 'toggle' }, default: def, ...extra });

const ASPECTS = ['1:1', '16:9', '9:16', '4:3', '3:4', '3:2', '2:3', '21:9'];
export const aspect = (def = '1:1'): ParamDef => sel('aspect', 'Aspect ratio', ASPECTS, def);
const seed: ParamDef = { id: 'seed', label: 'Seed', control: { kind: 'seed' }, default: -1, advanced: true };
const megapixels = (def = 1): ParamDef => slider('megapixels', 'Size (MP)', 0.25, 4, 0.25, def);

/** the sampler block every local image engine shares; per-engine defaults differ */
const sampler = (steps: number, cfg: number, smp: string, sch = 'simple'): ParamDef[] => [
  slider('steps', 'Steps', 1, 60, 1, steps, { advanced: true }),
  slider('cfg', 'Guidance', 0, 15, 0.1, cfg, { advanced: true }),
  dyn('sampler', 'Sampler', 'samplers', smp, { advanced: true }),
  dyn('scheduler', 'Scheduler', 'schedulers', sch, { advanced: true }),
];

/** Film Grain on the finished picture (STUDIO_ONE v1.96.13): switch + options only while it is on; local only, needs ComfyUI-TJ_NODE v2.40.0+ */
const grainParams: ParamDef[] = [
  toggle('grain_on', 'Film Grain', false, { note: 'adds film grain to the finished picture (local only)' }),
  slider('grain_amount', 'Amount', 0, 1, 0.05, 0.25, { when: (p) => !!p.grain_on }), slider('grain_size', 'Size', 0.01, 3, 0.05, 0.1, { when: (p) => !!p.grain_on }),
  slider('grain_color', 'Color', 0, 1, 0.1, 0, { when: (p) => !!p.grain_on }), slider('grain_lum', 'Lum bias', 0, 1, 0.1, 0, { when: (p) => !!p.grain_on }),
  sel('grain_noise', 'Noise', ['smooth', 'grainy'], 'smooth', { when: (p) => !!p.grain_on }),
];

/** Film Grain is for finished pictures; a video gets it from the Film Grain card */
const loras = (fam: string, grain = true): ParamDef[] => [
  ...(grain ? grainParams : []),
  dyn('lora1', 'LoRA 1', `loras:${fam}`, 'none', { advanced: true }),
  slider('lora1_strength', 'LoRA 1 strength', 0, 2, 0.05, 1, { advanced: true, when: (p) => p.lora1 !== 'none' }),
  dyn('lora2', 'LoRA 2', `loras:${fam}`, 'none', { advanced: true }),
  slider('lora2_strength', 'LoRA 2 strength', 0, 2, 0.05, 1, { advanced: true, when: (p) => p.lora2 !== 'none' }),
  toggle('turbo_mode', 'Turbo Mode', false, { note: 'uses the Turbo LoRA chosen in Settings → Image models', turboFor: fam }),
];

/** run the prompt through Prompt Enhance (the model's own phrasing) right before generating */
const autoEnhance = toggle('auto_enhance', 'Auto enhance prompt', false, { note: 'before generating' });
const negative = text('negative', 'Negative prompt', '', true, { advanced: true });

/** Image size: aspect ratio + megapixels, or an exact width x height (snapped to a multiple of 16 at run time). */
const sizeParams = (on: boolean): ParamDef[] => (on ? [
  { id: 'size_mode', label: 'Size', control: { kind: 'select', options: ['mp', 'wh'], labels: { mp: 'Aspect + MP', wh: 'Custom W × H' } }, default: 'mp' },
  { ...aspect(), when: (p) => p.size_mode !== 'wh' }, { ...megapixels(), when: (p) => p.size_mode !== 'wh' },
  num('width', 'Width (px)', 1024, { when: (p) => p.size_mode === 'wh' }, 256, 4096, 16), num('height', 'Height (px)', 1024, { when: (p) => p.size_mode === 'wh' }, 256, 4096, 16),
] : []);

const krea2 = (id: string, label: string, extra: ParamDef[] = [], size = false): EngineDef => ({
  id, label, family: 'krea2',
  params: [...sizeParams(size), ...extra, autoEnhance, ...sampler(8, 1, 'euler'), negative, ...loras('krea2'), num('batch', 'Batch', 1, { advanced: true }, 1, 4, 1), seed],
});
const anima = (id: string, label: string, extra: ParamDef[] = [], size = false): EngineDef => ({
  id, label, family: 'anima',
  params: [...sizeParams(size), ...extra, autoEnhance, ...sampler(30, 4, 'euler'), negative, ...loras('anima'), num('batch', 'Batch', 1, { advanced: true }, 1, 4, 1), seed],
});
const qwen = (id: string, label: string, extra: ParamDef[] = [], size = false): EngineDef => ({
  id, label, family: 'qwen',
  params: [...sizeParams(size), ...extra, autoEnhance, ...sampler(20, 4, 'euler'), negative, ...loras('qwen'), num('batch', 'Batch', 1, { advanced: true }, 1, 4, 1), seed],
});
const angleParams = (fam: string): ParamDef[] => [slider('angle_h', 'Horizontal angle (°)', 0, 359, 1, 0), slider('angle_v', 'Vertical angle (°)', -45, 75, 1, 0), slider('angle_zoom', 'Distance (close 1 … wide 10)', 1, 10, 0.5, 5), dyn('angle_lora', 'Angle LoRA', `loras:${fam}`, 'none'), slider('angle_strength', 'Angle LoRA strength', 0, 2, 0.05, 1)];
const qwen21 = (id: string, label: string, extra: ParamDef[] = [], size = false): EngineDef => ({
  id, label, family: 'qwen21',
  params: [...sizeParams(size), ...extra, autoEnhance, ...sampler(20, 1, 'euler'), negative, ...loras('qwen21'), num('batch', 'Batch', 1, { advanced: true }, 1, 4, 1), seed],
});
// Ideogram 4.6 (node v1.94.0 web/ideogram46): same defaults as core_ideogram46.js defaultState. The three turbo / Magic Prompt LoRAs are in Settings.
const IG_RES = ['1184 × 1760 (2:3)', '1760 × 1184 (3:2)', '1440 × 1440 (1:1)', '1248 × 1664 (3:4)', '1664 × 1248 (4:3)', '1088 × 1920 (9:16)', '1920 × 1088 (16:9)', '1024 × 1024 (1:1)', '2048 × 2048 (1:1)', '2048 × 768 (21:9)', 'Custom'];
const igLora = (n: number): ParamDef[] => [
  dyn(`ig_lora${n}`, `LoRA ${n}`, 'loras:ideogram46', 'none', { advanced: true }),
  slider(`ig_lora${n}_strength`, `LoRA ${n} strength`, 0, 2, 0.05, 1, { advanced: true, when: (p) => !!p[`ig_lora${n}`] && p[`ig_lora${n}`] !== 'none' }),
];
const igCommon: ParamDef[] = [dyn('ig_sampler', 'Sampler', 'samplers', 'euler', { advanced: true }), slider('temperature', 'Magic Prompt temperature', 0, 2, 0.05, 0.7, { advanced: true }), ...igLora(1), ...igLora(2), ...igLora(3), seed];
const ideogramT2I: EngineDef = {
  id: 'ideogram46', label: 'Ideogram 4.6 (local)', family: 'ideogram46',
  params: [
    sel('resolution', 'Resolution', IG_RES, IG_RES[0]),
    num('width', 'Width (px)', 1184, { when: (p) => p.resolution === 'Custom' }, 256, 4096, 32), num('height', 'Height (px)', 1760, { when: (p) => p.resolution === 'Custom' }, 256, 4096, 32),
    ...grainParams,
    toggle('auto_prompt', 'Auto Prompt', false, { note: 'Magic Prompt rewrites the prompt', when: (p) => !p.ig_layout }),
    toggle('ig_turbo', 'Turbo Mode', false, { note: 'needs a text-to-image turbo LoRA in Settings' }),
    num('turbo_steps', 'Steps (Turbo)', 4, { when: (p) => !!p.ig_turbo }, 1, 100, 1),
    num('ig_steps', 'Steps', 12, { when: (p) => !p.ig_turbo }, 1, 100, 1),
    ...igCommon,
  ],
};
const ideogramEdit: EngineDef = {
  id: 'ideogram46-edit', label: 'Ideogram 4.6 — edit, up to 3 more references (local)', family: 'ideogram46',
  params: [
    ...grainParams,
    toggle('auto_prompt', 'Auto Prompt', true, { note: 'Magic Prompt rewrites the prompt' }),
    toggle('ig_turbo', 'Turbo Mode', true, { note: 'turbotime LoRA' }),
    num('turbo_steps', 'Steps (Turbo)', 2, { when: (p) => !!p.ig_turbo }, 1, 100, 1),
    num('ig_steps', 'Steps', 12, { when: (p) => !p.ig_turbo }, 1, 100, 1),
    toggle('snapback', 'Snapback (keep unchanged areas)', true),
    num('snap_threshold', 'Threshold', 15, { when: (p) => p.snapback !== false }, 0, 255, 1), num('snap_blur', 'Blur', 8, { when: (p) => p.snapback !== false }, 0, 100, 1), num('snap_feather', 'Feather', 60, { when: (p) => p.snapback !== false }, 0, 500, 1),
    toggle('snap_shade', 'Shade match', true, { when: (p) => p.snapback !== false }),
    ...igCommon,
  ],
};

const moss = (id: string, label: string, extra: ParamDef[] = [], size = false): EngineDef => ({
  id, label, family: 'moss',
  params: [...sizeParams(size), ...extra, autoEnhance, ...sampler(25, 2.5, 'er_sde'), { ...negative, default: 'nsfw, worst quality, bad anatomy, watermark, jpeg artifact' }, toggle('slg', 'Skip layer guidance', false, { note: 'layer 22', advanced: true }), ...loras('moss'), num('batch', 'Batch', 1, { advanced: true }, 1, 4, 1), seed],
});
/** same engine with other defaults (id -> default) */
const tune = (e: EngineDef, d: Record<string, unknown>, drop: string[] = []): EngineDef => ({ ...e, params: (e.params ?? []).filter((p) => !drop.includes(p.id)).map((p) => (p.id in d ? { ...p, default: d[p.id] } : p)) as ParamDef[] });
/** cards whose graph makes exactly one picture from the source: no Batch; `more` = other fields that graph has no place for */
const single = (e: EngineDef, ...more: string[]): EngineDef => tune(e, {}, ['batch', ...more]);
/** Batch only where the graph starts from an empty picture */
const batchWhen = (e: EngineDef, when: ParamDef['when']): EngineDef => ({ ...e, params: (e.params ?? []).map((p) => (p.id === 'batch' ? { ...p, when } : p)) });
const sdxl = (id: string, label: string, extra: ParamDef[] = [], size = false): EngineDef => ({
  id, label, family: 'sdxl',
  params: [...sizeParams(size), ...extra, autoEnhance, ...sampler(20, 7, 'euler_ancestral', 'karras'), { ...negative, default: 'low quality, deformed, blurry, watermark, ugly, bad anatomy, disfigured, mutated, extra limbs, poorly drawn face, bad proportions, jpeg artifacts, overexposed, underexposed, nsfw' }, ...loras('sdxl'), num('batch', 'Batch', 1, { advanced: true }, 1, 4, 1), seed],
});

// The H3 node keeps only the basics. Turbo / 7+1 hi-res, speed & attention, Audio Lock and LoRAs are separate cards
// that plug into its "Option cards" / "LoRA cards" inputs.
const h3Params = (ref: boolean): ParamDef[] => [
  sel('aspect', 'Aspect ratio', [...ASPECTS, 'auto'], '16:9'), megapixels(0.9), slider('seconds', 'Clip length (s)', 5.2, 15, 0.5, 8),
  sel('continuity', 'Several clips (separate prompts with ---)', ['none', 'lastframe', 'onetake'], 'lastframe'), toggle('stitch', 'Stitch clips into one video', true, { note: 'Joins only the --- clips of this card. To join several cards, use Video Stitch.' }),
  slider('steps', 'Steps (no turbo)', 1, 60, 1, 20, { advanced: true }), dyn('sampler', 'Sampler', 'samplers', 'er_sde', { advanced: true }), dyn('scheduler', 'Scheduler', 'schedulers', 'simple', { advanced: true }),
  dyn('upscale_model', 'Upscale model (after render)', 'upscalers', 'none', { advanced: true }),
  toggle('auto_prompt', 'Auto Prompt', false, { note: 'Write the prompt with the LLM before generating.' }),
  // CodecOPSD (STUDIO_ONE v1.99.0): drawn by the icon row (ui/SwitchStrip.tsx); on by default, but left out until its LoRA is picked ('' = the remembered one)
  ...(ref ? [toggle('codec_on', 'CodecOPSD', true), dyn('codec_lora', 'CodecOPSD LoRA', 'loras:codecopsd', ''), num('codec_strength', 'Strength', 1, {}, 0, 2, 0.05)] : []),
  seed,
];

const klein = (id: string, label: string, extra: ParamDef[] = [], size = false): EngineDef => ({
  id, label, family: 'klein',
  params: [...sizeParams(size), ...extra, autoEnhance, ...sampler(4, 1, 'euler'), { ...negative, default: 'low quality, deformed, blurry, watermark, ugly, bad anatomy, disfigured, mutated, extra limbs, poorly drawn face, bad proportions, gross proportions, jpeg artifacts, overexposed, underexposed' }, ...loras('klein'), num('batch', 'Batch', 1, { advanced: true }, 1, 4, 1), seed],
});
const zimage = (id: string, label: string, extra: ParamDef[] = [], size = false): EngineDef => ({
  id, label, family: 'zimage',
  params: [...sizeParams(size), ...extra, autoEnhance, ...sampler(8, 1, 'euler'), negative, ...loras('zimage'), num('batch', 'Batch', 1, { advanced: true }, 1, 4, 1), seed],
});

// ---------------------------------------------------------------- ports
const P = {
  textIn: (id = 'prompt', label = 'Prompt', optional = false): PortDef => ({ id, label, type: 'text', optional }),
  textOut: (id = 'text', label = 'Text'): PortDef => ({ id, label, type: 'text' }),
  imgIn: (id = 'image', label = 'Image', optional = false, multi = false): PortDef => ({ id, label, type: 'image', optional, multi }),
  imgOut: (id = 'image', label = 'Image'): PortDef => ({ id, label, type: 'image' }),
  maskIn: (id = 'mask', label = 'Mask', optional = false): PortDef => ({ id, label, type: 'mask', optional }),
  maskOut: (id = 'mask', label = 'Mask'): PortDef => ({ id, label, type: 'mask' }),
  loraIn: (): PortDef => ({ id: 'loras', label: 'LoRA cards', type: 'lora', optional: true, multi: true }),
  cardIn: (label = 'Option cards'): PortDef => ({ id: 'cards', label, type: 'pipe', optional: true, multi: true }),
  seedIn: (): PortDef => ({ id: 'seed_in', label: 'Seed', type: 'number', optional: true }),
};

const edit = (id: string, title: string, params: ParamDef[], description: string, inputs: PortDef[] = [P.imgIn()], outputs: PortDef[] = [P.imgOut()]): NodeDef =>
  ({ id, title, category: 'Edit', kind: 'edit', inputs, outputs, params, description });

export const REGISTRY: NodeDef[] = [
  // ============================================================ Text / LLM
  { id: 'prompt', title: 'Prompt', category: 'Text / LLM', kind: 'source', inputs: [{ id: 'vars', label: 'Add-ons', type: 'text', optional: true, multi: true }, { id: 'camera', label: 'Camera', type: 'pipe', optional: true }], outputs: [P.textOut()],
    params: [text('text', 'Prompt', '', true)], description: 'Free text. Anything wired into Add-ons is appended.' },
  { id: 'camera-control', title: 'Camera Prompt', category: 'Text / LLM', kind: 'source', inputs: [], outputs: [{ id: 'camera', label: 'Camera', type: 'pipe' }],
    params: [], description: 'Wire into the Camera input of a Prompt card: the camera sentence is added to the prompt when an image is generated.' },
  { id: 'concat', title: 'Prompt Concatenator', category: 'Text / LLM', kind: 'source', inputs: [{ id: 'texts', label: 'Texts', type: 'text', multi: true }], outputs: [P.textOut()],
    params: [text('separator', 'Separator', ', ')], description: 'Join several texts into one.' },
  { id: 'llm-tj', title: 'LLM (TJ)', category: 'Text / LLM', kind: 'llm',
    inputs: [P.textIn('text', 'Text', true), P.imgIn('image', 'Image', true)], outputs: [P.textOut()],
    params: [text('system', 'System prompt', 'You are a helpful assistant. Answer concisely.', true), text('prompt', 'Prompt', '', true), slider('temperature', 'Temperature (0 = settings)', 0, 2, 0.05, 0, { advanced: true })],
    description: 'Ask any model. Backend (Local GGUF · ComfyUI TextGenerate · OpenRouter · Connect Custom) is chosen in Settings.' },
  { id: 'prompt-enhancer', title: 'Prompt Enhancer', category: 'Text / LLM', kind: 'llm',
    inputs: [P.textIn('text', 'Text'), P.imgIn('image', 'Reference images (optional)', true, true)], outputs: [P.textOut()],
    params: [dyn('fmt', 'Write for', 'promptformats', 'auto'), dyn('aes', 'Aesthetic', 'promptaesthetics', 'None (no aesthetic injection)'), sel('purpose', 'For', ['Image', 'Video'], 'Image'), text('style', 'Guidelines', 'Rewrite as a rich, detailed generation prompt. Keep the core idea.', true)],
    description: 'Rewrites a short idea into a detailed prompt.' },
  { id: 'music-writer', title: 'Music Writer (LLM)', category: 'Text / LLM', kind: 'llm',
    inputs: [P.textIn('text', 'Idea / theme / lyrics')], outputs: [P.textOut()],
    params: [sel('task', 'Write', ['lyrics from theme', 'lyrics from title', 'enhance lyrics', 'style caption — Ace-Step', 'style caption — MiniMax Music', 'style caption — YuE2', 'cover prompt', 'song title'], 'lyrics from theme')],
    description: 'Uses your LLM and the MusicMaker prompt library to write lyrics, a style caption, a cover prompt or a title. Wire the result into Music Generate.' },
  { id: 'image-describer', title: 'Image Describer', category: 'Text / LLM', kind: 'llm',
    inputs: [P.imgIn()], outputs: [P.textOut()],
    params: [sel('task', 'Describe as', ['Plain description', 'Generation prompt', 'Booru-style tags', 'Pose & anatomy'], 'Generation prompt'), text('guidelines', 'Extra guidelines', '', true)],
    description: 'Turns an image into text with a vision model.' },

  // ============================================================ Image generation
  { id: 'image-generate', title: 'Image Generate', category: 'Image', kind: 'generate',
    inputs: [P.textIn(), P.loraIn(), { id: 'layout', label: 'Moss boxes card (R2I)', type: 'pipe', optional: true }, P.seedIn()], outputs: [P.imgOut()], params: [],
    engines: [
      { ...krea2('krea2', 'Krea 2 (local)', [], true), default: true },
      qwen21('qwen21', 'Qwen Image 2.1 (local)', [], true),
      ideogramT2I,
      zimage('zimage', 'Z-Image Turbo (local)', [], true),
      klein('klein', 'Flux.2 Klein (local)', [], true),
      qwen('qwen', 'Qwen Image Edit 2511 (local)', [], true),
      anima('anima', 'Anima (local)', [], true),
      sdxl('sdxl', 'SDXL (local)', [], true),
      moss('moss', 'Moss Image — T2I (local)', [], true),
      moss('moss-r2i', 'Moss Image — R2I bboxes (local, wire a Moss Boxes card)', [], true),
    ], description: 'Text to image on your own ComfyUI.' },
  { id: 'image-edit', title: 'Image Edit', category: 'Image', kind: 'generate',
    inputs: [P.textIn(), P.imgIn('image', 'Images', false, true), P.loraIn(), P.seedIn()], outputs: [P.imgOut()], params: [],
    engines: [
      { ...single(klein('klein-edit', 'Flux.2 Klein — edit with references (local)')), default: true },
      single(qwen21('qwen21-edit', 'Qwen Image 2.1 — up to 10 references (local)')),
      ideogramEdit,
      { ...single(qwen('qwen-edit', 'Qwen Image Edit 2511 — up to 3 references (local)')) },
      single(klein('klein-i2i', 'Flux.2 Klein — img2img (local)', [slider('denoise', 'Denoise', 0.05, 1, 0.05, 0.75)])),
      single(zimage('zimage-i2i', 'Z-Image Turbo — img2img (local)', [slider('denoise', 'Denoise', 0.05, 1, 0.05, 0.75)])),
      single(krea2('krea2-i2i', 'Krea 2 — img2img (local)', [slider('denoise', 'Denoise', 0.05, 1, 0.05, 0.75)])),
      single(anima('anima-i2i', 'Anima — img2img (local)', [slider('denoise', 'Denoise', 0.05, 1, 0.05, 0.75)])),
      single(sdxl('sdxl-i2i', 'SDXL — img2img (local)', [slider('denoise', 'Denoise', 0.05, 1, 0.05, 0.6)])),
      single(moss('moss-i2i', 'Moss Image — I2I (local)', [slider('denoise', 'Denoise', 0.05, 1, 0.05, 0.6)])),
      tune(moss('moss-depth', 'Moss Image — I2I Depth (local, MoGe + control LoRA)', [
        dyn('md_lora', 'Control LoRA (moss_image_color_depth_control)', 'loras:moss', 'none'), slider('md_lora_strength', 'Control LoRA strength', 0, 2, 0.05, 1),
        dyn('md_moge', 'MoGe model (geometry)', 'moge', 'none'), sel('md_output', 'Geometry used as control', ['mask', 'depth'], 'mask', { note: 'mask = silhouette (pose only) · depth = also face profile, shoulders, background' }),
        slider('md_strength', 'Control strength', 0, 2, 0.05, 1), slider('md_start', 'Control start', 0, 1, 0.05, 0), slider('md_end', 'Control end', 0, 1, 0.05, 0.6),
      ]), { cfg: 3 }, ['slg']),
      tune(moss('moss-edit', 'Moss Image — EDIT (local, up to 3 more references)', [
        dyn('me_lora', 'Edit LoRA (moss_image_edit_lora)', 'loras:moss', 'none'), slider('me_lora_strength', 'Edit LoRA strength', 0, 2, 0.05, 1),
        dyn('me_format', 'Edit format (must match the LoRA)', 'editformats', 'Moss-Image-Edit'), slider('me_img_strength', 'Image strength', 0, 2, 0.05, 1),
        slider('me_mp', 'Size (MP)', 0.25, 4, 0.25, 1),
      ]), { steps: 30, cfg: 4, sampler: 'euler', scheduler: 'normal' }, ['slg', 'denoise']),
    ], description: 'Edit or restyle images. The first image sets the output size.' },
  { id: 'controlnet', title: 'ControlNet Generate (Z-Image)', category: 'Image', kind: 'generate',
    inputs: [P.textIn(), P.imgIn('image', 'Control image'), P.loraIn(), P.seedIn()], outputs: [P.imgOut()], params: [],
    engines: [{ ...zimage('zimage-cn', 'Z-Image Turbo Fun ControlNet (local)', [dyn('cn_patch', 'ControlNet model', 'modelpatches', 'none'), dyn('cn_pre', 'Preprocessor', 'preprocessors', 'DepthAnythingPreprocessor'), slider('cn_strength', 'Control strength', 0, 2, 0.05, 1), num('cn_res', 'Preprocess resolution', 1024, { advanced: true }, 256, 2048, 64)]), default: true }],
    description: 'Generate following the pose / depth / edges of a control image (preprocessor + Z-Image Fun ControlNet).' },
  { id: 'krea2-control', title: 'ControlNet Generate (Krea 2)', category: 'Image', kind: 'generate',
    inputs: [P.textIn(), P.imgIn('image', 'Control image'), P.loraIn(), P.seedIn()], outputs: [P.imgOut()], params: [],
    engines: [{ ...batchWhen(krea2('krea2-ctrl', 'Krea 2 depth / canny control (local)', [sel('kc_type', 'Control type', ['depth', 'canny'], 'depth'), dyn('kc_lora', 'Control LoRA', 'loras:krea2', 'none'), slider('kc_strength', 'Control strength', 0, 2, 0.05, 1), num('kc_res', 'Preprocess resolution', 512, { advanced: true }, 256, 2048, 64), num('canny_low', 'Canny low', 100, { advanced: true, when: (p) => p.kc_type === 'canny' }, 0, 255, 1), num('canny_high', 'Canny high', 200, { advanced: true, when: (p) => p.kc_type === 'canny' }, 0, 255, 1)], true), (p) => p.kc_type !== 'canny'), default: true }],
    description: 'Krea 2 following a depth map or canny edges of a control image (Control LoRA).' },
  { id: 'krea2-edit', title: 'Region Edit (Krea 2)', category: 'Image', kind: 'generate',
    inputs: [P.textIn('prompt', 'Edit instruction'), P.imgIn('image', 'Source image'), P.imgIn('image_b', 'Reference (optional)', true), P.loraIn(), P.seedIn()], outputs: [P.imgOut()], params: [],
    engines: [{ id: 'krea2-region', label: 'Krea 2 region edit (local)', family: 'krea2', default: true, params: [
      num('ed_width', 'W (0 = source)', 0, {}, 0, 4096, 8), num('ed_height', 'H (0 = source)', 0, {}, 0, 4096, 8),
      { id: 'ed_boost', label: 'Reference fidelity (ref_boost)', control: { kind: 'slider', min: 0.5, max: 8, step: 0.05 }, default: 4,
        info: { text: "1.0 = off · >1 pulls harder toward the reference's appearance (identity), <1 loosens.", calc: () => 0 } },
      { id: 'ed_ground', label: 'Grounding resolution (grounding_px)', control: { kind: 'slider', min: 0, max: 1536, step: 64 }, default: 768,
        info: { text: '{n} · Higher = stronger identity/likeness (try 1024+ for people) · lower = stronger edit adherence (512 for stubborn scene changes) · 0 = native.', calc: (v) => (Number(v) === 0 ? 'native' : `${v}px`) } },
      dyn('id_lora', 'Identity-edit LoRA', 'loras:krea2', 'none'), slider('id_strength', 'LoRA strength', 0, 2, 0.05, 1),
      { id: 'ed_region', label: 'Edit region', control: { kind: 'select', options: ['crop', 'whole frame'], labels: { crop: 'crop (changed area only)' } }, default: 'crop' },
      slider('ed_crop_after', 'Read region after (share of steps)', 0.05, 0.9, 0.05, 0.25), slider('ed_max_crop', 'Largest crop (share of frame)', 0.1, 1, 0.05, 0.7),
      autoEnhance, ...sampler(8, 1, 'euler'), ...loras('krea2'), seed] }],
    description: 'Redraws only the part the instruction changes and keeps the rest of the picture. A second image can be the subject or face (Krea 2 Identity Edit LoRA).' },
  { id: 'krea2-identity', title: 'Identity Edit (Krea 2)', category: 'Image', kind: 'generate',
    inputs: [P.textIn('prompt', 'Edit instruction'), P.imgIn('image', 'Image (+ optional 2nd)', false, true), P.loraIn(), P.seedIn()], outputs: [P.imgOut()], params: [],
    engines: [{ ...single(krea2('krea2-id', 'Krea 2 identity edit (local)', [dyn('id_lora', 'Identity-edit LoRA', 'loras:krea2', 'none'), slider('id_strength', 'LoRA strength', 0, 2, 0.05, 1), sel('id_fit', 'Fit', ['fit', 'crop (legacy)'], 'fit', { advanced: true }), slider('id_boost', 'Reference boost', 0, 3, 0.05, 1, { advanced: true }), num('id_ground', 'Grounding px', 768, { advanced: true }, 256, 2048, 64)], true), 'negative'), default: true }],
    description: 'Edit an image by instruction while keeping the subject (Krea 2 identity-edit LoRA). A second image can be a reference.' },
  { id: 'anima-control', title: 'Control / Inpaint (Anima)', category: 'Image', kind: 'generate',
    inputs: [P.textIn(), P.imgIn('image', 'Image'), P.maskIn('mask', 'Mask (inpaint)', true), P.loraIn(), P.seedIn()], outputs: [P.imgOut()], params: [],
    engines: [{ ...single(anima('anima-ctrl', 'Anima LLLite control (local)', [sel('an_type', 'Mode', ['anycontrol', 'depthcontrol', 'inpaint'], 'anycontrol'), dyn('an_patch', 'LLLite model', 'modelpatches', 'none'), slider('an_strength', 'Strength', 0, 2, 0.05, 1), slider('an_start', 'Start', 0, 1, 0.05, 0, { advanced: true }), slider('an_end', 'End', 0, 1, 0.05, 1, { advanced: true }), num('an_res', 'Depth preprocess resolution', 512, { advanced: true, when: (p) => p.an_type === 'depthcontrol' }, 256, 2048, 64)], true)), default: true }],
    description: 'Anima with LLLite control: any-control, depth-control or inpainting.' },
  { id: 'face-redraw', title: 'Face Redraw (Z-Image)', category: 'Image', kind: 'generate',
    inputs: [P.textIn(), P.imgIn('image', 'Portrait'), P.loraIn(), P.seedIn()], outputs: [P.imgOut()], params: [],
    engines: [{ ...single(zimage('zimage-fr', 'Z-Image Turbo — face redraw (local)', [dyn('fr_detector', 'Face detector', 'bboxdetectors', 'none'), dyn('cn_patch', 'ControlNet model', 'modelpatches', 'none'), dyn('cn_pre', 'Preprocessor', 'preprocessors', 'DepthAnythingPreprocessor'), slider('cn_strength', 'Control strength', 0, 2, 0.05, 1), slider('denoise', 'Redraw strength', 0.05, 1, 0.05, 0.55), slider('fr_threshold', 'Detect threshold', 0.1, 1, 0.05, 0.5, { advanced: true }), num('fr_dilation', 'Mask dilation', 4, { advanced: true }, 0, 64, 1), slider('fr_context', 'Context around the face', 1, 4, 0.1, 1.8, { advanced: true }), num('fr_size', 'Working size px', 1024, { advanced: true }, 512, 2048, 64), num('cn_res', 'Preprocess resolution', 1024, { advanced: true }, 256, 2048, 64)])), default: true }],
    description: 'Detect the face in an image and redraw only that area (with your face LoRA) using ControlNet depth, then paste it back.' },
  // node Qwen 2511 / Qwen Image 2.1 ANGLE: the same panel, each engine has its own sentence and LoRA
  { id: 'camera-angle', title: 'Camera Angle (Qwen)', category: 'Image', kind: 'generate',
    inputs: [P.imgIn('image', 'Image'), P.textIn('prompt', 'Extra prompt (optional)', true), P.loraIn(), P.seedIn()], outputs: [P.imgOut()], params: [],
    engines: [{ ...single(qwen('qwen-angle', 'Qwen Image Edit 2511 — multi-angle (local)', angleParams('qwen'))), default: true }, single(qwen21('qwen21-angle', 'Qwen Image 2.1 — multi-angle (local)', angleParams('qwen21')))],
    description: 'View the same subject from another camera angle (needs a multi-angle LoRA).' },
  { id: 'inpaint', title: 'Inpaint', category: 'Image', kind: 'generate',
    inputs: [P.textIn(), P.imgIn(), P.maskIn(), P.loraIn(), P.seedIn()], outputs: [P.imgOut()], params: [],
    engines: [
      { ...single(zimage('zimage', 'Z-Image Turbo (local)', [slider('denoise', 'Denoise', 0.05, 1, 0.05, 0.85)])), default: true },
      single(klein('klein', 'Flux.2 Klein (local)', [slider('denoise', 'Denoise', 0.05, 1, 0.05, 1)]), 'negative'),
      single(sdxl('sdxl', 'SDXL (local)', [slider('denoise', 'Denoise', 0.05, 1, 0.05, 0.85)])),
      single(qwen('qwen', 'Qwen Image Edit 2511 (local)', [slider('denoise', 'Denoise', 0.05, 1, 0.05, 0.85)])),
      single(moss('moss', 'Moss Image (local)', [slider('denoise', 'Denoise', 0.05, 1, 0.05, 1)])),
    ], description: 'Repaint the white area of a mask.' },
  { id: 'outpaint', title: 'Outpaint', category: 'Image', kind: 'generate',
    inputs: [P.textIn('prompt', 'Prompt', true), P.imgIn(), P.loraIn(), P.seedIn()], outputs: [P.imgOut()], params: [],
    engines: [
      { ...single(zimage('zimage', 'Z-Image Turbo (local)', [num('left', 'Left px', 0, {}, 0, 2048, 64), num('top', 'Top px', 0, {}, 0, 2048, 64), num('right', 'Right px', 256, {}, 0, 2048, 64), num('bottom', 'Bottom px', 0, {}, 0, 2048, 64)]), 'auto_enhance'), default: true },
      single(klein('klein', 'Flux.2 Klein (local, needs KJNodes)', [num('left', 'Left px', 0, {}, 0, 2048, 64), num('top', 'Top px', 0, {}, 0, 2048, 64), num('right', 'Right px', 256, {}, 0, 2048, 64), num('bottom', 'Bottom px', 0, {}, 0, 2048, 64)]), 'auto_enhance'),
      single(sdxl('sdxl', 'SDXL (local)', [num('left', 'Left px', 0, {}, 0, 2048, 64), num('top', 'Top px', 0, {}, 0, 2048, 64), num('right', 'Right px', 256, {}, 0, 2048, 64), num('bottom', 'Bottom px', 0, {}, 0, 2048, 64)]), 'auto_enhance'),
    ], description: 'Extend the canvas around an image.' },
  { id: 'face-swap', title: 'Face Swap', category: 'Image', kind: 'generate',
    inputs: [P.textIn('prompt', 'Prompt', true), P.imgIn('image', 'Target'), P.imgIn('face', 'Face source'), P.seedIn()], outputs: [P.imgOut()], params: [],
    engines: [{ ...single(klein('klein', 'Flux.2 Klein (local)', [slider('denoise', 'Denoise', 0.05, 1, 0.05, 1)]), 'negative', 'lora2', 'lora2_strength', 'turbo_mode'), default: true }],
    description: 'Put the face/head of the second image on the first.' },
  { id: 'remove-bg', title: 'Remove Background', category: 'Image', kind: 'generate',
    inputs: [P.imgIn()], outputs: [P.imgOut()], params: [],
    engines: [{ id: 'rmbg', label: 'BiRefNet (local)', family: 'klein', default: true, params: [dyn('bg_model', 'Model', 'bgmodels', 'birefnet.safetensors')] }],
    description: 'Cut the subject out (transparent PNG).' },
  { id: 'upscale', title: 'Upscale', category: 'Image', kind: 'generate',
    inputs: [P.imgIn(), P.seedIn()], outputs: [P.imgOut()], params: [],
    engines: [
      // node v1.92.0 UPSCALE tab: Kandinsky / VOSR / SeedVR2, same defaults (web/upscale/studio_upscale.js)
      { id: 'kandinsky', label: 'Kandinsky', family: 'core', default: true, params: [...grainParams, dyn('kd_model', 'Model', 'kdmodels', 'none'), dyn('kd_vae', 'VAE', 'kdvaes', 'none'), sel('kd_scale', 'Scale', ['x2', 'x4'], 'x2'), slider('kd_creativity', 'Creativity (0–8)', 0, 8, 1, 4, { help: 'Low keeps the source as it is, high makes up new detail. Default 4.' })] },
      { id: 'vosr', label: 'VOSR (local)', family: 'core', params: [...grainParams, dyn('vosr_model', 'Model', 'vosrmodels', 'VOSR2'), sel('vosr_dtype', 'Precision (dtype)', ['default', 'fp16', 'bf16'], 'default'), num('vosr_scale', 'Upscale (×)', 4, {}, 1, 16, 1), sel('vosr_color', 'Color Alignment', ['wavelet', 'adain', 'none'], 'wavelet'), num('vosr_tile', 'Tile Size', 512, { advanced: true }, 0, 4096, 64), num('vosr_overlap', 'Tile Overlap', 32, { advanced: true }, 0, 512, 8), num('vosr_vae_tile', 'VAE Tile Size', 1024, { advanced: true }, 0, 8192, 64), num('vosr_vae_overlap', 'VAE Tile Overlap', 32, { advanced: true }, 0, 512, 8), num('seed', 'Seed', 42, { advanced: true })] },
      { id: 'seedvr2', label: 'SeedVR2 (local)', family: 'core', params: [...grainParams, dyn('sv_dit', 'DiT model', 'seedvr2dit', 'none'), dyn('sv_vae', 'VAE model', 'seedvr2vae', 'none'), num('sv_res', 'Target resolution (short edge)', 2048, {}, 256, 8192, 64), num('sv_max', 'Max resolution', 4096, { advanced: true }, 512, 16384, 64), sel('sv_color', 'Colour correction', ['lab', 'wavelet', 'wavelet_adaptive', 'hsv', 'adain', 'none'], 'lab', { advanced: true }), sel('sv_offload', 'Offload device', ['cpu', 'none'], 'cpu', { advanced: true }), num('sv_swap', 'Blocks to swap', 0, { advanced: true }, 0, 36, 1), sel('sv_attn', 'Attention', ['sdpa', 'flash_attn_2', 'sageattn_2'], 'sdpa', { advanced: true }), num('sv_batch', 'Batch Size (4n+1)', 1, { advanced: true }, 1, 64, 4), slider('sv_in_noise', 'Input Noise Scale', 0, 1, 0.01, 0, { advanced: true }), slider('sv_lat_noise', 'Latent Noise Scale', 0, 1, 0.01, 0, { advanced: true }), num('seed', 'Seed', 42, { advanced: true })] },
      { id: 'esrgan', label: 'ESRGAN (SDXL)', family: 'core', params: [dyn('upscale_model', 'Model', 'upscalers', 'none'), slider('scale_by', 'Final scale', 0.25, 4, 0.25, 1, { advanced: true })] }],
    description: 'Enlarge a picture with Kandinsky ImageSR 2.0, VOSR 2.0 or SeedVR2 (saved to output/one_upscale).' },
  { id: 'music-generate', title: 'Music Generate', category: 'Audio', kind: 'generate',
    inputs: [P.textIn('prompt', 'Style', false), P.textIn('lyrics', 'Lyrics', true), { id: 'cover', label: 'Cover source', type: 'audio', optional: true }, P.textIn('melody', 'Melody (ABC)', true), P.seedIn()], outputs: [{ id: 'audio', label: 'Audio', type: 'audio' }],
    params: [], engines: [
      { id: 'acestep', label: 'Ace-Step 1.5 (local)', family: 'music', default: true, params: [slider('seconds', 'Length (s)', 5, 300, 1, 60), num('bpm', 'BPM', 120, {}, 40, 240, 1), text('keyscale', 'Key', 'A minor'), sel('timesignature', 'Time signature', ['2', '3', '4', '6'], '4', { advanced: true }), sel('language', 'Language', ['en', 'ko', 'ja', 'zh', 'es', 'fr', 'de'], 'en', { advanced: true }), sel('format', 'Format', ['flac', 'mp3', 'opus'], 'flac', { advanced: true }), slider('steps1', 'Stage 1 steps', 1, 60, 1, 30, { advanced: true }), slider('steps2', 'Stage 2 steps (0 = off)', 0, 60, 1, 20, { advanced: true }), slider('steps3', 'Stage 3 steps (0 = off)', 0, 60, 1, 15, { advanced: true }), slider('cfg', 'Guidance', 0, 10, 0.1, 1, { advanced: true }), seed] },
      { id: 'yue2', label: 'YuE2 — text / cover music (local)', family: 'music', params: [slider('seconds', 'Length (s)', 10, 300, 1, 60), sel('format', 'Format', ['flac', 'mp3', 'opus'], 'flac', { advanced: true }), slider('temperature', 'Temperature', 0.1, 2, 0.05, 1, { advanced: true }), slider('top_p', 'Top-p', 0.1, 1, 0.01, 0.95, { advanced: true }), num('top_k', 'Top-k', 100, { advanced: true }, 1, 500, 1), slider('repetition', 'Repetition penalty', 1, 2, 0.01, 1.2, { advanced: true }), seed] },
      { id: 'minimax', label: 'MiniMax Music 3 (local)', family: 'music', params: [slider('seconds', 'Length (s)', 5, 300, 1, 60), sel('format', 'Format', ['flac', 'mp3', 'opus'], 'flac', { advanced: true }), slider('steps1', 'Steps', 1, 80, 1, 30, { advanced: true }), slider('cfg', 'Guidance', 0, 10, 0.1, 1.7, { advanced: true }), seed] },
    ], description: 'Songs and instrumentals. Style prompt (+ optional lyrics) in, audio out. Models: Settings → Music models.' },
  { id: 'melody-editor', title: 'Melody Editor', category: 'Audio', kind: 'source', inputs: [], outputs: [P.textOut('abc', 'Melody (ABC)')],
    params: [text('melody', 'melody', '', false, { advanced: true }), text('abc', 'abc', '', false, { advanced: true })], description: 'Draw a melody on a piano roll, or record it from a MIDI keyboard. Wire it into YuE2 (Melody) — YuE2 then sings and arranges around your tune.' },
  { id: 'comfy-workflow', title: 'ComfyUI Workflow', category: 'Workflow', kind: 'generate',
    inputs: [P.textIn('prompt', 'Prompt', true), P.imgIn('image', 'Images', true, true), { id: 'video', label: 'Video', type: 'video', optional: true }, P.seedIn()],
    outputs: [P.imgOut('image', 'Image'), { id: 'video', label: 'Video', type: 'video' }],
    params: [text('workflow', 'Workflow JSON', '', true, { advanced: true }), text('prompt_target', 'Prompt field', '', false, { advanced: true }), text('image_target', 'Image 1 field', '', false, { advanced: true }), text('image2_target', 'Image 2 field', '', false, { advanced: true }), text('video_target', 'Video field', '', false, { advanced: true }), text('seed_target', 'Seed field', '', false, { advanced: true }), { id: 'seed', label: 'Seed', control: { kind: 'seed' }, default: -1, advanced: true }],
    description: 'Run any API-format ComfyUI workflow (video, LTX, H3, Wan…). Load the JSON, pick which fields take the prompt / images / seed.' },
  { id: 'video-generate', title: 'Video Generate', category: 'Video', kind: 'generate',
    inputs: [P.textIn('prompt', 'Prompt', false), P.imgIn('image', 'First frame / references', true, true), P.imgIn('last', 'Last frame', true), P.cardIn('H3 option cards'), P.loraIn(), { id: 'assets', label: 'Asset Library', type: 'pipe', optional: true }, P.seedIn()], outputs: [{ id: 'video', label: 'Video', type: 'video' }, { id: 'preview', label: 'Live preview', type: 'pipe' }], params: [],
    engines: [
      { id: 'h3', label: 'MiniMax H3 — text / first-last frame (local)', family: 'h3', default: true, params: h3Params(false) },
      { id: 'h3-ref', label: 'MiniMax H3 — multi-reference (local)', family: 'h3', params: h3Params(true) },
      { id: 'ltx25', label: 'LTX 2.5 (local, with audio)', family: 'ltx25', params: [sel('aspect', 'Aspect ratio', [...ASPECTS, 'auto'], '16:9'), megapixels(1), slider('seconds', 'Length (s)', 2, 20, 1, 5), toggle('chain_last', 'Several clips', true, { note: 'separate prompts with ---: start each clip from the last frame of the one before' }), toggle('stitch', 'Stitch clips into one video', true, { note: 'Joins only the --- clips of this card. To join several cards, use Video Stitch.' }), slider('steps', 'Steps', 1, 40, 1, 12, { advanced: true }), slider('cfg', 'Guidance', 0, 10, 0.1, 1, { advanced: true }), dyn('sampler', 'Sampler', 'samplers', 'euler_ancestral', { advanced: true }), dyn('scheduler', 'Scheduler', 'schedulers', 'linear_quadratic', { advanced: true }), text('stage2', 'Stage-2 sigmas', '0.85, 0.7250, 0.4219, 0.0', false, { advanced: true }), ...loras('ltx25', false), toggle('auto_prompt', 'Auto Prompt', false, { note: 'Write the prompt with the LLM before generating.' }), seed] }],
    description: 'Text → video, or first/last frame → video (LTX 2.5). LTX 2.5 or MiniMax H3. Other models: ComfyUI Workflow node.' },

  // ============================================================ Edit (runs in the browser)
  edit('crop', 'Crop', [num('x', 'X %', 0, {}, 0, 100, 1), num('y', 'Y %', 0, {}, 0, 100, 1), num('w', 'Width %', 100, {}, 1, 100, 1), num('h', 'Height %', 100, {}, 1, 100, 1)], 'Cut out a rectangle (percent of the image).'),
  edit('resize', 'Resize', [sel('mode', 'Mode', ['scale', 'fit width', 'fit height', 'exact'], 'scale'), slider('scale', 'Scale', 0.1, 4, 0.05, 1, { when: (p) => p.mode === 'scale' }), num('width', 'Width', 1024, { when: (p) => p.mode === 'fit width' || p.mode === 'exact' }, 1, 8192, 1), num('height', 'Height', 1024, { when: (p) => p.mode === 'fit height' || p.mode === 'exact' }, 1, 8192, 1)], 'Change the pixel size.'),
  edit('blur', 'Blur', [slider('radius', 'Radius', 0, 50, 0.5, 4)], 'Gaussian blur.'),
  edit('levels', 'Levels', [slider('black', 'Black point', 0, 254, 1, 0), slider('white', 'White point', 1, 255, 1, 255), slider('gamma', 'Gamma', 0.1, 3, 0.05, 1)], 'Black / white point and gamma.'),
  edit('rotate-flip', 'Rotate and flip', [sel('rotate', 'Rotate', ['0', '90', '180', '270'], '0'), toggle('flip_h', 'Flip horizontal'), toggle('flip_v', 'Flip vertical')], 'Rotate in 90° steps and mirror.'),
  edit('color-correct', 'Color correction', [slider('brightness', 'Brightness', 0, 2, 0.01, 1), slider('contrast', 'Contrast', 0, 2, 0.01, 1), slider('saturation', 'Saturation', 0, 3, 0.01, 1), slider('temperature', 'Warmth', -100, 100, 1, 0)], 'Brightness, contrast, saturation, warmth.'),
  edit('sharpen', 'Sharpen', [slider('amount', 'Amount', 0, 3, 0.05, 0.8)], 'Unsharp-style sharpening.'),
  edit('grayscale', 'Grayscale', [slider('amount', 'Amount', 0, 1, 0.05, 1)], 'Remove colour.'),
  edit('threshold', 'Threshold', [slider('level', 'Level', 0, 255, 1, 128)], 'Pure black / white by brightness.'),
  edit('posterize', 'Posterize', [slider('levels', 'Levels', 2, 32, 1, 6)], 'Reduce the number of tones.'),
  edit('hue-rotate', 'Hue Rotate', [slider('degrees', 'Degrees', -180, 180, 1, 30)], 'Shift all colours around the wheel.'),
  edit('vignette', 'Vignette', [slider('strength', 'Strength', 0, 1, 0.05, 0.5), slider('softness', 'Softness', 0.1, 1, 0.05, 0.6)], 'Darken the corners.'),
  edit('pixelate', 'Pixelate', [slider('size', 'Block size', 2, 128, 1, 12)], 'Blocky mosaic.'),
  edit('invert', 'Invert', [], 'Negative of the image.'),
  edit('channels', 'Channels', [sel('channel', 'Channel', ['red', 'green', 'blue', 'alpha', 'luminance'], 'luminance')], 'Pull one channel out as grayscale image + mask.', [P.imgIn()], [P.imgOut(), P.maskOut()]),
  edit('blend', 'Blend', [sel('mode', 'Mode', ['normal', 'multiply', 'screen', 'overlay', 'darken', 'lighten', 'difference', 'soft-light'], 'normal'), slider('opacity', 'Opacity', 0, 1, 0.05, 1)], 'Put one image over another.', [P.imgIn('base', 'Base'), P.imgIn('top', 'Top'), P.maskIn('mask', 'Mask', true)]),
  edit('mask-grow', 'Matte Grow/Shrink', [slider('amount', 'Pixels (− shrink)', -64, 64, 1, 8), slider('feather', 'Feather', 0, 64, 1, 0)], 'Grow, shrink or soften a mask.', [P.maskIn()], [P.maskOut()]),
  edit('invert-mask', 'Invert Mask', [], 'Swap black and white in a mask.', [P.maskIn()], [P.maskOut()]),
  { id: 'color-palette', title: 'Color palette', category: 'Edit', kind: 'edit', inputs: [P.imgIn()], outputs: [P.textOut('text', 'Colors')],
    params: [slider('count', 'Colors', 2, 12, 1, 5)], description: 'Dominant colours as hex text.' },
  { id: 'extract-frame', title: 'Extract Video Frame', category: 'Edit', kind: 'edit', inputs: [{ id: 'video', label: 'Video', type: 'video' }], outputs: [P.imgOut()],
    params: [slider('position', 'Position %', 0, 100, 1, 100)], description: 'Grab one frame (default: last).' },
  { id: 'painter', title: 'Painter', category: 'Edit', kind: 'edit', inputs: [P.imgIn('image', 'Image', true)], outputs: [P.imgOut('image', 'Result'), P.maskOut()],
    params: [num('width', 'Canvas width', 1024, {}, 64, 4096, 8), num('height', 'Canvas height', 1024, {}, 64, 4096, 8)], description: 'Draw on an image or paint a mask. Double-click the preview to open the editor.' },

  // ============================================================ Utility
  // ---------------------------------------------------------------- cards (small settings blocks you wire in)
  { id: 'lora-card', title: 'LoRA', category: 'Cards', kind: 'source',
    inputs: [{ id: 'lora_in', label: 'More LoRAs', type: 'lora', optional: true, multi: true }], outputs: [{ id: 'lora', label: 'LoRA', type: 'lora' }],
    params: [dyn('lora', 'LoRA', 'loras:all', 'none'), slider('strength', 'Strength', 0, 2, 0.05, 1)],
    description: 'One LoRA. Wire it into any image or video node — chain several cards to stack LoRAs.' },
  { id: 'h3-turbo', title: 'H3 Turbo · 7+1', category: 'Cards', kind: 'source', inputs: [], outputs: [{ id: 'card', label: 'Turbo', type: 'pipe' }],
    params: [
      { id: 'turbo', label: 'Turbo', control: { kind: 'select', options: ['pdd', 'anyflow2', 'none'], labels: { pdd: 'Turbo LoRA (Basic)', anyflow2: 'AnyFlow2', none: 'None' } }, default: 'pdd' }, dyn('turbo_lora', 'Turbo LoRA (first / last frame)', 'loras:h3', 'none', { when: (p) => p.turbo === 'pdd' }), dyn('turbo_lora_ref', 'Turbo LoRA (reference)', 'loras:h3turbo', 'none', { when: (p) => p.turbo === 'pdd' }),
      slider('turbo_strength', 'Turbo strength', 0, 2, 0.05, 1, { when: (p) => p.turbo === 'pdd' }), slider('turbo_steps', 'Turbo steps', 1, 16, 1, 8, { advanced: true, when: (p) => p.turbo === 'pdd' }),
      dyn('anyflow_file', 'AnyFlow2 LoRA (Text / First-Last)', 'loras:anyflow2', 'none', { when: (p) => p.turbo === 'anyflow2', help: 'NVIDIA AnyFlow2: a 4-step distilled turbo LoRA. It needs its own loader and sigma node (custom_nodes/AnyFlow2), not a plain LoRA load. Pair the T2VA file with Text / First-Last and the Ref2VA file with Reference. Sampler is euler, CFG 1, shift 12/3.' }), dyn('anyflow_file_reference', 'AnyFlow2 LoRA (Reference)', 'loras:anyflow2', 'none', { when: (p) => p.turbo === 'anyflow2' }),
      slider('anyflow_strength', 'lora strength', 0, 2, 0.05, 1, { when: (p) => p.turbo === 'anyflow2' }), num('anyflow_steps', 'Steps (AnyFlow2)', 4, { when: (p) => p.turbo === 'anyflow2' }, 1, 16, 1),
      toggle('hires', 'Split Sigma', true, { when: (p) => p.turbo === 'pdd' || p.turbo === 'none', help: 'The whole schedule is the Turbo step (Turbo LoRA 4, 6, 8 … steps; Turbo None = an 8-step checkpoint): LOW + HIGH = Turbo step. LOW Sigma steps run small, the HIGH Sigma steps run after the latent upscale at Final MP (HIGH 1 is recommended).' }),
      { id: 'hires_upscaler', label: 'Upscaler', control: { kind: 'select', options: ['h3', 'tiled'], labels: { h3: 'H3 Latent Upscaler', tiled: 'H3 Latent Upscale Tiled (TJ)' } }, default: 'h3', when: (p) => (p.turbo === 'pdd' || p.turbo === 'anyflow2' || p.turbo === 'none') && !!p.hires },
      { ...num('hires_high_steps', 'HIGH Sigma step (1 recommended; LOW = Turbo step − HIGH)', 1, { when: (p) => (p.turbo === 'pdd' || p.turbo === 'anyflow2' || p.turbo === 'none') && !!p.hires }, 1, 15, 1), info: { text: 'HIGH Sigma: {n} step(s) run after the latent upscale at Final MP; LOW = Turbo step − HIGH. Tiled is slow, so HIGH 1 is recommended.', calc: (v) => Math.max(1, Math.round(Number(v)) || 1) } },
      slider('hires_start_mp', 'Start size (MP)', 0.2, 1, 0.05, 0.7, { when: (p) => (p.turbo === 'pdd' || p.turbo === 'anyflow2' || p.turbo === 'none') && !!p.hires && p.hires_upscaler !== 'tiled' }), slider('hires_final_mp', 'Final size (MP)', 0.4, 3, 0.05, 1.6, { when: (p) => (p.turbo === 'pdd' || p.turbo === 'anyflow2' || p.turbo === 'none') && !!p.hires && p.hires_upscaler !== 'tiled' }),
      { id: 'hires_upscale_dim', label: 'H3 Latent Up Scaler model', control: { kind: 'select', options: ['3d', '2d'], labels: { '3d': '3D', '2d': '2D' } }, default: '3d', when: (p) => (p.turbo === 'pdd' || p.turbo === 'anyflow2' || p.turbo === 'none') && !!p.hires && p.hires_upscaler !== 'tiled', help: '2D model: minimax_h3_latent_upscaler_2d_conv_v1_bf16.safetensors in models/latent_upscale_models.' },
      { id: 'hires_tiled_up', label: 'Latent upscale', control: { kind: 'select', options: ['neural', 'bicubic', 'trilinear'], labels: { neural: "Neural (trained upscaler)", bicubic: 'Bicubic (plain interpolation)', trilinear: 'Trilinear (plain interpolation)' } }, default: 'neural', when: (p) => (p.turbo === 'pdd' || p.turbo === 'anyflow2' || p.turbo === 'none') && !!p.hires && p.hires_upscaler === 'tiled' },
      slider('hires_tiled_start_mp', 'Start size (MP)', 0.2, 1, 0.05, 0.5, { when: (p) => (p.turbo === 'pdd' || p.turbo === 'anyflow2' || p.turbo === 'none') && !!p.hires && p.hires_upscaler === 'tiled' }), slider('hires_tiled_final_mp', 'Final size (MP)', 1, 8.5, 0.1, 2, { when: (p) => (p.turbo === 'pdd' || p.turbo === 'anyflow2' || p.turbo === 'none') && !!p.hires && p.hires_upscaler === 'tiled' }),
      { id: 'hires_last', label: 'Split Sigma last step model', control: { kind: 'select', options: ['same', 'fixed'], labels: { same: 'Same as generation', fixed: 'Fixed model' } }, default: 'same', when: (p) => (p.turbo === 'pdd' || p.turbo === 'anyflow2' || p.turbo === 'none') && !!p.hires },
      dyn('hires_last_model', 'Split Sigma last step model (none = One Studio setting)', 'h3unets', 'none', { when: (p) => (p.turbo === 'pdd' || p.turbo === 'anyflow2' || p.turbo === 'none') && !!p.hires && p.hires_last === 'fixed' }),
      toggle('hires_no_opt', 'Bypass H3 Memory Optimization on the last step', false, { advanced: true, when: (p) => (p.turbo === 'pdd' || p.turbo === 'anyflow2' || p.turbo === 'none') && !!p.hires }),
      num('hires_chunk_rows', 'Last step chunk rows', 2048, { advanced: true, when: (p) => (p.turbo === 'pdd' || p.turbo === 'anyflow2' || p.turbo === 'none') && !!p.hires && !p.hires_no_opt }, 256, 16384, 256),
    ], description: 'H3 speed-up: Turbo LoRA and Split Sigma (run the first steps small, scale the latent up, run the rest at full size). Upscaler A: H3 Latent Upscaler (the usual way, last step on the whole picture; 1.6 MP is its sweet spot on 16 GB). Upscaler B: H3 Latent Upscale Tiled (TJ) (new; upscale and last step in one node, in tiles; Final MP 1.0 – 8.5; needs the ComfyUI-Tiled-Minimax-H3-Suite pack). Wire into Video Generate → H3 option cards.' },
  { id: 'moss-bboxes', title: 'Moss Boxes (R2I)', category: 'Cards', kind: 'source', inputs: [P.imgIn('image', 'Background (optional)', true)], outputs: [{ id: 'card', label: 'Boxes', type: 'pipe' }],
    params: [
      num('width', 'Canvas width (px)', 1024, {}, 256, 4096, 16), num('height', 'Canvas height (px)', 1024, {}, 256, 4096, 16),
      text('characters', 'Characters (box numbers, e.g. 1, 3)', ''),
      text('boxes', 'Boxes (JSON — edit with "Edit boxes")', '[]', true, { advanced: true }),
    ], description: 'Draw boxes on a canvas: each is an OBJECT or exact TEXT. Wire into Image Generate → Moss Image R2I. Draw the background first, foreground last.' },
  { id: 'video-preview', title: 'Generation Video Preview (live)', category: 'Cards', kind: 'source', inputs: [{ id: 'video', label: 'Video Generate → Live preview', type: 'pipe', optional: true }], outputs: [],
    params: [
      num('max_resolution', 'Preview max size (px, 0 = full)', 1024, { advanced: true }, 0, 8192, 8), num('jpeg_quality', 'JPEG quality', 85, { advanced: true }, 30, 100, 1),
      num('preview_frames', 'Frames per preview (1 = still)', 1024, { advanced: true }, 1, 1024, 1), num('preview_fps', 'Preview FPS', 8, { advanced: true }, 1, 60, 1),
      dyn('tiny_vae', 'Tiny VAE (auto = the one of the model)', 'tinyvaes+auto', 'auto', { advanced: true }), toggle('with_audio', 'Preview with audio', false, { note: 'H3: decodes the audio each step', advanced: true }),
    ], description: 'Shows the video while it is being generated. Put it below a Video Generate card and wire the Live preview output of that card into it.' },
  { id: 'clip-continuity', title: 'Continuity between clips', category: 'Cards', kind: 'source',
    inputs: [{ id: 'video', label: 'Previous video', type: 'video' }], outputs: [{ id: 'card', label: 'Continuity', type: 'pipe' }],
    params: [{ id: 'mode', label: 'Continue from the previous video', control: { kind: 'select', options: ['lastframe', 'latent'], labels: { lastframe: 'Last frame → first frame', latent: 'Latent (One-Take, H3 only)' } }, default: 'lastframe' }],
    description: 'Chain Video Generate cards: wire the Video output of the previous card in, and this card into the option cards of the next card. The next clip starts from the last frame (H3 and LTX) or from the saved latent (H3 One-Take; the previous card must have run in this session).' },
  { id: 'h3-speed', title: 'H3 Speed & Attention', category: 'Cards', kind: 'source', inputs: [], outputs: [{ id: 'card', label: 'Speed', type: 'pipe' }],
    params: [
      sel('attn_backend', 'Attention backend', ['none', 'ck', 'sage', 'solattn_kijai', 'sla'], 'none'), sel('attn_forward', 'Attention forward patch', ['none', 'memeff_sage', 'solattn_sag'], 'none'),
      sel('optimizer', 'H3 optimizer', ['none', 'memory', 'memory_sparse'], 'none'), sel('block_cache', 'Block cache', ['none', 'fbcache'], 'none'),
      toggle('spectrum', 'Spectrum', false), toggle('fused_mod', 'Fused modulation', false),
      slider('shift_video', 'Shift (video)', 1, 20, 0.5, 12, { advanced: true }), slider('shift_audio', 'Shift (audio)', 1, 10, 0.5, 3, { advanced: true }),
    ], description: 'H3 attention backends, memory optimiser, block cache, Spectrum and sigma shift.' },
  { id: 'h3-refmod', title: 'H3 RefMod', category: 'Cards', kind: 'source', inputs: [], outputs: [{ id: 'card', label: 'RefMod', type: 'pipe' }],
    params: [
      slider('retention', 'Retention', 0, 1, 0.05, 1),
      ...[1, 2, 3, 4, 5, 6, 7, 8].flatMap((i) => [dyn(`mod_${i}`, `Mod ${i}`, 'refmods', 'none', i > 2 ? { advanced: true } : {}), slider(`strength_${i}`, `Strength ${i}`, 0, 1, 0.05, 1, i > 2 ? { advanced: true } : {}), slider(`copies_${i}`, `Copies ${i}`, 1, 10, 1, 1, i > 2 ? { advanced: true } : {})]),
    ],
    description: 'Add saved reference mods (ComfyUI-MiniMaxH3Mod) on top of the references of an H3 multi-reference clip. A mod must be registered in the Asset tab (Mods) first. Wire it into the cards port of the Video card.' },
  { id: 'h3-audiolock', title: 'H3 Audio Lock', category: 'Cards', kind: 'source',
    inputs: [{ id: 'audio', label: 'Audio', type: 'audio' }], outputs: [{ id: 'card', label: 'Audio lock', type: 'pipe' }],
    params: [sel('lock_mode', 'Mode', ['lock', 'remix'], 'lock'), slider('lock_strength', 'Strength (remix)', 0, 1, 0.05, 0.5, { when: (p) => p.lock_mode === 'remix' }), sel('lock_fit', 'If the audio is shorter', ['pad_silence', 'loop', 'none'], 'pad_silence')],
    description: 'Make H3 use your audio (voice / music) instead of generating its own; each clip gets its own slice.' },
  { id: 'asset-library', title: 'Asset Library', category: 'Cards', kind: 'source', inputs: [],
    outputs: [P.imgOut('image', 'Images'), P.textOut('mentions', '@names'), { id: 'assets', label: 'For H3', type: 'pipe' }],
    params: [text('project', 'Project id', ''), text('ids', 'Asset ids', '')],
    description: 'Pick characters, places and props from your reference library. Write @name in the prompt; H3 Reference resolves it.' },

  // ---------------------------------------------------------------- post-processing (one card per step, video in → video out)
  ...((): NodeDef[] => {
    const fpsParam = num('fps', 'Source frame rate (fps, 0 = detect)', 0, { advanced: true }, 0, 240, 1);
    const previewParam = num('preview_frames', 'Test on the first N frames (0 = whole video)', 0, { advanced: true }, 0, 600, 1);
    const vin = [{ id: 'video', label: 'Video', type: 'video' as const }], vout = [{ id: 'video', label: 'Video', type: 'video' as const }];
    const withPrompt = (n: NodeDef): NodeDef => ({ ...n, inputs: [...n.inputs, P.textIn('prompt', 'Prompt (Latent Upscale / LTX 2.5 Upscale)', true), P.loraIn()] });
    const pp = (id: string, title: string, params: ParamDef[], description: string, engines?: EngineDef[]): NodeDef =>
      ({ id, title, category: 'Postprocess', kind: 'generate', inputs: vin, outputs: vout, params: engines ? params : [...params, fpsParam, previewParam], engines: engines?.map((e) => ({ ...e, params: [...(e.params ?? []), ...(e.id === 'h3lat' || e.id === 'ltx' ? [] : [fpsParam]), previewParam] })), description });
    const rtxP = (pre: string, whenOk: (p: Record<string, any>) => boolean = () => true): ParamDef[] => [
      sel(`${pre}mode`, 'Size by', ['scale', 'short', 'long', 'wh'], 'scale', { when: whenOk }),
      slider(`${pre}scale`, 'Scale', 1, 4, 0.25, 2, { when: (p) => whenOk(p) && p[`${pre}mode`] === 'scale' }),
      num(`${pre}short`, 'Short edge px', 1080, { when: (p) => whenOk(p) && p[`${pre}mode`] === 'short' }, 8, 8192, 8), num(`${pre}long`, 'Long edge px', 1920, { when: (p) => whenOk(p) && p[`${pre}mode`] === 'long' }, 8, 8192, 8),
      num(`${pre}w`, 'Width', 1920, { when: (p) => whenOk(p) && p[`${pre}mode`] === 'wh' }, 8, 8192, 8), num(`${pre}h`, 'Height', 1080, { when: (p) => whenOk(p) && p[`${pre}mode`] === 'wh' }, 8, 8192, 8),
      sel(`${pre}anchor`, 'Crop anchor', ['center', 'left', 'right', 'top', 'bottom'], 'center', { advanced: true, when: (p) => whenOk(p) && p[`${pre}mode`] === 'wh' }),
      sel(`${pre}quality`, 'Quality', ['LOW', 'MEDIUM', 'HIGH', 'ULTRA'], 'ULTRA', { when: whenOk }),
    ];
    return [
      pp('pp-deblur', 'Deblur (RTX)', [sel('strength', 'Strength', ['LOW', 'MEDIUM', 'HIGH', 'ULTRA'], 'MEDIUM')], 'NVIDIA RTX Deblur on every frame.'),
      pp('pp-denoise', 'Denoise (RTX)', [sel('strength', 'Strength', ['LOW', 'MEDIUM', 'HIGH', 'ULTRA'], 'MEDIUM')], 'NVIDIA RTX Denoise on every frame.'),
      withPrompt(pp('pp-upscale', 'Video Upscale', [], 'Enlarge a video: Latent Upscale (Use H3), FlashVSR, ReCaVSR, RelayVSR, TaoMate-RefVSR, LTX 2.5 Upscale, RTX VSR or an upscale model; optional second RTX pass. The two latent methods take the prompt from the Prompt input, else from the clip itself (a clip made by Video Generate keeps its prompt).', [
        { id: 'h3lat', label: 'Latent Upscale (Use H3)', family: 'post', params: [
          { id: 'h3_turbo', label: 'Turbo', control: { kind: 'select', options: ['pdd', 'none'], labels: { pdd: 'Turbo LoRA (Basic)', none: 'None (8-step checkpoint)' } }, default: 'pdd' },
          dyn('h3_pdd_file', 'Turbo LoRA (Basic)', 'loras:h3', 'none', { when: (p) => p.h3_turbo !== 'none' && p.h3_kind !== 'ref' }), dyn('h3_pdd_file_ref', 'Turbo LoRA (Reference)', 'loras:h3', 'none', { when: (p) => p.h3_turbo !== 'none' && p.h3_kind === 'ref' }),
          slider('h3_pdd_strength', 'lora strength', 0, 2, 0.05, 1, { when: (p) => p.h3_turbo !== 'none' }),
          { id: 'h3_kind', label: 'Clip type', control: { kind: 'select', options: ['fl', 'ref'], labels: { fl: 'First / Last frame', ref: 'Reference' } }, default: 'fl' },
          { id: 'h3_last', label: 'Model', control: { kind: 'select', options: ['same', 'fixed'], labels: { same: 'Same as generation', fixed: 'Fixed model' } }, default: 'same' },
          dyn('h3_last_model', 'Fixed model (none = One Studio setting "UNET - Split Sigma last step")', 'h3unets', 'none', { when: (p) => p.h3_last === 'fixed' }),
          { id: 'h3_upscaler', label: 'Upscaler', control: { kind: 'select', options: ['h3', 'tiled'], labels: { h3: 'H3 Latent Upscaler', tiled: 'H3 Latent Upscale Tiled (TJ)' } }, default: 'h3' },
          { id: 'h3_tiled_up', label: 'Latent upscale', control: { kind: 'select', options: ['neural', 'bicubic', 'trilinear'], labels: { neural: "Neural (trained upscaler)", bicubic: 'Bicubic (plain interpolation)', trilinear: 'Trilinear (plain interpolation)' } }, default: 'neural', when: (p) => p.h3_upscaler === 'tiled' },
          num('h3_steps', 'Turbo step (the step count this clip was made with: 4, 6, 8 ...)', 8, {}, 2, 16, 1), { ...num('h3_high_steps', 'HIGH Sigma step (1 recommended)', 1, {}, 1, 15, 1), info: { text: 'Schedule: LOW {n} + HIGH. The clip is upscaled, then only the HIGH steps are sampled (refine). Tiled is slow, so HIGH 1 is recommended.', calc: (v) => Math.max(1, Math.round(Number(v)) || 1) } },
          toggle('h3_no_opt', 'Bypass H3 Memory Optimization', false),
          slider('h3_final_mp', 'Final MP', 0.4, 3, 0.05, 1.6, { when: (p) => p.h3_upscaler !== 'tiled' }), slider('h3_tiled_final_mp', 'Final MP', 1, 8.5, 0.1, 2, { when: (p) => p.h3_upscaler === 'tiled' }),
          num('h3_chunk_rows', 'Activation chunk rows', 2048, { advanced: true }, 256, 16384, 256), toggle('h3_split', 'Split mode (long clips)', false, { note: 'cut a long clip into pieces, upscale each on its own queue turn, then join them' }), { id: 'h3_split_mode', label: 'Split mode', control: { kind: 'select', options: ['seconds', 'count'], labels: { seconds: 'By seconds', count: 'By count' } }, default: 'seconds', when: (p) => !!p.h3_split }, num('h3_split_sec', 'Seconds per piece (0 = whole clip)', 5, { when: (p) => !!p.h3_split && p.h3_split_mode !== 'count' }, 0, 600, 1), num('h3_split_cnt', 'Piece count (1 = whole clip)', 2, { when: (p) => !!p.h3_split && p.h3_split_mode === 'count' }, 1, 40, 1), toggle('h3_audio', 'The clip has sound', true, { note: 'carry it into the result', advanced: true }), seed] },
        { id: 'flashvsr', label: 'FlashVSR', family: 'post', default: true, params: [
          sel('fv_model', 'Model', ['FlashVSR-v1.1', 'FlashVSR'], 'FlashVSR-v1.1'), sel('fv_mode', 'Mode', ['tiny', 'tiny-long', 'full'], 'tiny'), slider('fv_scale', 'Scale', 2, 4, 1, 2), toggle('fv_color', 'Colour fix', true),
          num('fv_tile', 'Tile size', 384, { advanced: true }, 64, 2048, 32), num('fv_overlap', 'Tile overlap', 32, { advanced: true }, 0, 512, 8), num('fv_seed', 'Seed', 42, { advanced: true }, 0),
          toggle('two_pass', '2nd pass with RTX VSR', false), ...rtxP('p2_', (p) => !!p.two_pass)] },
        { id: 'recavsr', label: 'ReCaVSR', family: 'post', params: [
          dyn('rc_transformer', 'Transformer (models/recavsr; none = the first one found)', 'recavsr', 'none'), slider('rc_scale', 'Scale (×)', 0.5, 8, 0.25, 2), sel('rc_color', 'Color fix', ['none', 'adain', 'wavelet'], 'wavelet'),
          sel('rc_decoder', 'Decoder', ['flashdecoder', 'vae'], 'flashdecoder'), dyn('rc_vae', 'Wan 2.2 VAE (only for Decoder = vae)', 'vaes', 'none', { when: (p) => p.rc_decoder === 'vae' }),
          sel('rc_kernels', 'Kernels', ['fast', 'exact'], 'fast', { advanced: true }), sel('rc_encoder', 'Encoder', ['auto', 'hevc nvenc', 'h264 nvenc', 'h264'], 'auto', { advanced: true }),
          toggle('rc_kv', 'KV offload', false, { advanced: true }), num('rc_seed', 'Seed', 42, { advanced: true }, 0), toggle('two_pass', '2nd pass with RTX VSR', false), ...rtxP('p2_', (p) => !!p.two_pass)] },
        { id: 'relayvsr', label: 'RelayVSR', family: 'post', params: [
          dyn('rl_unet', 'RelayVSR UNET (none = the x2 model)', 'relayvsr_unets', 'none'), dyn('rl_vae', 'RelayVSR VAE (the same x as the UNET; none = the x2 VAE)', 'relayvsr_vaes', 'none'), num('rl_seed', 'Seed', 42, { advanced: true }, 0),
          toggle('two_pass', '2nd pass with RTX VSR', false), ...rtxP('p2_', (p) => !!p.two_pass)] },
        { id: 'taomate', label: 'TaoMate-RefVSR', family: 'post', params: [
          num('tao_scale', 'Scale (×)', 2, { help: 'Output size = input size × scale (2–4). 2× of a 0.5 MP clip is what a 16GB card can do for 10 seconds.' }, 2, 4, 1),
          num('tao_steps', 'Steps', 2, { help: '1 or 2 are the official settings (2 is the default); 3 and 4 are experimental.' }, 1, 4, 1), num('tao_seed', 'Seed', 42, {}, 0),
          num('tao_max_mp', 'Max load', 2.7, { help: 'Safety stop. Load = the output size in MP (sides padded to 128 px) × length ÷ 10 s. Above this the run is refused before it starts, because a 16GB card then falls back to the CPU and does not finish. Raise it on a bigger card.' }, 0.5, undefined, 0.1),
          toggle('tao_use_refs', "Use the clip's reference images", true, { help: 'Reference mode clips: the first 3 reference images guide the details. Asset Library references are not used here.' }),
          num('tao_short_edge', 'Reference short edge', 768, { help: '512–2048 px. Bigger keeps more reference detail and uses more VRAM.', when: (p) => p.tao_use_refs !== false }, 512, 2048, 32),
          toggle('two_pass', '2nd pass with RTX VSR', false), ...rtxP('p2_', (p) => !!p.two_pass)] },
        { id: 'ltx', label: 'LTX 2.5 Upscale', family: 'post', params: [
          slider('ltx_steps', 'Steps', 1, 20, 1, 4), slider('ltx_denoise', 'Denoise', 0.05, 1, 0.05, 0.15), dyn('ltx_sampler', 'Sampler', 'samplers', 'euler_ancestral'), dyn('ltx_scheduler', 'Scheduler', 'schedulers', 'simple'),
          { id: 'split_mode', label: 'Split mode', control: { kind: 'select', options: ['off', 'seconds', 'count'], labels: { off: 'Off (one pass)', seconds: 'By seconds', count: 'By count' } }, default: 'off' },
          num('split_value', 'Seconds per piece / number of pieces', 5, { when: (p) => p.split_mode !== 'off' }, 1, 600, 1), toggle('two_pass', '2-pass', false, { note: 'run RTX VSR (TJ) on the result' }), ...rtxP('p2_', (p) => !!p.two_pass), seed] },
        { id: 'rtx', label: 'RTX VSR (TJ)', family: 'post', params: rtxP('rtx_') },
        { id: 'model', label: 'Model', family: 'post', params: [dyn('model_name', 'Model', 'upscalers', 'none'), toggle('two_pass', '2nd pass with RTX VSR', false), ...rtxP('p2_', (p) => !!p.two_pass)] },
      ])),
      pp('pp-skin', 'Skin Retouch', [slider('evenness', 'Evenness', 0, 1, 0.01, 0.3), slider('smoothing', 'Smoothing', 0, 1, 0.01, 0.2), slider('redness', 'Redness', 0, 1, 0.01, 0), slider('shine', 'Shine', 0, 1, 0.01, 0), sel('blemish', 'Blemish fix', ['off', 'subtle', 'strong'], 'off'), toggle('preserve', 'Keep moles / scars', true, { advanced: true }), slider('microtexture', 'Micro-texture', 0, 3, 0.05, 0, { advanced: true })], 'Non-generative skin evening, de-shine and blemish fix.'),
      pp('pp-grain', 'Film Grain', [slider('amount', 'Amount', 0, 1, 0.01, 0.25), slider('size', 'Size', 0.3, 3, 0.05, 1), slider('color', 'Colour grain', 0, 1, 0.01, 0), slider('lum_bias', 'Shadow bias', 0, 1, 0.01, 0), sel('noise', 'Noise', ['smooth', 'grainy'], 'smooth'), toggle('animated', 'Animated (different grain every frame)', true)], 'Add film grain (Film Grain (TJ) when installed, else the ComfyUI core GLSL shader).'),
      pp('pp-interpolate', 'Frame Interpolation', [slider('target_fps', 'Target FPS', 24, 120, 1, 48), slider('scale', 'Flow scale', 0.25, 2, 0.25, 1, { advanced: true }), text('model_name', 'RIFE model', 'flownet.pkl', false, { advanced: true }), num('batch', 'Batch size', 8, { advanced: true }, 1, 64, 1), toggle('fp16', 'FP16', true, { advanced: true })], 'RIFE: smooth motion by adding in-between frames.'),
      pp('pp-motion', 'Motion Smooth', [toggle('fix_timing', 'Fix timing', true, { note: 're-time frames that are off' }), toggle('motion_blur', 'Motion blur', true, { note: 'only where things move' }), slider('blur_strength', 'Blur strength', 0, 3, 0.1, 1, { when: (p) => p.motion_blur !== false })], 'Smooths uneven motion. Same size, frame count and fps (audio stays in sync). Uses RIFE 4.9 (rife49.pth). 0.5 keeps more detail; 3.0 is too strong. Run it before Film Grain and Frame Interpolation. Needs ComfyUI-TJ_NODE v2.39.0+.'),
      pp('pp-resize', 'Video Resize', [sel('mode', 'Mode', ['Long side', 'Short side', 'Ratio', 'Mega Pixel', 'Width x Height'], 'Long side'), num('target_px', 'Target px', 1920, { when: (p) => p.mode === 'Long side' || p.mode === 'Short side' }, 8, 16384, 2), num('ratio_w', 'Ratio W', 16, { when: (p) => p.mode === 'Ratio' }, 1, 64, 1), num('ratio_h', 'Ratio H', 9, { when: (p) => p.mode === 'Ratio' }, 1, 64, 1), slider('megapixels', 'Megapixels', 0.1, 8, 0.1, 1, { when: (p) => p.mode === 'Mega Pixel' }), num('width', 'Width', 1280, { when: (p) => p.mode === 'Width x Height' }, 8, 16384, 2), num('height', 'Height', 720, { when: (p) => p.mode === 'Width x Height' }, 8, 16384, 2), sel('crop', 'Fit', ['crop', 'stretch'], 'crop', { when: (p) => p.mode === 'Width x Height' }), sel('method', 'Resampling', ['lanczos', 'bilinear', 'bicubic', 'area', 'nearest-exact'], 'lanczos', { advanced: true })], 'Change the video size or aspect ratio.'),
      { id: 'face-refine', title: 'Face Refine (H3)', category: 'Postprocess', kind: 'generate',
        inputs: [{ id: 'video', label: 'Video', type: 'video' }, P.textIn('prompt', 'Prompt', true), P.imgIn('image', 'Face references', true, true), P.cardIn('H3 option cards'), P.loraIn(), P.seedIn()], outputs: vout,
        params: [
          dyn('detector', 'Face detector', 'facedetectors', 'none'), dyn('fallback', 'Fallback detector', 'facedetectors', 'none', { advanced: true }),
          sel('select', 'Which face', ['largest_face', 'smallest_face', 'left_most', 'right_most', 'top_most', 'bottom_most', 'centre_most', 'detector_score', 'manual'], 'largest_face'), text('picks', 'Picked faces (manual)', '', false, { when: (p) => p.select === 'manual' }), text('pick_mode', 'Pick mode', 'shots', false, { advanced: true, when: () => false }),
          num('fr_start', 'Start (sec)', 0, {}, 0, 3600, 0.5), num('fr_length', 'Length (sec, 0 = all)', 0, {}, 0, 3600, 0.5),
          slider('denoise', 'Denoise strength', 0.01, 1, 0.01, 0.3), slider('confidence', 'Detect confidence', 0.05, 1, 0.05, 0.35, { advanced: true }),
          slider('crop_factor', 'Crop factor', 1, 6, 0.1, 2.5, { advanced: true }), sel('canvas_mode', 'Canvas', ['auto_capped_768', 'auto_no_downscale', 'manual'], 'auto_capped_768', { advanced: true }),
          num('canvas_w', 'Canvas W', 768, { advanced: true, when: (p) => p.canvas_mode === 'manual' }, 64, 2048, 32), num('canvas_h', 'Canvas H', 768, { advanced: true, when: (p) => p.canvas_mode === 'manual' }, 64, 2048, 32),
          num('smooth', 'Smooth window', 21, { advanced: true }, 1, 99, 2), toggle('cuts', 'Detect scene cuts', false, { advanced: true }), slider('cut_threshold', 'Cut threshold', 1, 10, 0.5, 3, { advanced: true, when: (p) => !!p.cuts }),
          toggle('identity', 'Follow the same person', true, { advanced: true }), slider('identity_threshold', 'Identity threshold', 0.1, 0.9, 0.01, 0.45, { advanced: true }), sel('identity_model', 'Identity model', ['insightface', 'clip_vision', 'ccip'], 'insightface', { advanced: true }),
          slider('steps', 'Steps (no turbo)', 1, 30, 1, 8, { advanced: true }), dyn('sampler', 'Sampler', 'samplers', 'euler', { advanced: true }), dyn('scheduler', 'Scheduler', 'schedulers', 'simple', { advanced: true }),
          sel('paste', 'Paste back', ['face_only', 'face_ellipse', 'full_crop'], 'face_only', { advanced: true }), slider('blend', 'Blend', 0, 1, 0.05, 1, { advanced: true }),
          sel('undetected', 'Frames without a face', ['fade_out', 'skip', 'composite_anyway'], 'fade_out', { advanced: true }), seed,
        ], description: 'Redraw small faces in a finished H3 clip: track → crop → H3 redraw → stitch back. Needs ComfyUI-H3-FaceRefine and ComfyUI-H3-FaceRefine-Plus.' },
      { id: 'h3-image', title: 'Image Generate (H3)', category: 'Image', kind: 'generate',
    inputs: [P.textIn(), P.imgIn('image', 'Reference images (optional)', true, true), { id: 'assets', label: 'Asset Library', type: 'pipe', optional: true }, P.loraIn(), P.seedIn()], outputs: [P.imgOut(), { id: 'preview', label: 'Live preview', type: 'pipe' }],
    params: [
      sel('aspect', 'Aspect ratio', ASPECTS, '1:1'), slider('official_mp', 'Size (MP, multiples of 32)', 0.25, 16, 0.25, 16), slider('steps', 'Steps', 1, 30, 1, 6), autoEnhance,
      dyn('sampler', 'Sampler', 'samplers', 'euler', { advanced: true }), dyn('scheduler', 'Scheduler', 'schedulers', 'simple', { advanced: true }), slider('cfg', 'CFG', 0, 10, 0.1, 1, { advanced: true }),
      toggle('shift_on', 'Use Shift', false, { note: 'H3 Sigma Shift (off = the model own shift)', advanced: true }), slider('shift', 'Shift', 0.01, 12, 0.01, 3, { advanced: true, when: (p) => !!p.shift_on }),
      toggle('prompt_weight', 'H3 prompt weight', true, { note: 'Text to Image: a black 1024x1024 reference image 0 makes the prompt work better', advanced: true }),
      slider('ref_mp', 'Reference image size (MP, 0 = as uploaded)', 0, 4, 0.25, 1, { advanced: true }), ...grainParams, seed,
    ], description: 'A still image from the official MiniMax H3 Image model — text to image, or add reference images (up to 9) or an Asset Library card (For H3 output; @names become <Picture N>) for reference to image. The prompt format follows the mode (T2I / R2I).' },
  { id: 'character-sheet', title: 'Character Sheet', category: 'Image', kind: 'generate',
        inputs: [P.imgIn('image', 'Character reference', false, true), P.textIn('prompt', 'Prompt (optional)', true), P.loraIn(), P.seedIn()],
        outputs: [P.imgOut('image', 'Sheet'), { id: 'video', label: 'Turnaround video', type: 'video' }],
        params: [
          sel('aspect', 'Aspect ratio', ['3:4', '9:16', '1:1', '16:9', '4:3'], '3:4'), megapixels(0.9),
          text('frames', 'Frames for the 8 cells', '7, 22, 37, 52, 67, 82, 107, 118'), toggle('save_frames', 'Also save each frame', false, { advanced: true }),
          toggle('latent_up', 'Cheap first pass + latent upscale', false, { advanced: true }), slider('first_mp', 'First pass size (MP)', 0.2, 1, 0.05, 0.36, { advanced: true, when: (p) => !!p.latent_up }), slider('pass2', 'Second pass steps', 3, 5, 1, 3, { advanced: true, when: (p) => !!p.latent_up }),
          sel('deblur', 'RTX Deblur', ['none', 'LOW', 'MEDIUM', 'HIGH', 'ULTRA'], 'none', { advanced: true }), toggle('rtx', 'RTX VSR', false, { advanced: true }), toggle('supersample', 'Scale back down', false, { note: 'supersample', advanced: true, when: (p) => !!p.rtx }),
          sel('ref_size', 'Reference size', ['max', 'match'], 'max', { advanced: true }), num('max_dim', 'Sheet max size px', 2048, { advanced: true }, 512, 8192, 64), seed,
        ], description: 'H3 reference-to-video turnaround (front / back / profile / ¾ / expressions) assembled into a model sheet.' },
    ];
  })(),

  { id: 'ltx-director', title: 'LTX Director (timeline)', category: 'Video', kind: 'generate',
    inputs: [P.textIn('prompt', 'Overall prompt', false), P.imgIn('image', 'Images (in time order)', true, true), { id: 'audio', label: 'Audio (custom track)', type: 'audio', optional: true }, { id: 'video', label: 'Motion video (guide)', type: 'video', optional: true }, P.loraIn(), P.seedIn()], outputs: [{ id: 'video', label: 'Video', type: 'video' }],
    params: [
      text('beats', 'Beats — one per line:  start-end: prompt  (seconds)', '', true), text('image_times', 'Image times (s), in the order connected', '0'), toggle('last_at_end', 'Pin the last image to the end', false),
      num('audio_start', 'Audio starts at (s)', 0, {}, 0, 60, 0.1), num('motion_start', 'Motion video starts at (s)', 0, {}, 0, 60, 0.1), slider('motion_strength', 'Motion strength', 0, 1, 0.05, 1),
      sel('aspect', 'Aspect ratio', [...ASPECTS, 'auto'], '16:9'), megapixels(1), slider('seconds', 'Length (s)', 2, 20, 1, 8),
      slider('steps', 'Steps', 1, 40, 1, 12, { advanced: true }), slider('cfg', 'Guidance', 0, 10, 0.1, 1, { advanced: true }), dyn('sampler', 'Sampler', 'samplers', 'euler_ancestral', { advanced: true }), dyn('scheduler', 'Scheduler', 'schedulers', 'linear_quadratic', { advanced: true }), text('stage2', 'Stage-2 sigmas', '0.85, 0.7250, 0.4219, 0.0', false, { advanced: true }), seed,
    ], description: 'LTX 2.5 with a timeline: a different prompt for each moment, and images pinned at chosen times.' },
  { id: 'video-refine', title: 'Video Edit (LTX 2.5 refine)', category: 'Video', kind: 'generate',
    inputs: [{ id: 'video', label: 'Video', type: 'video' }, P.textIn('prompt', 'Prompt', true), P.loraIn(), P.seedIn()], outputs: [{ id: 'video', label: 'Video', type: 'video' }],
    params: [slider('steps', 'Steps', 1, 20, 1, 4), slider('denoise', 'Change amount', 0.05, 1, 0.05, 0.15), text('negative', 'Negative prompt', 'bad anatomy, inconsistent look, low resolution,', true, { advanced: true }), dyn('sampler', 'Sampler', 'samplers', 'euler_ancestral', { advanced: true }), dyn('scheduler', 'Scheduler', 'schedulers', 'simple', { advanced: true }), seed],
    description: 'Re-render an existing clip with LTX 2.5: 2× latent upscale + a light, prompt-guided refine (keeps the sound).' },
  { id: 'video-audio', title: 'Add Audio to Video', category: 'Video', kind: 'generate',
    inputs: [{ id: 'video', label: 'Video', type: 'video' }, { id: 'audio', label: 'Audio', type: 'audio' }], outputs: [{ id: 'video', label: 'Video', type: 'video' }],
    params: [slider('start', 'Start the audio at (s)', 0, 120, 0.5, 0)],
    description: 'Replace a video’s sound with an audio track (for example from Music Generate).' },
  { id: 'scene-detect', title: 'Scene Detect', category: 'Video', kind: 'generate',
    inputs: [{ id: 'video', label: 'Video', type: 'video' }], outputs: [P.textOut()],
    params: [slider('threshold', 'Sensitivity (lower = more cuts)', 0.05, 0.95, 0.05, 0.3)],
    description: 'Find the cuts in a video (ITDA ONE STUDIO). The times come out as text.' },
  { id: 'beat-detect', title: 'Beat Detect', category: 'Audio', kind: 'generate',
    inputs: [{ id: 'media', label: 'Audio / video', type: 'any' }], outputs: [P.textOut()], params: [],
    description: 'Find the tempo and beat times of a song or video (ITDA ONE STUDIO). Needs librosa on the server.' },
  { id: 'video-bridge', title: 'Transition Bridge', category: 'Video', kind: 'generate',
    inputs: [{ id: 'a', label: 'Clip A (before)', type: 'video' }, { id: 'b', label: 'Clip B (after)', type: 'video' }], outputs: [{ id: 'video', label: 'Bridge clip', type: 'video' }],
    params: [sel('mode', 'Transition', ['interpolate', 'crossfade'], 'interpolate'), slider('frames', 'Length (frames)', 2, 48, 1, 8)],
    description: 'A short clip that blends the last frame of A into the first frame of B. Put it between A and B in Video Stitch (ITDA ONE STUDIO).' },
  { id: 'video-stitch', title: 'Video Stitch', category: 'Video', kind: 'generate',
    inputs: [{ id: 'videos', label: 'Videos (in order)', type: 'video', multi: true }], outputs: [{ id: 'video', label: 'Video', type: 'video' }],
    params: [
      { id: 'mode', label: 'Join', control: { kind: 'select', options: ['concat', 'onetake'], labels: { concat: 'Join as they are', onetake: 'One-Take (trim the shared 1.625 s)' } }, default: 'concat' },
      slider('overlap', 'Trim overlap (s)', 0, 3, 0.05, 0, { advanced: true, when: (p) => p.mode !== 'onetake' }),
    ],
    description: 'Join several videos into one, in the order they are connected. One-Take: clips made with the One-Take continuity share their first 1.625 s with the previous clip, so that part is trimmed (the clips are re-encoded).' },
  { id: 'import-audio', title: 'Import Audio', category: 'Utility', kind: 'source', inputs: [], outputs: [{ id: 'audio', label: 'Audio', type: 'audio' }], params: [], description: 'Load an audio file (e.g. a recording for YuE2 Cover Music).' },
  { id: 'import', title: 'Load Image', category: 'Utility', kind: 'source', inputs: [], outputs: [{ id: 'image', label: 'Image', type: 'image' }], params: [], description: 'Load an image from your computer, or drop one on the canvas.' },
  { id: 'import-video', title: 'Load Video', category: 'Utility', kind: 'source', inputs: [], outputs: [{ id: 'video', label: 'Video', type: 'video' }], params: [], description: 'Load a video from your computer, or drop one on the canvas.' },
  { id: 'export', title: 'Export', category: 'Utility', kind: 'output', inputs: [{ id: 'image', label: 'Media', type: 'any' }], outputs: [], params: [text('name', 'File name', 'canvers')], description: 'Download the connected result.' },
  { id: 'preview', title: 'Result Viewer', category: 'Utility', kind: 'output', inputs: [{ id: 'image', label: 'Image / video / audio / text', type: 'any', optional: true }], outputs: [{ id: 'out', label: 'Pass through', type: 'any' }], params: [], description: 'Look at any image or text.' },
  { id: 'router', title: 'Router', category: 'Utility', kind: 'edit', inputs: [P.imgIn('image', 'In', false)], outputs: [P.imgOut('image', 'Out')], params: [], description: 'A pass-through to tidy wires.' },
  { id: 'compare', title: 'Compare', category: 'Utility', kind: 'output', inputs: [{ id: 'a', label: 'A', type: 'any' }, { id: 'b', label: 'B', type: 'any' }], outputs: [], params: [], description: 'Drag a slider between two images.' },
  { id: 'note', title: 'Sticky Note', category: 'Utility', kind: 'note', inputs: [], outputs: [], params: [text('text', 'Note', '', true)], description: 'A memo on the canvas.' },
  { id: 'number', title: 'Number', category: 'Data', kind: 'source', inputs: [], outputs: [{ id: 'value', label: 'Value', type: 'number' }], params: [num('value', 'Value', 0, {}, undefined, undefined, 1)], description: 'A number to wire into other nodes.' },
  { id: 'text-data', title: 'Text', category: 'Data', kind: 'source', inputs: [], outputs: [P.textOut()], params: [text('text', 'Text', '', true)], description: 'A fixed piece of text.' },
  { id: 'toggle', title: 'Toggle', category: 'Data', kind: 'source', inputs: [], outputs: [{ id: 'value', label: 'On', type: 'boolean' }], params: [toggle('value', 'On', true)], description: 'On / off switch.' },
  { id: 'seed-node', title: 'Seed', category: 'Data', kind: 'source', inputs: [], outputs: [{ id: 'value', label: 'Seed', type: 'number' }], params: [{ id: 'value', label: 'Seed', control: { kind: 'seed' }, default: 12345 }], description: 'One seed shared by several nodes.' },
];

export const byId = new Map(REGISTRY.map((n) => [n.id, n]));
export const CATEGORIES = ['Cards', 'Text / LLM', 'Image', 'Video', 'Postprocess', 'Audio', 'Workflow', 'Edit', 'Utility', 'Data', 'STUDIO ONE', 'TJ NODE'];

/** the params a node shows: the engine's own set when it has one, else the node's. */
export function paramsFor(def: NodeDef, engineId?: string): ParamDef[] {
  const eng = engineFor(def, engineId);
  return eng?.params ?? def.params;
}
export function engineFor(def: NodeDef, engineId?: string): EngineDef | undefined {
  return def.engines?.find((e) => e.id === engineId) ?? def.engines?.find((e) => e.default) ?? def.engines?.[0];
}

export function defaultParams(def: NodeDef, engineId?: string): Record<string, string | number | boolean> {
  const out: Record<string, string | number | boolean> = {};
  for (const p of paramsFor(def, engineId)) out[p.id] = p.default;
  return out;
}

/** Can an output of type `a` feed an input of type `b`? */
export function compatible(a: string, b: string): boolean {
  if (a === b || a === 'any' || b === 'any') return true;
  const imageLike = (t: string) => t === 'image' || t === 'mask';
  return imageLike(a) && imageLike(b);
}

/** called by the host once the STUDIO_ONE node panels are loaded: adds one catalogue entry per ONE STUDIO node */
export function registerHostDefs(defs: NodeDef[]) {
  for (const d of defs) { if (!byId.has(d.id)) { REGISTRY.push(d); byId.set(d.id, d); } }
}
