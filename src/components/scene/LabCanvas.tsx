import { useEffect, useRef, useState } from 'react';
import {
  MODULE_DISPLAY_LABELS,
  startLabEngine,
  syncLabCallbacks,
  type DelosLabController,
} from '../../scene/mountLabEngine';
import type { ModuleId } from '../../types/portfolio';

interface LabCanvasProps {
  paused: boolean;
  resetSignal: number;
  onSelectModule: (id: ModuleId) => void;
}

export function LabCanvas({ paused, resetSignal, onSelectModule }: LabCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<DelosLabController | null>(null);
  const selectRef = useRef(onSelectModule);
  selectRef.current = onSelectModule;

  const [ready, setReady] = useState(false);
  const [stage, setStage] = useState('Preparing the laboratory');
  const [error, setError] = useState<string | null>(null);
  const [hovered, setHovered] = useState<ModuleId | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;

    const hooks = {
      onStage: (label: string) => {
        if (!cancelled) setStage(label);
      },
      onReady: () => {
        if (!cancelled) setReady(true);
      },
      onError: (message: string) => {
        if (!cancelled) {
          setError(message);
          setReady(true);
        }
      },
      onSelectModule: (id: ModuleId) => selectRef.current(id),
      onHoverModule: (id: ModuleId | null) => {
        if (!cancelled) setHovered(id);
      },
    };

    syncLabCallbacks(hooks);

    startLabEngine(container, hooks)
      .then((controller) => {
        if (cancelled) return;
        controllerRef.current = controller;
        controller.setPaused(paused);
      })
      .catch(() => {
        if (!cancelled) {
          setError('The 3D scene could not initialize. Check WebGL support and reload.');
          setReady(true);
        }
      });

    return () => {
      cancelled = true;
    };
    // Mount WebGL scene once; `paused` is synced in the effect below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    controllerRef.current?.setPaused(paused);
  }, [paused]);

  useEffect(() => {
    if (resetSignal > 0) {
      controllerRef.current?.resetView();
    }
  }, [resetSignal]);

  const isTouch =
    typeof window !== 'undefined' &&
    (window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches);

  return (
    <>
      <div
        ref={containerRef}
        className="fixed inset-0 h-screen w-screen overflow-hidden"
        aria-label="Interactive 3D DELOS robotics laboratory"
      />

      {/* Subtle cinematic vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            'radial-gradient(ellipse at 50% 46%, transparent 31%, rgba(0,0,0,0.12) 63%, rgba(0,0,0,0.48) 100%)',
        }}
      />

      {/* Loading curtain */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed inset-0 z-50 flex items-center justify-center bg-[#0d1011] transition-opacity duration-700 ${
          ready ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        <div className="flex flex-col items-center gap-3 px-6 text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#7fc8d6]/20 border-t-[#7fc8d6]" />
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#9eb0b9]">
            ROBOTICS RESEARCH LAB
          </span>
          <p className="text-sm text-[#eef3f5]/85">{stage}</p>
        </div>
      </div>

      {error && !paused && (
        <div className="fixed top-5 left-1/2 z-30 -translate-x-1/2 rounded-lg border border-[#7fc8d6]/30 bg-[#0d1216]/95 px-4 py-2 text-xs text-[#dce6ea]">
          {error}
        </div>
      )}

      {/* Hover raycast badge */}
      {hovered && !paused && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed bottom-32 left-1/2 z-30 -translate-x-1/2 rounded-full border border-[#7fc8d6]/40 bg-[#0d1216]/92 px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.1em] text-[#eef3f5] shadow-xl"
        >
          OPEN {MODULE_DISPLAY_LABELS[hovered]} · CLICK TO INSPECT
        </div>
      )}

      {/* Navigation hint */}
      {ready && !paused && (
        <div
          id="look-hint"
          aria-hidden="true"
          className="pointer-events-none fixed bottom-20 left-1/2 z-20 max-w-[calc(100vw-32px)] -translate-x-1/2 rounded-xl border border-[#7fc8d6]/25 bg-[#0d1216]/90 px-4 py-2 text-center text-xs leading-relaxed text-[#dfe8ec]"
        >
          {isTouch
            ? 'Drag to look around · Use the menu below to explore'
            : 'Scroll down to move forward · Scroll up to move back · Drag to look around · W A S D also work · Click any 3D screen or the dock below'}
        </div>
      )}
    </>
  );
}
