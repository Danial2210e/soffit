"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import Img from "@/components/ui/Img";
import { img } from "@/lib/data/images";

const STEPS = [
  { t: "One long conversation", d: "Week 1", x: "We ask where you drink your coffee and what time you get home. The number of bedrooms comes later.", i: img.livingWarm },
  { t: "Seven homes, no more", d: "Weeks 2 to 3", x: "You get a list of seven with the faults written next to each. Four of them will not be on any website.", i: img.stairWood },
  { t: "Two visits each", d: "Weeks 3 to 6", x: "Noon with a surveyor, dusk with you. We measure light, noise and the walk to the nearest bread.", i: img.deckSunset },
  { t: "The offer", d: "Weeks 6 to 8", x: "We negotiate from the survey, line by line. On average buyers pay 6.4% under the asking price.", i: img.doorWood },
  { t: "Keys, then a year of phone calls", d: "Week 12 onward", x: "We attend the notary, move the utilities and stay your contact for twelve months at no cost.", i: img.doorShadow },
];
export default function Buying() {
  const [i, set] = useState(0);
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <ol className="border-t border-stone-300 lg:col-span-7">
        {STEPS.map((s, k) => { const on = k === i; return (
          <li key={s.t} className="relative border-b border-stone-300">
            <h3><button type="button" aria-expanded={on} aria-controls={`buy-${k}`} onClick={() => set(k)} className="flex w-full items-baseline justify-between gap-5 py-5 text-left"><span className={`h-md transition-colors ${on ? "" : "text-ink-soft hover:text-ink"}`}>{s.t}</span><span className="num shrink-0 text-ink-soft">{s.d}</span></button></h3>
            <AnimatePresence initial={false}>{on && <motion.div id={`buy-${k}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 0.8, 0.2, 1] }} className="overflow-hidden"><p className="lead max-w-[36rem] pb-7 text-ink-soft">{s.x}</p><div className="relative mb-6 h-[56vw] overflow-hidden lg:hidden"><Img src={s.i} alt="" fill sizes="100vw" /></div></motion.div>}</AnimatePresence>
            {on && <motion.span layoutId="buyline" className="absolute inset-x-0 -bottom-px h-[2px] bg-lamp shadow-[0_4px_18px_3px_rgb(255_180_94/0.7)]" />}
          </li>); })}
      </ol>
      <div className="relative hidden min-h-[36rem] overflow-hidden bg-stone-200 lg:col-span-4 lg:col-start-9 lg:block"><AnimatePresence initial={false}><motion.div key={i} className="absolute inset-0" initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} exit={{ opacity: 0.99 }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}><Img src={STEPS[i].i} alt="" fill sizes="33vw" /></motion.div></AnimatePresence></div>
    </div>
  );
}
