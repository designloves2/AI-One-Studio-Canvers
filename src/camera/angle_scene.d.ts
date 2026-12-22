export interface AngleOpt { label: string; value: number }
export const H_OPTS: AngleOpt[];
export const V_OPTS: AngleOpt[];
export const Z_OPTS: AngleOpt[];
export function nearestH(v: number): AngleOpt;
export function nearestV(v: number): AngleOpt;
export function nearestZ(v: number): AngleOpt;
export interface AngleState { readonly angleHorizontal: number; readonly angleVertical: number; readonly angleZoom: number; _imgEl: HTMLImageElement | null }
export function createScene(st: AngleState, onChange: (axis: 'h' | 'v' | 'z', value: number) => void): { el: HTMLCanvasElement; draw(): void; destroy(): void };
