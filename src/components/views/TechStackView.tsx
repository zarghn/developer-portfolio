import { useState } from 'react';
import {
  ArrowRight,
  Box,
  ChevronRight,
  Code2,
  Cpu,
  Database,
  Layers,
  Sparkles,
} from 'lucide-react';
import {
  engineeringKnowledge,
  getSkillInsight,
  levelToSegments,
  skillDomains,
} from '../../data/skills';
import { SectionHeading } from '../ui/SectionHeading';

const DOMAIN_ICONS = [Code2, Box, Cpu, Sparkles];

export function TechStackView() {
  const [domainIdx, setDomainIdx] = useState(0);
  const [skillIdx, setSkillIdx] = useState(0);
  const [openTracks, setOpenTracks] = useState<number[]>([0]);

  const activeDomain = skillDomains[domainIdx];
  const activeSkill = activeDomain.skills[skillIdx] ?? activeDomain.skills[0];
  const insight = getSkillInsight(activeSkill.name, activeDomain.name);
  const filledSegments = levelToSegments(activeSkill.level);

  const selectDomain = (idx: number) => {
    setDomainIdx(idx);
    setSkillIdx(0);
  };

  return (
    <div className="space-y-7">
      {/* Intro */}
      <section className="grid grid-cols-1 items-center gap-5 py-2 sm:grid-cols-[minmax(0,1fr)_128px]">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-[#96d1de] uppercase">
            <Cpu className="h-3.5 w-3.5" />
            <span>ENGINEERING MATRIX</span>
            <span className="border-l border-white/15 pl-2.5 text-[#9eb0b9]">
              01—0{skillDomains.length} / DOMAINS
            </span>
          </div>
          <h1 className="mt-2.5 text-[clamp(32px,4vw,48px)] leading-[1.08] font-bold tracking-[-0.03em] text-[#eef3f5]">
            Tools are nodes.
            <br />
            <span className="font-medium text-[#7fc8d6]">Practice is the system.</span>
          </h1>
          <p className="mt-2.5 max-w-2xl text-[13.5px] leading-[1.72] text-[#e2eaee]/84">
            Choose a discipline, inspect individual technologies, then explore the engineering
            concepts and applied experience behind the work.
          </p>
        </div>

        <div className="relative hidden h-[118px] w-[118px] place-content-center justify-items-center rounded-full border border-[#7fc8d6]/35 bg-radial from-[#7fc8d6]/15 to-[#0e1216] sm:grid">
          <span className="animate-slow-spin pointer-events-none absolute inset-2 rounded-full border border-dashed border-[#7fc8d6]/30" />
          <span className="font-mono text-[9px] tracking-[0.14em] text-[#9eb0b9]">ACTIVE</span>
          <strong className="text-4xl leading-none font-bold text-[#eef3f5]">
            0{domainIdx + 1}
          </strong>
          <span className="mt-0.5 font-mono text-[8.5px] tracking-[0.1em] text-[#9eb0b9]">
            DOMAIN
          </span>
        </div>
      </section>

      {/* 4 domain tabs */}
      <nav
        aria-label="Technical domains"
        className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {skillDomains.map((domain, idx) => {
          const Icon = DOMAIN_ICONS[idx] ?? Cpu;
          const active = idx === domainIdx;
          return (
            <button
              key={domain.id}
              type="button"
              onClick={() => selectDomain(idx)}
              aria-pressed={active}
              className={`lab-surface spotlight-card grid grid-cols-[24px_40px_minmax(0,1fr)_16px] items-center gap-2.5 rounded-xl p-3.5 text-left transition-all hover:-translate-y-0.5 ${
                active
                  ? '!border-[#7fc8d6]/65 !bg-gradient-to-br !from-[#7fc8d6]/14 !to-[#0e1317] shadow-[inset_0_-2px_0_#7fc8d6]'
                  : 'hover:border-[#7fc8d6]/40'
              }`}
            >
              <span className="font-mono text-[11px] text-[#9eb0b9]">0{idx + 1}</span>
              <span className="grid h-10 w-10 place-items-center rounded-lg border border-[#7fc8d6]/30 bg-[#7fc8d6]/8 text-[#7fc8d6]">
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <span className="block font-mono text-[9.5px] tracking-[0.08em] text-[#9eb0b9]">
                  DOMAIN
                </span>
                <strong className="mt-0.5 block truncate text-[13px] font-semibold text-[#eef3f5]">
                  {domain.name}
                </strong>
                <span className="block font-mono text-[10px] text-[#96d1de]">
                  {String(domain.skills.length).padStart(2, '0')} NODES
                </span>
              </div>
              <ArrowRight className="h-3.5 w-3.5 text-[#9eb0b9]" />
            </button>
          );
        })}
      </nav>

      {/* Active discipline banner */}
      <section className="lab-surface flex flex-wrap items-center justify-between gap-4 rounded-xl px-5 py-4">
        <div>
          <span className="font-mono text-[11px] tracking-[0.08em] text-[#96d1de]">
            ACTIVE DISCIPLINE · DOMAIN 0{domainIdx + 1}
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-[-0.025em] text-[#eef3f5]">
            {activeDomain.name}
          </h2>
          <p className="mt-1 font-mono text-[11px] tracking-[0.06em] text-[#9eb0b9]">
            {String(activeDomain.skills.length).padStart(2, '0')} TECHNOLOGIES ·{' '}
            {String(activeDomain.concepts.length).padStart(2, '0')} ENGINEERING CONCEPTS
          </p>
        </div>

        <div aria-hidden="true" className="hidden h-9 items-center gap-1 sm:flex">
          {[8, 16, 10, 22, 12, 18, 9, 24, 14, 19, 8, 16, 12, 20].map((h, i) => (
            <span
              key={i}
              className="animate-pulse-bar w-1 rounded-full bg-gradient-to-b from-[#d9f3f8] to-[#528a99]"
              style={{ height: `${h}px`, animationDelay: `${i * -0.1}s` }}
            />
          ))}
        </div>
      </section>

      {/* Skill matrix + Inspector console */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_320px]">
        {/* Nodes grid */}
        <section className="lab-surface flex flex-col overflow-hidden rounded-xl">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 font-mono text-[11px] tracking-[0.08em] text-[#9eb0b9]">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7fc8d6]" />
              DISCIPLINE / TECHNOLOGY MATRIX
            </span>
            <span>{String(activeDomain.skills.length).padStart(2, '0')} NODES</span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 p-4 sm:grid-cols-2 xl:grid-cols-3">
            {activeDomain.skills.map((skill, idx) => {
              const selected = idx === skillIdx;
              return (
                <button
                  key={skill.name}
                  type="button"
                  onClick={() => setSkillIdx(idx)}
                  aria-pressed={selected}
                  className={`lab-subcard spotlight-card relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-all ${
                    selected
                      ? '!border-[#7fc8d6]/65 !bg-[#7fc8d6]/12 shadow-[inset_3px_0_0_#7fc8d6]'
                      : 'hover:border-[#7fc8d6]/40 hover:bg-[#7fc8d6]/7'
                  }`}
                >
                  <span className="font-mono text-[10.5px] text-[#9eb0b9]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <strong className="block truncate text-[12.5px] font-semibold text-[#eef3f5]">
                      {skill.name}
                    </strong>
                    <span className="mt-0.5 block font-mono text-[10px] text-[#9eb0b9]">
                      {skill.level}
                    </span>
                  </div>
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full border ${
                      selected
                        ? 'border-[#7fc8d6] bg-[#7fc8d6] shadow-[0_0_8px_#7fc8d6]'
                        : 'border-white/25'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </section>

        {/* Inspector panel */}
        <aside className="lab-surface flex flex-col rounded-xl p-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[11px] tracking-[0.08em] text-[#9eb0b9]">
            <span>NODE INSPECTOR</span>
            <span className="flex items-center gap-1.5 text-[#96d1de]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7fc8d6]" />
              {activeDomain.code} / {String(skillIdx + 1).padStart(2, '0')}
            </span>
          </div>

          <div className="relative mx-auto my-5 grid h-24 w-24 place-items-center">
            <span className="animate-slow-spin absolute inset-0 rounded-full border border-dashed border-[#7fc8d6]/40" />
            <div className="grid h-14 w-14 place-items-center rounded-xl border border-[#7fc8d6]/45 bg-[#7fc8d6]/12 text-[#7fc8d6]">
              <Sparkles className="h-6 w-6" />
            </div>
          </div>

          <span className="font-mono text-[10.5px] tracking-[0.08em] text-[#9eb0b9]">
            SELECTED TECHNOLOGY
          </span>
          <h3 className="mt-1 text-[22px] leading-tight font-bold tracking-[-0.025em] text-[#eef3f5]">
            {activeSkill.name}
          </h3>

          {/* Working 5-segment proficiency meter */}
          <div className="lab-subcard mt-4 rounded-lg p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] tracking-[0.08em] text-[#9eb0b9]">
                PROFICIENCY
              </span>
              <strong className="text-xs font-semibold text-[#eef3f5]">{activeSkill.level}</strong>
            </div>
            <div className="mt-2.5 grid grid-cols-5 gap-1.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className={`h-2 rounded-xs border ${
                    i < filledSegments
                      ? 'border-[#7fc8d6]/60 bg-gradient-to-r from-[#5ea9b8] to-[#b6e6f0]'
                      : 'border-white/12 bg-white/[0.04]'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Practical context */}
          <div className="lab-subcard mt-3 rounded-lg border-l-[3px] border-l-[#7fc8d6]/60 p-3">
            <span className="block font-mono text-[10px] tracking-[0.08em] text-[#96d1de]">
              PRACTICAL CONTEXT
            </span>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#e2eaee]/82">
              {insight.summary}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {insight.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-[#b4c6cf]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-auto pt-4 font-mono text-[10px] tracking-[0.08em] text-[#9eb0b9]/75">
            CLICK ANY NODE ON THE LEFT TO INSPECT ITS SCOPE
          </div>
        </aside>
      </div>

      {/* Engineering concepts */}
      <section>
        <SectionHeading
          kicker="02 / ENGINEERING CONCEPTS"
          title="How the discipline is applied"
          description="Concepts associated with the selected engineering domain."
          badge={`${String(activeDomain.concepts.length).padStart(2, '0')} CONCEPTS`}
        />
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {activeDomain.concepts.map((concept, idx) => (
            <article
              key={concept}
              className="lab-surface lab-surface-hover spotlight-card flex items-center gap-3 rounded-xl px-4 py-3"
            >
              <span className="font-mono text-[11px] text-[#7fc8d6]">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <strong className="text-[13px] font-medium text-[#eef3f5]">{concept}</strong>
            </article>
          ))}
        </div>
      </section>

      {/* Expandable engineering knowledge */}
      <section>
        <SectionHeading
          kicker="03 / ENGINEERING KNOWLEDGE"
          title="Engineering knowledge"
          description="Software engineering foundations, delivery tooling and ongoing tracks."
          badge={`0${engineeringKnowledge.length} TRACKS`}
        />
        <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-2">
          {[0, 1].map((column) => (
            <div key={column} className="contents md:flex md:flex-col md:gap-3">
              {engineeringKnowledge.map((track, idx) => {
                if (idx % 2 !== column) return null;
                const isOpen = openTracks.includes(idx);
                return (
                  <div
                    key={track.name}
                    style={{ order: idx }}
                    className={`lab-surface acc overflow-hidden rounded-xl ${isOpen ? 'acc-open' : ''}`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenTracks((open) =>
                          open.includes(idx) ? open.filter((i) => i !== idx) : [...open, idx],
                        )
                      }
                      className="flex w-full items-center gap-3 p-4 text-left select-none"
                    >
                      <span className="font-mono text-[11px] text-[#9eb0b9]">0{idx + 1}</span>
                      <span className="acc-icon grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#7fc8d6]/30 bg-[#7fc8d6]/8 text-[#7fc8d6]">
                        {idx === 0 ? <Database className="h-4 w-4" /> : <Layers className="h-4 w-4" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <strong className="block text-[14.5px] font-semibold text-[#eef3f5]">
                          {track.name}
                        </strong>
                        <span className="font-mono text-[10.5px] text-[#9eb0b9]">
                          {track.items.length} TOPICS
                        </span>
                      </span>
                      <ChevronRight className="acc-chevron h-4 w-4 text-[#9eb0b9]" />
                    </button>
                    <div className="acc-body">
                      <div className="min-h-0 overflow-hidden">
                        <div className="grid grid-cols-1 gap-2 px-4 pb-4 sm:grid-cols-2">
                          {track.items.map((item, k) => (
                            <span
                              key={item}
                              className="lab-subcard flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs text-[#dce6ea]"
                            >
                              <span className="font-mono text-[10px] text-[#7fc8d6]">0{k + 1}</span>
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </section>

      {/* Applied experience */}
      <section>
        <SectionHeading kicker="APPLIED EXPERIENCE" title="Where I have used it" />
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {activeDomain.evidence.map(([heading, body], idx) => (
            <article key={heading} className="lab-surface rounded-xl p-5">
              <span className="font-mono text-[11px] font-semibold text-[#7fc8d6]">
                0{idx + 1}
              </span>
              <h3 className="mt-1.5 text-[15px] font-semibold text-[#eef3f5]">{heading}</h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#e2eaee]/82">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-[11px] tracking-[0.08em] text-[#9eb0b9]/75">
        <span>DELOS ENGINEERING SYSTEM</span>
        <span>TECHNICAL PRACTICE</span>
      </footer>
    </div>
  );
}
