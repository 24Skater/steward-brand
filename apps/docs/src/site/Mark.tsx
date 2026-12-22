/** The Steward mark, drawn with currentColor. */
export const Mark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 64 82" fill="currentColor" aria-hidden="true" className={className}>
    <rect x="28" y="2" width="8" height="32" rx="4" />
    <rect x="12" y="14" width="40" height="8" rx="4" />
    <rect x="30" y="32" width="4" height="40" rx="2" />
    <rect x="34" y="53" width="13" height="5" rx="2.5" />
    <rect x="34" y="64" width="9" height="5" rx="2.5" />
  </svg>
);
