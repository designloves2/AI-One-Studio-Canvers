// Ported from ComfyUI-TJ_NODE_STUDIO_ONE v1.71.0 web/shared/reflib_dom.js (GPL-3.0).
// reflib_dom.js — tiny DOM helpers for the asset library screens. Props go on as properties
// (value / selected / controls need that, not attributes); children are variadic.
export const C = { lime: "#7612DA", bg0: "#0b0b0b", bg1: "#111111", bg2: "#181818", bg3: "#222222", border: "#2a2a2a", borderH: "#3c3c3c", text: "#dedede", muted: "#8a8a8a", dim: "#2e2e2e", warn: "#ffb347", err: "#ff6767", ok: "#5fd38d" };
export const FPS = 24;

export function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const k in props) {
    if (k === "style") Object.assign(e.style, props.style);
    else if (k === "text") e.textContent = props.text;
    else e[k] = props[k];
  }
  kids.flat().forEach(c => c != null && e.append(c));
  return e;
}

export function btn(text, onClick, extra = {}) {
  const b = el("button", { type: "button", text, style: {
    cursor: "pointer", fontFamily: "inherit", fontSize: "12px", padding: "6px 12px", borderRadius: "6px",
    background: C.bg2, color: C.text, border: `1px solid ${C.border}`, ...extra,
  }});
  b.addEventListener("click", onClick);
  return b;
}

export const fieldStyle = {
  width: "100%", boxSizing: "border-box", background: C.bg1, color: C.text, border: `1px solid ${C.border}`,
  borderRadius: "6px", padding: "5px 7px", fontSize: "12px", fontFamily: "inherit",
};
