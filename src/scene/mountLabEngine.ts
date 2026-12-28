import type { ModuleId } from '../types/portfolio';
import {
  mountDelosLab,
  updateDelosHooks,
  type DelosLabController,
  type DelosLabHooks,
} from './engine/labSceneRuntime';

export type { DelosLabController, DelosLabHooks };

export async function startLabEngine(
  container: HTMLElement,
  hooks: DelosLabHooks
): Promise<DelosLabController> {
  return mountDelosLab(container, hooks);
}

export function syncLabCallbacks(hooks: DelosLabHooks): void {
  updateDelosHooks(hooks);
}

export const MODULE_DISPLAY_LABELS: Record<ModuleId, string> = {
  profile: 'PROFILE',
  projects: 'PROJECT ARCHIVE',
  'tech-stack': 'TECH STACK',
  about: 'ABOUT & CONTACT',
  assistant: "ZAHRA'S AI",
};
