// Time-based easing for authored, non-monetary visual sequences.
export const PROFILE = Object.freeze({
  acceleration: 0.22,
  deceleration: 0.30,
  cruiseMsPerCell: 110,
});
const A = PROFILE.acceleration;
const D = PROFILE.deceleration;
const AREA = 1 - (A + D) / 2;

// Integral of smoothstep velocity 3u² - 2u³ over [0,u].
function integral(u: number): number { return u*u*u*(1-u/2); }

export function durationForCells(cells: number): number {
  if (!Number.isSafeInteger(cells) || cells < 1) throw new Error('Invalid travel distance');
  const duration = cells * PROFILE.cruiseMsPerCell / AREA;
  if (!Number.isFinite(duration)) throw new Error('Invalid duration');
  return duration;
}

/** Normalized traveled distance, not speed. Continuous position, speed and acceleration. */
export function motionProgress(elapsedMs: number, durationMs: number): number {
  if (!Number.isFinite(elapsedMs) || !Number.isFinite(durationMs) || durationMs <= 0) throw new Error('Invalid motion timing');
  if (elapsedMs <= 0) return 0;
  if (elapsedMs >= durationMs) return 1;
  const t = elapsedMs / durationMs;
  let distance: number;
  if (t < A) distance = A * integral(t / A);
  else if (t <= 1-D) distance = A/2 + (t-A);
  else distance = AREA - D * integral((1-t)/D);
  return Math.max(0, Math.min(1, distance/AREA));
}
