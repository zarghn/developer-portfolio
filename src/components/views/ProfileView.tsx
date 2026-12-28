import {
  ArrowRight,
  Code2,
  Download,
  FolderKanban,
  Mail,
  Radar,
  ScanLine,
} from 'lucide-react';
import { profileData } from '../../data/profile';
import { projectsData } from '../../data/projects';
import { skillDomains } from '../../data/skills';
import type { ModuleId } from '../../types/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

interface ProfileViewProps {
  onOpenModule: (id: ModuleId) => void;
}

export function ProfileView({ onOpenModule }: ProfileViewProps) {
  const totalSkills = skillDomains.reduce((sum, d) => sum + d.skills.length, 0);

  const routes: {
    id: ModuleId;
    code: string;
    title: string;
    desc: string;
    meta: string;
    icon: typeof FolderKanban;
  }[] = [
    {
      id: 'projects',
      code: '01 / ARCHIVE',
      title: 'Selected Work',
      desc: 'Browse seven project records and open any case file.',
      meta: `${String(projectsData.length).padStart(2, '0')} CASE FILES`,
      icon: FolderKanban,
    },
    {
      id: 'tech-stack',
      code: '02 / MATRIX',
      title: 'Technical Practice',
      desc: 'Explore technologies, concepts and engineering knowledge.',
      meta: `${String(skillDomains.length).padStart(2, '0')} DOMAINS`,
      icon: Code2,
    },
    {
      id: 'about',
      code: '03 / IDENTITY',
      title: 'About & Contact',
      desc: 'Inspect professional interests and direct connection channels.',
      meta: 'PERSONNEL FILE',
      icon: Mail,
    },
  ];

  const stats: [string, string][] = [
    ['PROJECT RECORDS', String(projectsData.length).padStart(2, '0')],
    ['TECHNOLOGY NODES', String(totalSkills).padStart(2, '0')],
    ['FOCUS AREAS', String(profileData.focusAreas.length).padStart(2, '0')],
    ['DISCIPLINES', String(skillDomains.length).padStart(2, '0')],
  ];

  return (
    <div className="space-y-8">
      {/* Hero grid */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)]">
        <div className="lab-surface relative flex flex-col overflow-hidden rounded-xl p-6">
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-[#96d1de] uppercase">
            <ScanLine className="h-3.5 w-3.5" />
            <span>PERSONNEL RECORD / 001</span>
            <span className="border-l border-white/15 pl-2.5 text-[#9eb0b9]">HOST PROFILE</span>
          </div>

          <div className="mt-5 flex items-start justify-between gap-4">
            <h1 className="text-[clamp(32px,4.2vw,50px)] leading-[1.06] font-bold tracking-[-0.03em] text-[#eef3f5]">
              {profileData.firstName}{' '}
              <span className="font-medium text-[#7fc8d6]">{profileData.lastName}</span>
            </h1>
            <div className="grid h-13 w-13 shrink-0 place-content-center rounded-full border border-[#7fc8d6]/35 bg-[#7fc8d6]/8 text-center font-mono text-xs leading-tight font-semibold text-[#eef3f5]">
              <span>ZQ</span>
              <span className="text-[9px] text-[#9eb0b9]">001</span>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2.5 text-sm">
            <strong className="font-semibold text-[#eef3f5]">{profileData.title}</strong>
            <span className="h-1 w-1 rounded-full bg-[#7fc8d6]" />
            <span className="text-[13px] text-[#a9bac3]">{profileData.specialization}</span>
          </div>

          <p className="mt-3 inline-flex w-fit items-center gap-2 rounded-lg border border-[#7fc8d6]/30 bg-[#7fc8d6]/8 px-3 py-1.5 font-mono text-xs text-[#bfe8f1]">
            &ldquo;{profileData.motto}&rdquo;
          </p>

          <p className="mt-4 max-w-2xl text-[13.5px] leading-[1.75] text-[#e2eaee]/84">
            {profileData.introduction}
          </p>

          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div className="lab-subcard rounded-lg px-3.5 py-2.5">
              <span className="block font-mono text-[10px] tracking-[0.1em] text-[#9eb0b9]">
                EDUCATION
              </span>
              <strong className="mt-1 block text-xs font-semibold text-[#eef3f5]">
                {profileData.education}
              </strong>
            </div>
            <div className="lab-subcard rounded-lg px-3.5 py-2.5">
              <span className="block font-mono text-[10px] tracking-[0.1em] text-[#9eb0b9]">
                PRIMARY DISCIPLINE
              </span>
              <strong className="mt-1 block text-xs font-semibold text-[#eef3f5]">
                CREATIVE FULL-STACK ENGINEERING
              </strong>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              href={profileData.cvUrl}
              download="Zahra Qorbany CV.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-[#7fc8d6]/45 bg-[#7fc8d6]/12 px-4 py-2.5 font-mono text-xs font-semibold tracking-[0.08em] text-[#eef8fb] transition-colors hover:border-[#7fc8d6]/80 hover:bg-[#7fc8d6]/22"
            >
              <Download className="h-3.5 w-3.5" />
              DOWNLOAD CV (PDF)
            </a>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {profileData.focusAreas.map((area, idx) => (
              <span
                key={area}
                className="lab-subcard inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs text-[#dce6ea]"
              >
                <span className="font-mono text-[10px] text-[#7fc8d6]">0{idx + 1}</span>
                {area}
              </span>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 border-t border-dashed border-white/15 pt-4 sm:grid-cols-4">
            {stats.map(([label, value]) => (
              <div key={label} className="border-r border-white/10 pr-2 last:border-r-0">
                <span className="block font-mono text-[10px] tracking-[0.08em] text-[#9eb0b9]">
                  {label}
                </span>
                <strong className="mt-1 block text-2xl font-bold tracking-tight text-[#eef3f5]">
                  {value}
                </strong>
              </div>
            ))}
          </div>
        </div>

        {/* Portrait host card */}
        <aside className="lab-surface flex flex-col rounded-xl p-4">
          <div className="flex items-center justify-between gap-2 font-mono text-[11px] tracking-[0.08em]">
            <span className="flex items-center gap-2 text-[#dce6ea]">
              <Radar className="h-3.5 w-3.5 text-[#7fc8d6]" />
              HOST IDENTITY SCAN
            </span>
            <span className="text-[#96d1de]">DELOS / ZQ-001</span>
          </div>

          <div className="relative mt-3 aspect-square w-full overflow-hidden rounded-lg border border-[#7fc8d6]/25 bg-[#0e1317]">
            <img
              src={profileData.portraitUrl}
              alt={`Portrait of ${profileData.fullName}`}
              className="h-full w-full object-cover object-[center_25%] brightness-90 contrast-105 saturate-85"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/55"
            />
            <div
              aria-hidden="true"
              className="animate-scan-line pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-[#7fc8d6]/20 to-transparent"
            />
            <span className="absolute top-3 right-3 rounded bg-black/55 px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] text-[#cfe0e6]">
              IDENTITY FRAME / 01
            </span>
            <span className="absolute bottom-3 left-3 rounded bg-black/55 px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] text-[#eef3f5]">
              PERSONNEL PORTRAIT / ZQ-001
            </span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="lab-subcard rounded-lg p-2.5">
              <span className="block font-mono text-[10px] tracking-[0.08em] text-[#9eb0b9]">
                ROLE
              </span>
              <strong className="mt-1 block text-xs font-semibold text-[#eef3f5]">
                CREATIVE FULL-STACK
              </strong>
            </div>
            <div className="lab-subcard rounded-lg p-2.5">
              <span className="block font-mono text-[10px] tracking-[0.08em] text-[#9eb0b9]">
                STATUS
              </span>
              <strong className="mt-1 block text-xs font-semibold text-[#96d1de]">
                RECORD ACTIVE
              </strong>
            </div>
          </div>

          <div aria-hidden="true" className="mt-3 flex h-4 items-center gap-1">
            {[10, 14, 8, 16, 11, 15, 7, 13, 16, 9, 14, 10].map((h, i) => (
              <span
                key={i}
                className="animate-pulse-bar flex-1 rounded-full bg-gradient-to-b from-[#c8edf5] to-[#4b8594]"
                style={{ height: `${h}px`, animationDelay: `${i * -0.14}s` }}
              />
            ))}
          </div>
        </aside>
      </section>

      {/* Experience */}
      <section>
        <SectionHeading kicker="EXPERIENCE" title="Where I have delivered" />
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {profileData.experience.map((item, idx) => (
            <article
              key={item.role}
              className={`lab-surface spotlight-card rounded-xl p-5 ${
                item.wide || (idx === profileData.experience.length - 1 && idx % 2 === 0)
                  ? 'md:col-span-2'
                  : ''
              }`}
            >
              <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#7fc8d6]">
                {item.kicker}
              </span>
              <h3 className="mt-1.5 text-base font-semibold text-[#eef3f5]">{item.role}</h3>
              {item.summary && (
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#e2eaee]/82">
                  {item.summary}
                </p>
              )}
              {item.bullets && (
                <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-[13.5px] leading-relaxed text-[#e2eaee]/82">
                  {item.bullets.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Focus areas */}
      <section>
        <SectionHeading
          kicker="CORE PRACTICE"
          title="Focus areas"
          description="Five connected engineering focus areas linking architecture, product UX and real-time 3D web."
          badge="05 CONNECTED NODES"
        />
        <div className="lab-surface overflow-hidden rounded-xl">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 font-mono text-[11px] tracking-[0.08em] text-[#9eb0b9]">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7fc8d6]" />
              CORE PRACTICE / SYSTEM MAP
            </span>
            <span>SELECT ANY NODE</span>
          </div>
          <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 lg:grid-cols-5">
            {profileData.focusAreas.map((area, idx) => (
              <button
                key={area}
                type="button"
                onClick={() => onOpenModule('tech-stack')}
                className="lab-subcard spotlight-card group flex flex-col justify-between gap-4 rounded-lg p-3.5 text-left transition-all hover:-translate-y-0.5 hover:border-[#7fc8d6]/50 hover:bg-[#7fc8d6]/8"
              >
                <div className="flex items-center justify-between font-mono text-[11px] text-[#9eb0b9]">
                  <span>0{idx + 1}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#7fc8d6] shadow-[0_0_8px_#7fc8d6]" />
                </div>
                <strong className="text-[13px] leading-snug font-semibold text-[#eef3f5]">
                  {area}
                </strong>
                <div className="flex items-center justify-between border-t border-dashed border-white/12 pt-2 font-mono text-[10px] tracking-[0.08em] text-[#9eb0b9]">
                  <span>EXPLORE</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#7fc8d6] transition-transform group-hover:translate-x-0.5" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Module route cards */}
      <section>
        <SectionHeading
          kicker="NAVIGATION"
          title="Explore modules"
          description="Jump directly into project case files, the technical matrix or direct contact channels."
        />
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {routes.map(({ id, code, title, desc, meta, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => onOpenModule(id)}
              className="lab-surface lab-surface-hover spotlight-card group flex min-h-[180px] flex-col items-start rounded-xl p-5 text-left hover:-translate-y-0.5"
            >
              <span className="font-mono text-[11px] tracking-[0.08em] text-[#9eb0b9]">{code}</span>
              <span className="mt-3.5 grid h-11 w-11 place-items-center rounded-lg border border-[#7fc8d6]/30 bg-[#7fc8d6]/8 text-[#7fc8d6]">
                <Icon className="h-5 w-5" />
              </span>
              <strong className="mt-3 text-[17px] font-semibold text-[#eef3f5]">{title}</strong>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#a9bac3]">{desc}</p>
              <div className="mt-auto flex w-full items-center justify-between pt-4 font-mono text-[11px] tracking-[0.08em] text-[#9eb0b9]">
                <span>{meta}</span>
                <span className="grid h-6 w-6 place-items-center rounded-md border border-white/15 text-[#7fc8d6] transition-transform group-hover:translate-x-1">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-[11px] tracking-[0.08em] text-[#9eb0b9]/75">
        <span>DELOS PERSONNEL SYSTEM / RECORD ZQ-001</span>
        <span>END OF PROFILE</span>
      </footer>
    </div>
  );
}
