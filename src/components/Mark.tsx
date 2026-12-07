import { palette } from "../site";

/** One blue, three bars. The mark stays in the page palette. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg
      className={className ?? "mark"}
      viewBox="0 0 20 16"
      width="20"
      height="16"
      aria-hidden="true"
    >
      <rect x="0" y="6" width="4" height="10" fill={palette.accent} />
      <rect x="8" y="2" width="4" height="14" fill={palette.accent} />
      <rect x="16" y="8" width="4" height="8" fill={palette.accent} />
    </svg>
  );
}
