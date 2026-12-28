import { useMemo, useState } from 'react';
import { Archive, ArrowRight, Search } from 'lucide-react';
import { projectsData } from '../../data/projects';
import type { ProjectFilter, ProjectRecord } from '../../types/portfolio';
import { HannibalCallout } from '../ui/HannibalCallout';
import { SectionHeading } from '../ui/SectionHeading';

const FILTERS: { key: ProjectFilter; label: string }[] = [
  { key: 'all', label: 'All records' },
  { key: 'ai', label: 'AI / RAG' },
  { key: 'product', label: 'Product' },
  { key: 'web', label: 'Web' },
  { key: 'creative', label: 'Creative / 3D' },
];

interface ProjectsViewProps {
  onOpenProject: (id: string) => void;
}

export function ProjectsView({ onOpenProject }: ProjectsViewProps) {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projectsData.filter((p) => {
      const catMatch = filter === 'all' || p.filterKey === filter;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = [
        p.title,
        p.category,
        p.status ?? '',
        p.description,
        p.contribution,
        ...p.technologies,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [filter, query]);

  const renderCard = (project: ProjectRecord, index: number) => (
    <article
      key={project.id}
      onClick={() => onOpenProject(project.id)}
      className="lab-surface lab-surface-hover spotlight-card group grid cursor-pointer grid-cols-1 overflow-hidden rounded-xl lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)]"
    >
      {/* Left: Project cover artwork */}
      <div className="relative min-h-[240px] overflow-hidden border-b border-white/10 bg-[#10151a] lg:min-h-[325px] lg:border-r lg:border-b-0">
        <img
          src={project.coverImage}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/40"
        />
        <span className="absolute top-3 left-3 rounded bg-[#080c0f]/82 px-2 py-1 font-mono text-[10px] tracking-[0.1em] text-[#edf2f4]">
          DELOS ARCHIVE / 0{index + 1}
        </span>
        <span className="absolute top-3 right-3 flex items-center gap-1.5 rounded bg-[#080c0f]/82 px-2 py-1 font-mono text-[10px] tracking-[0.1em] text-[#edf2f4]">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              project.status ? 'bg-amber-300' : 'bg-[#7fc8d6]'
            }`}
          />
          {project.status ?? 'RECORD INDEXED'}
        </span>
      </div>

      {/* Right: Unified details column */}
      <div className="flex flex-col items-start p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.06em]">
          <span className="rounded-md border border-[#7fc8d6]/30 bg-[#7fc8d6]/10 px-2 py-1 text-[#bfe8f1]">
            CASE 0{index + 1}
          </span>
          {project.status && (
            <span className="rounded-md border border-amber-300/40 bg-amber-400/12 px-2 py-1 text-[10px] font-semibold text-amber-200">
              {project.status}
            </span>
          )}
          <span className="text-[#9eb0b9]">{project.category}</span>
        </div>

        <h2 className="mt-3.5 text-[clamp(22px,2.4vw,28px)] leading-tight font-bold tracking-[-0.025em] text-[#eef3f5]">
          {project.title}
        </h2>

        <p className="mt-2 text-[13.5px] leading-[1.72] text-[#e2eaee]/84">{project.description}</p>

        <div className="lab-subcard mt-3.5 w-full rounded-lg border-l-[3px] border-l-[#7fc8d6]/55 px-3.5 py-2.5">
          <span className="block font-mono text-[10.5px] tracking-[0.08em] text-[#9eb0b9] uppercase">
            CONTRIBUTION
          </span>
          <span className="mt-1 block text-[12.5px] leading-relaxed text-[#eef3f5]">
            {project.contribution}
          </span>
        </div>

        {project.showHannibalCallout && <HannibalCallout />}

        <div className="mt-3.5 mb-5 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 7).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/12 bg-white/[0.035] px-2.5 py-1 font-mono text-[11px] text-[#cfe0e7]"
            >
              {tech}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenProject(project.id);
          }}
          className="mt-auto inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#7fc8d6]/45 bg-[#7fc8d6]/12 px-4 py-2 font-mono text-xs font-semibold tracking-[0.08em] text-[#eef8fb] transition-all hover:-translate-y-0.5 hover:border-[#7fc8d6]/80 hover:bg-[#7fc8d6]/22"
        >
          INSPECT CASE FILE
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </article>
  );

  return (
    <div className="space-y-6">
      {/* Intro & seal */}
      <section className="grid grid-cols-1 items-center gap-5 py-2 sm:grid-cols-[minmax(0,1fr)_128px]">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-[#96d1de] uppercase">
            <Archive className="h-3.5 w-3.5" />
            <span>PROJECT ARCHIVE</span>
            <span className="border-l border-white/15 pl-2.5 text-[#9eb0b9]">
              INDEX / 0{projectsData.length}
            </span>
          </div>
          <h1 className="mt-2.5 text-[clamp(32px,4vw,48px)] leading-[1.08] font-bold tracking-[-0.03em] text-[#eef3f5]">
            Selected work.
            <br />
            <span className="font-medium text-[#7fc8d6]">Different worlds.</span>
          </h1>
          <p className="mt-2.5 max-w-2xl text-[13.5px] leading-[1.72] text-[#e2eaee]/84">
            Each record opens as its own case file. Browse every project below or jump straight to
            a record from the index rail.
          </p>
        </div>

        <div className="relative hidden h-[118px] w-[118px] place-content-center justify-items-center rounded-full border border-[#7fc8d6]/35 bg-radial from-[#7fc8d6]/15 to-[#0e1216] sm:grid">
          <span className="animate-slow-spin pointer-events-none absolute inset-2 rounded-full border border-dashed border-[#7fc8d6]/30" />
          <span className="font-mono text-[9px] tracking-[0.14em] text-[#9eb0b9]">DELOS</span>
          <strong className="text-4xl leading-none font-bold text-[#eef3f5]">
            0{projectsData.length}
          </strong>
          <span className="mt-0.5 text-center font-mono text-[8.5px] tracking-[0.1em] text-[#9eb0b9]">
            RECORDS
          </span>
        </div>
      </section>

      {/* AI build note */}
      <aside className="lab-surface rounded-xl border-l-[3px] border-l-[#7fc8d6] px-4 py-3.5">
        <span className="block font-mono text-[11px] font-bold tracking-[0.1em] text-[#7fc8d6]">
          HOW THESE PROJECTS WERE BUILT
        </span>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#e2eaee]/84">
          AI assisted with about <strong className="text-white">30% of the code work</strong>, only
          for debugging and for learning specific topics while building.{' '}
          <strong className="text-white">
            The design, idea and concept are entirely my own
          </strong>
          , with no AI influence.
        </p>
      </aside>

      {/* Filter & search bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((item) => {
            const active = filter === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setFilter(item.key)}
                className={`min-h-[38px] rounded-lg border px-3.5 font-mono text-xs transition-colors ${
                  active
                    ? 'border-[#7fc8d6]/60 bg-[#7fc8d6]/15 text-[#eef8fb]'
                    : 'border-white/15 bg-white/[0.03] text-[#a5b7c0] hover:border-[#7fc8d6]/35 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <label className="flex min-h-[40px] w-full items-center gap-2 rounded-lg border border-white/15 bg-black/25 px-3 sm:w-72">
          <Search className="h-4 w-4 shrink-0 text-[#7fc8d6]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or stack..."
            className="w-full bg-transparent text-xs text-[#eef3f5] outline-none placeholder:text-[#8ea1ab]"
          />
        </label>
      </div>

      {/* Quick index rail */}
      <section className="lab-surface overflow-hidden rounded-xl pb-3.5">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 font-mono text-[11px] tracking-[0.08em] text-[#9eb0b9]">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7fc8d6]" />
            ARCHIVE ROUTING / CASE INDEX
          </span>
          <span>
            {String(filtered.length).padStart(2, '0')} / {String(projectsData.length).padStart(2, '0')}{' '}
            PROJECTS
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 px-3.5 pt-3.5 sm:grid-cols-4 lg:grid-cols-7">
          {projectsData.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onOpenProject(p.id)}
              className="lab-subcard flex flex-col items-start gap-1 rounded-lg p-2.5 text-left transition-all hover:-translate-y-0.5 hover:border-[#7fc8d6]/50 hover:bg-[#7fc8d6]/10"
            >
              <span className="font-mono text-[10px] text-[#7fc8d6]">0{idx + 1}</span>
              <strong className="w-full truncate text-xs font-semibold text-[#eef3f5]">
                {p.title}
              </strong>
              <span className="font-mono text-[10px] text-[#9eb0b9] uppercase">
                {p.status ? 'WIP' : p.filterKey}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Unified list of all projects */}
      <section className="space-y-4">
        <SectionHeading
          kicker="CASE RECORDS"
          title="Explore the collection"
          badge={`${String(filtered.length).padStart(2, '0')} VISIBLE`}
        />

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-5">
            {filtered.map((project) => {
              const originalIndex = projectsData.findIndex((p) => p.id === project.id);
              return renderCard(project, originalIndex);
            })}
          </div>
        ) : (
          <div className="lab-surface rounded-xl p-10 text-center">
            <strong className="block text-sm text-[#eef3f5]">No matching case files.</strong>
            <p className="mt-1 text-xs text-[#9eb0b9]">Try another category or search phrase.</p>
          </div>
        )}
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-[11px] tracking-[0.08em] text-[#9eb0b9]/75">
        <span>DELOS ARCHIVE / LOCAL PROJECT RECORDS</span>
        <span>END OF INDEX</span>
      </footer>
    </div>
  );
}
