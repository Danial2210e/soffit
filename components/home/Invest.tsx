"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Rise } from "@/components/ui/Motion";
import { cities } from "@/lib/data/content";
import { moneyShort } from "@/lib/format";

const AMOUNTS = [5e5, 1e6, 2.5e6, 5e6];

/** Five skylines of return: each bar is ten years of rent and growth on the chosen sum. */
export default function Invest() {
  const [amt, setAmt] = useState(1e6), [i, set] = useState(0), c = cities[i];
  const calc = (x: (typeof cities)[number]) => { let rent = 0, v = amt; for (let y = 0; y < 10; y++) { rent += v * (x.yield / 100) * 0.78; v *= 1 + (x.growth / 100) * 0.55; } return { rent, growth: v - amt }; };
  const all = cities.map(calc), top = Math.max(...all.map((a) => a.rent + a.growth)), r = all[i];
  return (
    <section aria-labelledby="invest" className="on-dark overhang relative z-10 bg-dusk-900 text-white">
      <div className="wrap grid gap-14 py-[clamp(5rem,9vw,9rem)] lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Rise id="invest" className="h-lg max-w-[12ch]">What ten years of evenings is worth</Rise>
          <p className="lead mt-6 max-w-[30rem] text-dusk-100">West-facing homes in our markets let faster and vacate less. Choose a sum and compare the five coasts.</p>
          <div role="group" aria-label="Amount invested" className="mt-9 flex border-b border-white/20">
            {AMOUNTS.map((a) => <button key={a} type="button" aria-pressed={a === amt} onClick={() => setAmt(a)} className={`num relative min-h-12 grow font-medium ${a === amt ? "text-white" : "text-dusk-300 hover:text-white"}`}>{moneyShort(a)}{a === amt && <motion.span layoutId="amt" className="absolute inset-x-0 -bottom-px h-[2px] bg-lamp shadow-[0_4px_20px_3px_rgb(255_180_94/0.7)]" />}</button>)}
          </div>
          <dl className="mt-9 grid grid-cols-2 gap-6" aria-live="polite">
            <div><dt className="flex items-center gap-2 text-dusk-100"><span className="h-3 w-3 bg-lamp" />Net rent, {c.name}</dt><dd className="display num mt-1 text-[clamp(1.9rem,3vw,3rem)]">{moneyShort(r.rent)}</dd></div>
            <div><dt className="flex items-center gap-2 text-dusk-100"><span className="h-3 w-3 bg-dusk-300" />Growth in value</dt><dd className="display num mt-1 text-[clamp(1.9rem,3vw,3rem)]">{moneyShort(r.growth)}</dd></div>
          </dl>
          <p className="mt-6 max-w-[34rem] text-sm text-dusk-300">Illustration only, using sample rates after 22% running costs and a conservative share of recent growth. Property values can fall. This is not financial advice.</p>
          <Link href="/services#investment" className="slab slab-light mt-9">Plan an investment <ArrowRight size={18} className="go" /></Link>
        </div>
        <div className="flex h-[26rem] items-end gap-2 sm:gap-4 lg:col-span-7 lg:h-auto lg:min-h-[34rem]" role="group" aria-label="Ten-year return by city">
          {cities.map((x, k) => {
            const a = all[k], on = k === i;
            return (
              <button key={x.name} type="button" aria-pressed={on} aria-label={`${x.name}: ${moneyShort(a.rent)} net rent and ${moneyShort(a.growth)} growth over ten years`} onMouseEnter={() => set(k)} onFocus={() => set(k)} onClick={() => set(k)} className="group flex h-full grow basis-0 flex-col justify-end text-left">
                <span className={`num mb-3 text-[clamp(0.95rem,1.5vw,1.4rem)] font-medium transition-colors ${on ? "text-white" : "text-dusk-300"}`}>{moneyShort(a.rent + a.growth)}</span>
                <motion.span layout={false} className={`block transition-colors duration-500 ${on ? "bg-dusk-300" : "bg-dusk-700"}`} animate={{ height: `${(a.growth / top) * 78}%` }} initial={false} transition={{ type: "spring", stiffness: 90, damping: 18, delay: k * 0.03 }} />
                <motion.span className={`mt-[2px] block transition-[background-color,box-shadow] duration-500 ${on ? "bg-lamp shadow-[0_0_60px_rgb(255_180_94/0.45)]" : "bg-lamp/45"}`} animate={{ height: `${(a.rent / top) * 78}%` }} initial={false} transition={{ type: "spring", stiffness: 90, damping: 18, delay: k * 0.03 }} />
                <span className={`mt-3 block min-h-[2.6em] text-[0.82rem] leading-tight sm:text-base ${on ? "text-white" : "text-dusk-300"}`}>{x.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
