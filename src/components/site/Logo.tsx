export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden>
        <rect width="34" height="34" rx="7" className="fill-primary" />
        <path d="M9 23V15M15 23V11M21 23V17M27 23H7" className="stroke-primary-foreground" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      </svg>
      <span className="leading-none">
        <span className={`block text-[17px] font-bold ${inverted ? "text-navy-foreground" : "text-navy"}`}>Accounting Software</span>
        <span className={`block text-[12px] font-semibold uppercase tracking-[0.18em] ${inverted ? "text-navy-muted" : "text-primary"}`}>Tanzania</span>
      </span>
    </span>
  );
}
