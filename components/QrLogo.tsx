export function QrLogo({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.75}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 7h6V3H3v4zm0 14h6v-4H3v4zm12 0h6v-4h-6v4zm0-14v4h6V3h-6zM9 9h6v6H9V9z"
      />
    </svg>
  );
}
