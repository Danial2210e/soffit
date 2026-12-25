"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Count } from "@/components/ui/Motion";
import { years } from "@/lib/data/content";

/** Drag through twelve years; every figure recounts. */
export default function Years() {
  const [i, set] = useState(years.length - 1), y = years[i];
  const cells = [
    { label: "homes sold and let", v: y.homes, f: (n: number) => Math.round(n).toLocaleString("en-US") },
    { label: "in completed sales", v: y.value, f: (n: number) => n < 0.995 ? `$${Math.round(n * 1000)}M` : `$${n.toFixed(1)}B` },
    { label: "median days to an accepted offer", v: y.days, f: (n: number) => String(Math.round(n)) },
    { label: y.cities === 1 ? "coast" : "coasts", v: y.cities, f: (n: number) => String(Math.round(n)) },
  ];
  return (
    <section aria-labelledby="years" className="section bg-stone-50">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 id="years" className="h-lg max-w-[14ch]">Pull the line back to where we started</h2>
          <p className="display num text-[clamp(4rem,11vw,11rem)] leading-[0.8] text-ink" aria-hidden>{y.year}</p>
        </div>
        <div className="mt-10">
          <input type="range" min={0} max={years.length - 1} step={1} value={i} onChange={(e) => set(+e.target.value)} aria-label="Year" aria-valuetext={`${y.year}. ${y.note}`} className="range text-stone-300" style={{ ["--p" as string]: `${(i / (years.length - 1)) * 100}%` }} />
          <div className="num flex justify-between text-sm text-ink-soft" aria-hidden>{years.map((x, k) => <button key={x.year} type="button" tabIndex={-1} onClick={() => set(k)} className={`py-1 ${k === i ? "font-semibold text-ink" : ""}`}>{x.year}</button>)}</div>
          <div className="mt-5 min-h-14"><AnimatePresence mode="wait"><motion.p key={y.year} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.12 } }} className="lead">{y.note}</motion.p></AnimatePresence></div>
        </div>
        <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-stone-300 pt-10 lg:grid-cols-4">
          {cells.map((c, k) => <div key={k} className="flex flex-col-reverse justify-end gap-3"><dt className="max-w-[16ch] text-ink-soft">{c.label}</dt><dd className="display text-[clamp(2.4rem,5vw,5rem)] leading-none"><Count value={c.v} format={c.f} /></dd></div>)}
        </dl>
      </div>
    </section>
  );
}
