export function BrandMark({ size = 'sm' }: { size?: 'sm' | 'md' | 'lg' }) {
  const boxClass =
    size === 'lg'
      ? 'w-14 h-14 rounded-md border-2 border-ink-border bg-mondrian-blue mondrian-shadow flex items-center justify-center shrink-0 overflow-hidden'
      : size === 'md'
      ? 'w-12 h-12 rounded-md border-2 border-ink-border bg-mondrian-blue mondrian-shadow flex items-center justify-center shrink-0 overflow-hidden'
      : 'w-8 h-8 rounded-sm border-2 border-ink-border bg-mondrian-blue flex items-center justify-center shrink-0 overflow-hidden';

  const svgClass = size === 'lg' ? 'w-10 h-10' : size === 'md' ? 'w-8 h-8' : 'w-6 h-6';

  return (
    <div className={boxClass} aria-hidden="true">
      <svg viewBox="0 0 24 24" className={svgClass} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="13" width="4" height="7" fill="#FFFFFF" stroke="#181C22" strokeWidth="1.2" />
        <rect x="10" y="9" width="4" height="11" fill="#F2B705" stroke="#181C22" strokeWidth="1.2" />
        <rect x="17" y="4" width="4" height="16" fill="#C81E1E" stroke="#181C22" strokeWidth="1.2" />
        <path
          d="M3 9L10 5.5L17 2.5"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
