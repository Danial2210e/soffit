"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";

/** Headline whose lines rise out of their own masks. */
export function Rise({ as: Tag = "h2", className = "", children, delay = 0, now = false, id }: { as?: ElementType; className?: string; children: ReactNode; delay?: number; now?: boolean; id?: string }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const el = ref.current!;
      const split = SplitText.create(el, {
        type: "lines", mask: "lines", autoSplit: true, linesClass: "pb-[0.14em] -mb-[0.14em]",
        onSplit: (s) => gsap.from(s.lines, { yPercent: 112, duration: 1.1, ease: "expo.out", stagger: 0.1, delay, scrollTrigger: now ? undefined : { trigger: el, start: "top 86%", once: true } }),
      });
      return () => split.revert();
    });
  }, { scope: ref });
  return <Tag ref={ref} id={id} className={className}>{children}</Tag>;
}

/** Children marked data-r fade up together as the group enters. */
export function Group({ as: Tag = "div", className = "", children, y = 34, stagger = 0.09 }: { as?: ElementType; className?: string; children: ReactNode; y?: number; stagger?: number }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const els = gsap.utils.toArray<HTMLElement>("[data-r]", ref.current);
      gsap.from(els, { y, opacity: 0, duration: 0.95, ease: "power3.out", stagger, scrollTrigger: { trigger: ref.current, start: "top 84%", once: true }, clearProps: "transform,opacity" });
    });
  }, { scope: ref });
  return <Tag ref={ref} className={className}>{children}</Tag>;
}

/** Paragraph that fills in word by word as it is read (after MotionSites' Orvante statement). */
export function ReadIn({ children, className = "", from = 0.16 }: { children: string; className?: string; from?: number }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.fromTo(ref.current!.querySelectorAll("span"), { opacity: from }, { opacity: 1, ease: "none", stagger: 0.33, duration: 1, scrollTrigger: { trigger: ref.current, start: "top 82%", end: "bottom 48%", scrub: 0.4 } });
    });
  }, { scope: ref });
  return <p ref={ref} className={className}>{children.split(" ").map((w, i) => <span key={i}>{w} </span>)}</p>;
}

/** Image that drifts inside its frame. Parent needs overflow-hidden and a height. */
export function Drift({ children, className = "", amount = 9 }: { children: ReactNode; className?: string; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => { gsap.fromTo(ref.current!.firstElementChild, { yPercent: -amount }, { yPercent: amount, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } }); });
  }, { scope: ref });
  return <div ref={ref} className={`relative overflow-hidden ${className}`}><div className="absolute inset-x-0" style={{ top: `-${amount * 1.3}%`, bottom: `-${amount * 1.3}%` }}>{children}</div></div>;
}

/** Number that counts to its value whenever the value changes. */
export function Count({ value, format = (n) => Math.round(n).toLocaleString("en-US"), duration = 1.2 }: { value: number; format?: (n: number) => string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null), cur = useRef({ v: 0 }), fmt = useRef(format), seen = useRef(false);
  fmt.current = format;
  useGSAP(() => {
    const draw = () => { if (ref.current) ref.current.textContent = fmt.current(cur.current.v); };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { cur.current.v = value; draw(); return; }
    gsap.to(cur.current, { v: value, duration, ease: "power3.out", onUpdate: draw, onStart: () => { seen.current = true; }, scrollTrigger: seen.current ? undefined : { trigger: ref.current, start: "top 92%", once: true } });
  }, { dependencies: [value] });
  return <span className="num"><span className="sr-only">{format(value)}</span><span aria-hidden ref={ref}>{format(0)}</span></span>;
}
