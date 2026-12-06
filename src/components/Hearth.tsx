import { useEffect, useRef } from "react";
import { ease } from "../ease";
import { formatSast } from "./Clock";

const BASE = [0.28, 0.36, 0.32, 0.48, 0.44, 0.62, 0.55, 0.74, 0.66, 0.9, 0.74, 0.58, 0.4, 0.3];
const SHEET_W = 400;
const SHEET_H = 520;

function targetHeight(index: number, heat: number) {
  const x = index / (BASE.length - 1);
  const delta = x - heat;
  const bump = Math.exp(-delta * delta * 22) * 0.28;
  return Math.min(1, BASE[index] * 0.86 + bump);
}

function barFill(height: number) {
  if (height > 0.78) return "#9a3412";
  if (height > 0.55) return "#c4622d";
  return "#c4b5a4";
}

function draw(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  bars: number[],
  time: string,
) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const scale = Math.min(width / SHEET_W, height / SHEET_H);
  ctx.save();
  ctx.translate((width - SHEET_W * scale) / 2, (height - SHEET_H * scale) / 2);
  ctx.scale(scale, scale);
  ctx.lineJoin = "miter";

  ctx.strokeStyle = "rgba(31, 27, 22, 0.28)";
  ctx.lineWidth = 1;
  ctx.strokeRect(18.5, 14.5, 363, 491);

  ctx.fillStyle = "#3a322c";
  ctx.fillRect(132, 40, 136, 312);

  ctx.strokeStyle = "rgba(247, 244, 238, 0.09)";
  ctx.beginPath();
  for (let y = 58; y < 188; y += 16) {
    ctx.moveTo(132, y + 0.5);
    ctx.lineTo(268, y + 0.5);
  }
  ctx.stroke();

  ctx.fillStyle = "#2c2622";
  ctx.fillRect(84, 196, 164, 16);

  ctx.fillStyle = "#4a4038";
  ctx.fillRect(48, 352, 236, 36);
  ctx.fillStyle = "rgba(247, 244, 238, 0.14)";
  ctx.fillRect(48, 369, 236, 1);

  ctx.globalCompositeOperation = "destination-out";
  ctx.fillStyle = "#000";
  ctx.fillRect(176, 40, 40, 100);
  ctx.beginPath();
  ctx.moveTo(176, 140);
  ctx.lineTo(216, 140);
  ctx.lineTo(240, 188);
  ctx.lineTo(152, 188);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(154, 220);
  ctx.lineTo(214, 220);
  ctx.lineTo(240, 262);
  ctx.lineTo(240, 352);
  ctx.lineTo(146, 352);
  ctx.lineTo(146, 246);
  ctx.closePath();
  ctx.fill();
  ctx.globalCompositeOperation = "source-over";

  ctx.fillStyle = "#241e1a";
  ctx.beginPath();
  ctx.moveTo(208, 236);
  ctx.lineTo(240, 268);
  ctx.lineTo(240, 352);
  ctx.lineTo(204, 352);
  ctx.closePath();
  ctx.fill();

  const box = { x: 152, y: 246, w: 78, h: 100 };
  const gap = 3;
  const barWidth = (box.w - gap * (bars.length - 1)) / bars.length;
  bars.forEach((value, index) => {
    const barHeight = Math.max(6, value * box.h);
    const x = box.x + index * (barWidth + gap);
    const y = box.y + box.h - barHeight;
    ctx.fillStyle = barFill(value);
    ctx.fillRect(x, y, barWidth, barHeight);
  });

  ctx.strokeStyle = "rgba(31, 27, 22, 0.4)";
  ctx.beginPath();
  ctx.moveTo(148, 346.5);
  ctx.lineTo(236, 346.5);
  ctx.moveTo(148, 351.5);
  ctx.lineTo(232, 351.5);
  ctx.stroke();

  ctx.strokeStyle = "rgba(31, 27, 22, 0.35)";
  ctx.beginPath();
  ctx.moveTo(32, 388.5);
  ctx.lineTo(348, 388.5);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(32, 416.5);
  ctx.lineTo(368, 416.5);
  ctx.moveTo(248, 416.5);
  ctx.lineTo(248, 492);
  ctx.stroke();

  ctx.font = "400 12px 'IBM Plex Mono', ui-monospace, monospace";
  ctx.textBaseline = "top";
  ctx.fillStyle = "#5e554a";
  ctx.fillText("Hearth section", 32, 430);
  ctx.fillText("Johannesburg", 32, 450);
  ctx.fillStyle = "#9a3412";
  ctx.fillText(time, 32, 470);
  ctx.fillStyle = "#6f675c";
  ctx.fillText("Sheet 01", 262, 430);
  ctx.fillText("As drawn", 262, 450);

  ctx.restore();
}

export function Hearth() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let heat = 0.64;
    const heights = BASE.map((_, index) => (reduce ? targetHeight(index, heat) : 0));
    const targets = BASE.map((_, index) => targetHeight(index, heat));
    const introStart = performance.now();
    let visible = true;
    let frame = 0;
    let running = false;

    const paint = (now: number) => {
      const intro = reduce ? 1 : ease(Math.min(1, (now - introStart) / 720));
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, rect.width);
      const height = Math.max(1, rect.height);
      const storeW = Math.round(width * dpr);
      const storeH = Math.round(height * dpr);
      if (canvas.width !== storeW || canvas.height !== storeH) {
        canvas.width = storeW;
        canvas.height = storeH;
      }
      draw(
        context,
        width,
        height,
        heights.map((value) => value * intro),
        formatSast(),
      );
      return intro;
    };

    const tick = (now: number) => {
      running = true;
      const intro = paint(now);
      let moving = intro < 1;
      if (!reduce) {
        for (let index = 0; index < heights.length; index += 1) {
          const next = heights[index] + (targets[index] - heights[index]) * 0.16;
          if (Math.abs(targets[index] - next) > 0.004) moving = true;
          heights[index] = Math.abs(targets[index] - next) > 0.004 ? next : targets[index];
        }
      }
      if (moving && visible) frame = requestAnimationFrame(tick);
      else running = false;
    };

    const start = () => {
      if (!running && visible) frame = requestAnimationFrame(tick);
    };

    const setHeat = (next: number) => {
      heat = Math.min(1, Math.max(0, next));
      BASE.forEach((_, index) => {
        targets[index] = targetHeight(index, heat);
        if (reduce) heights[index] = targets[index];
      });
      if (reduce) paint(performance.now());
      else start();
    };

    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0) return;
      setHeat((event.clientX - rect.left) / rect.width);
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      setHeat(heat + (event.key === "ArrowRight" ? 0.08 : -0.08));
    };

    const clock = window.setInterval(() => {
      if (!running) paint(performance.now());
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
      window.clearInterval(clock);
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
      aria-label="Section drawing of a fireplace. Bars in the opening follow the pointer, like stock in a grate. Arrow keys move the heat."
    >
      <canvas ref={canvasRef} />
    </div>
  );
}
