export type CameraState = Record<string, string | number>;
export function normalizeState(state: unknown): CameraState;
