"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** One house, two photographs. Drag the lit edge between noon and dusk. */
export default function Compare() {
  const [v, set] = useState(50), ref = useRef<HTMLDivElement>(null), used = useRef(false);
  useGSAP(() => { gsap.matchMedia().add(MOTION_OK, () => { const o = { v: 92 }; gsap.to(o, { v: 46, duration: 1.8, ease: "power3.inOut", onUpdate: () => { if (!used.current) set(o.v); }, scrollTrigger: { trigger: ref.current, start: "top 65%", once: true } }); }); }, { scope: ref });
  return (
    <div ref={ref} className="relative h-[74vw] max-h-[80vh] min-h-[22rem] overflow-hidden focus-within:outline-2 focus-within:outline-lamp">
      <Image src="/renders/villa-blue.jpg" alt="The house photographed at 19:36, lamps on" fill sizes="100vw" className="object-cover object-[40%_50%]" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }}><Image src="/renders/villa-noon.jpg" alt="The same house photographed at 12:30" fill sizes="100vw" className="object-cover object-[40%_50%]" /></div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 w-[2px] bg-[#ffe3bd] shadow-[0_0_40px_8px_rgb(255_180_94/0.8)]" style={{ left: `${v}%` }}><span className="absolute left-1/2 top-1/2 h-14 w-4 -translate-x-1/2 -translate-y-1/2 bg-lamp" /></div>
      <p className="glass pointer-events-none absolute left-4 top-4 px-4 py-2 text-white transition-opacity" style={{ opacity: v > 18 ? 1 : 0 }}>Noon. 31 inquiries</p><p className="glass pointer-events-none absolute right-4 top-4 px-4 py-2 text-white transition-opacity" style={{ opacity: v < 82 ? 1 : 0 }}>Dusk. 78 inquiries</p>
      <input type="range" min={0} max={100} value={v} onChange={(e) => { used.current = true; set(+e.target.value); }} aria-label="Compare noon and dusk" aria-valuetext={`${Math.round(v)}% noon`} className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0" />
    </div>
  );
}
