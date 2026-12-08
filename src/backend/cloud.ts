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

if (typeof window !== 'undefined') {
  void loadCloudMode();
  window.addEventListener('focus', () => { void loadCloudMode(); });
}
