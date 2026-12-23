// Two browser windows of the app must not share what they keep in the browser (the autosave, the running jobs, the run plans, the tabs).
// Every open window holds one numbered slot (a Web Lock, released by the browser when the window closes or crashes); slot 0 uses the plain keys.
// A window opened later takes the lowest free slot, so it finds what the window that had that slot left behind.
const SLOT_KEY = 'canvers.window';
const MAX = 20;
let slot = 0;

/** the storage key of this window */
export const winKey = (base: string): string => (slot ? `${base}.w${slot}` : base);

const hold = (n: number): Promise<boolean> => new Promise((resolve) => {
  navigator.locks.request(`canvers.window.${n}`, { ifAvailable: true }, (lock) => {
    resolve(!!lock);
    return lock ? new Promise<void>(() => undefined) : undefined;   // held until the window is gone
  }).catch(() => resolve(false));
});

/** Runs once, before any store is made (main.tsx). Without Web Locks (a plain http address) every window keeps using the plain keys. */
export async function claimWindow(): Promise<void> {
  if (typeof navigator === 'undefined' || !navigator.locks) return;
  let own = NaN;
  try { const v = sessionStorage.getItem(SLOT_KEY); if (v !== null) own = Number(v); } catch { /* ignore */ }
  // a refresh takes its own slot back; the page that is going away may hold it for a moment
  let got = -1;
  if (Number.isInteger(own) && own >= 0) for (let i = 0; i < 6 && got < 0; i++) { if (await hold(own)) got = own; else await new Promise((r) => setTimeout(r, 80)); }
  // a copied tab (its original still holds the slot) starts as a new window
  if (got < 0 && Number.isInteger(own)) { try { sessionStorage.removeItem('canvers.session'); } catch { /* ignore */ } }
  for (let n = 0; n < MAX && got < 0; n++) if (await hold(n)) got = n;
  slot = Math.max(0, got);
  try { sessionStorage.setItem(SLOT_KEY, String(slot)); } catch { /* ignore */ }
}
