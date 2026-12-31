import { Flame } from 'lucide-react';

interface SealProps {
  className?: string;
}

/**
 * Rotating "sello de brasa" — the page's signature stamp.
 * Text runs along a circular path; the core claims come from the menu data.
 */
export function Seal({ className = '' }: SealProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative flex h-36 w-36 items-center justify-center rounded-full border border-[#F7F1E7]/15 bg-[#0E0C0B]/70 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.8)] backdrop-blur-md ${className}`}
    >
      <svg viewBox="0 0 144 144" className="seal-spin absolute inset-0 h-full w-full">
        <defs>
          <path
            id="seal-path"
            d="M72,72 m-52,0 a52,52 0 1,1 104,0 a52,52 0 1,1 -104,0"
          />
        </defs>
        <text
          fill="rgba(247,241,231,0.82)"
          style={{
            fontFamily: '"Onest", system-ui, sans-serif',
            fontSize: '11.2px',
            fontWeight: 700,
            letterSpacing: '2.2px',
          }}
        >
          <textPath href="#seal-path" startOffset="0">
            100% CARBÓN VEGETAL · MARINADO 24 H ·
          </textPath>
        </text>
      </svg>

      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FF5A1F] text-[#1B1512]">
        <Flame className="h-7 w-7" aria-hidden="true" />
      </span>
    </div>
  );
}
