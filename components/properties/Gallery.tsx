"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Expand } from "lucide-react";
import { useRef, useState } from "react";
import Img from "@/components/ui/Img";
import { Rise } from "@/components/ui/Motion";
import { price } from "@/lib/format";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import type { Property } from "@/lib/types";
import Lightbox from "./Lightbox";

/** Full-screen gallery that pulls back into a frame as you scroll on. */
export default function Gallery({ p }: { p: Property }) {
  const root = useRef<HTMLElement>(null), [[i, dir], go] = useState([0, 1]), [box, setBox] = useState<number | null>(null), n = p.images.length;
  const move = (d: number) => go(([k]) => [(k + d + n) % n, d]);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.to(".g-frame", { clipPath: () => (innerWidth < 768 ? "inset(0% 5% 7% 5%)" : "inset(0% 4% 9% 4%)"), ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom 35%", scrub: true, invalidateOnRefresh: true } });
      gsap.to(".g-pan", { yPercent: 12, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    });
  }, { scope: root });
  return (
    <section ref={root} aria-label="Photographs" className="on-dark relative h-svh min-h-[38rem] bg-stone-100 text-white">
      <div className="g-frame absolute inset-0 overflow-hidden bg-dusk-900" style={{ clipPath: "inset(0% 0% 0% 0%)" }}>
        <div className="g-pan absolute inset-0">
          <AnimatePresence initial={false}>
            <motion.div key={i} className="absolute inset-0" initial={{ clipPath: dir > 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)" }} animate={{ clipPath: "inset(0% 0% 0% 0%)" }} exit={{ opacity: 0.99 }} transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}>
              <motion.div className="absolute inset-0" initial={{ scale: 1.14 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}><Img src={p.images[i]} alt={`${p.name}, photograph ${i + 1} of ${n}`} fill loading="eager" fetchPriority={i === 0 ? "high" : "auto"} sizes="100vw" /></motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(13_22_35/0.6),transparent_24%,transparent_45%,rgb(13_22_35/0.88))]" />
      </div>
      <div className="wrap absolute inset-x-0 bottom-0 pb-[13vh] md:pb-[14vh]">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:px-[3vw]">
          <div>
            <Rise as="h1" now delay={0.3} className="h-xl lg:whitespace-nowrap lg:!text-[clamp(3rem,5.2vw,5.8rem)]">{p.name}</Rise>
            <p className="lead mt-4">{p.district}, {p.city} <span className="num ml-3 font-semibold">{price(p)}</span></p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <div className="mr-2 hidden gap-2 2xl:flex">{p.images.map((s, k) => <button key={s} type="button" aria-label={`Photograph ${k + 1}`} aria-current={k === i} onClick={() => k !== i && go([k, k > i ? 1 : -1])} className={`relative h-14 w-20 overflow-hidden transition-all duration-500 ${k === i ? "shadow-[0_4px_0_var(--color-lamp)]" : "opacity-65 hover:opacity-100"}`}><Img src={s} alt="" fill sizes="80px" /></button>)}</div>
            <button type="button" onClick={() => move(-1)} aria-label="Previous photograph" className="glass grid h-12 w-12 place-items-center transition-colors hover:bg-dusk-900"><ArrowLeft size={20} /></button>
            <button type="button" onClick={() => move(1)} aria-label="Next photograph" className="glass grid h-12 w-12 place-items-center transition-colors hover:bg-dusk-900"><ArrowRight size={20} /></button>
            <button type="button" onClick={() => setBox(i)} aria-label="View full screen" className="glass grid h-12 w-12 place-items-center transition-colors hover:bg-dusk-900"><Expand size={18} /></button>
            <span className="num ml-2 whitespace-nowrap 2xl:hidden">{i + 1} of {n}</span>
          </div>
        </div>
      </div>
      <Lightbox images={p.images} at={box} set={setBox} name={p.name} />
    </section>
  );
}
