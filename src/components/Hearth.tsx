import { useEffect, useRef } from "react";
import { ease } from "../ease";
import { palette } from "../site";
import { formatSast } from "./Clock";

const COUNT = 32;

function barFill(value: number) {
  if (value > 0.72) return palette.accent;
  if (value > 0.5) return palette.slateMid;
  return palette.slate;
}

function draw(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  bars: number[],
  time: string,
) {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = palette.card;
  ctx.fillRect(0, 0, width, height);

  const gap = Math.max(4, width / 160);
  const barWidth = (width - gap * (COUNT + 1)) / COUNT;
  const floor = height - 28;
  const maxHeight = height * 0.7;

  bars.forEach((value, index) => {
    const barHeight = Math.max(6, value * maxHeight);
    const x = gap + index * (barWidth + gap);
    ctx.fillStyle = barFill(value);
    ctx.fillRect(x, floor - barHeight, barWidth, barHeight);
  });

  ctx.font = "400 12px 'IBM Plex Mono', ui-monospace, monospace";
  ctx.textBaseline = "top";
  ctx.fillStyle = palette.secondary;
  ctx.fillText("Johannesburg", 16, 16);
  ctx.fillStyle = palette.accent;
  ctx.fillText(time, 16, 34);
}

export function Hearth() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let heat = 0.62;
    let visible = true;
    let frame = 0;
    let running = false;
    const started = performance.now();
    let clock = formatSast();

    const paint = (now: number) => {
      const intro = reduce ? 1 : ease(Math.min(1, (now - started) / 900));
      const seconds = reduce ? 1.1 : (now - started) / 1000;
      const values = Array.from({ length: COUNT }, (_, index) => {
        const x = index / (COUNT - 1);
        const wave = 0.46 + 0.18 * Math.sin(seconds * 0.7 + index * 0.34);
        const bump = Math.exp(-(x - heat) * (x - heat) * 14) * 0.14;
        return Math.min(1, (wave + bump) * intro);
      });
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const width = Math.max(1, rect.width);
      const height = Math.max(1, rect.height);
      const storeW = Math.round(width * dpr);
      const storeH = Math.round(height * dpr);
      if (canvas.width !== storeW || canvas.height !== storeH) {
        canvas.width = storeW;
        canvas.height = storeH;
      }
      draw(context, width, height, values, clock);
    };

    const tick = (now: number) => {
      running = true;
      if (!visible) {
        running = false;
        return;
      }
      paint(now);
      if (reduce) {
        running = false;
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!running && visible) frame = requestAnimationFrame(tick);
    };

    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0) return;
      heat = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      if (reduce) paint(performance.now());
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      heat = Math.min(1, Math.max(0, heat + (event.key === "ArrowRight" ? 0.06 : -0.06)));
      if (reduce) paint(performance.now());
    };

    const clockId = window.setInterval(() => {
      clock = formatSast();
      if (reduce || !running) paint(performance.now());
    }, 30_000);

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (visible) start();
    });
    observer.observe(wrap);

    const resize = new ResizeObserver(() => paint(performance.now()));
    resize.observe(wrap);
    wrap.addEventListener("pointermove", onPointer);
    wrap.addEventListener("keydown", onKey);

    const ready = document.fonts?.ready ?? Promise.resolve();
    void ready.then(() => start());

    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(clockId);
      observer.disconnect();
      resize.disconnect();
      wrap.removeEventListener("pointermove", onPointer);
      wrap.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div
      className="hearth"
      ref={wrapRef}
      tabIndex={0}
      role="img"
      aria-label="A quiet bar field in navy and blue. The bars follow the pointer. Arrow keys move the emphasis."
    >
      <canvas ref={canvasRef} />
    </div>
  );
}
