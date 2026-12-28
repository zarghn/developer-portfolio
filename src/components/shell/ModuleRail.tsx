import { Code2, Layers, Mail, Sparkles, User } from 'lucide-react';
import type { ModuleId } from '../../types/portfolio';

const MODULES: { id: ModuleId; code: string; label: string; icon: typeof User }[] = [
  { id: 'profile', code: '01', label: 'Profile', icon: User },
  { id: 'projects', code: '02', label: 'Projects', icon: Layers },
  { id: 'tech-stack', code: '03', label: 'Tech Stack', icon: Code2 },
  { id: 'about', code: '04', label: 'About', icon: Mail },
  { id: 'assistant', code: '05', label: 'Ask AI', icon: Sparkles },
];

interface ModuleRailProps {
  activeModule: ModuleId;
  onSelect: (id: ModuleId) => void;
}

export function ModuleRail({ activeModule, onSelect }: ModuleRailProps) {
  const activeIndex = MODULES.findIndex((m) => m.id === activeModule) + 1;

  return (
    <nav
      aria-label="Portfolio modules"
      className="sticky top-0 z-30 -mx-4 mb-5 flex items-center justify-between gap-3 border-b border-[#7fc8d6]/20 bg-[#0d1216] px-4 py-2 sm:-mx-6 sm:px-6"
    >
      <div className="flex min-w-0 items-center gap-1.5 overflow-x-auto">
        {MODULES.map(({ id, code, label, icon: Icon }) => {
          const current = id === activeModule;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelect(id)}
              aria-current={current ? 'page' : undefined}
              className={`inline-flex min-h-[34px] shrink-0 items-center gap-2 rounded-lg border px-2.5 py-1.5 font-mono text-xs transition-colors ${
                current
                  ? 'border-[#7fc8d6]/45 bg-[#7fc8d6]/14 text-[#eef3f5]'
                  : 'border-transparent text-[#9eb0b9] hover:border-[#7fc8d6]/20 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className="hidden text-[10px] opacity-65 sm:inline">{code}</span>
              <Icon className={`h-3.5 w-3.5 ${id === 'assistant' ? 'text-[#7fc8d6]' : ''}`} />
              <span className="font-medium">{label}</span>
            </button>
          );
        })}
      </div>

      <span className="hidden shrink-0 font-mono text-[11px] tracking-[0.1em] text-[#9eb0b9]/65 md:inline">
        MODULE 0{activeIndex} / 05
      </span>
    </nav>
  );
}
