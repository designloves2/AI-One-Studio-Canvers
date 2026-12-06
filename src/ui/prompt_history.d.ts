export function getMax(node: string): number;
export function setMax(node: string, n: number | string): number;
export function markMachine(node: string, ...texts: string[]): void;
export function isMachine(node: string, text: string): boolean;
export function unmark(node: string, text: string): void;
export function recordPrompt(node: string, text: string, mode?: string): Promise<void>;
export function openHistory(node: string, opts: { onPick?: (text: string, item: unknown) => void; title?: string }): Promise<void>;
export function trimHistory(node: string): Promise<unknown>;
