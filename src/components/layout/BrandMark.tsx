interface BrandMarkProps {
  className?: string;
}

/**
 * Simbol bintang medis dalam badge biru membulat, terinspirasi emblem klinis modern.
 */
export function BrandMark({ className = 'h-9 w-9' }: BrandMarkProps) {
  return (
    <div
      aria-hidden="true"
      className={`inline-flex items-center justify-center rounded-xl bg-primary text-white shadow-xs ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <path
          d="M12 4.5v15M5.5 8.25l13 7.5M18.5 8.25l-13 7.5"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
