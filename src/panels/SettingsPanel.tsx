import { chooseBackend, rhConfig, saveRhConfig, setDefaultBackend, useRh, useRhMissing, type RhConfig } from '../backend/rh';
import { pointsLine, useRhAccountType, useRhPoints } from '../ui/points';
import { openKeyBox, useKeyWarning } from '../ui/rhKey';
import { RECHARGE_URL, SUBSCRIBE_URL } from '../ui/money';
import { isCloud } from '../backend/cloud';
import { getMax, setMax, trimHistory } from '../ui/prompt_history.js';
import { MTP_CHOICES, useNativeOpts } from '../backend/nativeOpts';
import { getJson, postJson } from '../backend/http';
import { useEffect, useRef, useState } from 'react';
import { followsKind, useSettings, type LlmBackend, type LlmKind } from '../store/settings';
import { useLang } from '../i18n';
import { setCloudMode, useCloud } from '../backend/cloud';
import { askConfirm, notify } from '../ui/dialog';
import { BACKENDS, resetSentKeys, connectCustom, fetchCatalog, loadServerSettings, nativeModels, runLlm, saveOpenRouter, saveServerSettings, thinkingModels, watchCatalog, type LlmCatalog } from '../backend/llm';
import { systemStats } from '../backend/comfy';
import { FAMILIES, clearStudioCache, getModels, pickModels, type Family, type ModelLists } from '../backend/studio';
import { loadOptions, resetOptions } from '../backend/options';
import { RhPick, type PickKind } from '../ui/RhSearch';
import { TAO_CHANGED } from '../canvas/TaoMateInfo';
import { useT } from '../i18n';
import { getUseKo, saveTranslation, setUseKo, translateLlm } from '../backend/translate';
import { translateText } from '../backend/bilingual';
import { THINKING_ORDER, loadTranslateConfig, saveThinking, thinkingLevels, useThinking, type ThinkingLevels, type ThinkingModel } from '../backend/translateConfig';
import { loadBasalt, saveBasalt, useBasalt } from '../backend/basalt';

function Row({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return <label className="srow"><span>{label}</span><div>{children}</div>{hint && <small>{hint}</small>}</label>;
}

function Select({ value, onChange, options, blank, kind }: { value: string; onChange(v: string): void; options: string[]; blank?: string; kind?: PickKind }) {
  const rhOn = useRh((s) => s.def === 'rh' && s.comfy) || useCloud((s) => s.cloud);
  const gone = useRhMissing(rhOn);
  if (kind && rhOn) return <RhPick kind={kind} onChange={onChange} plain={<Select value={value} onChange={onChange} options={options} blank={blank} />} />;
  const list = [...(blank !== undefined ? [''] : []), ...options.filter((o) => o && o !== 'none')];
  const withCur = value && !list.includes(value) ? [value, ...list] : list;
  return <select value={value} onChange={(e) => onChange(e.target.value)}>{withCur.map((o) => <option key={o} value={o} disabled={!!gone(o) && o !== value}>{o === '' ? blank : o}{gone(o) ? ` — ${gone(o)}` : ''}</option>)}</select>;
}

const KIND_LABEL: Record<LlmKind, string> = { main: 'Brief LLM', vision: 'Vision LLM', live: 'Live Canvas LLM', director: 'Director LLM', translate: 'Translation LLM' };

/** "Use the same settings as ..." dropdown of a slot: its own settings, or any other slot (never itself, never a loop) */
function FollowSelect({ kind }: { kind: Exclude<LlmKind, 'main'> }) {
  const T = useT();
  const st = useSettings();
  const cur = st[kind];
  const set = kind === 'director' ? st.setDirector : kind === 'live' ? st.setLive : kind === 'translate' ? st.setTranslate : st.setVision;
  const options = (['main', 'vision', 'live', 'director', 'translate'] as LlmKind[]).filter((k) => k !== kind && !followsKind(st, k, kind));
  const value = cur.same && options.includes(cur.follow) ? cur.follow : cur.same ? 'main' : 'own';
  return (
    <>
      <Row label={T('Settings')}>
        <select value={value} onChange={(e) => { const v = e.target.value; if (v === 'own') set({ same: false }); else set({ same: true, follow: v as LlmKind }); }}>
          <option value="own">{T('Set separately')}</option>
          {options.map((k) => <option key={k} value={k}>{T('Same as')} {T(KIND_LABEL[k])}</option>)}
        </select>
      </Row>
      {cur.same && <p className="muted">{T('Uses the same settings as the chosen LLM. Choose "Set separately" to give this one its own backend / model.')}</p>}
    </>
  );
}

/** an accordion inside an accordion: one model group open at a time */
function SubAcc({ items }: { items: [string, string, React.ReactNode][] }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="acc-sub">
      {items.map(([id, label, body]) => (
        <div key={id} className={`acc-item sub${open === id ? ' open' : ''}`}>
          <button className="acc-head" aria-expanded={open === id} onClick={() => setOpen(open === id ? null : id)}><span>{label}</span><i aria-hidden>{open === id ? '▾' : '▸'}</i></button>
          {open === id && <div className="acc-body">{body}</div>}
        </div>
      ))}
    </div>
  );
}

// ------------------------------------------------------------------ connection
function Connection() {
  const T = useT();
  const url = useSettings((s) => s.comfyUrl);
  const set = useSettings((s) => s.set);
  const [draft, setDraft] = useState(url);
  const [state, setState] = useState<{ ok: boolean; text: string } | null>(null);
  const test = async () => {
    set({ comfyUrl: draft.trim() });
    // the address is handed to the built-in proxy (never fetched directly, so no CORS / https problems)
    try { await postJson('/canvers/target', { url: draft.trim() }); } catch { /* dev server has no such route */ }
    clearStudioCache(); resetOptions();
    setState({ ok: false, text: '…' });
    try {
      const s = await systemStats();
      const gpu = s?.devices?.[0]?.name ?? '';
      setState({ ok: true, text: `ComfyUI ${s?.system?.comfyui_version ?? ''} ${gpu}`.trim() });
    } catch (e) { setState({ ok: false, text: (e as Error).message }); }
  };
  useEffect(() => { void test(); }, []);
  const cloud = useCloud((s) => s.cloud);
  const comfy = useRh((s) => s.comfy); const def = useRh((s) => s.def);
  const accountType = useRhAccountType();
  const points = useRhPoints(cloud || (comfy && def === 'rh'));
  const keyWarn = useKeyWarning();
  const warn = cloud || (comfy && def === 'rh') ? keyWarn : '';
  const switchBackend = async () => {
    if (warn) { openKeyBox(); return; }   // on, but no key: the box, not a switch
    if (!cloud && comfy) { const next = def === 'rh' ? 'local' : 'rh'; if (await chooseBackend(next)) setDefaultBackend(next); return; }
    // no ComfyUI to be found: RunningHub is the only choice
    if (cloud && !comfy) { await notify(T('There is no ComfyUI on this computer, so only RunningHub can be used.')); return; }
    if (cloud && comfy) { if (await chooseBackend('local')) setDefaultBackend('local'); resetSentKeys(); resetOptions(); return; }
    if (!cloud && !(await askConfirm(T('Switch to the cloud backend? Everything you generate there costs RunningHub points. Images, MiniMax H3 video and music can be made there; LTX 2.5 video and YuE2 cover music cannot. Prompt AI and translation use OpenRouter / Connect Custom.')))) return;
    try { await setCloudMode(!cloud); resetSentKeys(); resetOptions(); } catch (e) { await notify((e as Error).message); }
  };
  return (
    <section>
      <h3>{T('Backend')}</h3>
      <Row label={T('In use')} hint={T('Never switches by itself. It can only be changed on the computer running Canvers.')}>
        <button className={warn ? 'rhwarn' : 'btn'} onClick={() => void switchBackend()}>{warn || <>{cloud ? '☁ ' + T('Cloud (RunningHub)') : comfy && def === 'rh' ? '☁ RunningHub' : '🖥 ' + T('Local ComfyUI')}{pointsLine(points, accountType)} ⇄</>}</button>
      </Row>
      {(cloud || comfy) && <RhSettings />}
      {cloud && <CloudFiles />}
      <h3>{T('ComfyUI connection')}</h3>
      <Row label={T('Server address')} hint={T('Leave empty to use the built-in proxy (recommended).')}>
        <input value={draft} placeholder="http://127.0.0.1:8188" onChange={(e) => setDraft(e.target.value)} />
        <button className="btn" onClick={() => void test()}>{T('Test')}</button>
      </Row>
      {!cloud && state && <p className={`status ${state.ok ? 'ok' : 'bad'}`}>{state.ok ? `● ${T('Connected')} — ${state.text}` : `○ ${T('Not connected')} ${state.text}`}</p>}
      <Row label={T('Language')}>
        <select value={useLang.getState().lang} onChange={(e) => useLang.getState().setLang(e.target.value as 'ko' | 'en')}>
          <option value="ko">한국어</option><option value="en">English</option>
        </select>
      </Row>
    </section>
  );
}

// ------------------------------------------------------------------ RunningHub account (shared by every card; the key is write-only)
function RhSettings() {
  const T = useT();
  const [c, setC] = useState<RhConfig>({});
  const [key, setKey] = useState('');
  useEffect(() => { void rhConfig().then(setC, () => {}); }, []);
  const save = async (patch: Record<string, string>) => {
    const d = await saveRhConfig(patch).catch((e) => ({ error: (e as Error).message } as RhConfig));
    if (d.error) await notify(d.error); else { setC(d); setKey(''); }
  };
  return (
    <>
      <Row label={T('RunningHub API key')}><input type="password" autoComplete="off" value={key} placeholder={c.hasKey ? T('Saved (type only to change)') : ''} onChange={(e) => setKey(e.target.value)} onBlur={() => { if (key.trim()) void save({ apiKey: key.trim() }); }} /></Row>
      <Row label={T('Workflow ID')}><input value={c.workflowId ?? ''} onChange={(e) => setC({ ...c, workflowId: e.target.value })} onBlur={() => void save({ workflowId: c.workflowId ?? '' })} /></Row>
      <Row label="RunningHub"><a className="btn" href={RECHARGE_URL} target="_blank" rel="noreferrer">{T('Recharge points')}</a> <a className="btn" href={SUBSCRIBE_URL} target="_blank" rel="noreferrer">{T('Open the subscription page')}</a></Row>
    </>
  );
}

// ------------------------------------------------------------------ cloud model files
type FileCheck = { ok: boolean; error?: string; checked: number; found: number; typed?: { name: string; found: boolean | null }[] };
type CloudFilesInfo = { ok: boolean; error?: string; names?: Record<string, string[]>; kinds?: string[]; modelsDir?: string; check?: FileCheck };

/** RunningHub gives no model list: the user types names / points at a models folder, the server asks which ones it has (free). */
function CloudFiles() {
  const T = useT();
  const [info, setInfo] = useState<CloudFilesInfo | null>(null);
  const [names, setNames] = useState<Record<string, string>>({});
  const [dir, setDir] = useState('');
  const [busy, setBusy] = useState(false);
  const [lines, setLines] = useState<string[]>([]);
  const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);   // the folder is read on the server's computer
  useEffect(() => {
    void getJson<CloudFilesInfo>('/aos/cloud/files').then((d) => {
      setInfo(d);
      setDir(d.modelsDir ?? '');
      setNames(Object.fromEntries((d.kinds ?? []).map((k) => [k, (d.names?.[k] ?? []).join('\n')])));
    }).catch((e) => setLines([(e as Error).message]));
  }, []);
  const check = async () => {
    setBusy(true);
    setLines([T('Saving and checking… (free)')]);
    try {
      const d = await postJson<CloudFilesInfo>('/aos/cloud/files', {
        names: Object.fromEntries(Object.entries(names).map(([k, v]) => [k, v.split('\n')])),
        ...(local ? { modelsDir: dir } : {}), check: true,
      });
      const c = d.check;
      if (!d.ok || !c) throw new Error(d.error || 'check failed');
      setLines([
        c.ok ? `${T('Files checked')}: ${c.checked} · ${T('On RunningHub')}: ${c.found}` : `${T('Check failed')}: ${c.error}`,
        ...(c.typed ?? []).map((f) => `${f.found === true ? '✓ ' + T('Found') : f.found === false ? '✗ ' + T('Not found') : '? ' + T('This kind cannot be checked')} — ${f.name}`),
      ]);
      clearStudioCache(); resetOptions();
    } catch (e) { setLines([(e as Error).message]); }
    setBusy(false);
  };
  return (
    <details className="cloud-files">
      <summary>☁ {T('RunningHub model files')}</summary>
      <p className="status">{T('Files found on RunningHub are added to the model lists; names it does not have cannot be chosen. Nothing is selected for you.')}</p>
      <label>{T('ComfyUI models folder on this computer (optional, one per line)')}
        <textarea rows={2} value={dir} disabled={!local} onChange={(e) => setDir(e.target.value)} />
      </label>
      {(info?.kinds ?? []).map((k) => (
        <label key={k}>{k}<textarea rows={2} value={names[k] ?? ''} onChange={(e) => setNames((p) => ({ ...p, [k]: e.target.value }))} /></label>
      ))}
      <button className="btn" disabled={busy || !info} onClick={() => void check()}>{T('Save & check')}</button>
      {lines.map((l, i) => <p className="status" key={i}>{l}</p>)}
    </details>
  );
}

// ------------------------------------------------------------------ image models
function ImageModels() {
  const T = useT();
  const models = useSettings((s) => s.models);
  const setModel = useSettings((s) => s.setModel);
  const save = useSettings((s) => s.saveSubfolder);
  const hostPanels = useSettings((s) => s.hostPanels);
  const set = useSettings((s) => s.set);
  const [lists, setLists] = useState<Partial<Record<Family, ModelLists>>>({});
  const [auto, setAuto] = useState<Partial<Record<Family, string>>>({});
  useEffect(() => {
    (Object.keys(FAMILIES) as Family[]).forEach((f) => {
      void getModels(f).then((l) => setLists((p) => ({ ...p, [f]: l }))).catch(() => undefined);
      void pickModels(f).then((m) => setAuto((p) => ({ ...p, [f]: m.model }))).catch(() => undefined);
    });
  }, []);
  return (
    <section>
      <h3>{T('Image models')}</h3>
      <SubAcc items={[
        ...(Object.keys(FAMILIES) as Family[]).map((f): [string, string, React.ReactNode] => {
          const l = lists[f]; const cur = models[f] ?? { model: '', textEncoder: '', vae: '' };
          return [f, FAMILIES[f].label, <>
            <Row label={f === 'sdxl' ? 'Checkpoint' : 'Diffusion model'}><Select value={cur.model} onChange={(v) => setModel(f, { model: v })} kind={f === 'sdxl' ? 'CHECKPOINT' : 'UNET'} options={(f === 'sdxl' ? l?.checkpoints : l?.diffusion_models) ?? []} blank={`(auto${auto[f] ? ': ' + auto[f] : ''})`} /></Row>
            {f !== 'sdxl' && <Row label={T('Text encoder')}><Select value={cur.textEncoder} onChange={(v) => setModel(f, { textEncoder: v })} kind="text_encoders" options={l?.text_encoders ?? []} blank={isCloud() ? T('(choose a model)') : '(auto)'} /></Row>}
            {f === 'ideogram46' && ([['magicLora', 'Magic Prompt LoRA', T('(auto)')], ['turboLora', 'Turbo LoRA — EDIT', T('(auto)')], ['turboLoraT2I', 'Turbo LoRA — T2I / LAYOUT', '(none)']] as const).map(([k, label, blank]) =>
              <Row key={k} label={label}>
                <div style={{ display: 'flex', gap: 6 }}>
                  <Select value={cur[k] ?? ''} onChange={(v) => setModel(f, { [k]: v })} kind="LORA" options={l?.loras ?? []} blank={isCloud() ? T('(choose a model)') : blank} />
                  {k !== 'magicLora' && <input type="number" step={1} min={1} max={100} style={{ width: 64 }} title={T('Steps with this LoRA')} value={(k === 'turboLora' ? cur.turboSteps : cur.turboStepsT2I) || (k === 'turboLora' ? 2 : 4)} onChange={(e) => setModel(f, { [k === 'turboLora' ? 'turboSteps' : 'turboStepsT2I']: Math.max(1, Math.min(100, Math.round(Number(e.target.value)) || 1)) })} />}
                </div>
              </Row>)}
            {f !== 'ideogram46' && <Row label="Turbo LoRA" hint={T('Used by the Turbo Mode switch on the image cards: while it is on, this LoRA is added in front of the own LoRAs of the card.')}>
              <div style={{ display: 'flex', gap: 6 }}>
                <Select value={cur.turboLora ?? ''} onChange={(v) => setModel(f, { turboLora: v })} kind="LORA" options={l?.loras ?? []} blank="(none)" />
                <input type="number" step={0.05} min={0} max={2} style={{ width: 64 }} value={cur.turboStrength ?? 1} onChange={(e) => setModel(f, { turboStrength: Number(e.target.value) || 1 })} />
              </div>
            </Row>}
            {f !== 'ideogram46' && <Row label={T('Steps with this LoRA')} hint={T('While Turbo Mode is on, the step field of the card shows and uses this count.')}>
              <input type="number" step={1} min={1} max={100} style={{ width: 64 }} value={cur.turboSteps || 8} onChange={(e) => setModel(f, { turboSteps: Math.max(1, Math.min(100, Math.round(Number(e.target.value)) || 1)) })} />
            </Row>}
            {f !== 'sdxl' && <Row label="VAE"><Select value={cur.vae} onChange={(v) => setModel(f, { vae: v })} kind="vaes" options={l?.vaes ?? []} blank={isCloud() ? T('(choose a model)') : '(auto)'} /></Row>}
          </>];
        }),
        ['other', T('Output & legacy'), <>
          <Row label={T('Legacy: load original STUDIO_ONE panels')} hint={T('Adds the old all-in-one panels as extra nodes (reload needed). Off = card nodes only.')}><input type="checkbox" checked={hostPanels} onChange={(e) => set({ hostPanels: e.target.checked })} /></Row>
          <Row label={T('Prompt history')} hint={T('How many prompts you typed to keep per tool (LLM results are not kept). Files: history/ in the STUDIO_ONE folder.')}><input type="number" min={1} max={1000} defaultValue={getMax('krea2')} onChange={(e) => { const n = +e.target.value; if (n >= 1) for (const k of HISTORY_KEYS) { setMax(k, n); void trimHistory(k).catch(() => {}); } }} /></Row>
          <Row label={T('Output folder')} hint="ComfyUI/output/<folder>"><input value={save} onChange={(e) => set({ saveSubfolder: e.target.value.replace(/[^\w\-/]+/g, '_') })} /></Row>
        </>],
      ]} />
    </section>
  );
}

/** the one Thinking choice of every LLM call (node web/shared/thinking_setting.js): saves at once, follows a change made in any other node.
 *  The levels are the ones the models of this tab offer. */
function ThinkingRow({ kind }: { kind: LlmKind }) {
  const T = useT();
  const want = useThinking();
  const cloud = useCloud((s) => s.cloud);
  const list = JSON.stringify(thinkingModels(useSettings(), kind));
  const [got, setGot] = useState<(ThinkingLevels & { model: string })[] | null>(null);
  const turn = useRef(0);
  const look = async () => {
    const my = ++turn.current; const models = JSON.parse(list) as ThinkingModel[];
    const answers = await Promise.all(models.map(thinkingLevels));
    if (my === turn.current) setGot(answers.map((d, i) => ({ ...d, model: models[i].model })));
  };
  useEffect(() => { void loadTranslateConfig(true); }, [cloud]);
  useEffect(() => { const t = setTimeout(() => void look(), got ? 500 : 0); return () => { clearTimeout(t); turn.current++; }; }, [list, cloud]);   // a name being typed is asked for once it rests
  const thinks = (got ?? []).filter((d) => d.levels.length);
  const defaults = [...new Set(thinks.map((d) => d.default).filter(Boolean))];
  const options: [string, string][] = [['off', T('Off (answer at once)')], ['on', defaults.length === 1 ? T('On (model default: {x})').replace('{x}', () => defaults[0]) : T('On (model default)')]];
  for (const level of THINKING_ORDER) {
    const has = thinks.filter((d) => d.levels.includes(level));
    if (has.length) options.push([level, has.length === got!.length ? level : T('{x} (only {m})').replace('{x}', level).replace('{m}', () => has.map((d) => d.model).join(', '))]);
  }
  if (!options.some(([v]) => v === want)) options.push([want, got ? T('{x} (not in this model: model default)').replace('{x}', () => want) : want]);   // the stored value itself is not touched
  const set = (v: string) => void saveThinking(v).catch((e) => notify((e as Error).message));
  return (
    <div onPointerEnter={() => void look()} title={T('Off: the model answers at once. On: it reasons first - slower, and it needs more output tokens. The levels are the ones the chosen model offers; a model without the chosen level uses its own default. Used by every LLM call in every node. Some models cannot turn thinking off.')}>
      <Row label={T('Thinking (all LLM calls, every node)')}>
        <select value={want} onChange={(e) => set(e.target.value)}>{options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}</select>
      </Row>
    </div>
  );
}

/** Basalt switch with the address and the API key file while it is on (node web/shared/basalt_setting.js basaltRow): saves at once.
 *  Not shown on a PC where no Basalt answers, unless it was switched on. */
function BasaltRow() {
  const T = useT();
  const cfg = useBasalt();
  const cloud = useCloud((s) => s.cloud);
  const [shown, setShown] = useState(false);   // stays while the panel is open, also after switching off
  const [want, setWant] = useState<boolean | null>(null);
  const [draft, setDraft] = useState<{ url?: string; key_file?: string }>({});
  const [err, setErr] = useState('');
  useEffect(() => { if (!cloud) void loadBasalt().catch(() => undefined); }, [cloud]);
  useEffect(() => { if (cfg?.enabled || cfg?.running) setShown(true); }, [cfg]);
  if (!cfg || !shown || cloud) return null;
  const on = want ?? cfg.enabled;
  const send = async (run: () => Promise<void>) => { setErr(''); try { await run(); return true; } catch (e) { setErr((e as Error).message); return false; } };
  const toggle = async (v: boolean) => { setWant(v); await send(() => saveBasalt({ enabled: v })); setWant(null); };
  const field = (k: 'url' | 'key_file', placeholder: string) => (
    <input spellCheck={false} placeholder={placeholder} value={draft[k] ?? cfg[k] ?? ''} onChange={(e) => setDraft((d) => ({ ...d, [k]: e.target.value }))}
      onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur(); }}
      onBlur={async () => {
        const v = draft[k]; if (v === undefined || v === cfg[k]) return setDraft((d) => ({ ...d, [k]: undefined }));
        const ok = await send(() => (k === 'url' ? saveBasalt({ url: v }).then(loadBasalt) : saveBasalt({ key_file: v.trim() })));
        if (ok) setDraft((d) => (d[k] === v ? { ...d, [k]: undefined } : d));   // a refused value stays in the box
      }} />
  );
  return (
    <>
      <div title={T('Before a generation or a local LLM call of this app Basalt unloads its model; an answer it is writing is finished first. One minute after the last job it loads the model again. Other programs can still use Basalt meanwhile: their request loads the model at once, which then shares the VRAM with your job. Connect Custom with this address uses the same key file, so no key has to be typed there.')}>
        <Row label={T('Basalt LLM server - free the GPU for this app (one setting)')}>
          <select value={on ? 'on' : 'off'} onChange={(e) => void toggle(e.target.value === 'on')}><option value="off">{T('Off')}</option><option value="on">{T('On (unload Basalt while this app needs the VRAM)')}</option></select>
        </Row>
      </div>
      {cfg.enabled && <>
        <Row label={T('Basalt address (this PC)')}>{field('url', 'http://127.0.0.1:8080')}</Row>
        <Row label={T('Basalt API key file (only its path is stored)')}>{field('key_file', T('C:\\path\\api-key.txt (empty = no key)'))}</Row>
        {cfg.running === false && <p className="muted">{T('Basalt is not running at this address. Generations start as usual.')}</p>}
      </>}
      {err && <p className="status bad">{err}</p>}
    </>
  );
}

// ------------------------------------------------------------------ LLM (the four TJ backends)
export function Llm({ target = 'main' }: { target?: 'main' | 'live' | 'vision' | 'director' | 'translate' }) {
  const T = useT();
  const live = target === 'live';
  const vis = target === 'vision';
  const dir = target === 'director';
  const tr = target === 'translate';
  const alt = target !== 'main';   // Live Canvas, Vision and the Director have their own settings
  const dirSet = useSettings((s) => s.director);
  const visSet = useSettings((s) => s.vision);
  const mainLlm = useSettings((s) => s.llm);
  const liveSet = useSettings((s) => s.live);
  const trSet = useSettings((s) => s.translate);
  const llm = tr ? trSet.llm : dir ? dirSet.llm : live ? liveSet.llm : vis ? visSet.llm : mainLlm;
  const keys = useSettings((s) => s.keys);
  const setMainLlm = useSettings((s) => s.setLlm);
  const setLiveLlm = useSettings((s) => s.setLiveLlm);
  const setVisLlm = useSettings((s) => s.setVisionLlm);
  const setDirLlm = useSettings((s) => s.setDirectorLlm);
  const setTrLlm = useSettings((s) => s.setTranslateLlm);
  const setLlm = tr ? setTrLlm : dir ? setDirLlm : live ? setLiveLlm : vis ? setVisLlm : setMainLlm;
  const setKey = useSettings((s) => s.setKey);
  const [cat, setCat] = useState<LlmCatalog | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [models, setModels] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const cloud = useCloud((s) => s.cloud);

  useEffect(() => { void loadServerSettings(); void fetchCatalog().then(setCat).catch((e) => setCat({ ok: false, error: e.message, gguf: [], mmproj: [], text_encoders: [], clip_loader_types: ['Auto'] })); }, [cloud]);
  // new model files appear by themselves; while the lists are the same nothing changes, so an open dropdown is left alone
  const box = useRef<HTMLElement>(null);
  useEffect(() => box.current ? watchCatalog(box.current, (d) => setCat((c) => {
    if (!c?.ok) return d;
    return JSON.stringify([c.gguf, c.mmproj, c.text_encoders]) === JSON.stringify([d.gguf, d.mmproj, d.text_encoders]) ? c : { ...c, gguf: d.gguf, mmproj: d.mmproj, text_encoders: d.text_encoders };
  })) : undefined, []);
  // a stored model that is not in the list (a removed file, a GGUF under ComfyUI TextGenerate) shows "(choose)"; the stored value itself is not touched
  const pick = (value: string, list: string[]) => { const known = !!cat && (cat.ok || list.length > 0); return { value: known && !list.includes(value) ? '' : value, options: list, blank: T(known && !list.length ? '(no model file found)' : '(choose)') }; };

  const wrap = async (fn: () => Promise<string>) => {
    setBusy(true); setMsg(null);
    try { setMsg({ ok: true, text: await fn() }); } catch (e) { setMsg({ ok: false, text: (e as Error).message }); } finally { setBusy(false); }
  };

  const connect = () => wrap(async () => {
    const r = await connectCustom('img_enhance', alt ? llm : undefined); await connectCustom('img_i2p', alt ? llm : undefined);
    if (!r.ok) throw new Error(r.error || 'failed');
    setModels(r.models ?? []);
    const found = r.modelFound === false ? ' — model id not in the list' : '';
    return `${T('Connected')} · ${r.ms} ms · ${r.models?.length ?? 0} models${found}${r.keyStored ? ' · ' + T('Key stored on server') : ''}`;
  });
  const saveOR = () => wrap(async () => {
    const r = await saveOpenRouter(keys.openrouter || undefined); setKey('openrouter', '');
    setCat((c) => (c ? { ...c, openrouter_key_set: r.openrouter_key_set, openrouter_key_hint: r.openrouter_key_hint } : c));
    return r.openrouter_key_set ? `OpenRouter key set (${r.openrouter_key_hint})` : 'No OpenRouter key stored';
  });
  const test = () => wrap(async () => {
    if (llm.backend === 'openrouter') await saveOpenRouter(keys.openrouter || undefined);
    const t0 = performance.now();
    const out = await runLlm({ system: 'Reply with the single word OK.', prompt: 'ping', max_tokens: 400, ...(alt ? { llm } : {}) });
    return `“${out.slice(0, 60)}” · ${Math.round(performance.now() - t0)} ms`;
  });
  const saveAll = () => wrap(async () => { if (tr) { if (!trSet.same && !(await saveTranslation().catch((e) => { throw new Error(`${T('Not saved. Try again in a moment.')} (${(e as Error).message})`); }))) throw new Error(T('The stored translation setting could not be read from the server, so nothing was saved. Try again in a moment.')); } else if (target !== 'live' && !dir) await saveServerSettings(); if (llm.backend === 'openrouter') await saveOpenRouter(keys.openrouter || undefined); return T('Saved'); });

  return (
    <section ref={box}>
      <h3>{T(tr ? 'Translation LLM' : dir ? 'Director LLM' : live ? 'Live Canvas LLM' : vis ? 'LLM (Vision) backend' : 'LLM (Brief) backend')}</h3>
      {alt && <FollowSelect kind={target as Exclude<LlmKind, 'main'>} />}
      {live && !liveSet.same && llm.backend === 'local' && llm.n_ctx < 8192 && <p className="status bad">{T('Live Canvas needs a context of 8192 or more for a local model.')}</p>}
      {alt && (tr ? trSet.same : dir ? dirSet.same : live ? liveSet.same : visSet.same) ? <><ThinkingRow kind={target} /><BasaltRow /></> : <>
      <div className="backends">
        {BACKENDS.map((b) => (
          <button key={b.id} className={`bk ${llm.backend === b.id ? 'on' : ''}`} disabled={cloud && (b.id === 'local' || b.id === 'comfy')} onClick={() => setLlm({ backend: b.id as LlmBackend })} title={cloud && (b.id === 'local' || b.id === 'comfy') ? T('Needs your own ComfyUI') : b.hint}>
            <b>{T(b.label)}</b>
          </button>
        ))}
      </div>
      {cloud && (llm.backend === 'local' || llm.backend === 'comfy') && <p className="status bad">{T('This backend needs your own ComfyUI. Choose OpenRouter or Connect Custom.')}</p>}

      {llm.backend === 'local' && <>
        {cat && cat.local_available === false && <p className="status bad">ComfyUI-TJ_NODE (llama-cpp) {cat.error ? `— ${cat.error}` : 'not available'}</p>}
        <Row label={T('GGUF model')}><Select {...pick(llm.gguf_model, (cat?.gguf ?? []).filter((m) => /\.gguf$/i.test(m)))} onChange={(v) => setLlm({ gguf_model: v })} /></Row>
        <Row label={T('Vision projector (mmproj)')}><Select value={llm.mmproj_file} onChange={(v) => setLlm({ mmproj_file: v })} options={['none', ...(cat?.mmproj ?? [])]} /></Row>
        <Row label={T('Context size')}><input type="number" value={llm.n_ctx} step={512} onChange={(e) => setLlm({ n_ctx: +e.target.value })} /></Row>
        <Row label="GPU layers (−1 = all)"><input type="number" value={llm.n_gpu_layers} onChange={(e) => setLlm({ n_gpu_layers: +e.target.value })} /></Row>
      </>}

      {llm.backend === 'comfy' && <>
        <Row label={T('Text encoder')}><Select {...pick(llm.text_encoder_name, nativeModels(cat?.text_encoders))} onChange={(v) => setLlm({ text_encoder_name: v })} /></Row>
        <Row label={T('Loader type')}><Select value={llm.clip_loader_type} onChange={(v) => setLlm({ clip_loader_type: v })} options={cat?.clip_loader_types?.length ? cat.clip_loader_types : ['Auto']} /></Row>
      </>}

      {llm.backend === 'openrouter' && <>
        <Row label={T('API key')} hint={cat?.openrouter_key_set ? `✔ ${cat.openrouter_key_hint}` : undefined}>
          <input type="password" autoComplete="off" placeholder={cat?.openrouter_key_set ? '•••••• (stored)' : 'sk-or-…'} value={keys.openrouter} onChange={(e) => setKey('openrouter', e.target.value)} />
          <button className="btn" disabled={busy} onClick={() => void saveOR()}>{T('Save')}</button>
        </Row>
        <Row label={T('Text model')}><input list="or-models" value={llm.or_model_text} onChange={(e) => setLlm({ or_model_text: e.target.value })} /></Row>
        <Row label={T('Vision model')}><input list="or-models" value={llm.or_model_vision} onChange={(e) => setLlm({ or_model_vision: e.target.value })} /></Row>
        <datalist id="or-models">{['google/gemini-2.5-flash', 'google/gemini-2.5-pro', 'anthropic/claude-sonnet-4.5', 'openai/gpt-4o-mini', 'qwen/qwen2.5-vl-72b-instruct', 'meta-llama/llama-3.3-70b-instruct'].map((m) => <option key={m} value={m} />)}</datalist>
      </>}

      {llm.backend === 'custom' && <>
        <Row label={T('Base URL')} hint="http://localhost:3000/v1 · LM Studio :1234/v1 · Ollama :11434/v1"><input value={llm.custom_base} onChange={(e) => setLlm({ custom_base: e.target.value })} /></Row>
        <Row label={T('API key')} hint={T('Key is kept in server memory only.')}><input type="password" autoComplete="off" placeholder="(optional)" value={keys.custom} onChange={(e) => setKey('custom', e.target.value)} /></Row>
        <Row label={T('Model')}><input list="custom-models" value={llm.custom_model} onChange={(e) => setLlm({ custom_model: e.target.value })} /><datalist id="custom-models">{models.map((m) => <option key={m} value={m} />)}</datalist></Row>
        <Row label={T('Context size')} hint="0 = unknown"><input type="number" value={llm.custom_ctx} step={1024} onChange={(e) => setLlm({ custom_ctx: +e.target.value })} /></Row>
        <Row label=""><button className="btn" disabled={busy} onClick={() => void connect()}>{T('Connect & test')}</button></Row>
      </>}

      <ThinkingRow kind={target} />
      <BasaltRow />

      {llm.backend === 'comfy' ? <NativeLlmOptions /> : <>
        <Row label={T('Temperature')}><input type="number" step={0.05} min={0} max={2} value={llm.temperature} onChange={(e) => setLlm({ temperature: +e.target.value })} /></Row>
        <Row label={T('Max tokens')}><input type="number" step={50} min={50} max={8192} value={llm.max_tokens} onChange={(e) => setLlm({ max_tokens: +e.target.value })} /></Row>
      </>}

      <div className="srow-actions">
        <button className="btn" disabled={busy} onClick={() => void test()}>{T('Test')}</button>
        <button className="btn primary" disabled={busy} onClick={() => void saveAll()}>{T('Save LLM settings')}</button>
      </div>
      {msg && <p className={`status ${msg.ok ? 'ok' : 'bad'}`}>{msg.text}</p>}
      </>}
    </section>
  );
}

/** ComfyUI native "Generate Text" details: one set for every tool (node SPEC_RELAY_H3_IMAGE_OFFICIAL, section 3) */
function NativeLlmOptions() {
  const T = useT();
  const o = useNativeOpts((s) => s.opts); const set = useNativeOpts((s) => s.set); const reset = useNativeOpts((s) => s.reset);
  const n = (k: 'max_length' | 'temperature' | 'top_k' | 'top_p' | 'min_p' | 'repetition_penalty' | 'presence_penalty' | 'seed', label: string, step: number, min: number, max: number) => (
    <Row label={T(label)}><input type="number" step={step} min={min} max={max} value={o[k]} onChange={(e) => set({ [k]: +e.target.value })} /></Row>
  );
  const b = (k: 'sampling' | 'use_default_template', label: string) => <Row label={T(label)}><input type="checkbox" checked={o[k]} onChange={(e) => set({ [k]: e.target.checked })} /></Row>;
  return (
    <div className="native-llm">
      <h4>{T('ComfyUI native — Generate Text details')}</h4>
      {n('max_length', 'Max length', 128, 16, 32768)}
      {b('sampling', 'Sampling Mode')}
      {o.sampling && <>
        {n('temperature', 'Temperature', 0.05, 0, 2)}{n('top_k', 'Top K', 1, 0, 1000)}{n('top_p', 'Top P', 0.01, 0, 1)}{n('min_p', 'Min P', 0.01, 0, 1)}
        {n('repetition_penalty', 'Repetition penalty', 0.01, 0.5, 2)}{n('presence_penalty', 'Presence penalty', 0.1, -2, 2)}
      </>}
      {n('seed', 'Seed', 1, 0, 2 ** 31)}
      {b('use_default_template', 'Use default template')}
      <Row label={T('MTP')}><Select value={o.mtp} onChange={(v) => set({ mtp: v })} options={MTP_CHOICES} /></Row>
      <p className="muted">{T('Used by every tool that writes with ComfyUI Generate Text. Today the Prompt Enhance routes take the length, the temperature and the seed; the other options are kept for the Generate Text node (TextGenerateV2 when ComfyUI has it).')}</p>
      <button className="btn" onClick={reset}>{T('Reset to defaults')}</button>
    </div>
  );
}

// ------------------------------------------------------------------ Translation LLM: the same slot as the other LLMs, plus the auto-translate switch and a test
function TranslationLlm() {
  const T = useT();
  const [useKo, setUseKoState] = useState(getUseKo());
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  useEffect(() => { void loadTranslateConfig(true); }, []);
  const test = async () => {
    setMsg(null); const t0 = performance.now();
    try { const out = await translateText('A woman walks along the beach at sunset.', 'ko', translateLlm()); setMsg({ ok: true, text: `“${out.slice(0, 80)}” · ${Math.round(performance.now() - t0)} ms` }); } catch (e) { setMsg({ ok: false, text: (e as Error).message }); }
  };
  return (
    <>
      <section>
        <label className="srow"><span className="field-label">{T('Use Korean translation')}</span><input type="checkbox" checked={useKo} onChange={(e) => { setUseKo(e.target.checked); setUseKoState(e.target.checked); }} /></label>
        <p className="muted">{T('Off: no automatic translation (before a run, after Enhance / Refine, the Korean side of the Refine result). The EN / 한 button still translates once each time it is pressed.')}</p>
        <p className="muted">{T('Used by the KO / EN button on every prompt field. Changing it here changes it in all nodes at once.')}</p>
        <div className="srow-actions"><button className="btn" onClick={() => void test()}>{T('Translation test')}</button></div>
        {msg && <p className={`status ${msg.ok ? 'ok' : 'bad'}`}>{msg.text}</p>}
      </section>
      <Llm target="translate" />
    </>
  );
}

function MusicModels() {
  const T = useT();
  const music = useSettings((s) => s.music);
  const setMusic = useSettings((s) => s.setMusic);
  const [lists, setLists] = useState<{ diffusion_models: string[]; text_encoders: string[]; vaes: string[]; checkpoints?: string[] } | null>(null);
  const [auto, setAuto] = useState<Record<string, string | number>>({});
  useEffect(() => {
    void import('../backend/music').then(async (m) => { try { setLists((await m.musicBackend()).models); setAuto(await m.resolveMusicModels({})); } catch { /* backend without MusicMaker */ } });
  }, []);
  const rows: [string, string, string[] | undefined][] = [
    ['ace_unet', 'Ace-Step diffusion', lists?.diffusion_models], ['ace_clip1', 'Ace-Step CLIP 1', lists?.text_encoders], ['ace_clip2', 'Ace-Step CLIP 2', lists?.text_encoders], ['ace_vae', 'Ace-Step VAE', lists?.vaes],
    ['yue2_ckpt', 'YuE2 checkpoint', lists?.checkpoints], ['dit', 'MiniMax Music DiT', lists?.diffusion_models], ['clip', 'MiniMax Music encoder', lists?.text_encoders], ['dav', 'MiniMax Music audio VAE', lists?.vaes],
  ];
  return (
    <section>
      <h3>{T('Music models')}</h3>
      <SubAcc items={([['ace', 'Ace-Step', ['ace_unet', 'ace_clip1', 'ace_clip2', 'ace_vae']], ['yue2', 'YuE2', ['yue2_ckpt']], ['mm', 'MiniMax Music', ['dit', 'clip', 'dav']]] as [string, string, string[]][]).map(([id, label, keys]): [string, string, React.ReactNode] => [id, label, <>
        {rows.filter(([k]) => keys.includes(k)).map(([k, l, opts]) => <Row key={k} label={l}><Select value={music[k] ?? ''} onChange={(v) => setMusic(k, v)} kind={/unet|^dit$/.test(k) ? 'UNET' : k === 'yue2_ckpt' ? 'CHECKPOINT' : /clip/.test(k) ? 'text_encoders' : 'vaes'} options={opts ?? []} blank={isCloud() ? T('(choose a model)') : `(auto${auto[k] ? ': ' + auto[k] : ''})`} /></Row>)}
      </>])} />
    </section>
  );
}

/** node ONE STUDIO settings › Preview: read from and saved to the node's own config files (H3 and LTX upscale in the H3 one, LTX 2.5 in its own) */
function PreviewSettings({ api, pre, tinies, title }: { api: 'minimax_h3_one' | 'ltx25_one'; pre: '' | 'ltx_'; tinies: string[]; title: string }) {
  const T = useT();
  const [cfg, setCfg] = useState<Record<string, any> | null>(null);
  useEffect(() => { void getJson<Record<string, any>>(`/${api}/config`).then(setCfg).catch(() => undefined); }, [api]);
  if (!cfg) return null;   // not read: nothing is shown, so nothing can be overwritten with defaults
  const save = (key: string, v: unknown) => { setCfg((c) => ({ ...c, [key]: v })); void postJson(`/${api}/config`, { [key]: v }).catch((e) => notify(String(e.message ?? e))); };
  const vaeKey = pre ? 'ltx_tiny_vae' : 'preview_tiny_vae';
  const num = (k: string, label: string, d: number) => { const key = `${pre}preview_${k}`; return (
    <Row key={key} label={T(label)}><input type="number" min={1} defaultValue={cfg[key] ?? d} onBlur={(e) => { const v = Math.max(1, Math.round(Number(e.target.value) || d)); e.target.value = String(v); if (v !== (cfg[key] ?? d)) save(key, v); }} /></Row>); };
  return (
    <>
      <h4>{T(title)}</h4>
      <Row label={T('Show live frames while sampling')}><input type="checkbox" checked={cfg[`${pre}preview_enabled`] !== false} onChange={(e) => save(`${pre}preview_enabled`, e.target.checked)} /></Row>
      {num('frames', 'Preview frames', 8)}{num('fps', 'Preview FPS', 12)}{num('max_res', 'Max resolution', 512)}{num('quality', 'JPEG quality', 85)}
      <Row label={T('Preview VAE (models/vae_approx)')}><select value={cfg[vaeKey] || 'none'} onChange={(e) => save(vaeKey, e.target.value === 'none' ? '' : e.target.value)}>{[...new Set(['none', ...tinies, cfg[vaeKey] || 'none'])].map((x) => <option key={x} value={x}>{x}</option>)}</select></Row>
    </>
  );
}

/** TaoMate-RefVSR files: kept in One Studio's own saved H3 settings, so the node and the canvas share them */
function TaoMateSettings() {
  const T = useT();
  const [cfg, setCfg] = useState<Record<string, any> | null>(null);
  const [opts, setOpts] = useState<Record<string, string[]>>({});
  useEffect(() => {
    void getJson<Record<string, any>>('/minimax_h3_one/config').then(setCfg).catch(() => undefined);
    for (const [k, s] of [['tao_unet', 'h3unets'], ['tao_lora', 'loras:refvsr'], ['tao_upsampler', 'taoupsamplers']]) void loadOptions(s).then((l) => setOpts((o) => ({ ...o, [k]: l.filter((x) => x !== 'none') })));
  }, []);
  if (!cfg) return null;
  const save = (key: string, v: string) => { setCfg((c) => ({ ...c, [key]: v })); void postJson('/minimax_h3_one/config', { [key]: v }).then(() => window.dispatchEvent(new Event(TAO_CHANGED))).catch((e) => notify(String(e.message ?? e))); };
  return (
    <>
      <h4>{T('Video upscalers — TaoMate-RefVSR')}</h4>
      {([['tao_unet', 'H3 Ref2VA model'], ['tao_lora', 'RefVSR LoRA'], ['tao_upsampler', 'Latent upsampler']] as const).map(([k, l]) => <Row key={k} label={T(l)}><Select value={cfg[k] ?? ''} onChange={(v) => save(k, v)} options={opts[k] ?? []} blank="(none)" /></Row>)}
      <p className="muted">{T('Used when the Video Upscale card is set to TaoMate-RefVSR. The text encoder and VAEs are the H3 ones. The PCA r16 LoRA is made for minimax_h3_ref2va_pruned_int8_convrot, so pick that model with it.')}</p>
      <p className="muted">{T('Download')} — <a href="https://huggingface.co/Denoche/ComfyUI-TaoMate-RefVSR" target="_blank" rel="noreferrer">Denoche/ComfyUI-TaoMate-RefVSR</a>: TaoMate-RefVSR-1550-raw-PCA-r16.safetensors → models/loras/ · TaoMate-RefVSR-upsampler.safetensors → models/latent_upscale_models/. {T('Needs the pack')} <a href="https://github.com/1Kynx/ComfyUI-TaoMate-RefVSR" target="_blank" rel="noreferrer">ComfyUI-TaoMate-RefVSR</a>.</p>
    </>
  );
}

function VideoModels() {
  const T = useT();
  const video = useSettings((s) => s.video);
  const setVideo = useSettings((s) => s.setVideo);
  const [lists, setLists] = useState<Awaited<ReturnType<typeof import('../backend/ltx').ltxModelLists>> | null>(null);
  const [auto, setAuto] = useState<Record<string, string>>({});
  const [tinies, setTinies] = useState<string[]>(['none']);
  useEffect(() => { void loadOptions('tinyvaes').then(setTinies).catch(() => undefined); }, []);
  useEffect(() => {
    if (isCloud()) { void import('../backend/h3').then((h) => h.h3ModelLists()).then((l) => setLists(l as never)).catch(() => undefined); return; }
    void import('../backend/ltx').then(async (m) => { try { setLists(await m.ltxModelLists()); const a = await m.resolveLtxModels({}); const h = await (await import('../backend/h3')).resolveH3Models({}, 't2v'); const hr = await (await import('../backend/h3')).resolveH3Models({}, 'reference'); const hi = await import('../backend/h3Image'); const it = await hi.resolveH3ImageModels({}, false); const ir = await hi.resolveH3ImageModels({}, true); setAuto({ ltx_unet: a.unet, ltx_clip: a.clip, ltx_vae_video: a.vaeVideo, ltx_vae_audio: a.vaeAudio, ltx_upscaler: a.upscaler, h3_unet_fl: h.unet, h3_unet_ref: hr.unet, h3_clip: h.clip, h3_vae_video: h.vaeVideo, h3_vae_audio: h.vaeAudio, h3_img_unet_t2i: it.unet, h3_img_unet_ref2i: ir.unet, h3_img_clip: it.clip, h3_img_vae: it.vae }); } catch { /* no LTX routes */ } });
  }, []);
  const rows: [string, string, string[] | undefined][] = [
    ['ltx_unet', 'LTX diffusion', lists?.diffusion_models], ['ltx_clip', 'LTX text encoder', lists?.text_encoders_all ?? lists?.text_encoders], ['ltx_vae_video', 'LTX video VAE', lists?.vaes],
    ['ltx_vae_audio', 'LTX audio VAE', lists?.vaes], ['ltx_upscaler', 'LTX latent upscaler', lists?.latent_upscale_models],
    ['h3_unet_fl', 'H3 first/last diffusion', lists?.diffusion_models], ['h3_unet_ref', 'H3 reference diffusion', lists?.diffusion_models], ['h3_clip', 'H3 text encoder', lists?.text_encoders_all ?? lists?.text_encoders],
    ['h3_vae_video', 'H3 video VAE', lists?.vaes], ['h3_vae_audio', 'H3 audio VAE', lists?.vaes],
    ['h3_img_unet_t2i', 'H3 Image MODEL · Text to Image', lists?.diffusion_models], ['h3_img_unet_ref2i', 'H3 Image MODEL · Reference to Image', lists?.diffusion_models],
    ['h3_img_clip', 'H3 Image CLIP (blank = the H3 text encoder)', lists?.text_encoders_all ?? lists?.text_encoders], ['h3_img_vae', 'H3 Image VAE', lists?.vaes],
  ];
  return (
    <section>
      <h3>{T('Video models')}</h3>
      <SubAcc items={([['ltx', 'LTX 2.5', 'ltx_'], ['h3', 'MiniMax H3', 'h3_']] as [string, string, string][]).filter(([id]) => !isCloud() || id === 'h3').map(([id, label, pre]): [string, string, React.ReactNode] => [id, label, <>
        {rows.filter(([k]) => k.startsWith(pre) && (!isCloud() || ['h3_unet_ref', 'h3_clip', 'h3_vae_video', 'h3_vae_audio'].includes(k) || k.startsWith('h3_img_'))).map(([k, l, opts]) => <Row key={k} label={l}><Select value={video[k] ?? ''} onChange={(v) => setVideo(k, v)} kind={/unet/.test(k) ? 'UNET' : /clip/.test(k) ? 'text_encoders' : 'vaes'} options={opts ?? []} blank={isCloud() ? T(k === 'h3_img_clip' ? '(same as the H3 video choice)' : '(choose a model)') : `(auto${auto[k] ? ': ' + auto[k] : ''})`} /></Row>)}
        {!isCloud() && (id === 'h3' ? <><TaoMateSettings /><PreviewSettings api="minimax_h3_one" pre="" tinies={tinies} title="Live preview (ModelPreviewOverrideKJ)" /><PreviewSettings api="minimax_h3_one" pre="ltx_" tinies={tinies} title="LTX 2.5 Upscale — Live preview" /></>
          : <PreviewSettings api="ltx25_one" pre="" tinies={tinies} title="Live preview (ModelPreviewOverrideKJ)" />)}
      </>])} />
    </section>
  );
}

type Sec = 'general' | 'main' | 'vision' | 'live' | 'director' | 'translate' | 'image' | 'video' | 'music';
const HISTORY_KEYS = ['krea2', 'zimage', 'klein', 'sdxl', 'anima', 'moss', 'qwen21', 'ideogram46', 'qwen2511', 'minimax_h3', 'minimax_h3_video', 'ltx25', 'canvers_prompt'];
const OPEN_KEY = 'canvers.settings.open';

/** one accordion: only one section is open at a time, so the list never grows long */
export function SettingsPanel() {
  const T = useT();
  const [open, setOpen] = useState<Sec | null>(() => { try { return (localStorage.getItem(OPEN_KEY) as Sec) || 'general'; } catch { return 'general'; } });
  const toggle = (id: Sec) => setOpen((cur) => { const n = cur === id ? null : id; try { localStorage.setItem(OPEN_KEY, n ?? ''); } catch { /* ignore */ } return n; });
  const groups: [string, [Sec, string, () => React.ReactNode][]][] = [
    ['', [['general', T('Connection & language'), () => <Connection />]]],
    ['LLM', [['main', T('Brief'), () => <Llm />], ['vision', T('Vision'), () => <Llm target="vision" />], ['live', T('Live Canvas'), () => <Llm target="live" />], ['director', T('Director'), () => <Llm target="director" />], ['translate', T('Translation'), () => <TranslationLlm />]]],
    [T('Models'), [['image', T('Image'), () => <ImageModels />], ['video', T('Video'), () => <VideoModels />], ['music', T('Music'), () => <MusicModels />]]],
  ];
  return (
    <div className="panel-body settings acc">
      {groups.map(([group, items]) => (
        <div key={group || 'g0'} className="acc-group">
          {group && <div className="acc-cap">{group}</div>}
          {items.map(([id, label, render]) => (
            <div key={id} className={`acc-item${open === id ? ' open' : ''}`}>
              <button className="acc-head" aria-expanded={open === id} onClick={() => toggle(id)}><span>{label}</span><i aria-hidden>{open === id ? '▾' : '▸'}</i></button>
              {open === id && <div className="acc-body">{render()}</div>}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
