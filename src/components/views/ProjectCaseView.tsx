import { ArrowLeft, ExternalLink, FolderKanban, Layers, Target } from 'lucide-react';
import { projectsData } from '../../data/projects';
import type { ProjectRecord } from '../../types/portfolio';
import { HannibalCallout } from '../ui/HannibalCallout';
import { SectionHeading } from '../ui/SectionHeading';

interface ProjectCaseViewProps {
  project: ProjectRecord;
  onBack: () => void;
}

export function ProjectCaseView({ project, onBack }: ProjectCaseViewProps) {
  const index = projectsData.findIndex((p) => p.id === project.id);
  const recordNum = String(index + 1).padStart(2, '0');
  const totalNum = String(projectsData.length).padStart(2, '0');

  return (
    <div className="space-y-7">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.08em] text-[#9ce0ec] transition-colors hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        RETURN TO ARCHIVE
      </button>

      {/* Hero split */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
        <div className="lab-surface flex flex-col items-start rounded-xl p-6">
          <div className="font-mono text-[11px] tracking-[0.08em] text-[#96d1de]">
            SELECTED PROJECT · RECORD {recordNum} / {totalNum}
          </div>

          <h1 className="mt-3 text-[clamp(30px,4vw,46px)] leading-[1.06] font-bold tracking-[-0.03em] text-[#eef3f5]">
            {project.title}
          </h1>

          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-[#7fc8d6]/30 bg-[#7fc8d6]/10 px-2.5 py-1 font-mono text-[11px] text-[#bfe8f1]">
              {project.category}
            </span>
            {project.status && (
              <span className="rounded-md border border-amber-300/40 bg-amber-400/12 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-amber-200">
                {project.status}
              </span>
            )}
          </div>

          <p className="mt-4 text-[13.5px] leading-[1.75] text-[#e2eaee]/84">
            {project.description}
          </p>

          {project.showHannibalCallout && <HannibalCallout />}

          <div className="mt-auto flex flex-wrap gap-2.5 pt-5">
            {project.links.source && (
              <a
                href={project.links.source}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#7fc8d6]/45 bg-[#7fc8d6]/12 px-4 py-2.5 font-mono text-xs font-semibold tracking-[0.08em] text-[#eef8fb] transition-colors hover:border-[#7fc8d6]/80 hover:bg-[#7fc8d6]/22"
              >
                VIEW SOURCE ON GITHUB
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            {project.links.sourceComingSoon && (
              <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-white/25 bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-semibold tracking-[0.08em] text-[#b4c6cf]">
                GitHub: Coming soon
              </span>
            )}
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#7fc8d6]/45 bg-[#7fc8d6]/12 px-4 py-2.5 font-mono text-xs font-semibold tracking-[0.08em] text-[#eef8fb] transition-colors hover:border-[#7fc8d6]/80 hover:bg-[#7fc8d6]/22"
              >
                VISIT LIVE SITE
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 font-mono text-xs font-semibold tracking-[0.08em] text-[#dce6ea] transition-colors hover:border-[#7fc8d6]/45 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              ALL PROJECTS
            </button>
          </div>
        </div>

        <div className="lab-surface overflow-hidden rounded-xl">
          <img
            src={project.coverImage}
            alt={project.title}
            className="aspect-video h-full w-full bg-black object-contain"
          />
        </div>
      </section>

      {/* Screenshots gallery */}
      {project.gallery.length > 0 && (
        <section>
          <div
            className={`grid grid-cols-1 gap-3 ${
              project.gallery.length >= 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'
            }`}
          >
            {project.gallery.map((imgUrl, idx) => (
              <img
                key={imgUrl}
                src={imgUrl}
                alt={`${project.title} screen ${idx + 2}`}
                loading="lazy"
                className="aspect-video w-full rounded-lg border border-white/12 object-cover"
              />
            ))}
          </div>
        </section>
      )}

      {/* Case anatomy */}
      <section>
        <SectionHeading
          kicker="CASE ANATOMY"
          title="Inside the project"
          description="Scope, contribution and technologies."
        />
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <article className="lab-surface rounded-xl p-5">
            <span className="font-mono text-[11px] text-[#9eb0b9]">01 / BRIEF</span>
            <span className="my-3 grid h-9 w-9 place-items-center rounded-lg border border-[#7fc8d6]/30 bg-[#7fc8d6]/10 text-[#7fc8d6]">
              <FolderKanban className="h-4 w-4" />
            </span>
            <h3 className="text-base font-semibold text-[#eef3f5]">The project</h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#e2eaee]/82">
              {project.description}
            </p>
          </article>

          <article className="lab-surface rounded-xl p-5">
            <span className="font-mono text-[11px] text-[#9eb0b9]">02 / ROLE</span>
            <span className="my-3 grid h-9 w-9 place-items-center rounded-lg border border-[#7fc8d6]/30 bg-[#7fc8d6]/10 text-[#7fc8d6]">
              <Target className="h-4 w-4" />
            </span>
            <h3 className="text-base font-semibold text-[#eef3f5]">My contribution</h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#e2eaee]/82">
              {project.contribution}
            </p>
          </article>

          <article className="lab-surface rounded-xl p-5">
            <span className="font-mono text-[11px] text-[#9eb0b9]">03 / STACK</span>
            <span className="my-3 grid h-9 w-9 place-items-center rounded-lg border border-[#7fc8d6]/30 bg-[#7fc8d6]/10 text-[#7fc8d6]">
              <Layers className="h-4 w-4" />
            </span>
            <h3 className="text-base font-semibold text-[#eef3f5]">Technologies</h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/12 bg-white/[0.035] px-2.5 py-1 font-mono text-[11px] text-[#cfe0e7]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* Engineering highlights */}
      {project.highlights.length > 0 && (
        <section>
          <SectionHeading kicker="ENGINEERING NOTES" title="How it is built" />
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {project.highlights.map(([heading, body], idx) => (
              <article
                key={heading}
                className={`lab-surface rounded-xl p-5 ${
                  idx === project.highlights.length - 1 && project.highlights.length % 2 === 1
                    ? 'md:col-span-2'
                    : ''
                }`}
              >
                <span className="font-mono text-[11px] font-semibold text-[#7fc8d6]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-1.5 text-[15px] font-semibold text-[#eef3f5]">{heading}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#e2eaee]/82">{body}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-[11px] tracking-[0.08em] text-[#9eb0b9]/75">
        <span>DELOS ARCHIVE / CASE FILE {recordNum}</span>
        <span>END OF RECORD</span>
      </footer>
    </div>
  );
}
