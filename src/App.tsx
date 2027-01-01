import { useEffect, useState } from 'react';
import { pointsLine, useRhAccountType, useRhPoints } from './ui/points';
import { openKeyBox, RhKeyBox, useKeyWarning } from './ui/rhKey';
import { useRh } from './backend/rh';
import { tidyCanvas } from './backend/liveCanvas';
import { useReactFlow, useViewport } from '@xyflow/react';
import { useGraph, restoreAutosave, hasUnsavedAutosave, startAutosave, writeAutosave, type PanelId } from './store/graph';
import { Flow } from './canvas/Flow';
import { NodeMenu } from './canvas/NodeMenu';
import { Viewer } from './canvas/Viewer';
import { Painter } from './canvas/Painter';
import { BoxEditor } from './canvas/BoxEditor';
import { MelodyEditor } from './canvas/MelodyEditor';
import { AssetPicker, FacePicker } from './canvas/Pickers';
import { NodesPanel } from './panels/NodesPanel';
import { DecksPanel } from './panels/DecksPanel';
import { AssetsPanel } from './panels/AssetsPanel';
import { SettingsPanel } from './panels/SettingsPanel';
import { StatusPanel } from './panels/StatusPanel';
import { SimpleView } from './simple/SimpleView';
import { DirectorView } from './director/DirectorView';
import { startPairSync } from './director/pairing';
import { ProjectsPanel } from './panels/ProjectsPanel';
import { closeTab, newProjectFlow, renameProject, saveAll, startWorkspaceSync, switchTab, useWorkspace } from './store/workspace';
import { useDirector } from './store/director';
import { addImports, resumeInflight, runAll, stopAll, useRunCount } from './engine/actions';
import { clearInflight, readInflight, readPlans } from './backend/comfy';
import { cancelRh, isRhId } from './backend/rh';
import { loadTurboFromStudio } from './backend/turboMemory';
import { loadIdeogramTurboSteps } from './backend/ideogram46';
import { t as tr } from './i18n';
import { SystemMonitor } from './ui/SystemMonitor';
import { FreeMemory } from './ui/FreeMemory';
import { LlmNotice } from './ui/LlmNotice';
import { IdleLine } from './ui/IdleLine';
import { systemStats } from './backend/comfy';
import { useCloud } from './backend/cloud';
import { loadServerSettings } from './backend/llm';
import { loadTranslateConfig } from './backend/translate';
import { basaltKnown } from './backend/basalt';
import { useT } from './i18n';
import { askConfirm, notify, DialogHost } from './ui/dialog';
import { queueCounts, restartComfy } from './backend/server';
import { RefineHost } from './ui/refine';
import { ColorPopupHost } from './ui/ColorPopup';
import { LightboxHost } from './ui/Lightbox';
import { AssetRegisterHost } from './ui/RegisterAsset';
import { LibraryPanel } from './panels/LibraryPanel';
import { LivePanel } from './panels/LivePanel';
import { useSettings } from './store/settings';
import { loadStudio, serializeHost, syncLinks, wireHostStore } from './host';
import { setHostSerializer } from './store/graph';

const Icon = ({ d }: { d: string }) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
const ICONS = {
  nodes: 'M4 6h6v6H4zM14 12h6v6h-6zM10 9h4v6',
  assets: 'M4 5h16v14H4zM4 15l5-5 4 4 3-3 4 4M9 9.5h.01',
  status: 'M4 13l4 4L20 6',
  live: 'M4 5h16v10H9l-5 4zM8 9h8M8 12h5',
  canvases: 'M4 4h16v16H4zM4 9h16M9 9v11',
  director: 'M4 5h16v11H9l-5 4zM8 9h8M8 12h5',
  library: 'M5 4h4v16H5zM11 4h4v16h-4zM17.5 5l3.2 1-3.6 14-3.2-1z',
  settings: 'M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z',
};

function TopBar() {
  const T = useT();
  const dirty = useGraph((s) => s.dirty);
  const mode = useGraph((s) => s.mode);
  const setMode = useGraph((s) => s.setMode);
  const project = useWorkspace((s) => s.manifest);
  const tabs = useWorkspace((s) => s.tabs);
  const activeId = useWorkspace((s) => s.activeId);
  // a tab's name is edited right in the tab (double-click): Enter keeps it, Esc leaves it as it was
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [editingFrom, setEditingFrom] = useState<'tab' | 'sub'>('tab');
  const startEdit = async (id: string, name: string, from: 'tab' | 'sub' = 'tab') => { if (id !== useWorkspace.getState().activeId && !(await switchTab(id))) return; setDraft(name); setEditingFrom(from); setEditing(id); };
  const onEditKey = (e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === 'Enter') e.currentTarget.blur(); else if (e.key === 'Escape') { setDraft(''); setEditing(null); } };
  const commitEdit = () => { const v = draft.trim(); setEditing(null); if (v) void renameProject(v); };
  // a filled dot = that tab has something in it
  const hasDirector = useDirector((s) => !!s.project);
  const hasCanvas = useGraph((s) => s.nodes.length > 0);
  const hasSimple = useGraph((s) => s.composerRuns.length > 0);
  const dDirty = useDirector((s) => s.dirty);
  const unsaved = dirty || dDirty;
  const [up, setUp] = useState<boolean | null>(null);
  const [restarting, setRestarting] = useState(false);
  const cloud = useCloud((s) => s.cloud);
  const rhDefault = useRh((s) => s.def === 'rh');
  const points = useRhPoints(cloud || rhDefault);
  const left = pointsLine(points, useRhAccountType());
  const keyWarn = useKeyWarning();
  const rhLine = keyWarn ? <button type="button" className="rhwarn" onClick={openKeyBox}>{keyWarn}</button> : null;
  const restart = async () => {
    if (restarting) return;
    let q = { running: 0, pending: 0 }; try { q = await queueCounts(); } catch { /* server may be stuck: still allow a restart */ }
    const h = new Date().getHours();
    const lines = [T('Restart ComfyUI?'), '', `${T('Running / waiting jobs')}: ${q.running} / ${q.pending}${q.running + q.pending ? ' — ' + T('they will be stopped') : ''}`, T('It takes about a minute. Save unsaved ComfyUI workflows first.')];
    if (h >= 2 && h < 8) lines.push(T('Between 02:00 and 08:00 long batch jobs may be running.'));
    if (!(await askConfirm(lines.join('\n')))) return;
    setRestarting(true); setUp(false);
    try { await restartComfy(); setUp(true); } catch (e) { await notify((e as Error).message); } finally { setRestarting(false); }
  };
  useEffect(() => {
    if (cloud) return;   // no local server to watch
    const ping = () => systemStats().then(() => setUp(true), () => setUp(false));
    void ping(); const i = setInterval(ping, 10000); return () => clearInterval(i);
  }, [cloud]);
  return (
    <>
      <RhKeyBox />
      <div className="topbar">
        <div className="brand"><img src="/logo.svg" alt="" /><b>AI ONE Studio</b><em>Canvers</em></div>
        <div className="ptabs" role="tablist">
          {tabs.map((t) => (
            <div key={t.id} role="tab" aria-selected={t.id === activeId} className={`ptab${t.id === activeId ? ' active' : ''}`} title={`${t.name || T('New project')} — ${T('Double-click to rename')}`} onClick={() => void switchTab(t.id)} onDoubleClick={() => void startEdit(t.id, t.name)} onAuxClick={(e) => { if (e.button === 1) void closeTab(t.id); }}>
              {editing === t.id && editingFrom === 'tab'
                ? <input className="ptab-edit" autoFocus value={draft} placeholder={T('Project name')} onChange={(e) => setDraft(e.target.value)} onClick={(e) => e.stopPropagation()} onDoubleClick={(e) => e.stopPropagation()} onBlur={commitEdit} onKeyDown={onEditKey} onFocus={(e) => e.currentTarget.select()} />
                : <span className="ptab-name">{t.name || T('New project')}</span>}
              {t.id === activeId && unsaved && <i className="ptab-dirty" title={T('Not saved')} />}
              <button className="ptab-x" title={T('Close')} onClick={(e) => { e.stopPropagation(); void closeTab(t.id); }}>✕</button>
            </div>
          ))}
          <button className="ptab-add" title={T('New project')} onClick={() => void newProjectFlow()}>＋</button>
        </div>
        <div className="topbar-right">{cloud ? rhLine ?? <span className="engine-dot on" title={T('Cloud backend: images, prompt AI and translation')}><i />☁ RunningHub{left}</span> : <>{rhDefault && (rhLine ?? <span className="engine-dot on"><i />☁ RunningHub{left}</span>)}<SystemMonitor /><FreeMemory up={!!up && !restarting} /><span className={`engine-dot ${up ? 'on' : ''}`} title="ComfyUI + STUDIO_ONE"><i />{restarting ? T('Restarting…') : 'ComfyUI'}</span><button className={`restart-btn${restarting ? ' spin' : ''}`} disabled={restarting} onClick={() => void restart()} title={T('Restart ComfyUI')}>↻</button></>}</div>
      </div>
      <div className="subbar">
        <div className="left">
          <span className="project-btn" title={T('Double-click to rename')} onDoubleClick={() => void startEdit(activeId, project?.name ?? '', 'sub')}>📁 {editing === activeId && editingFrom === 'sub'
            ? <input className="ptab-edit" autoFocus value={draft} placeholder={T('Project name')} onChange={(e) => setDraft(e.target.value)} onBlur={commitEdit} onKeyDown={onEditKey} onFocus={(e) => e.currentTarget.select()} />
            : <b>{project?.name ?? T('New project')}</b>}</span>
          <button className={`save-state ${unsaved ? 'dirty' : 'clean'}`} title={unsaved ? `${T('Not saved')} — ${T('Click to save')} (Ctrl+S)` : T('Saved')} onClick={() => { if (unsaved) void saveAll(); }}>{unsaved ? '●' : '✓'}<span className="save-txt"> {unsaved ? T('Not saved') : T('Saved')}</span></button>
        </div>
        <div className="mode-toggle">
          {([['director', 'Director', hasDirector], ['canvas', 'Canvas', hasCanvas], ['simple', 'Simple', hasSimple]] as const).map(([id, label, has]) => (
            <button key={id} className={mode === id ? 'active' : ''} onClick={() => setMode(id)} title={has ? T('Has content') : T('Empty')}><i className={`tab-dot${has ? ' on' : ''}`} aria-hidden />{T(label)}</button>
          ))}
        </div>
        <div className="right" />
      </div>
    </>
  );
}

function Rail() {
  const T = useT();
  const cloud = useCloud((s) => s.cloud);
  const mode = useGraph((s) => s.mode);
  const panel = useGraph((s) => s.panel);
  const setPanel = useGraph((s) => s.setPanel);
  const items: [Exclude<PanelId, null>, string, string][] = [['projects', 'Projects', ICONS.canvases], ['live', 'Live Canvas', ICONS.live], ['decks', 'Decks', ICONS.nodes], ['nodes', 'Nodes', ICONS.nodes], ['assets', 'Gallery', ICONS.assets], ['library', 'Asset', ICONS.library], ['models', 'Models', ICONS.status], ['settings', 'Settings', ICONS.settings]];
  // decks / nodes only make sense on the canvas, so the simple mode hides them
  const visible = mode === 'canvas' ? items : items.filter(([id]) => id !== 'decks' && id !== 'nodes' && id !== 'live');
  return (
    <div className="rail">
      {visible.map(([id, label, d]) => (
        <button key={id} className={panel === id ? 'active' : ''} title={T(label)} onClick={() => setPanel(panel === id ? null : id)}><Icon d={d} /><span>{T(label).split(' ').map((w, i) => <span key={i}>{i > 0 && <br />}{w}</span>)}</span></button>
      ))}
    </div>
  );
}

function Toolbar({ tool, setTool, onAdd }: { tool: 'select' | 'hand'; setTool(t: 'select' | 'hand'): void; onAdd(): void }) {
  const T = useT();
  const { zoomIn, zoomOut, fitView } = useReactFlow();
  const { zoom } = useViewport();
  const running = useGraph((s) => Object.values(s.runtime).some((r) => r.status === 'running'));
  const count = useRunCount();
  return (
    <div className="toolbar">
      <button className={tool === 'select' ? 'active' : ''} title="Select (V)" onClick={() => setTool('select')}>◰</button>
      <button className={tool === 'hand' ? 'active' : ''} title="Hand (H)" onClick={() => setTool('hand')}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-5.9-2.4L3.4 16a2 2 0 0 1 3.2-2.4L8 15"/></svg></button>
      <button title={`${T('Add node')} (Tab)`} onClick={onAdd}>＋</button>
      <i className="sep" />
      <button title={`${T('Undo')} (Ctrl+Z)`} onClick={() => useGraph.getState().undo()}>↶</button>
      <button title={`${T('Redo')} (Ctrl+Shift+Z)`} onClick={() => useGraph.getState().redo()}>↷</button>
      <i className="sep" />
      <button onClick={() => zoomOut()}>−</button><span className="zoom">{Math.round(zoom * 100)}%</span><button onClick={() => zoomIn()}>＋</button>
      <button title={T('Zoom to fit')} onClick={() => fitView({ padding: 0.2, duration: 200 })}>⛶</button>
      <button className="tidy" title={T('Tidy up the cards so none overlap (the selected cards, or all of them)')} onClick={() => { const g = useGraph.getState(); tidyCanvas(g.selected.length > 1 ? g.selected : undefined); }}>▦ {T('Tidy up')}</button>
      <i className="sep" />
      {running ? <button className="stop-all" onClick={stopAll}>■ {T('Stop')}</button> : <button className="run-all" onClick={() => void runAll()}>▶ {T('Run all')}</button>}
      {count.total > 0 && <span className="run-count" title={T('Finished cards / cards to run')}>{count.done} / {count.total}{count.failed > 0 && <em> · {T('failed')} {count.failed}</em>}</span>}
    </div>
  );
}

function SelectionBar() {
  const T = useT();
  const sel = useGraph((s) => s.selected);
  const nodes = useGraph((s) => s.nodes);
  if (!sel.length) return null;
  const one = nodes.find((n) => n.id === sel[0]);
  const locked = !!one?.locked;
  return (
    <div className="selbar">
      <button onClick={() => useGraph.getState().duplicateNodes(sel)}>{T('Duplicate')}</button>
      {one?.members ? <button onClick={() => useGraph.getState().ungroup(one.id)}>{T('Ungroup')}</button> : sel.length > 0 && <button onClick={() => useGraph.getState().group(sel)}>{T('Group')}</button>}
      <button onClick={() => useGraph.getState().setLocked(sel, !locked)}>{locked ? T('Unlock') : T('Lock')}</button>
      {sel.length === 1 && one && one.results.length > 0 && <button onClick={() => useGraph.getState().clearResults(one.id)}>{T('Clear results')}</button>}
      <button className="danger" onClick={() => useGraph.getState().removeNodes(sel)}>{T('Delete')}</button>
    </div>
  );
}

// opening the app in a fresh tab/window starts on a new canvas; a refresh of the same tab keeps the canvas
let booted = false;
const sameSession = (() => { try { const v = sessionStorage.getItem('canvers.session') === '1'; sessionStorage.setItem('canvers.session', '1'); return v; } catch { return false; } })();

/** the canvas is not coming back: RunningHub tasks it started would run to the end and be charged */
async function offerRhCancel(): Promise<void> {
  const ids = [...Object.values(readInflight()), ...Object.values(readPlans())].map((x) => String(x.promptId ?? '')).filter((id) => isRhId(id) && id.length > 3);
  if (ids.length && await askConfirm(tr('There are RunningHub tasks left. They are charged if they run to the end. Cancel them?'))) await Promise.all([...new Set(ids)].map(cancelRh));
}

export function App() {
  const mode = useGraph((s) => s.mode);
  const panel = useGraph((s) => s.panel);
  const [tool, setTool] = useState<'select' | 'hand'>('select');
  const [menu, setMenu] = useState<{ x: number; y: number; flow: { x: number; y: number }; pending?: import('./canvas/NodeMenu').Pending } | null>(null);
  const { screenToFlowPosition } = useReactFlow();
  const T = useT();
  const [panelW, setPanelW] = useState(() => { try { return Math.min(720, Math.max(260, Number(localStorage.getItem('canvers_panel_w')) || 340)); } catch { return 340; } });
  const startResize = (e: React.PointerEvent) => {
    e.preventDefault();
    const x0 = e.clientX, w0 = panelW; let w = w0;
    const move = (ev: PointerEvent) => { w = Math.min(720, Math.max(260, w0 + ev.clientX - x0)); setPanelW(w); };
    const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); document.body.classList.remove('resizing'); try { localStorage.setItem('canvers_panel_w', String(w)); } catch { /* ignore */ } };
    document.body.classList.add('resizing'); window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
  };

  useEffect(() => { startPairSync(); startWorkspaceSync(); }, []);   // a Director project and its canvas keep the clip prompts equal while both are open

  useEffect(() => {
    setHostSerializer(serializeHost); wireHostStore();
    // ONE STUDIO panels need their extensions loaded before a saved canvas that uses them is restored
    void (useSettings.getState().hostPanels ? loadStudio().catch(() => undefined) : Promise.resolve()).finally(async () => {
      if (booted) return; booted = true;   // effects can run twice in dev: start up only once
      await loadTurboFromStudio();          // the last 7+1 LoRA picks (kept on the server) before any card is restored
      void loadIdeogramTurboSteps();
      // a refresh (same tab) keeps the canvas; opening the app fresh starts on a new one - unsaved work is offered back first
      let restored = sameSession && restoreAutosave();
      if (!sameSession && hasUnsavedAutosave() && await askConfirm(tr('There is an unsaved canvas from last time. Restore it?'))) restored = restoreAutosave();
      if (!restored) { await offerRhCancel(); clearInflight(); }
      startAutosave(); syncLinks();
      if (restored) void resumeInflight();
    });
    void loadServerSettings(); void loadTranslateConfig();
    basaltKnown();
    const t = setInterval(() => { const g = useGraph.getState(); if (g.nodes.some((n) => n.defId.startsWith('host:'))) { writeAutosave(); } }, 4000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      const g = useGraph.getState();
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); void saveAll(); return; }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'o') { e.preventDefault(); g.setPanel('projects'); return; }
      if (typing || g.mode !== 'canvas') return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? g.redo() : g.undo(); return; }
      const copied = () => { void navigator.clipboard?.writeText('canvers-cards').catch(() => undefined); };   // the system clipboard says "cards", so an older copied text does not win
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c' && !window.getSelection()?.toString()) { if (g.selected.length && g.copyNodes(g.selected)) { e.preventDefault(); copied(); } return; }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'x' && !window.getSelection()?.toString()) { if (g.selected.length && g.copyNodes(g.selected)) { e.preventDefault(); copied(); g.removeNodes(g.selected); } return; }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'v') { pasteSeen = false; setTimeout(() => { if (!pasteSeen && useGraph.getState().mode === 'canvas') useGraph.getState().pasteNodes(); }, 150); return; }   // a real paste event follows at once; without one (no clipboard access) the copied cards are pasted anyway
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') { e.preventDefault(); if (g.selected.length) g.duplicateNodes(g.selected); return; }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'g') { e.preventDefault(); if (g.selected.length) g.group(g.selected); return; }
      if (e.key === 'Tab') { e.preventDefault(); const p = { x: window.innerWidth / 2 - 130, y: window.innerHeight / 3 }; setMenu({ ...p, flow: screenToFlowPosition({ x: window.innerWidth / 2, y: window.innerHeight / 2 }) }); }
      if (e.key === 'v') setTool('select');
      if (e.key === 'h') setTool('hand');
    };
    let pasteSeen = false;
    const onPaste = (e: ClipboardEvent) => {
      pasteSeen = true;
      const files = [...(e.clipboardData?.files ?? [])].filter((f) => f.type.startsWith('image/'));
      const tag = (e.target as HTMLElement).tagName; const typing = tag === 'TEXTAREA' || tag === 'INPUT' || (e.target as HTMLElement).isContentEditable;
      if (files.length && useGraph.getState().mode === 'canvas' && !typing) {
        void addImports(files, screenToFlowPosition({ x: window.innerWidth / 2, y: window.innerHeight / 2 }));
      } else if (!files.length && !typing && useGraph.getState().mode === 'canvas' && ['', 'canvers-cards'].includes(e.clipboardData?.getData('text/plain')?.trim() ?? '')) {
        if (useGraph.getState().pasteNodes()) e.preventDefault();   // cards copied in any project tab
      }
    };
    window.addEventListener('keydown', onKey); window.addEventListener('paste', onPaste);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('paste', onPaste); };
  }, [screenToFlowPosition]);

  return (
    <div className="app">
      <DialogHost />
      <RefineHost />
      <ColorPopupHost />
      <LightboxHost />
      <AssetRegisterHost />
      <TopBar />
      <div className="body">
        <Rail />
        {panel && (mode === 'canvas' || panel === 'projects' || panel === 'assets' || panel === 'library' || panel === 'settings' || panel === 'models') ? (
          <aside className="panel" style={{ width: panelW }}>
            <header><b>{T(({ projects: 'Projects', director: 'Director projects', canvases: 'Canvases', decks: 'Decks', nodes: 'Nodes', assets: 'Gallery', settings: 'Settings', models: 'Models', library: 'Asset', live: 'Live Canvas' } as const)[panel!])}</b><button onClick={() => useGraph.getState().setPanel(null)}>✕</button></header>
            {panel === 'projects' && <ProjectsPanel />}
            {panel === 'decks' && <DecksPanel />}
            {panel === 'nodes' && <NodesPanel />}
            {panel === 'assets' && <AssetsPanel />}
            {panel === 'library' && <LibraryPanel />}
            {panel === 'live' && <LivePanel />}
            {panel === 'settings' && <SettingsPanel />}
            {panel === 'models' && <StatusPanel />}
            <div className="panel-resize" title={T('Drag to resize')} onPointerDown={startResize} onDoubleClick={() => { setPanelW(340); try { localStorage.setItem('canvers_panel_w', '340'); } catch { /* ignore */ } }} />
          </aside>
        ) : null}
        <main className="stage">
          {mode === 'canvas' ? (
            <>
              <Flow tool={tool} onMenu={setMenu} />
              <Toolbar tool={tool} setTool={setTool} onAdd={() => setMenu({ x: window.innerWidth / 2 - 130, y: window.innerHeight / 3, flow: screenToFlowPosition({ x: window.innerWidth / 2, y: window.innerHeight / 2 }) })} />
              <SelectionBar />
            </>
          ) : mode === 'director' ? <DirectorView /> : <SimpleView />}
          <LlmNotice mode={mode} />
        </main>
      </div>
      {menu && <NodeMenu at={menu} flow={menu.flow} pending={menu.pending} onClose={() => setMenu(null)} />}
      <Viewer />
      <Painter />
      <BoxEditor />
      <MelodyEditor />
      <AssetPicker />
      <FacePicker />
      <IdleLine />
    </div>
  );
}
