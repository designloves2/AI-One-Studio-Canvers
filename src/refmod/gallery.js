// "Pick from a gallery" (pick only, nothing is added to the library): the pick mode of ComfyUI-TJ_NODE_STUDIO_ONE v1.72.0
// web/shared/reflib_gallery_import.js + the tab list of ui_image_gallery_picker.js (GPL-3.0), with Canvers' hidden-media list.
import { C, el, btn, fieldStyle } from "./dom.js";
import { url as U } from "../backend/http";
import { useSensitive, mediaKey } from "../backend/sensitive";
import { setVideoStill } from "./video_still.js";

const fetch = (p, o) => window.fetch(typeof p === "string" ? U(p) : p, o);
const PAGE = 60;
const TOOLS = [
  { id: "input", label: "INPUT folder", api: "/tj_shared", input: true },
  { id: "output", label: "OUTPUT folder", api: "/tj_shared", output: true },
  { id: "krea2", label: "Krea2", api: "/krea2_one", subfolder: "one_krea2" },
  { id: "zimage", label: "Z-Image", api: "/z_image_turbo", subfolder: "one_z-image" },
  { id: "klein", label: "Flux2 Klein", api: "/flux_klein", subfolder: "one_flux2-klein" },
  { id: "qwen2511", label: "Qwen Image 2511", api: "/qwen2511_one", subfolder: "one_qwen2511" },
  { id: "qwen21", label: "Qwen Image 2.1", api: "/qwenimage21_one", subfolder: "one_qwen21" },
  { id: "sdxl", label: "SDXL", api: "/sdxl_one", subfolder: "one_sdxl" },
  { id: "anima", label: "Anima", api: "/anima_one", subfolder: "one_anima" },
  { id: "moss", label: "Moss Image", api: "/moss_one", subfolder: "one_moss" },
  { id: "minimaxh3", label: "H3 Image", api: "/minimax_h3_one", subfolder: "one_minimax_h3", route: "images" },
  { id: "minimaxh3f", label: "H3 Frames", api: "/minimax_h3_one", subfolder: "one_minimax_h3", route: "images", scope: "frames" },
  { id: "vertex", label: "Vertex Image", api: "/tj_vertex", subfolder: "vertex-image-one-tj", route: "images", fixed: true },
];
const TABS = [
  ...TOOLS.map(t => ({ ...t, kind: "image" })),
  { id: "inputvideo", label: "INPUT Video", kind: "video", sharedVideo: "input" },
  { id: "outputvideo", label: "OUTPUT Video", kind: "video", sharedVideo: "output" },
  { id: "h3video", label: "H3 Video", kind: "video" },
  { id: "music", label: "MusicMaker", kind: "audio" },
];

async function getJson(u) { const r = await fetch(u); if (!r.ok) throw new Error(String(r.status)); return r.json(); }
const clean = (v) => String(v || "").trim().replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");

/** The folder set in that tool's own Settings, else its default. */
async function toolFolder(t) {
  if (t.fixed) return t.subfolder;
  const cfg = await getJson(`${t.api}/config`).catch(() => ({}));
  const set = t.api === "/minimax_h3_one" ? (clean(cfg.img_save_subfolder) || clean(cfg.save_subfolder)) : clean(cfg.save_subfolder);
  return set || t.subfolder;
}

async function fetchPage(tab, offset, folder) {
  try {
    const sf = encodeURIComponent(folder || "");
    if (tab.kind === "image") {
      const u = tab.input ? `${tab.api}/input_gallery?offset=${offset}&limit=${PAGE}&subfolder=${sf}`
        : tab.output ? `${tab.api}/output_gallery?offset=${offset}&limit=${PAGE}&subfolder=${sf}`
        : `${tab.api}/${tab.route || "gallery"}?offset=${offset}&limit=${PAGE}&subfolder=${encodeURIComponent(await toolFolder(tab))}${tab.scope ? `&scope=${tab.scope}` : ""}`;
      const d = await getJson(u);
      const type = tab.input ? "input" : "output";
      return { rows: (d.images || []).map(r => ({ ...r, type })), total: d.total || 0 };
    }
    if (tab.sharedVideo) {
      const d = await getJson(`/tj_shared/${tab.sharedVideo}_gallery_video?offset=${offset}&limit=${PAGE}&subfolder=${sf}`);
      return { rows: (d.images || []).map(r => ({ ...r, type: tab.sharedVideo })), total: d.total || 0 };
    }
    if (tab.kind === "video") {
      const d = await getJson(`/minimax_h3_one/videos?offset=${offset}&limit=${PAGE}`);
      return { rows: (d.videos || []).map(r => ({ ...r, type: "output" })), total: d.total || (d.videos || []).length };
    }
    const music = clean((await getJson("/music_one/config").catch(() => ({}))).save_subfolder) || "one_music";
    const d = await getJson(`/music_one/playlist?offset=${offset}&limit=${PAGE}&sort=newest&subfolder=${encodeURIComponent(music)}`);
    return { rows: (d.tracks || []).map(r => ({ ...r, type: "output", subfolder: r.subfolder || music })), total: d.total || (d.tracks || []).length };
  } catch { return { rows: [], total: 0 }; }
}

const viewUrl = (r) => `/view?filename=${encodeURIComponent(r.filename)}&subfolder=${encodeURIComponent(r.subfolder || "")}&type=${r.type}`;
const rowKey = (r) => `${r.type}|${r.subfolder || ""}|${r.filename}`;

/** pick(rows): the selected files, each with kind / filename / title / url. */
export function openGalleryPick(pick) {
  let tab = TABS[0], folder = "", offset = 0, total = 0, loading = false;
  const picked = new Map();
  void useSensitive.getState().load();
  const hidden = (r) => { const s = useSensitive.getState(); return !s.revealAll && s.items.has(mediaKey(r.filename, r.subfolder || "")); };

  const ov = el("div", { style: { position: "fixed", inset: "0", background: "rgba(0,0,0,0.75)", zIndex: "100001", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Segoe UI',sans-serif" } });
  const box = el("div", { style: { background: C.bg1, border: `1px solid ${C.border}`, borderRadius: "10px", padding: "12px", width: "min(1056px, 96vw)", height: "min(840px, 92vh)", display: "flex", flexDirection: "column", gap: "10px", color: C.text } });
  const close = () => { closed = true; document.removeEventListener("keydown", onKey, true); ov.remove(); };
  const onKey = (e) => { if (e.key === "Escape") { e.stopPropagation(); close(); } };
  const top = el("div", { style: { display: "flex", alignItems: "center", gap: "8px", flexShrink: "0" } },
    el("div", { text: "🖼 Pick from a gallery", style: { fontSize: "14px", fontWeight: "700", flex: "1" } }),
    btn("✕", close, { background: "#c0392b", color: "#fff", border: "none" }));
  const tabBar = el("div", { style: { display: "flex", gap: "6px", flexWrap: "wrap", flexShrink: "0" } });
  const folderSel = el("select", { style: { ...fieldStyle, width: "auto", display: "none", flexShrink: "0" } });
  folderSel.addEventListener("change", () => { folder = folderSel.value; reset(); });
  const grid = el("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gridAutoRows: "min-content", gap: "8px", overflowY: "auto", flex: "1", minHeight: "0", alignContent: "start" } });
  const status = el("div", { style: { color: C.muted, fontSize: "11px", flexShrink: "0" } });
  let gen = 0, closed = false;   // Load All stops when the tab / folder changes or the window closes
  const moreBtn = btn("Load more", () => loadMore(), { flex: "1" });
  const allBtn = btn("Load All", async () => {
    const my = gen; allBtn.disabled = moreBtn.disabled = true; allBtn.textContent = "Loading…";
    while (!closed && my === gen && offset < total) { const at = offset; await loadMore(); if (offset === at) break; }
    if (my === gen) { allBtn.disabled = moreBtn.disabled = false; allBtn.textContent = "Load All"; }
  }, { flex: "1" });
  const moreRow = el("div", { style: { display: "none", gap: "8px", flexShrink: "0" } }, moreBtn, allBtn);
  const countLabel = el("span", { style: { color: C.muted, fontSize: "12px" } });
  const goBtn = btn("Use selected", () => { const rows = [...picked.values()].map(r => ({ ...r, url: viewUrl(r) })); close(); pick(rows); }, { background: C.lime, color: "#fff", border: "none", fontWeight: "700" });
  const bar = el("div", { style: { display: "flex", alignItems: "center", gap: "8px", flexShrink: "0", paddingTop: "8px", borderTop: `1px solid ${C.border}` } },
    countLabel, el("span", { style: { flex: "1" } }), btn("Clear", () => { picked.clear(); grid.querySelectorAll("[data-sel]").forEach(c => mark(c, false)); updateBar(); }), goBtn);

  const updateBar = () => { countLabel.textContent = picked.size ? `${picked.size} selected` : "Click cards to select"; goBtn.disabled = !picked.size; goBtn.style.opacity = picked.size ? "1" : "0.5"; };
  const mark = (cell, on) => { cell.style.borderColor = on ? C.lime : C.border; cell.style.boxShadow = on ? `0 0 0 1px ${C.lime}` : "none"; };

  function drawTabs() {
    tabBar.replaceChildren(...TABS.map(t => {
      const on = t.id === tab.id;
      return btn(t.label, () => { if (t.id !== tab.id) { tab = t; folder = ""; reset(); } }, { fontSize: "11px", padding: "5px 10px", borderRadius: "14px", background: on ? C.lime : C.bg2, color: on ? "#fff" : C.text, border: `1px solid ${on ? C.lime : C.border}` });
    }));
  }
  async function drawFolders() {
    const root = tab.sharedVideo || (tab.input ? "input" : tab.output ? "output" : "");
    if (!root) { folderSel.style.display = "none"; return; }
    folderSel.style.display = "block";
    folderSel.replaceChildren(el("option", { value: "", text: tab.label }));
    const add = (f, depth) => { folderSel.append(el("option", { value: f.path, text: `${"  ".repeat(depth)}${f.name}` })); (f.children || []).forEach(c => add(c, depth + 1)); };
    ((await getJson(`/tj_shared/gallery_folders?root=${root}`).catch(() => ({}))).folders || []).forEach(f => add(f, 0));
    folderSel.value = folder;
  }

  function cardFor(row) {
    const cell = el("div", { style: { position: "relative", borderRadius: "6px", overflow: "hidden", cursor: "pointer", border: `1px solid ${C.border}`, background: "#000" } });
    cell.dataset.sel = "1";
    const style = { width: "100%", aspectRatio: "1 / 1", objectFit: "contain", display: "block", filter: hidden(row) ? "blur(18px)" : "none" };
    if (row.kind === "image") {   // the server's cached thumbnail; the full picture is only the fallback
      const im = el("img", { loading: "lazy", style });
      im.onerror = () => { im.onerror = null; im.src = U(viewUrl(row)); };
      im.src = U(`/tj_shared/thumb?filename=${encodeURIComponent(row.filename)}&subfolder=${encodeURIComponent(row.subfolder || "")}&root=${row.type}&t=${row.mtime || ""}`);
      cell.append(im);
    }
    else if (row.kind === "video") {
      // a still of the whole frame; the clip itself is loaded only while the mouse is on the card
      const im = el("img", { style }); setVideoStill(im, row, U(viewUrl(row)));
      let v = null;
      cell.addEventListener("mouseenter", () => {
        if (v || hidden(row)) return;
        v = el("video", { src: U(viewUrl(row)), muted: true, loop: true, playsInline: true, style: { ...style, position: "absolute", left: "0", top: "0" } });
        im.after(v); v.play().catch(() => {});
      });
      cell.addEventListener("mouseleave", () => { if (v) { v.pause(); v.removeAttribute("src"); v.load(); v.remove(); v = null; } });
      cell.append(im);
    } else {
      const audio = el("audio", { preload: "none", controls: true, src: U(viewUrl(row)), style: { width: "100%" } });
      audio.addEventListener("click", e => e.stopPropagation());
      cell.append(el("div", { text: "♪", style: { aspectRatio: "2 / 1", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "34px", color: C.lime } }), audio);
    }
    const label = hidden(row) ? "Hidden" : row.title || row.filename;
    cell.append(el("div", { text: label, title: label, style: { padding: "2px 5px", fontSize: "10px", background: C.bg2, color: C.muted, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } }));
    mark(cell, picked.has(rowKey(row)));
    cell.addEventListener("click", () => {
      if (hidden(row)) { status.textContent = "Hidden — reveal it in the Gallery first."; return; }
      const k = rowKey(row);
      if (picked.has(k)) picked.delete(k); else picked.set(k, row);
      mark(cell, picked.has(k)); updateBar();
    });
    return cell;
  }

  function reset() { gen++; allBtn.disabled = moreBtn.disabled = false; allBtn.textContent = "Load All"; moreRow.style.display = "none"; offset = 0; total = 0; loading = false; grid.replaceChildren(); drawTabs(); drawFolders(); status.textContent = "Loading…"; loadMore(); }
  async function loadMore() {
    if (loading) return;
    loading = true;
    const t = tab, f = folder, at = offset, my = gen;
    const d = await fetchPage(t, at, f);
    if (my !== gen || closed) return;
    total = d.total;
    d.rows.forEach(r => grid.append(cardFor({ ...r, kind: t.kind })));
    offset += d.rows.length;
    status.textContent = d.rows.length || total ? `${offset} / ${total}` : "Nothing in this tab yet.";
    moreRow.style.display = offset < total ? "flex" : "none";
    loading = false;
  }

  box.append(top, tabBar, folderSel, grid, status, moreRow, bar);
  ov.append(box);
  for (const t of ["pointerdown", "mousedown", "wheel"]) ov.addEventListener(t, e => e.stopPropagation());
  ov.addEventListener("click", e => { if (e.target === ov) close(); });
  document.addEventListener("keydown", onKey, true);
  document.body.append(ov);
  updateBar();
  reset();
}
