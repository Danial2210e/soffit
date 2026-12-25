"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Model from "@/components/projects/Model";
import { Rise } from "@/components/ui/Motion";
import { moneyShort } from "@/lib/format";
import type { Development } from "@/lib/types";

export default function Developments({ list }: { list: Development[] }) {
  const [i, set] = useState(0), dev = list[i];
  return (
    <section aria-labelledby="devs" className="on-dark overhang relative z-10 bg-dusk-900 text-white">
      <div className="wrap grid lg:min-h-screen lg:grid-cols-12 lg:gap-10">
        <div className="pt-24 lg:col-span-5 lg:flex lg:flex-col lg:justify-between lg:py-28">
          <Rise id="devs" className="h-lg max-w-[11ch]">New buildings, turned toward the sun</Rise>
          <div role="tablist" aria-label="Developments" aria-orientation="vertical" className="mt-10 border-t border-white/16"
            onKeyDown={(e) => { const d = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0; if (!d) return; e.preventDefault(); const n = (i + d + list.length) % list.length; set(n); (e.currentTarget.children[n] as HTMLElement).focus(); }}>
            {list.map((d, k) => (
              <button key={d.slug} id={`dev-${k}`} role="tab" type="button" aria-selected={k === i} aria-controls="dev-panel" tabIndex={k === i ? 0 : -1} onClick={() => set(k)} className="group relative flex w-full items-baseline justify-between gap-4 border-b border-white/16 py-4 text-left">
                <span className={`h-md display transition-[color,transform] duration-500 ease-settle ${k === i ? "translate-x-0 text-white lg:translate-x-3" : "text-dusk-300 group-hover:text-white"}`}>{d.name}</span>
                <span className="text-dusk-300">{d.city}</span>
                {k === i && <motion.span layoutId="devline" className="absolute inset-x-0 -bottom-px h-[2px] bg-lamp shadow-[0_4px_20px_3px_rgb(255_180_94/0.7)]" />}
              </button>
            ))}
          </div>
        </div>
        <div id="dev-panel" role="tabpanel" aria-labelledby={`dev-${i}`} className="relative lg:col-span-7">
          <Model dev={dev} className="h-[92vw] max-h-[34rem] lg:absolute lg:-left-[3vw] lg:-right-[4vw] lg:bottom-44 lg:top-20 lg:h-auto lg:max-h-none" />
          <AnimatePresence mode="wait">
            <motion.div key={dev.slug} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }} className="relative z-10 flex flex-col gap-6 pb-24 lg:absolute lg:inset-x-0 lg:bottom-0 lg:flex-row lg:items-end lg:justify-between lg:pb-24">
              <p className="lead max-w-[30rem] text-dusk-100">{dev.line} <span className="num text-white">From {moneyShort(dev.from)}.</span></p>
              <Link href={`/projects?p=${dev.slug}`} className="slab slab-light w-fit shrink-0">Explore {dev.name} <ArrowRight size={18} className="go" /></Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
