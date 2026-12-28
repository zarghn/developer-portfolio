import { Box, Code2, LayoutGrid, Mail, Sparkles, User } from 'lucide-react';
import type { ModuleId } from '../../types/portfolio';

const NAV_ITEMS: { id: ModuleId; label: string; icon: typeof User; highlight?: boolean }[] = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'projects', label: 'Projects', icon: LayoutGrid },
  { id: 'tech-stack', label: 'Tech Stack', icon: Code2 },
  { id: 'about', label: 'About', icon: Mail },
  { id: 'assistant', label: 'Ask AI', icon: Sparkles, highlight: true },
];

interface DockProps {
  activeModule: ModuleId | null;
  onSelect: (id: ModuleId) => void;
  onReturnToLab: () => void;
}

export function Dock({ activeModule, onSelect, onReturnToLab }: DockProps) {
  return (
    <nav
      aria-label="DELOS portfolio navigation"
      className="fixed right-2.5 bottom-2.5 left-2.5 z-40 mx-auto flex max-w-fit items-center justify-center gap-1 rounded-2xl border border-[#d8e6f2]/20 bg-[#12171b]/90 p-1.5 shadow-[0_18px_48px_rgba(0,0,0,0.58)] backdrop-blur-md sm:right-auto sm:bottom-4 sm:left-1/2 sm:-translate-x-1/2 sm:rounded-full sm:px-2.5"
    >
      <span className="hidden px-2 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#b0c0c8]/55 md:inline">
        PORTFOLIO
      </span>

      {NAV_ITEMS.map(({ id, label, icon: Icon, highlight }) => {
        const isActive = activeModule === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onSelect(id)}
            aria-pressed={isActive}
            className={`flex flex-1 flex-col items-center justify-center gap-1 rounded-xl border px-2 py-1.5 text-[10.5px] font-medium whitespace-nowrap transition-all sm:flex-none sm:flex-row sm:gap-2 sm:rounded-full sm:px-3.5 sm:py-2 sm:text-xs ${
              isActive
                ? 'border-[#7fc8d6]/55 bg-[#7fc8d6]/16 text-[#eef8fb]'
                : highlight
                  ? 'border-[#7fc8d6]/25 bg-[#7fc8d6]/8 text-[#bfe8f1] hover:border-[#7fc8d6]/55 hover:bg-[#7fc8d6]/16 hover:text-white'
                  : 'border-transparent text-[#a8bac2] hover:bg-white/6 hover:text-white'
            }`}
          >
            <Icon className={`h-4 w-4 shrink-0 ${highlight ? 'text-[#7fc8d6]' : ''}`} />
            <span>{label}</span>
            <span
              aria-hidden="true"
              className={`hidden h-1.5 w-1.5 rounded-full sm:inline-block ${
                isActive
                  ? 'bg-[#7fc8d6] shadow-[0_0_8px_#7fc8d6]'
                  : highlight
                    ? 'bg-[#7fc8d6]/65'
                    : 'bg-white/20'
              }`}
            />
          </button>
        );
      })}

      <button
        type="button"
        onClick={onReturnToLab}
        title="Return to 3D Lab"
        className={`flex flex-1 flex-col items-center justify-center gap-1 rounded-xl border px-2 py-1.5 text-[10.5px] font-medium whitespace-nowrap transition-all sm:flex-none sm:flex-row sm:gap-2 sm:rounded-full sm:px-3.5 sm:py-2 sm:text-xs ${
          activeModule === null
            ? 'border-[#7fc8d6]/40 bg-[#7fc8d6]/12 text-[#eef8fb]'
            : 'border-transparent text-[#a8bac2] hover:bg-white/6 hover:text-white'
        }`}
      >
        <Box className="h-4 w-4 shrink-0" />
        <span>3D Lab</span>
      </button>
    </nav>
  );
}
