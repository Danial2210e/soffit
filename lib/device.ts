"use client";
import { useEffect, useState } from "react";

export type Tier = "high" | "low" | "still";

/** Picks how much 3D this device should be asked to draw. */
export function detectTier(): Tier {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return "still";
  if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return "still";
  const gl = document.createElement("canvas").getContext("webgl2");
  if (!gl) return "still";
  const ext = gl.getExtension("WEBGL_debug_renderer_info");
  const name = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : "";
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  if (/swiftshader|llvmpipe|software|basic render/i.test(name)) return "still";
  return matchMedia("(pointer: coarse)").matches || innerWidth < 900 || (navigator.hardwareConcurrency ?? 8) <= 4 ? "low" : "high";
}
export function useTier() {
  const [t, set] = useState<Tier | null>(null);
  useEffect(() => set(detectTier()), []);
  return t;
}
/** True while the element is within `margin` of the viewport; `seen` stays true after the first time. */
export function useNear(ref: React.RefObject<Element | null>, margin = "300px") {
  const [s, set] = useState({ near: false, seen: false });
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => set((p) => ({ near: e.isIntersecting, seen: p.seen || e.isIntersecting })), { rootMargin: margin });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [ref, margin]);
  return s;
}
export function go(href: string) { window.dispatchEvent(new CustomEvent("soffit:go", { detail: href })); }
