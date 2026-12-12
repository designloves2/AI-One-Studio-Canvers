export function isCaption(text: string): boolean;
export function paletteList(text: string): string[];
export function buildT2IGraph(state: Record<string, any>): Record<string, any>;
export function buildEditGraph(state: Record<string, any>): Record<string, any>;
export function buildEnhanceGraph(state: Record<string, any>, text: string, seed: number): Record<string, any>;
export function layoutCaption(state: Record<string, any>, width: number, height: number): string;
