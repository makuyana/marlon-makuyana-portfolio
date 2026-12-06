type Props = {
  className?: string;
  title?: string;
};

/** Fireplace mark from FelonzoBuy. The signature on this page. */
export function Mark({ className, title }: Props) {
  return (
    <svg
      className={className ?? "mark"}
      viewBox="0 0 64 64"
      width="20"
      height="20"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      aria-label={title}
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M26 6h12v8H26zM8 14h48v32H8zM18 40V32a14 9 0 0 1 28 0v8H18zM4 46h56v8H4z"
      />
    </svg>
  );
}
