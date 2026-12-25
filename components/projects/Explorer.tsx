"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { scrollToEl } from "@/components/layout/SmoothScroll";
import Img from "@/components/ui/Img";
import { Rise } from "@/components/ui/Motion";
import Lightbox from "@/components/properties/Lightbox";
import { moneyShort } from "@/lib/format";
import { whatsappLink } from "@/lib/site";
import type { Development } from "@/lib/types";
import Model from "./Model";

const CATS = ["All", "Residential", "Commercial"] as const;

/** Travel first, then swap: the building assembles as you arrive, and the page does not change height mid-scroll. */
export function openModel(slug: string) { scrollToEl("#explorer", 0); setTimeout(() => window.history.replaceState(null, "", `/projects?p=${slug}`), 1150); }

export default function Explorer({ list }: { list: Development[] }) {
  const sp = useSearchParams(), want = sp.get("p"), dev = list.find((d) => d.slug === want) ?? list[0];
  const [cat, setCat] = useState<(typeof CATS)[number]>("All"), [band, setBand] = useState<number | null>(null), [box, setBox] = useState<number | null>(null);
  const shown = list.filter((d) => cat === "All" || d.category === cat);
  const pick = (slug: string) => window.history.replaceState(null, "", `/projects?p=${slug}`);
  useEffect(() => { setBand(null); }, [dev.slug]);
  useEffect(() => { if (cat !== "All" && dev.category !== cat) setCat("All"); }, [dev.slug]); // eslint-disable-line react-hooks/exhaustive-deps
  const unit = dev.category === "Commercial" ? "suite" : "home", total = dev.available.reduce((a, b) => a + b, 0);
  const floors = useMemo(() => dev.available.map((n, b) => { const a: number[] = []; for (let i = 0; i < dev.floors; i++) if (Math.min(dev.available.length - 1, Math.floor((i / dev.floors) * dev.available.length)) === b) a.push(i); return { n, lo: a[0], hi: a[a.length - 1] }; }), [dev]);
  const name = (f: { lo: number; hi: number }) => (f.lo === 0 && f.hi === 0 ? "Ground floor" : f.lo === f.hi ? `Floor ${f.lo}` : `${f.lo === 0 ? "Ground" : f.lo} to ${f.hi}`);
  const cur = band === null ? null : floors[band];

  return (
    <>
      <section id="explorer" className="on-dark overhang relative z-10 bg-dusk-900 text-white" aria-labelledby="title">
        <div className="wrap relative pb-16 pt-28 lg:min-h-screen lg:pb-14">
          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <Rise as="h1" now id="title" className="h-lg max-w-[15ch] lg:!text-[clamp(2.6rem,4.6vw,5rem)]">Five buildings, drawn around the sun</Rise>
            <div role="group" aria-label="Category" className="flex gap-1">{CATS.map((c) => <button key={c} type="button" aria-pressed={cat === c} onClick={() => { setCat(c); const f = list.find((d) => c === "All" || d.category === c)!; if (c !== "All" && dev.category !== c) pick(f.slug); }} className={`relative min-h-11 px-4 font-medium ${cat === c ? "text-white" : "text-dusk-300 hover:text-white"}`}>{c}{cat === c && <motion.span layoutId="cat" className="absolute inset-x-3 bottom-1 h-[2px] bg-lamp shadow-[0_4px_18px_3px_rgb(255_180_94/0.7)]" />}</button>)}</div>
          </div>
          <div className="mt-8 grid gap-x-8 gap-y-10 lg:mt-2 lg:grid-cols-12">
            <div className="z-10 order-2 lg:order-1 lg:col-span-3 lg:self-end">
              <ul className="border-t border-white/16">
                <AnimatePresence initial={false}>{shown.map((d) => { const on = d.slug === dev.slug; return (
                  <motion.li key={d.slug} layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="border-b border-white/16"><button type="button" aria-pressed={on} onClick={() => pick(d.slug)} className="group w-full py-3.5 text-left"><span className={`display flex items-center justify-between text-[1.45rem] transition-colors ${on ? "text-white" : "text-dusk-300 group-hover:text-white"}`}>{d.name}{on && <span aria-hidden className="h-[2px] w-9 bg-lamp shadow-[0_4px_16px_3px_rgb(255_180_94/0.8)]" />}</span><span className="text-[0.94rem] text-dusk-300">{d.district}, {d.city}</span></button></motion.li>); })}</AnimatePresence>
              </ul>
            </div>
            <Model dev={dev} band={band} onBand={(b) => setBand((x) => (x === b ? null : b))} className="order-1 h-[100vw] max-h-[36rem] lg:order-2 lg:col-span-6 lg:-mx-8 lg:h-[68vh] lg:max-h-none" />
            <div className="z-10 order-3 lg:col-span-3 lg:self-end">
              <h2 className="lead text-dusk-100 [font-stretch:100%] !tracking-normal">{total} {unit}s available{dev.category === "Commercial" ? "" : `, from ${moneyShort(dev.from)}`}</h2>
              <ul className="mt-4 flex flex-col-reverse" aria-label={`Availability in ${dev.name} by floor`} onPointerLeave={(e) => { if (e.pointerType === "mouse") setBand(null); }}>
                {floors.map((f, b) => <li key={dev.slug + b}><button type="button" aria-pressed={band === b} onPointerEnter={(e) => { if (e.pointerType === "mouse") setBand(b); }} onFocus={() => setBand(b)} onClick={() => setBand(b)} className={`num grid min-h-11 w-full grid-cols-[6.5rem_1fr_2rem] items-center gap-3 px-2 text-left transition-colors ${band === b ? "bg-white/10" : ""}`}><span className={f.n ? "" : "text-dusk-300"}>{name(f)}</span><span aria-hidden className="flex gap-1">{Array.from({ length: Math.min(f.n, 11) }, (_, i) => <span key={i} className={`h-2.5 w-1.5 bg-lamp transition-shadow ${band === b ? "shadow-[0_0_14px_2px_rgb(255_180_94/0.9)]" : ""}`} />)}</span><span className={`text-right ${f.n ? "" : "text-dusk-300"}`}>{f.n || "Sold"}</span></button></li>)}
              </ul>
              <p aria-live="polite" className="mt-3 min-h-12 text-dusk-100">{cur ? (cur.n ? `${cur.n} ${unit}${cur.n > 1 ? "s" : ""} open on ${name(cur).toLowerCase().replace(/^(\d)/, "floors $1")}.` : "Nothing left on this level.") : "Point at a floor, or tap the model, to see what is open."}</p>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence mode="wait" initial={false}>
        <motion.section key={dev.slug} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.6 } }} exit={{ opacity: 0, transition: { duration: 0.15 } }} aria-label={dev.name} className="bg-stone-100 pb-24 pt-[clamp(7rem,13vw,13rem)] lg:pb-36">
          <div className="wrap grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="h-lg">{dev.name}</h2>
              <p className="mt-6 text-[clamp(1.35rem,2vw,1.9rem)] leading-[1.25] tracking-[-0.02em]">{dev.line}</p>
              <div className="mt-7 grid max-w-[42rem] gap-4 text-[1.06rem] leading-[1.7] text-ink-soft">{dev.description.map((d) => <p key={d}>{d}</p>)}</div>
              <div className="mt-9 flex flex-wrap gap-3"><a href={`/contact?about=${encodeURIComponent(dev.name)}`} className="slab slab-dark">Ask about {dev.name} <ArrowRight size={18} className="go" /></a><a href={whatsappLink(`Hello Soffit, I would like the floor plans for ${dev.name}.`)} target="_blank" rel="noopener noreferrer" className="slab slab-line"><MessageCircle size={18} /> Get the plans</a></div>
            </div>
            <dl className="border-t border-stone-300 lg:col-span-4 lg:col-start-9">{[{ label: "Architect", value: dev.architect }, { label: "Sizes", value: dev.area }, { label: "Completion", value: dev.completion }, ...dev.facts].map((f) => <div key={f.label} className="flex justify-between gap-6 border-b border-stone-300 py-3.5"><dt className="text-ink-soft">{f.label}</dt><dd className="num text-right font-medium">{f.value}</dd></div>)}</dl>
          </div>
          <div className="wrap mt-20">
            <div className="flex flex-wrap items-baseline justify-between gap-4"><h3 className="h-md">{dev.stage}</h3><p className="num display text-[clamp(2rem,3.4vw,3.4rem)] leading-none">{dev.progress}%</p></div>
            <div className="relative mt-5 h-[3px] bg-stone-300" role="progressbar" aria-valuenow={dev.progress} aria-valuemin={0} aria-valuemax={100} aria-label="Construction progress"><motion.span className="absolute inset-0 origin-left bg-lamp shadow-[0_6px_28px_3px_rgb(255_180_94/0.7)]" initial={{ scaleX: 0 }} whileInView={{ scaleX: dev.progress / 100 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: [0.22, 0.8, 0.2, 1] }} /></div>
            <ol className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">{dev.milestones.map((m) => <li key={m.label} className="flex gap-3"><span className={`mt-1 grid h-5 w-5 shrink-0 place-items-center ${m.done ? "bg-dusk-900 text-lamp" : "border border-stone-300"}`}>{m.done && <Check size={13} strokeWidth={3} aria-hidden />}</span><span><span className="font-medium">{m.label}</span><span className="num block text-ink-soft">{m.date}{m.done ? ", done" : ", planned"}</span></span></li>)}</ol>
          </div>
          <div className="rail mt-20 gap-5 px-[clamp(1.25rem,4vw,4rem)] scroll-px-[clamp(1.25rem,4vw,4rem)]" tabIndex={0} role="group" aria-label={`Photographs of ${dev.name}, scroll sideways`}>
            {dev.images.map((s, i) => <button key={s} type="button" onClick={() => setBox(i)} aria-label={`Open photograph ${i + 1}`} className={`relative h-[62vw] max-h-[34rem] cursor-zoom-in overflow-hidden bg-stone-200 md:h-[40vw] ${i % 2 ? "w-[52vw] md:w-[28vw]" : "w-[82vw] md:w-[56vw]"}`}><Img src={s} alt={`${dev.name}, photograph ${i + 1}`} fill sizes="(min-width:768px) 56vw, 82vw" className="transition-transform duration-[1.4s] ease-settle hover:scale-[1.03]" /></button>)}
          </div>
        </motion.section>
      </AnimatePresence>
      <Lightbox images={dev.images} at={box} set={setBox} name={dev.name} />
    </>
  );
}
