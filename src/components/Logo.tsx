export function Logo({ tone = "light", className = "" }: { tone?: "light" | "color"; className?: string }) {
  const stroke = tone === "light" ? "#FFFFFF" : "url(#repGrad)";
  const text = tone === "light" ? "#FFFFFF" : "#1F2557";
  const accent = tone === "light" ? "#FFFFFF" : "#159B9B";
  return (
    <span className={`inline-flex items-center gap-2 font-display font-extrabold tracking-tight ${className}`}>
      <svg viewBox="0 0 56 44" className="h-8 w-10 shrink-0" fill="none" aria-label="Replica">
        <defs>
          <linearGradient id="repGrad" x1="0" y1="0" x2="56" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2B2E83" />
            <stop offset="0.5" stopColor="#6D3BD0" />
            <stop offset="1" stopColor="#159B9B" />
          </linearGradient>
        </defs>
        {/* Swoosh: fanned arcs sweeping from lower-left up to the right */}
        <path d="M4 40 C 8 20, 26 6, 50 8" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M6 40 C 11 24, 27 12, 46 14" stroke={stroke} strokeWidth="2" strokeLinecap="round" opacity="0.85" />
        <path d="M9 40 C 14 28, 28 18, 41 20" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
        {/* trailing dots */}
        <circle cx="50" cy="5" r="2" fill={accent} />
        <circle cx="44" cy="9" r="1.5" fill={accent} opacity="0.85" />
        <circle cx="37" cy="14" r="1.2" fill={accent} opacity="0.7" />
        <circle cx="30" cy="9" r="1.5" fill={accent} opacity="0.6" />
      </svg>
      <span className="text-lg leading-none" style={{ color: text }}>
        REPL
        {/* stylized figure as the "I" */}
        <span className="relative -mx-0.5 inline-flex flex-col items-center align-middle">
          <span className="block h-1 w-1 rounded-full" style={{ background: accent }} />
          <span className="mt-0.5 block h-2.5 w-[3px] rounded-sm" style={{ background: accent }} />
        </span>
        CA
      </span>
    </span>
  );
}
