interface SealProps {
  className?: string;
  size?: number;
}

/**
 * A restrained, original decorative mark: two overlapping arcs echoing
 * "joined hands within a circle" — the same idea behind the Ku-DoKu emblem —
 * without reproducing the client's actual logo artwork.
 */
export default function Seal({ className = '', size = 48 }: SealProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="22.5" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <path
        d="M14 30c2.5-6 6-9 10-9s7.5 3 10 9"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M18 32c1.6-4.2 3.6-6.3 6-6.3s4.4 2.1 6 6.3"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="24" cy="16" r="1.6" fill="currentColor" />
    </svg>
  );
}
