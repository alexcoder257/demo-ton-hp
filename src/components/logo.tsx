export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id="lg-coil" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#59a8ff" />
          <stop offset="1" stopColor="#1558c0" />
        </linearGradient>
      </defs>
      <rect x="9" y="6" width="20" height="20" rx="4" fill="#bcd8ff" />
      <circle cx="10" cy="16" r="10" fill="url(#lg-coil)" />
      <circle cx="10" cy="16" r="6.5" fill="none" stroke="#fff" strokeWidth="1.5" opacity=".7" />
      <circle cx="10" cy="16" r="3.2" fill="#fff" />
    </svg>
  );
}

export function Logo({ light = false, size = 32 }: { light?: boolean; size?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark size={size} />
      <span className={`text-lg font-extrabold tracking-tight ${light ? "text-white" : "text-ink"}`}>
        Tôn<span className={light ? "text-cyan-200" : "text-gradient"}>Link</span>
      </span>
    </span>
  );
}
