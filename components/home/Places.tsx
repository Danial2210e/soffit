"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Img from "@/components/ui/Img";
import { cities } from "@/lib/data/content";

/** Five place names over full-bleed photography; the active name opens its own window. */
export default function Places({ counts }: { counts: Record<string, number> }) {
  const [i, set] = useState(1), c = cities[i];
  return (
    <section aria-labelledby="places" className="bg-stone-100 pb-[clamp(5rem,10vw,10rem)] pt-[clamp(7rem,14vw,14rem)]">
      <div className="wrap grid items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 id="places" className="lead mb-6 !leading-snug !tracking-normal text-ink-soft [font-stretch:100%]">Five coasts, all facing the evening</h2>
          <ul className="border-t border-stone-300">
            {cities.map((x, k) => (
              <li key={x.name} className="border-b border-stone-300">
                <Link href={`/properties?city=${encodeURIComponent(x.name)}`} onMouseEnter={() => set(k)} onFocus={() => set(k)} className="group flex items-center justify-between gap-4 py-4 lg:py-5">
                  <span className={`display text-[clamp(1.9rem,4.6vw,4.6rem)] leading-none transition-all duration-500 ease-settle ${k === i ? "lg:translate-x-6" : "lg:text-ink/45"}`}>{x.name}</span>
                  <span className="flex shrink-0 items-center gap-4 text-ink-soft"><span className="num">{counts[x.name] ?? 0} homes</span><ArrowUpRight size={22} className={`transition-transform duration-500 ease-settle ${k === i ? "" : "lg:-translate-x-2 lg:opacity-0"}`} /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative hidden aspect-[4/5] overflow-hidden bg-stone-200 lg:col-span-5 lg:block">
          <AnimatePresence initial={false}>
            <motion.div key={c.name} className="absolute inset-0" initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} exit={{ opacity: 0.99 }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}>
              <motion.div className="absolute inset-0" initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={{ duration: 1.4, ease: [0.22, 0.8, 0.2, 1] }}><Img src={c.image} alt={c.name} fill sizes="42vw" /></motion.div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-dusk-950/85 to-transparent p-7 pt-24 text-white"><p className="lead">{c.line}</p><p className="mt-1 text-white/80">{c.light}</p></div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
