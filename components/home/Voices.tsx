"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import Img from "@/components/ui/Img";
import { testimonials } from "@/lib/data/content";

export default function Voices() {
  const [[i, dir], set] = useState([0, 1]), t = testimonials[i];
  const move = (d: number) => set(([p]) => [(p + d + testimonials.length) % testimonials.length, d]);
  return (
    <section aria-labelledby="voices" className="overflow-hidden bg-stone-100">
      <div className="grid lg:grid-cols-12">
        <div className="relative h-[62vw] overflow-hidden bg-stone-200 lg:col-span-5 lg:h-auto">
          <AnimatePresence initial={false} custom={dir}>
            <motion.div key={i} custom={dir} className="absolute inset-0" variants={{ in: (d: number) => ({ clipPath: d > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" }), on: { clipPath: "inset(0 0% 0 0%)" } }} initial="in" animate="on" exit={{ opacity: 0.99 }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}><Img src={t.image} alt="" fill sizes="(min-width:1024px) 42vw, 100vw" /></motion.div>
          </AnimatePresence>
        </div>
        <div className="flex flex-col justify-between gap-12 px-5 py-16 lg:col-span-7 lg:min-h-[46rem] lg:px-[5vw] lg:py-28">
          <h2 id="voices" className="lead !tracking-normal text-ink-soft [font-stretch:100%]">What people told us afterwards</h2>
          <motion.div drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.15} onDragEnd={(_, n) => { if (Math.abs(n.offset.x) > 60) move(n.offset.x < 0 ? 1 : -1); }} className="cursor-grab touch-pan-y active:cursor-grabbing" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.figure key={i} initial={{ opacity: 0, x: dir * 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir * -30, transition: { duration: 0.2 } }}>
                <blockquote className="min-h-[9.5em] text-[clamp(1.5rem,2.7vw,2.7rem)] leading-[1.2] tracking-[-0.03em] [font-stretch:110%] lg:min-h-[6.2em]">“{t.quote}”</blockquote>
                <figcaption className="mt-8"><span className="font-semibold">{t.name}</span><span className="block text-ink-soft">{t.detail}</span></figcaption>
              </motion.figure>
            </AnimatePresence>
          </motion.div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => move(-1)} aria-label="Previous client" className="slab slab-line !w-14 !px-0"><ArrowLeft size={20} /></button>
            <button type="button" onClick={() => move(1)} aria-label="Next client" className="slab slab-dark !w-14 !px-0"><ArrowRight size={20} className="go" /></button>
            <span className="num ml-3 text-ink-soft">{i + 1} of {testimonials.length}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
