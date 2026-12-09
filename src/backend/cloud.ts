// Which backend the server uses: your own ComfyUI or the cloud (RunningHub). Stored on the server (/aos/cloud/mode, own file backend_canvers; the
// API keys are shared with AI One Studio Web) and only ever changed by the button in Settings — never by itself: cloud work can cost money / points.
// In cloud mode the server answers the ComfyUI routes itself (server-lib/cloud): prompt AI, translation and images work; video / music not yet (cloudLimits.ts).
import { create } from 'zustand';
import { getJson, postJson } from './http';

export const useCloud = create<{ cloud: boolean }>(() => ({ cloud: false }));
export const isCloud = () => useCloud.getState().cloud;

export async function loadCloudMode(): Promise<void> {
  try { useCloud.setState({ cloud: (await getJson<{ mode?: string }>('/aos/cloud/mode')).mode === 'cloud' }); } catch { /* a server without the route */ }
}

export async function setCloudMode(on: boolean): Promise<void> {
  const d = await postJson<{ ok: boolean; mode?: string; error?: string }>('/aos/cloud/mode', { mode: on ? 'cloud' : 'local' });
  if (!d.ok) throw new Error(d.error || 'could not switch');
  useCloud.setState({ cloud: d.mode === 'cloud' });
}

/**
 * The model settings of the local backend and of RunningHub are remembered apart: picking a RunningHub model never overwrites the local one.
 * Whenever the backend really changes, the current values are kept under the old mode and the other mode's are put back (none yet: kept as they are).
 */
const MEM = 'canvers.models.mem.v1';
let seenMode: 'local' | 'rh' | null = null;
useCloud.subscribe((s) => {
  const mode = s.cloud ? 'rh' : 'local';
  try {
    const mem = JSON.parse(localStorage.getItem(MEM) ?? '{}') as { last?: string; local?: unknown; rh?: unknown };
    const was = (seenMode ?? mem.last) as 'local' | 'rh' | undefined;
    seenMode = mode;
    if (was === mode) return;
    if (!was) { localStorage.setItem(MEM, JSON.stringify({ ...mem, last: mode })); return; }
    void import('../store/settings').then(({ useSettings }) => {
      const st = useSettings.getState();
      const next = { ...mem, last: mode, [was]: { models: st.models, video: st.video, music: st.music } } as Record<string, any>;
      localStorage.setItem(MEM, JSON.stringify(next));
      const back = mem[mode] as { models?: typeof st.models; video?: typeof st.video; music?: typeof st.music } | undefined;
      if (back) {
        for (const [fam, c] of Object.entries(back.models ?? {})) st.setModel(fam, c);
        for (const [k, v] of Object.entries(back.video ?? {})) st.setVideo(k, v);
        for (const [k, v] of Object.entries(back.music ?? {})) st.setMusic(k, v);
      }
    });
  } catch { /* storage not available */ }
});

if (typeof window !== 'undefined') {
  void loadCloudMode();
  window.addEventListener('focus', () => { void loadCloudMode(); });
}
