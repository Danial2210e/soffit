"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { getLenis, scrollToEl } from "./SmoothScroll";

/**
 * Two slabs slide across from opposite sides, meet along a lit seam, then part on the next page.
 * Listens for clicks on ordinary internal links, so pages keep using next/link.
 */
export default function PageTransition() {
  const root = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const path = usePathname();
  const busy = useRef(false);
  const safety = useRef<ReturnType<typeof setTimeout>>(undefined);

  const open = () => {
    const el = root.current; if (!el || !busy.current) return;
    clearTimeout(safety.current); busy.current = false;
    const [a, b, s] = Array.from(el.children);
    gsap.timeline({ onComplete: () => gsap.set(el, { visibility: "hidden" }) })
      .to(s, { opacity: 0, duration: 0.25 }, 0.05)
      .to(a, { yPercent: -101, duration: 0.8, ease: "expo.inOut" }, 0.05)
      .to(b, { yPercent: 101, duration: 0.8, ease: "expo.inOut" }, 0.05);
  };

  useEffect(() => {
    const hash = location.hash.slice(1);
    getLenis()?.scrollTo(0, { immediate: true, force: true });
    const id = requestAnimationFrame(() => requestAnimationFrame(open));
    // Sections above the target settle their height first, then we travel to it
    let tries = 0, t: ReturnType<typeof setTimeout> | undefined;
    const seek = () => { const el = document.getElementById(hash); if (el) scrollToEl(el, 0); else if (++tries < 20) t = setTimeout(seek, 200); };
    if (hash) t = setTimeout(seek, 700);
    return () => { cancelAnimationFrame(id); clearTimeout(t); };
  }, [path]);

  useEffect(() => {
    const travel = (href: string) => {
      if (busy.current) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) { router.push(href); return; }
      busy.current = true;
      const el = root.current!, [a, b, s] = Array.from(el.children);
      router.prefetch(href);
      gsap.killTweensOf([a, b, s]);
      gsap.set(el, { visibility: "visible" });
      gsap.timeline({ onComplete: () => { router.push(href); safety.current = setTimeout(open, 6000); } })
        .fromTo(a, { yPercent: -101 }, { yPercent: 0, duration: 0.6, ease: "expo.inOut" }, 0)
        .fromTo(b, { yPercent: 101 }, { yPercent: 0, duration: 0.6, ease: "expo.inOut" }, 0)
        .fromTo(s, { opacity: 0, scaleX: 0 }, { opacity: 1, scaleX: 1, duration: 0.4, ease: "power3.out" }, 0.42);
    };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest?.("a");
      if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      e.preventDefault(); e.stopPropagation();
      travel(url.pathname + url.search + url.hash);
    };
    const onGo = (e: Event) => travel((e as CustomEvent<string>).detail);
    window.addEventListener("soffit:go", onGo);
    window.addEventListener("click", onClick, true);
    return () => { window.removeEventListener("click", onClick, true); window.removeEventListener("soffit:go", onGo); };
  }, [router]);

  return (
    <div ref={root} aria-hidden className="pointer-events-none fixed inset-0 z-[90] invisible">
      <div className="absolute inset-x-0 top-0 h-[62.2%] -translate-y-[101%] bg-dusk-900" />
      <div className="absolute inset-x-0 bottom-0 h-[38%] translate-y-[101%] bg-dusk-950" />
      <div className="absolute inset-x-0 top-[62%] h-[2px] origin-left bg-[#ffd9a6] opacity-0 shadow-[0_6px_60px_14px_rgb(255_180_94/0.55)]" />
    </div>
  );
}
