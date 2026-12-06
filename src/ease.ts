/** cubic-bezier(0.22, 1, 0.36, 1). The only easing on the page. */
export function ease(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  let guess = t;
  for (let i = 0; i < 6; i += 1) {
    const x = curve(guess, 0.22, 0.36) - t;
    const dx = derivative(guess, 0.22, 0.36);
    if (Math.abs(x) < 1e-4 || dx === 0) break;
    guess = Math.min(1, Math.max(0, guess - x / dx));
  }
  return curve(guess, 1, 1);
}

function curve(t: number, p1: number, p2: number) {
  const u = 1 - t;
  return 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t;
}

function derivative(t: number, p1: number, p2: number) {
  const u = 1 - t;
  return 3 * u * u * p1 + 6 * u * t * (p2 - p1) + 3 * t * t * (1 - p2);
}
