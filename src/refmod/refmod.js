// Ported from ComfyUI-TJ_NODE_STUDIO_ONE v1.71.0 (GPL-3.0): web/minimax/refmod.js (library half). Same logic and wording; only imports and the server address differ.
import { url as U } from "../backend/http";
const fetch = (p, o) => window.fetch(typeof p === "string" ? U(p) : p, o);   // honours the server address setting
export const REFMOD_REPO = "https://github.com/Luisacaotica/ComfyUI-MiniMaxH3Mod";
// ── mod list (pack route), cached for a few seconds ──────────────────────────────────────────────
let cache = { at: 0, data: null };
/** { installed, mods: [{name, kind, tokens, shape, concept, description, path}] } */
export async function listRefMods(force = false) {
  if (!force && cache.data && Date.now() - cache.at < 3000) return cache.data;
  let data = { installed: false, mods: [] };
  try {
    const r = await fetch("/refmods/library");
    if (r.ok) { const mods = await r.json(); if (Array.isArray(mods)) data = { installed: true, mods }; }
  } catch { /* server down: shown as not installed */ }
  cache = { at: Date.now(), data };
  return data;
}

export async function deleteRefMod(path) {
  const r = await fetch("/tj_studio_one/refmods/delete", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ path }) });
  return r.json();
}

export const tokensOf = (mods, rm) => (rm?.slots || []).reduce((sum, s) => {
  const m = mods.find(x => x.name === s.name);
  return sum + (m && s.strength > 0 ? (m.tokens || 0) * s.copies : 0);
}, 0);

// ── previews saved at registration (thumbnails for images / videos, a playable clip for audio) ──
const baseName = (n) => String(n || "").replace(/_(visual|audio)$/, "");
let pvCache = { at: 0, data: {} };
export async function listPreviews(force = false) {
  if (!force && Date.now() - pvCache.at < 3000) return pvCache.data;
  let data = {};
  try { const r = await fetch("/tj_studio_one/refmods/previews"); if (r.ok) data = await r.json(); } catch { /* none */ }
  pvCache = { at: Date.now(), data };
  return data;
}
/** [{kind, label, file, url}] for a mod ([] when it was made elsewhere and has no saved preview) */
export function previewsOf(all, mod) {
  const key = all[mod.name] ? mod.name : all[baseName(mod.name)] ? baseName(mod.name) : null;
  if (!key) return [];
  return all[key].map(i => ({ ...i, url: U(`/tj_studio_one/refmods/preview_file?name=${encodeURIComponent(key)}&file=${encodeURIComponent(i.file)}`) }));
}
/** items: [{kind, label, ext, blob}] — saved next to the mod so the Mods tab can show what it is made of */
export async function savePreviews(name, items) {
  const meta = [];
  for (let i = 0; i < items.length; i++) {
    const it = items[i], file = `${i}_${it.kind}.${it.ext}`;
    const r = await fetch(`/tj_studio_one/refmods/preview_file?name=${encodeURIComponent(name)}&file=${encodeURIComponent(file)}${i === 0 ? "&reset=1" : ""}`, { method: "POST", body: it.blob });
    if (!r.ok) continue;
    meta.push({ kind: it.kind, label: it.label, file });
  }
  await fetch("/tj_studio_one/refmods/preview_meta", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, items: meta }) });
  pvCache.at = 0;
}

/** Copies a RefMod file made elsewhere into models/refmods. Returns {ok, exists?, error?} */
export async function importRefMod(file, overwrite = false) {
  const r = await fetch(`/tj_studio_one/refmods/import?name=${encodeURIComponent(file.name)}${overwrite ? "&overwrite=1" : ""}`, { method: "POST", body: file });
  return r.json();
}
