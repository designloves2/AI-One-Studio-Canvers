// Copied from web/klein/ui_common.js (panel, label, button, select).
import { C, el } from "./core.js";

export function panel(children, extraStyle) {
  return el("div", { style: Object.assign({
    background: C.bg1, border: `1px solid ${C.border}`, borderRadius: "8px",
    padding: "10px", marginBottom: "6px",
  }, extraStyle || {}) }, children);
}

export function label(text) {
  return el("div", { text, style: { color: C.muted, fontSize: "11px", marginBottom: "3px", textTransform: "uppercase", letterSpacing: "0.04em" } });
}

export function button(text, onClick, variant = "default") {
  const styles = {
    default: { background: C.bg2, color: C.text, border: `1px solid ${C.border}` },
    primary: { background: C.lime, color: "#ffffff", border: `1px solid ${C.lime}`, fontWeight: "600" },
    danger:  { background: C.bg2, color: C.err,  border: `1px solid ${C.border}` },
  };
  const s = styles[variant] || styles.default;
  const b = el("button", {
    text, type: "button",
    style: Object.assign({ cursor: "pointer", borderRadius: "6px", padding: "7px 12px", fontSize: "12px", fontFamily: "inherit", transition: "filter 0.1s" }, s),
    onclick: onClick,
    onmouseenter: () => b.style.filter = "brightness(1.15)",
    onmouseleave: () => b.style.filter = "none",
  });
  return b;
}

export function select(options, value, onChange) {
  const s = el("select", { style: {
    width: "100%", boxSizing: "border-box", background: C.bg2, color: C.text,
    border: `1px solid ${C.border}`, borderRadius: "6px", padding: "6px",
    fontSize: "12px", fontFamily: "inherit", outline: "none",
  }, onchange: e => onChange(e.target.value) }, options.map(opt => {
    const v = typeof opt === "string" ? opt : opt.value;
    const txt = typeof opt === "string" ? opt : opt.label;
    const dis = typeof opt === "object" && opt.disabled;
    // `title` is optional and per-option: a list whose entries need explaining can hand
    // the reader the detail on hover instead of growing the label until it truncates.
    const tip = typeof opt === "object" && opt.title;
    return el("option", { value: v, text: txt,
      ...(tip ? { title: tip } : {}),
      ...(dis ? { disabled: "disabled" } : {}),
      ...(v === value ? { selected: "selected" } : {}) });
  }));
  return s;
}

