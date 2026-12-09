import { theme } from "../app/lib";

type OrnamentProps = {
  className?: string;
};

export const CornerOrnament = ({ className = "" }: OrnamentProps) => (
  <svg
    aria-hidden="true"
    focusable="false"
    viewBox="0 0 80 80"
    fill="none"
    className={`pointer-events-none absolute ${theme.ornament} ${className}`}
  >
    <path d="M4 30V4h26M4 47A43 43 0 0 0 47 4M4 63A59 59 0 0 0 63 4" stroke="currentColor" strokeWidth="1" />
    <path d="M17 8l2.2 5.8L25 16l-5.8 2.2L17 24l-2.2-5.8L9 16l5.8-2.2L17 8Z" stroke="currentColor" strokeWidth="1" />
    <circle cx="42" cy="12" r="2" fill="currentColor" />
    <circle cx="12" cy="42" r="2" stroke="currentColor" strokeWidth="1" />
    <path d="M30 30l5 5m-2.5-6v7" stroke="currentColor" strokeWidth="1" />
  </svg>
);

export const CelestialDivider = ({ className = "" }: OrnamentProps) => (
  <div aria-hidden="true" className={`pointer-events-none flex items-center gap-2 ${theme.ornament} ${className}`}>
    <span className="h-px flex-1 bg-current" />
    <svg focusable="false" viewBox="0 0 50 16" fill="none" className="h-4 w-12 shrink-0">
      <circle cx="7" cy="8" r="2" stroke="currentColor" />
      <path d="M9 8h10m12 0h10M25 2l3 6-3 6-3-6 3-6Z" stroke="currentColor" />
      <circle cx="43" cy="8" r="2" fill="currentColor" />
    </svg>
    <span className="h-px flex-1 bg-current" />
  </div>
);
