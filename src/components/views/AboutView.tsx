import { useState } from 'react';
import {
  ArrowRight,
  Box,
  Check,
  Copy,
  Cpu,
  Github,
  Globe,
  Palette,
  Layers,
  Linkedin,
  Mail,
  Phone,
  Send,
  Sparkles,
  User,
} from 'lucide-react';
import { profileData } from '../../data/profile';
import type { ModuleId, SocialChannel } from '../../types/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

const CHANNEL_ICON: Record<SocialChannel['id'], typeof Github> = {
  github: Github,
  linkedin: Linkedin,
  behance: Palette,
  pinterest: Globe,
  telegram: Send,
  email: Mail,
  phone: Phone,
};

const INTEREST_ICONS = [Cpu, Sparkles, Layers, Box, Layers];

interface AboutViewProps {
  onOpenModule: (id: ModuleId) => void;
}

export function AboutView({ onOpenModule }: AboutViewProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // Clipboard API may be blocked in non-HTTPS contexts
    }
  };

  return (
    <div className="space-y-8">
      {/* Personnel hero + Academic card */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)]">
        <div className="lab-surface flex flex-col justify-between rounded-xl p-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-[#96d1de] uppercase">
              <User className="h-3.5 w-3.5" />
              <span>PERSONNEL PROFILE</span>
              <span className="border-l border-white/15 pl-2.5 text-[#9eb0b9]">RECORD ZQ-001</span>
            </div>

            <h1 className="mt-3 text-[clamp(32px,4vw,48px)] leading-[1.08] font-bold tracking-[-0.03em] text-[#eef3f5]">
              More than
              <br />
              <span className="font-medium text-[#7fc8d6]">one discipline.</span>
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-[#e2eaee]/84">
              {profileData.education}
            </p>
          </div>

          <div className="mt-6 flex items-center gap-2 border-t border-white/12 pt-3.5 font-mono text-[11px] tracking-[0.08em] text-[#9eb0b9]">
            <Layers className="h-3.5 w-3.5 text-[#7fc8d6]" />
            ENGINEERING × DESIGN × PRODUCT × CREATIVE TECH
          </div>
        </div>

        <aside className="lab-surface relative flex flex-col justify-center gap-3 overflow-hidden rounded-xl p-6">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2 -bottom-6 font-sans text-[110px] leading-none font-extrabold text-white/[0.035]"
          >
            04
          </span>
          <span className="font-mono text-[11px] tracking-[0.1em] text-[#96d1de]">
            ACADEMIC RECORD / 01
          </span>
          <div className="flex items-center gap-3.5">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-lg border border-[#7fc8d6]/35 bg-[#7fc8d6]/10 font-mono text-lg font-semibold text-[#eef3f5]">
              CE
            </span>
            <strong className="text-[clamp(20px,2.2vw,25px)] leading-tight font-bold tracking-[-0.025em] text-[#eef3f5]">
              Computer
              <br />
              Engineering
            </strong>
          </div>

          <div className="mt-1 grid grid-cols-[auto_1fr_auto] items-center gap-3">
            <span className="font-mono text-lg font-semibold text-[#eef3f5]">2023</span>
            <span className="relative h-px bg-gradient-to-r from-[#7fc8d6]/40 to-[#eef3f5]">
              <span className="absolute top-1/2 right-0 h-2 w-2 translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7fc8d6] shadow-[0_0_8px_#7fc8d6]" />
            </span>
            <span className="font-mono text-lg font-semibold text-[#7fc8d6]">NOW</span>
          </div>

          <p className="text-[13px] text-[#e2eaee]/80">Current academic path</p>
          <span className="font-mono text-[10.5px] tracking-[0.08em] text-[#9eb0b9]">
            2023 — PRESENT / IN PROGRESS
          </span>
        </aside>
      </section>

      {/* Professional interests */}
      <section>
        <SectionHeading
          kicker="01 / INTEREST MATRIX"
          title="Professional interests"
          description="Five areas connected through creative technology."
          badge="PERSONNEL MAP"
        />

        <div className="lab-surface grid grid-cols-1 overflow-hidden rounded-xl lg:grid-cols-[minmax(0,1fr)_240px]">
          <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2">
            {profileData.interests.map((interest, idx) => {
              const Icon = INTEREST_ICONS[idx] ?? Layers;
              const isLastOdd =
                idx === profileData.interests.length - 1 && profileData.interests.length % 2 === 1;
              return (
                <button
                  key={interest.title}
                  type="button"
                  onClick={() => onOpenModule('tech-stack')}
                  className={`lab-subcard spotlight-card group flex items-center gap-3 rounded-lg border-l-[3px] border-l-[#7fc8d6]/70 px-3.5 py-3.5 text-left transition-all hover:-translate-y-0.5 hover:border-[#7fc8d6]/55 hover:bg-[#7fc8d6]/8 ${
                    isLastOdd ? 'sm:col-span-2' : ''
                  }`}
                >
                  <span className="font-mono text-[11px] text-[#7fc8d6]">0{idx + 1}</span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#7fc8d6]/30 bg-[#7fc8d6]/10 text-[#7fc8d6]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="block font-mono text-[10px] tracking-[0.08em] text-[#9eb0b9]">
                      INTEREST AREA / 0{idx + 1}
                    </span>
                    <strong className="mt-0.5 block text-sm font-semibold text-[#eef3f5]">
                      {interest.title}
                    </strong>
                    <span className="block font-mono text-[10px] text-[#9eb0b9]">
                      {interest.descriptor}
                    </span>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#9eb0b9] transition-transform group-hover:translate-x-1 group-hover:text-[#7fc8d6]" />
                </button>
              );
            })}
          </div>

          <aside className="flex flex-col justify-center gap-2.5 border-t border-white/10 bg-[#7fc8d6]/[0.04] p-5 lg:border-t-0 lg:border-l">
            <span className="font-mono text-[10.5px] tracking-[0.08em] text-[#7fc8d6]">
              PERSONNEL INTERESTS / NETWORK STATUS
            </span>
            <strong className="text-[22px] leading-tight font-bold text-[#eef3f5]">
              0{profileData.interests.length} ACTIVE DOMAINS
            </strong>
            <p className="text-xs leading-relaxed text-[#e2eaee]/80">
              Five connected fields across software, design, interaction and real-time 3D web.
            </p>
            <div aria-hidden="true" className="mt-1 flex h-4 items-end gap-1">
              {[8, 13, 16, 10, 14].map((h, i) => (
                <span
                  key={i}
                  className="animate-pulse-bar flex-1 rounded-xs bg-gradient-to-b from-[#d9f3f8] to-[#528a99]"
                  style={{ height: `${h}px`, animationDelay: `${i * -0.2}s` }}
                />
              ))}
            </div>
          </aside>
        </div>
      </section>

      {/* Contact channels */}
      <section>
        <SectionHeading
          kicker="02 / CONNECTION ROUTING"
          title="Open a channel"
          description="Full-time remote, freelance, or part-time — flexible with European & North American time zones."
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {profileData.channels.map((ch, idx) => {
            const Icon = CHANNEL_ICON[ch.id];
            const isExternal = ch.kind === 'social';
            const copied = copiedId === ch.id;
            return (
              <article
                key={ch.id}
                className="lab-surface lab-surface-hover spotlight-card flex flex-col justify-between rounded-xl p-4"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] text-[#9eb0b9]">0{idx + 1}</span>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[#7fc8d6]/30 bg-[#7fc8d6]/8 text-[#7fc8d6]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="block font-mono text-[10px] tracking-[0.08em] text-[#9eb0b9]">
                      {ch.kind === 'direct' ? 'DIRECT CHANNEL' : 'SOCIAL PROFILE'}
                    </span>
                    <strong className="block text-sm font-semibold text-[#eef3f5]">
                      {ch.label}
                    </strong>
                  </div>
                  <span className="h-2 w-2 rounded-full bg-[#7fc8d6] shadow-[0_0_8px_#7fc8d6]" />
                </div>

                <p className="mt-3.5 text-[13px] break-all text-[#e2eaee]/84">{ch.value}</p>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-[11px]">
                  <a
                    href={ch.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-1.5 text-[#9ce0ec] transition-colors hover:text-white"
                  >
                    OPEN CHANNEL
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy(ch.id, ch.value)}
                    className="inline-flex items-center gap-1 rounded-md border border-white/15 px-2.5 py-1 text-[10.5px] text-[#c8d6dc] transition-colors hover:border-[#7fc8d6]/50 hover:text-white"
                  >
                    {copied ? <Check className="h-3 w-3 text-[#7fc8d6]" /> : <Copy className="h-3 w-3" />}
                    {copied ? 'COPIED' : 'COPY'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-[11px] tracking-[0.08em] text-[#9eb0b9]/75">
        <span>DELOS PERSONNEL SYSTEM</span>
        <span>END OF PERSONNEL FILE</span>
      </footer>
    </div>
  );
}
