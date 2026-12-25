export function HannibalCallout() {
  return (
    <aside
      aria-label="UI/UX Portfolio Reference"
      className="my-3.5 w-full rounded-lg border border-[#7fc8d6]/35 border-l-[3px] border-l-[#7fc8d6] bg-gradient-to-br from-[#7fc8d6]/12 to-[#0e1418]/90 px-4 py-3 shadow-[0_8px_22px_rgba(0,0,0,0.22)]"
    >
      <div className="mb-1.5 flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.09em] text-[#9ce0ec] uppercase">
        <span
          aria-hidden="true"
          className="h-2 w-2 shrink-0 rounded-full bg-[#7fc8d6] shadow-[0_0_8px_rgba(127,200,214,0.75)]"
        />
        <span>UI/UX Experience · Hannibal Graphic World</span>
      </div>
      <p className="text-[12.5px] leading-relaxed text-[#e6f0f3]">
        For a richer user experience and the full visual journey of this website, please visit the{' '}
        <strong className="font-semibold text-white">UI/UX Design</strong> section in the{' '}
        <strong className="font-semibold text-white">Graphic World</strong> of my portfolio (
        <strong className="font-semibold text-white">Hannibal</strong>).
      </p>
    </aside>
  );
}
