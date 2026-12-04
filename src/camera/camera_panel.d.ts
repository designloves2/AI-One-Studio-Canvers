export function preview(state: unknown, reference: boolean): Promise<string>;
export interface CameraPanelState { cameraOn: boolean; camera: unknown }
export function createCameraPanel(state: CameraPanelState, opts: {
  persist?: () => void; getReference?: () => boolean; getImageURL?: () => string; isApplied?: () => boolean; onReappend?: () => void;
}): { el: HTMLElement; panel: HTMLElement; refresh(): void; destroy(): void };
