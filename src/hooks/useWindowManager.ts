import { useCallback, useEffect, useReducer } from 'react';
import type { ModuleId } from '../types/portfolio';

export interface WindowState {
  activeModule: ModuleId | null;
  activeProjectId: string | null;
  maximized: boolean;
}

type Action =
  | { type: 'OPEN_MODULE'; moduleId: ModuleId }
  | { type: 'OPEN_PROJECT'; projectId: string }
  | { type: 'CLOSE_PROJECT' }
  | { type: 'TOGGLE_MAXIMIZE' }
  | { type: 'CLOSE_ALL' };

const initialState: WindowState = {
  activeModule: null,
  activeProjectId: null,
  maximized: false,
};

function reducer(state: WindowState, action: Action): WindowState {
  switch (action.type) {
    case 'OPEN_MODULE':
      return {
        ...state,
        activeModule: action.moduleId,
        activeProjectId: action.moduleId === 'projects' ? null : state.activeProjectId,
      };
    case 'OPEN_PROJECT':
      return {
        ...state,
        activeModule: 'projects',
        activeProjectId: action.projectId,
      };
    case 'CLOSE_PROJECT':
      return {
        ...state,
        activeProjectId: null,
      };
    case 'TOGGLE_MAXIMIZE':
      return {
        ...state,
        maximized: !state.maximized,
      };
    case 'CLOSE_ALL':
      return {
        ...state,
        activeModule: null,
        activeProjectId: null,
        maximized: false,
      };
  }
}

export function useWindowManager() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const openModule = useCallback((moduleId: ModuleId) => {
    dispatch({ type: 'OPEN_MODULE', moduleId });
  }, []);

  const openProject = useCallback((projectId: string) => {
    dispatch({ type: 'OPEN_PROJECT', projectId });
  }, []);

  const closeProject = useCallback(() => {
    dispatch({ type: 'CLOSE_PROJECT' });
  }, []);

  const toggleMaximize = useCallback(() => {
    dispatch({ type: 'TOGGLE_MAXIMIZE' });
  }, []);

  const closeAll = useCallback(() => {
    dispatch({ type: 'CLOSE_ALL' });
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !state.activeModule) return;
      if (state.activeModule === 'projects' && state.activeProjectId) {
        dispatch({ type: 'CLOSE_PROJECT' });
      } else {
        dispatch({ type: 'CLOSE_ALL' });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [state.activeModule, state.activeProjectId]);

  return {
    ...state,
    isWindowOpen: state.activeModule !== null,
    openModule,
    openProject,
    closeProject,
    toggleMaximize,
    closeAll,
  };
}
