import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { ArrowUp, Maximize2, Minimize2, Minus, X } from 'lucide-react';
import type { ModuleId } from '../../types/portfolio';
import { ModuleRail } from './ModuleRail';

const WINDOW_META: Record<ModuleId, { title: string; subtitle: string }> = {
  profile: { title: 'Zahra Qorbany', subtitle: 'HOST PROFILE · CREATIVE FULL-STACK ENGINEER' },
  projects: { title: 'Selected Projects', subtitle: 'SEVEN PROJECTS · SELECTED WORK ARCHIVE' },
  'tech-stack': { title: 'Technical Practice', subtitle: 'CORE · CREATIVE · ENGINEERING · INTELLIGENCE' },
  about: { title: 'About & Contact', subtitle: 'ABOUT · PROFESSIONAL INTERESTS · CHANNELS' },
  assistant: { title: "Ask Zahra's AI", subtitle: 'INTELLIGENCE · OPENAI API · VERCEL AI SDK · RAG' },
};

interface WindowFrameProps {
  activeModule: ModuleId;
  maximized: boolean;
  scrollKey: string;
  onSelectModule: (id: ModuleId) => void;
  onToggleMaximize: () => void;
  onClose: () => void;
  children: ReactNode;
}

export function WindowFrame({
  activeModule,
  maximized,
  scrollKey,
  onSelectModule,
  onToggleMaximize,
  onClose,
  children,
}: WindowFrameProps) {
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const [scrollPct, setScrollPct] = useState(0);
  const [showTop, setShowTop] = useState(false);

  const meta = WINDOW_META[activeModule];

  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    el.scrollTop = 0;
    setScrollPct(0);
    setShowTop(false);
  }, [scrollKey]);

  const handleScroll = () => {
    const el = bodyRef.current;
    if (!el) return;
    const max = Math.max(0, el.scrollHeight - el.clientHeight);
    const pct = max > 0 ? Math.min(100, (el.scrollTop / max) * 100) : 0;
    setScrollPct(pct);
    setShowTop(el.scrollTop > 260);
  };

  const scrollToTop = () => {
    bodyRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-30 flex items-center justify-center bg-[#06090c]/65 p-2 pb-[82px] backdrop-blur-[5px] sm:p-4 sm:pb-[88px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.section
        role="dialog"
        aria-modal="true"
        aria-label={meta.title}
        initial={{ opacity: 0, y: 14, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
        className={`relative flex flex-col overflow-hidden border border-[#d8e6f2]/25 bg-gradient-to-b from-[#13181d] to-[#0b0f13] shadow-[0_36px_110px_rgba(0,0,0,0.75)] transition-[width,height,border-radius] duration-200 ${
          maximized
            ? 'h-full w-full rounded-xl'
            : 'h-[min(780px,100%)] w-[min(1260px,100%)] rounded-2xl'
        }`}
      >
        {/* Title bar */}
        <header className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#13191e] px-4 select-none">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md border border-[#7fc8d6]/35 bg-[#7fc8d6]/10 font-mono text-[11px] font-bold text-[#7fc8d6]">
              D
            </span>
            <h2 className="truncate text-[13.5px] font-semibold text-[#eef3f5]">{meta.title}</h2>
            <span className="hidden truncate font-mono text-[10.5px] tracking-[0.06em] text-[#9eb0b9]/75 lg:inline">
              {meta.subtitle}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={onClose}
              title="Minimize to 3D Lab"
              aria-label="Minimize window"
              className="grid h-7 w-7 place-items-center rounded-lg border border-white/10 bg-white/5 text-[#b4c4cc] transition-colors hover:border-[#7fc8d6]/40 hover:bg-[#7fc8d6]/12 hover:text-white"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onToggleMaximize}
              title={maximized ? 'Restore size' : 'Maximize'}
              aria-label={maximized ? 'Restore window' : 'Maximize window'}
              className="hidden h-7 w-7 place-items-center rounded-lg border border-white/10 bg-white/5 text-[#b4c4cc] transition-colors hover:border-[#7fc8d6]/40 hover:bg-[#7fc8d6]/12 hover:text-white sm:grid"
            >
              {maximized ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={onClose}
              title="Close window"
              aria-label="Close window"
              className="grid h-7 w-7 place-items-center rounded-lg border border-white/10 bg-white/5 text-[#b4c4cc] transition-colors hover:border-rose-400/50 hover:bg-rose-500/20 hover:text-rose-100"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </header>

        {/* Scrollable body */}
        <div
          ref={bodyRef}
          onScroll={handleScroll}
          className="window-scroll relative flex-1 px-4 pb-12 sm:px-6"
          style={{
            backgroundImage:
              'radial-gradient(ellipse at 84% 2%, rgba(127,200,214,0.085), transparent 36%), linear-gradient(180deg, #0f1419 0%, #0a0e11 100%)',
          }}
        >
          {/* Sticky scroll progress indicator */}
          <div className="sticky top-0 z-40 -mx-4 h-[2px] bg-transparent sm:-mx-6">
            <div
              className="h-full bg-gradient-to-r from-[#7fc8d6] to-[#e8eae8] transition-[width] duration-75"
              style={{ width: `${scrollPct.toFixed(1)}%` }}
            />
          </div>

          <ModuleRail activeModule={activeModule} onSelect={onSelectModule} />

          {children}

        </div>

        {/* Back to top */}
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          className={`absolute right-3 bottom-3 z-40 grid h-10 w-10 place-items-center rounded-md border border-white/20 bg-white/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_8px_24px_rgba(0,0,0,0.4)] backdrop-blur-xl transition-all duration-200 hover:border-[#7fc8d6]/70 hover:bg-[#7fc8d6]/20 ${
            showTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'
          }`}
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </motion.section>
    </motion.div>
  );
}
