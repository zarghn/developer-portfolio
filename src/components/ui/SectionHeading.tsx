interface SectionHeadingProps {
  kicker: string;
  title: string;
  description?: string;
  badge?: string;
}

export function SectionHeading({ kicker, title, description, badge }: SectionHeadingProps) {
  return (
    <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
      <div>
        <span className="block font-mono text-[11px] font-medium tracking-[0.08em] text-[#96d1de] uppercase">
          {kicker}
        </span>
        <h2 className="mt-1 text-[clamp(20px,2.2vw,25px)] leading-tight font-semibold tracking-[-0.025em] text-[#eef3f5]">
          {title}
        </h2>
        {description && (
          <p className="mt-1 text-[13.5px] leading-relaxed text-[#e2eaee]/80">{description}</p>
        )}
      </div>
      {badge && (
        <span className="font-mono text-[11px] tracking-[0.08em] text-[#b0c0c8]/75 uppercase">
          {badge}
        </span>
      )}
    </div>
  );
}
