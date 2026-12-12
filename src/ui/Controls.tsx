import { optionDown, optionLocal, optionNeed, useInstall } from '../backend/installNeed';
import { useRh, useRhMissing } from '../backend/rh';
import { useRhSide } from '../backend/rhSide';
import { SearchSelect } from './SearchSelect';
import { fieldFill, fieldStale } from '../backend/bilingual';
import { koParams, protectWords, translateLlm, useTranslating, whileTranslating } from '../backend/translate';
import { forwardRef, useEffect, useImperativeHandle, useRef, useState, type TextareaHTMLAttributes } from 'react';
import type { ParamDef, Primitive } from '../types';
import { useSettings } from '../store/settings';
import { refreshOptions, useOptions } from '../backend/options';
import { t } from '../i18n';
import { isCaption } from '../ideogram46/graph.js';
import { koRead } from '../ideogram46/ko_view.js';

/** where a long text field keeps its Korean view (the KO / EN button, node v1.49.0): the card's params and a setter */
export interface Bil { id: string; params: Record<string, Primitive>; set(key: string, v: Primitive): void }
interface Props { def: ParamDef; value: Primitive; onChange(v: Primitive): void; compact?: boolean; bil?: Bil }

/** Korean / Japanese / Chinese input: while a character is being composed, keep the text locally and send it on to the card only when the composition ends (a re-render in the middle breaks the composition). */
export function useComposing(value: string, onChange: (v: string) => void) {
  const [draft, setDraft] = useState<string | null>(null);
  return {
    value: draft ?? value,
    composing: draft !== null,
    onChange: (e: { target: { value: string }; nativeEvent: Event }) => {
      const v = e.target.value;
      if ((e.nativeEvent as InputEvent).isComposing) setDraft(v); else { setDraft(null); onChange(v); }
    },
    onCompositionStart: () => setDraft((d) => d ?? value),
    onCompositionEnd: (e: { currentTarget: { value: string } }) => { const v = e.currentTarget.value; setDraft(null); onChange(v); },
  };
}

/**
 * Same as the Simple-mode prompt box: a plain controlled textarea that keeps what you type in its own state. The card is
 * updated 300 ms after you stop (and on blur); updating the card on every keystroke made Korean composition fall apart.
 */
export const ImeTextarea = forwardRef<HTMLTextAreaElement, Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'onChange'> & { value: string; onChange(v: string): void; onLive?(v: string): void }>(
  function ImeTextarea({ value, onChange, onLive, onBlur, ...rest }, ref) {
    const inner = useRef<HTMLTextAreaElement>(null);
    const [local, setLocal] = useState(value);
    const pending = useRef<ReturnType<typeof setTimeout> | null>(null);
    const latest = useRef(local); latest.current = local;
    useImperativeHandle(ref, () => inner.current!);
    // an outside change is taken in only while the box is not being typed in: a late echo of an earlier flush must not overwrite newer typing (dropped letters, any language)
    useEffect(() => { if (pending.current) return; if (document.activeElement === inner.current && value === sent.current) return; if (document.activeElement === inner.current && sent.current !== null && value !== latest.current) { if (recent.current.has(value)) return; } setLocal(value); }, [value]);
    const sent = useRef<string | null>(null); const recent = useRef(new Set<string>());
    const flush = () => { if (pending.current) { clearTimeout(pending.current); pending.current = null; sent.current = latest.current; recent.current.add(latest.current); if (recent.current.size > 20) recent.current.delete(recent.current.values().next().value as string); onChange(latest.current); } };
    useEffect(() => flush, []); // eslint-disable-line react-hooks/exhaustive-deps
    return <textarea {...rest} ref={inner} value={local}
      onChange={(e) => { const v = e.target.value; setLocal(v); latest.current = v; onLive?.(v); if (pending.current) clearTimeout(pending.current); pending.current = setTimeout(flush, 300); }}
      onBlur={(e) => { flush(); onBlur?.(e); }} />;
  });

/** a card nobody resized grows with its text up to this height, then the box scrolls (a card the user sized by hand ignores it) */
const AUTO_MAX_H = 420;

/** textarea that grows with its content and stops canvas shortcuts while typing */
export function AutoText({ value: enValue, onChange: enChange, placeholder, rows = 3, bil, field }: { value: string; onChange(v: string): void; placeholder?: string; rows?: number; bil?: Bil; field?: string }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  // KO / EN: the English slot is what a model gets; the Korean slot is a view of it
  const busyTo = useTranslating(bil?.id ?? '', field ?? '');
  const [tbusy, setTbusy] = useState(false); const [terr, setTerr] = useState('');
  const kk = field ? koParams(field) : null;
  const view = bil && kk && bil.params[kk.view] === 'ko' ? 'ko' : 'en';
  const slots = bil && field ? { ...bil.params, [field]: enValue } : null;
  const value = view === 'ko' && bil && kk ? String(bil.params[kk.ko] ?? '') : enValue;
  const onChange = (v: string) => {
    if (!bil || !kk) { enChange(v); return; }
    if (view === 'ko') bil.set(kk.ko, v); else enChange(v);
    bil.set(kk.newest, view);
  };
  const stale = !!(slots && field && fieldStale(slots, field, view));
  // an Ideogram JSON caption is only read in Korean (node ko_view.js): translating it back would break the JSON
  const [read, setRead] = useState<{ of: string; ko: string } | null>(null);
  const reading = read && read.of === enValue ? read.ko : null;
  const toggle = async () => {
    if (!bil || !kk || !field || !slots || tbusy) return;
    if (view === 'en' && isCaption(enValue)) {
      if (reading !== null) { setRead(null); return; }
      setTerr(''); setTbusy(true);
      try { setRead({ of: enValue, ko: await koRead(enValue.trim()) }); } catch (e) { setTerr((e as Error).message); } finally { setTbusy(false); }
      return;
    }
    const next = view === 'ko' ? 'en' : 'ko'; setTerr('');
    try {
      if (fieldStale(slots, field, next)) { setTbusy(true); const o = { ...slots }; await whileTranslating(bil.id, field, next, async () => fieldFill(o, field, next, translateLlm(), { protect: await protectWords() })); bil.set(next === 'ko' ? kk.ko : field, String(o[next === 'ko' ? kk.ko : field])); bil.set(kk.newest, ''); }
      bil.set(kk.view, next);
    } catch (e) { setTerr((e as Error).message); } finally { setTbusy(false); }
  };
  // the button sits left of the textarea's scrollbar, which only exists while the text overflows (node bilingual_ui.js place())
  const btn = useRef<HTMLButtonElement>(null);
  const place = () => {
    const ta = ref.current, b = btn.current; if (!ta || !b) return;
    const cs = getComputedStyle(ta); const border = parseFloat(cs.borderRightWidth) || 0;
    const scrollbar = Math.max(0, ta.offsetWidth - ta.clientWidth - border - (parseFloat(cs.borderLeftWidth) || 0));
    b.style.right = `${3 + border + scrollbar}px`;
  };
  useEffect(() => {
    const ta = ref.current; if (!ta || !bil) return;
    const ro = new ResizeObserver(place); ro.observe(ta);
    const wrap = ta.parentElement; ta.addEventListener('input', place); wrap?.addEventListener('mouseenter', place);
    return () => { ro.disconnect(); ta.removeEventListener('input', place); wrap?.removeEventListener('mouseenter', place); };
  }, [!!bil]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { place(); const r = requestAnimationFrame(place); return () => cancelAnimationFrame(r); });   // every paint (again next frame: the box takes its text one render later)
  const [names, setNames] = useState<string[]>([]);
  const [sug, setSug] = useState<{ list: string[]; at: number; idx: number } | null>(null);
  // The browser sizes the box itself (field-sizing); resetting style.height on every keystroke broke Korean composition.
  const native = typeof CSS !== 'undefined' && CSS.supports?.('field-sizing', 'content');
  useEffect(() => {
    const el = ref.current; if (!el || native) return;
    el.style.height = 'auto'; el.style.height = `${Math.min(AUTO_MAX_H, Math.max(el.scrollHeight, rows * 18))}px`;
  }, [value, rows, native]);
  useEffect(() => { let live = true; void import('../backend/assetlib').then((m) => m.mentionNames()).then((n) => { if (live) setNames(n); }); return () => { live = false; }; }, []);
  // typing @ opens the Asset Library names
  const look = (text: string, caret: number) => {
    const m = /(^|\s)@([\w\u3131-\uD79D]*)$/.exec(text.slice(0, caret));
    if (!m || !names.length) { setSug(null); return; }
    const q = m[2].toLowerCase(); const list = names.filter((n) => n.toLowerCase().startsWith(q) && n.toLowerCase() !== q).slice(0, 8);
    setSug(list.length ? { list, at: caret - m[2].length - 1, idx: 0 } : null);
  };
  const pick = (name: string) => {
    const el = ref.current; if (!el || !sug) return;
    const caret = el.selectionStart; const next = `${value.slice(0, sug.at)}@${name} ${value.slice(caret)}`;
    onChange(next); setSug(null);
    requestAnimationFrame(() => { const pos = sug.at + name.length + 2; el.setSelectionRange(pos, pos); el.focus(); });
  };
  return (
    <div className="mention-wrap">
      {bil && field && <button type="button" ref={btn} className={`bil-btn nodrag ${stale ? 'stale' : ''}`} disabled={tbusy} onClick={() => void toggle()} title={view === 'ko' ? 'Korean view - click for the English text the model gets' : 'English text the model gets - click for the Korean view'}>{tbusy ? '…' : view === 'ko' || reading !== null ? '한' : 'EN'}{stale && !tbusy ? ' ↻' : ''}</button>}
      {terr && <div className="bil-err">{terr}</div>}
      {reading !== null && <div className="ig-read nodrag nowheel">{reading}</div>}
      {bil && busyTo && <div className="bil-busy nodrag">{busyTo === 'ko' ? '⏳ 번역중 (한국어로)…' : '⏳ 번역중 (영어로)…'}</div>}
      <ImeTextarea ref={ref} className="nodrag nowheel" rows={rows} value={value} placeholder={placeholder} spellCheck={false}
        style={native ? ({ fieldSizing: 'content', minHeight: rows * 18, maxHeight: AUTO_MAX_H } as React.CSSProperties) : undefined}
        onChange={onChange} onLive={(v) => { const el = ref.current; if (el) look(v, el.selectionStart); }}
        onBlur={() => setTimeout(() => setSug(null), 150)}
        onKeyDown={(e) => {
          e.stopPropagation();
          if (!sug) return;
          if (e.key === 'ArrowDown') { e.preventDefault(); setSug({ ...sug, idx: (sug.idx + 1) % sug.list.length }); }
          else if (e.key === 'ArrowUp') { e.preventDefault(); setSug({ ...sug, idx: (sug.idx + sug.list.length - 1) % sug.list.length }); }
          else if (e.key === 'Enter' || e.key === 'Tab') { e.preventDefault(); pick(sug.list[sug.idx]); }
          else if (e.key === 'Escape') setSug(null);
        }} />
      {sug && <div className="mention-pop nodrag">{sug.list.map((n, i) => <button key={n} className={i === sug.idx ? 'on' : ''} onMouseDown={(e) => { e.preventDefault(); pick(n); }}>@{n}</button>)}</div>}
    </div>
  );
}

function SelectControl({ def, value, onChange, bil }: Props) {
  if (def.control.kind !== 'select') return null;
  const opts = useOptions(def.control.source, def.control.options);
  const list = opts.includes(String(value)) ? opts : [String(value), ...opts];
  useInstall((s) => s.missing);
  useRh((s) => s.down);
  const rh = useRhSide(bil?.id);
  const gone = useRhMissing(rh);
  // long lists (LoRAs, models) get a search field on top; short ones (aspect ratio ...) stay a plain list
  return <SearchSelect value={String(value)} need={(o) => gone(o) || (/.gguf$/i.test(o) && !list.some((x) => /.safetensors$/i.test(String(x))) ? '' : optionNeed(def.id, o, rh))} local={(o) => optionLocal(def.id, o, rh)} off={(o) => optionDown(def.id, o, rh)} options={list} labels={def.control.labels} onChange={onChange} searchAt={def.control.source ? 0 : 8} onPeek={def.control.source ? () => void refreshOptions() : undefined} />;
}

function TextInput({ value, onChange }: { value: string; onChange(v: string): void }) {
  const ime = useComposing(value, onChange);
  return <input className="nodrag" type="text" value={ime.value} onChange={ime.onChange} onCompositionStart={ime.onCompositionStart} onCompositionEnd={ime.onCompositionEnd} onKeyDown={(e) => e.stopPropagation()} />;
}

function TurboSwitch({ def, value, onChange }: { def: ParamDef; value: Primitive; onChange(v: boolean): void }) {
  const lora = useSettings((s) => s.models[def.turboFor ?? '']?.turboLora);
  const usable = !!lora && lora !== 'none';
  const on = !!value && usable;
  return <div className="switch-row" title={usable ? `Turbo LoRA: ${lora}` : 'Pick a Turbo LoRA in Settings → Image models to enable this switch.'}><button type="button" disabled={!usable} style={usable ? undefined : { opacity: 0.45, cursor: 'not-allowed' }} className={`switch nodrag ${on ? 'on' : ''}`} onClick={() => onChange(!value)} aria-pressed={on}><i /></button><span className="switch-note">{usable ? t(def.note ?? '') : 'no Turbo LoRA'}</span></div>;
}

export function ParamControl({ def, value, onChange, bil }: Props) {
  const c = def.control;
  const [draft, setDraft] = useState<string | null>(null);
  switch (c.kind) {
    case 'text':
      return c.multiline
        ? <AutoText value={String(value)} onChange={onChange} placeholder={c.placeholder} bil={bil} field={def.id} />
        : <TextInput value={String(value)} onChange={onChange} />;
    case 'number':
      return <input className="nodrag" type="number" value={draft ?? String(value)} min={c.min} max={c.max} step={c.step ?? 1}
        onChange={(e) => { setDraft(e.target.value); const n = parseFloat(e.target.value); if (!Number.isNaN(n)) onChange(n); }}
        onBlur={() => setDraft(null)} onKeyDown={(e) => e.stopPropagation()} />;
    case 'slider':
      return (
        <div className="slider nodrag">
          <input type="range" min={c.min} max={c.max} step={c.step ?? 1} value={Number(value)} onChange={(e) => onChange(parseFloat(e.target.value))} />
          <input className="slider-num" type="number" min={c.min} max={c.max} step={c.step ?? 1} value={Number(value)}
            onChange={(e) => { const n = parseFloat(e.target.value); if (!Number.isNaN(n)) onChange(n); }} onKeyDown={(e) => e.stopPropagation()} />
        </div>
      );
    case 'select': return <SelectControl def={def} value={value} onChange={onChange} bil={bil} />;
    case 'toggle':
      if (def.turboFor) return <TurboSwitch def={def} value={value} onChange={onChange} />;
      return <div className="switch-row"><button type="button" className={`switch nodrag ${value ? 'on' : ''}`} onClick={() => onChange(!value)} aria-pressed={!!value}><i /></button>{def.note && <span className="switch-note">{t(def.note)}</span>}</div>;
    case 'seed': {
      const n = Number(value);
      return (
        <div className="seed nodrag">
          <input type="number" value={n < 0 ? '' : n} placeholder="random" onChange={(e) => onChange(e.target.value === '' ? -1 : Math.max(0, parseInt(e.target.value, 10) || 0))} onKeyDown={(e) => e.stopPropagation()} />
          <button type="button" title="Random" className={n < 0 ? 'on' : ''} onClick={() => onChange(n < 0 ? Math.floor(Math.random() * 1e9) : -1)}>⚄</button>
        </div>
      );
    }
    default: return null;
  }
}

export function Field({ def, value, onChange, bil }: Props) {
  const wide = def.control.kind === 'text' && def.control.multiline;
  return (
    <label className={`field ${wide ? 'wide' : ''}`}>
      <span className="field-label">{t(def.label)}{def.help && <span className="help-dot" title={t(def.help)}>?</span>}</span>
      <ParamControl def={def} value={value} onChange={onChange} bil={bil} />
      {def.info && <small className="field-info">{t(def.info.text).replace('{n}', String(def.info.calc(value)))}</small>}
    </label>
  );
}
