import { palette } from "../site";

const bars = [
  { color: palette.fire, y: 2, h: 14 },
  { color: palette.market, y: 6, h: 10 },
  { color: palette.signal, y: 0, h: 16 },
  { color: palette.study, y: 8, h: 8 },
];

/** Four project colours, in the same order as the hero grate. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg
      className={className ?? "mark"}
      viewBox="0 0 26 16"
      width="26"
      height="16"
      aria-hidden="true"
    >
      {bars.map((bar, index) => (
        <rect key={bar.color} x={index * 7} y={bar.y} width="5" height={bar.h} fill={bar.color} />
      ))}
    </svg>
  );
}
