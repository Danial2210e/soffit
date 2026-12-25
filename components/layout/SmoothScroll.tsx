"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

let lenis: Lenis | null = null;
export const getLenis = () => lenis;

export function scrollToEl(target: string | HTMLElement, offset = -90) {
  const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
  if (!el) return;
  // Measured from the real scroll position: Lenis' cached one can lag behind a jump made by the browser
  const top = Math.max(0, el.getBoundingClientRect().top + scrollY + offset);
  lenis?.resize();
  if (lenis) lenis.scrollTo(top, { duration: 1.2, force: true });
  else window.scrollTo({ top });
}

export default function SmoothScroll() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1, anchors: { offset: 0 } });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis?.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis?.destroy(); lenis = null; };
  }, []);
  useEffect(() => {
    // Fonts and lazy sections change heights after the first paint
    lenis?.resize();
    const t = setTimeout(() => ScrollTrigger.refresh(), 500);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => clearTimeout(t);
  }, [path]);
  return null;
}
