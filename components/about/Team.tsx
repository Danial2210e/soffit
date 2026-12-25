"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import Img from "@/components/ui/Img";
import { team } from "@/lib/data/content";

/** People are introduced by the detail each one looks at first, which is what the photograph shows. */
export default function Team() {
  const [i, set] = useState(0), t = team[i];
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <ul className="border-t border-white/16 lg:col-span-7">
        {team.map((p, k) => { const on = k === i; return (
          <li key={p.name} className="border-b border-white/16">
            <button type="button" aria-expanded={on} onClick={() => set(k)} onPointerEnter={(e) => e.pointerType === "mouse" && set(k)} onFocus={() => set(k)} className="grid w-full gap-x-8 py-5 text-left sm:grid-cols-[1.3fr_1fr]">
              <span className={`h-md display transition-[color,transform] duration-500 ease-settle ${on ? "text-white lg:translate-x-3" : "text-dusk-300"}`}>{p.name}</span><span className="self-center text-dusk-100">{p.role}</span>
            </button>
            <div className={`grid transition-[grid-template-rows] duration-500 ease-settle lg:hidden ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}><div className="overflow-hidden"><div className="relative h-[70vw] overflow-hidden"><Img src={p.image} alt={`${p.looks}, the first thing ${p.name} looks at`} fill sizes="100vw" /></div><p className="py-5"><span className="font-semibold">{p.looks}.</span> <span className="text-dusk-100">{p.why}</span></p></div></div>
          </li>); })}
      </ul>
      <div className="relative hidden min-h-[38rem] overflow-hidden bg-dusk-800 lg:col-span-5 lg:block">
        <AnimatePresence initial={false}><motion.div key={i} className="absolute inset-0" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ opacity: 0.99 }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}><Img src={t.image} alt={`${t.looks}, the first thing ${t.name} looks at`} fill sizes="42vw" /><div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-dusk-950/90 to-transparent p-8 pt-28"><p className="text-dusk-100">Looks at first</p><p className="h-md display mt-1">{t.looks}</p><p className="mt-3 max-w-[26rem]">{t.why}</p></div></motion.div></AnimatePresence>
      </div>
    </div>
  );
}
