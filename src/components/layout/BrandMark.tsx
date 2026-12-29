interface BrandMarkProps {
  className?: string;
}

/**
 * Markah registrasi bidang anatomi (sagital & aksial) dengan titik pusat karmin arteri.
 */
export function BrandMark({ className = 'h-8 w-8' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect x="1" y="1" width="30" height="30" rx="2" stroke="#14191D" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="8.5" stroke="#14191D" strokeWidth="1.25" />
      <path d="M16 4.5v23M4.5 16h23" stroke="#14191D" strokeWidth="1.25" strokeOpacity="0.65" />
      <circle cx="16" cy="16" r="2.6" fill="#8E1F24" />
    </svg>
  );
}
