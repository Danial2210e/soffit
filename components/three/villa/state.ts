/**
 * Frame-rate state shared by the page and the 3D scene. Plain object on purpose:
 * nothing here re-renders React, and importing it does not pull in three.js.
 */
export const villa = {
  /** Displayed hour, eased toward `target` each frame. */
  time: 17.1, target: 19.6,
  /** 0..1 along the camera path, written by ScrollTrigger; `smooth` is the damped copy. */
  progress: 0, smooth: 0,
  /** 0..1 fog that covers the change of hour, and how far the house sinks (share of screen height). */
  surge: 0, sink: 0,
  /** 0..1 fog that ends the scene and becomes the page background. */
  end: 0,
};

export const HOURS = [
  { id: "noon", label: "Noon", clock: "12:30", t: 12.6, words: "at noon." },
  { id: "golden", label: "Golden hour", clock: "18:10", t: 18.15, words: "at golden hour." },
  { id: "blue", label: "Blue hour", clock: "19:36", t: 19.6, words: "at blue hour." },
  { id: "night", label: "Night", clock: "21:40", t: 21.7, words: "after dark." },
] as const;

/* Timings from MotionSites' "Solar Fog": a quick sink, a swap at the deepest point, a long settle. */
const SINK = 240, RISE = 820, DEPTH = 0.27;
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
let running = 0, queued: number | null = null;

/** Sinks the house into fog, swaps the hour while nobody can see it, and raises it in the new light. */
export function changeHour(t: number, onDip?: (dip: number) => void) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { villa.time = villa.target = t; return; }
  if (running) { queued = t; return; }
  const t0 = performance.now(); let swapped = false;
  const frame = (now: number) => {
    const d = now - t0;
    if (d < SINK) villa.sink = smooth(0, SINK, d) * DEPTH;
    else {
      if (!swapped) { swapped = true; villa.time = villa.target = t; }
      villa.sink = Math.pow(1 - clamp((d - SINK) / RISE), 3.4) * DEPTH;
    }
    villa.surge = smooth(0, SINK * 0.92, d) * (1 - smooth(SINK + 110, SINK + RISE, d));
    onDip?.(smooth(30, 190, d) * (1 - smooth(330, 720, d)));
    if (d < SINK + RISE) running = requestAnimationFrame(frame);
    else { running = 0; villa.sink = villa.surge = 0; onDip?.(0); if (queued !== null) { const q = queued; queued = null; if (q !== villa.target) changeHour(q, onDip); } }
  };
  running = requestAnimationFrame(frame);
}
