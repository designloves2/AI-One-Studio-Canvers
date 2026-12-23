// The unsaved work of the project tabs in the background, kept in the browser's database so a refresh does not lose it (localStorage is too small for whole canvases).
import { winKey } from './windowSlot';

const STORE = 'tabs';
let db: Promise<IDBDatabase> | null = null;
const open = () => (db ??= new Promise<IDBDatabase>((resolve, reject) => {
  const r = indexedDB.open('canvers', 1);
  r.onupgradeneeded = () => { r.result.createObjectStore(STORE); };
  r.onsuccess = () => resolve(r.result); r.onerror = () => { db = null; reject(r.error); };
}));
async function run<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const d = await open();
  return new Promise<T>((resolve, reject) => { const r = fn(d.transaction(STORE, mode).objectStore(STORE)); r.onsuccess = () => resolve(r.result); r.onerror = () => reject(r.error); });
}
/** all tabs of this window in one record: it is small work and always complete */
export const saveTabSnaps = (v: Record<string, unknown>): Promise<unknown> => run('readwrite', (s) => s.put(JSON.parse(JSON.stringify(v)), winKey('snaps'))).catch(() => undefined);
export const loadTabSnaps = async (): Promise<Record<string, unknown>> => ((await run('readonly', (s) => s.get(winKey('snaps'))).catch(() => undefined)) as Record<string, unknown> | undefined) ?? {};
