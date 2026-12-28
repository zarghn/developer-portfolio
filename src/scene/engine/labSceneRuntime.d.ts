import type { ModuleId } from '../../types/portfolio';

export interface DelosLabHooks {
  onStage?: (label: string) => void;
  onReady?: () => void;
  onError?: (message: string) => void;
  onSelectModule?: (id: ModuleId) => void;
  onHoverModule?: (id: ModuleId | null) => void;
}

export interface DelosLabController {
  canvas: HTMLCanvasElement;
  setPaused: (paused: boolean) => void;
  resetView: () => void;
  resize: () => void;
}

export function mountDelosLab(
  container: HTMLElement,
  hooks: DelosLabHooks
): Promise<DelosLabController>;

export function updateDelosHooks(hooks: DelosLabHooks): void;
