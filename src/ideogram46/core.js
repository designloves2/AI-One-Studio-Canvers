// Copied from ComfyUI-TJ_NODE_STUDIO_ONE v1.94.0 web/ideogram46/core_ideogram46.js (GPL-3.0). Change the node first, then copy again.
export const BRAND = "#7612DA";
export const C = {
  lime: BRAND, bg0: "#0b0b0b", bg1: "#111111", bg2: "#181818",
  bg3: "#222222", border: "#2a2a2a", borderH: "#3c3c3c",
  text: "#dedede", muted: "#565656", dim: "#2e2e2e",
  warn: "#ffb347", err: "#ff6767",
};

export const SUBFOLDER    = "one_ideogram46";
export const RESOLUTIONS = [
  { label: "1184 × 1760 (2:3)", w: 1184, h: 1760 },
  { label: "1760 × 1184 (3:2)", w: 1760, h: 1184 },
  { label: "1440 × 1440 (1:1)", w: 1440, h: 1440 },
  { label: "1248 × 1664 (3:4)", w: 1248, h: 1664 },
  { label: "1664 × 1248 (4:3)", w: 1664, h: 1248 },
  { label: "1088 × 1920 (9:16)", w: 1088, h: 1920 },
  { label: "1920 × 1088 (16:9)", w: 1920, h: 1088 },
  { label: "1024 × 1024 (1:1)", w: 1024, h: 1024 },
  { label: "2048 × 2048 (1:1)", w: 2048, h: 2048 },
  { label: "2048 × 768 (21:9)", w: 2048, h: 768 },
  { label: "Custom", w: 0, h: 0 },
];
export const snap32 = v => Math.max(256, Math.round(v / 32) * 32);

export function el(tag, props, children) {
  const node = document.createElement(tag);
  if (props) {
    for (const k in props) {
      if (k === "style") Object.assign(node.style, props.style);
      else if (k === "text") node.textContent = props.text;
      else if (k === "html") node.innerHTML = props.html;
      else if (k.startsWith("on") && typeof props[k] === "function") node.addEventListener(k.slice(2), props[k]);
      else node.setAttribute(k, props[k]);
    }
  }
  (children || []).forEach(c => { if (c) node.appendChild(c); });
  return node;
}

export function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); }
