/** A small outlined branch with a bud. Decorative. */
export function Sprig({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 96"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M32 94C30 74 31 52 38 28" />
      <path d="M31 74c-10 1-17-4-20-13 10-1 17 4 20 13ZM31.5 62c9-1 15-7 16-16-9 1-15 7-16 16ZM33 48c-9-1-14-6-16-14 9 0 14 5 16 14Z" />
      <path d="M38 28c-8-4-9-13-4-21 3 2 5 4 6 7 2-2 5-4 8-4 1 9-2 16-10 18ZM40 14c-1 4-2 8-2 14" />
    </svg>
  );
}
