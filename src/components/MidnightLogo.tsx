import { useId } from 'react';

interface MidnightLogoProps {
  className?: string;
}

export function MidnightLogo({ className = 'h-8 w-8' }: MidnightLogoProps) {
  const maskId = useId();

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <mask id={maskId}>
          <rect width="32" height="32" fill="white" />
          <circle cx="16.8" cy="11.2" r="6.4" fill="black" />
        </mask>
      </defs>

      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="8"
        fill="#172133"
        stroke="#334155"
        strokeWidth="1.25"
      />

      {/* Crescent moon */}
      <circle
        cx="13.2"
        cy="14.5"
        r="7.8"
        fill="#38BDF8"
        mask={`url(#${maskId})`}
      />

      {/* Ascending financial growth bars */}
      <rect x="14.5" y="19.5" width="2.5" height="5" rx="0.75" fill="#94A3B8" />
      <rect x="18.3" y="16.5" width="2.5" height="8" rx="0.75" fill="#38BDF8" />
      <rect x="22.1" y="13" width="2.5" height="11.5" rx="0.75" fill="#34D399" />

      {/* Upward financial growth trend arrow */}
      <path
        d="M14.2 15.2L18.4 11.6L20.8 13.1L24.8 8.4"
        stroke="#F8FAFC"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22.1 8.3H24.9V11.1"
        stroke="#F8FAFC"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
