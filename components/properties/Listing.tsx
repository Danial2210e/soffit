"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, LayoutGrid, Minus, Plus, Rows3, Search, SlidersHorizontal, X } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import EveningBar from "@/components/ui/EveningBar";
import Img from "@/components/ui/Img";
import SaveButton from "@/components/ui/SaveButton";
import { applyFilters, CITIES, parseFilters, PRICE_STOPS, SORTS, toQuery, TYPES, type Filters, type Sort } from "@/lib/filters";
import { moneyShort, price } from "@/lib/format";
import { useSaved } from "@/lib/saved";
import type { Property } from "@/lib/types";
import PropertyCard from "./PropertyCard";

const PAGE = 7;
/* Rows step 7/5, then thirds, then 5/7: the list never settles into a plain grid. */
const CELLS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-5", "lg:col-span-7"];

function Inline({ label, value, onChange, children, text }: { label: string; value: string; onChange: (v: string) => void; children: React.ReactNode; text: string }) {
  return (
    <span className="relative inline-block whitespace-nowrap border-b-2 border-lamp text-ink transition-colors focus-within:bg-lamp/25 hover:bg-lamp/15">
      {text}<ChevronDown className="ml-[0.12em] inline-block w-[0.5em]" aria-hidden />
      <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className="absolute inset-0 w-full cursor-pointer text-base opacity-0">{children}</select>
    </span>
  );
}
function Stepper({ label, value, onChange }: { label: string; value: number; onChange: (n: number) => void }) {
  return (
    <div role="group" aria-label={`Minimum ${label.toLowerCase()}`}>
      <span className="text-ink-soft">{label}</span>
      <div className="mt-1 flex items-center border-b border-stone-300">
        <button type="button" aria-label={`Fewer ${label.toLowerCase()}`} disabled={value === 0} onClick={() => onChange(value - 1)} className="grid h-11 w-11 place-items-center disabled:opacity-30"><Minus size={16} /></button>
        <span className="num min-w-12 grow text-center font-medium" aria-live="polite">{value ? `${value}+` : "Any"}</span>
        <button type="button" aria-label={`More ${label.toLowerCase()}`} disabled={value >= 7} onClick={() => onChange(value + 1)} className="grid h-11 w-11 place-items-center disabled:opacity-30"><Plus size={16} /></button>
      </div>
    </div>
  );
}

export default function Listing({ all }: { all: Property[] }) {
  const sp = useSearchParams(), saved = useSaved();
  // Filters live in state so fast changes never wait for the router; the URL follows, and outside links win.
  const url = sp.toString(), [f, setF] = useState(() => parseFilters(new URLSearchParams(url))), wrote = useRef(url);
  useEffect(() => { if (url !== wrote.current) { wrote.current = url; setF(parseFilters(new URLSearchParams(url))); } }, [url]);
  const [q, setQ] = useState(f.q), [shown, setShown] = useState(PAGE), [open, setOpen] = useState(false);
  const stops = PRICE_STOPS[f.tenure], last = stops.length - 1;
  const res = useMemo(() => applyFilters(all, f, saved), [all, f, saved]);
  const set = (p: Partial<Filters> | ((f: Filters) => Partial<Filters>)) => setF((cur) => ({ ...cur, ...(typeof p === "function" ? p(cur) : p) }));
  const query = toQuery(f);
  useEffect(() => {
    if (query === toQuery(parseFilters(new URLSearchParams(location.search)))) return;
    const t = setTimeout(() => { wrote.current = query; window.history.replaceState(null, "", query ? `/properties?${query}` : "/properties"); }, 120);
    return () => clearTimeout(t);
  }, [query]);

  useEffect(() => { setShown(PAGE); }, [f.tenure, f.city, f.q, f.types.length, f.min, f.max, f.beds, f.baths, f.sort, f.saved]);
  useEffect(() => { setQ(f.q); }, [f.q]);
  useEffect(() => { if (q === f.q) return; const t = setTimeout(() => set({ q }), 220); return () => clearTimeout(t); }, [q]); // eslint-disable-line react-hooks/exhaustive-deps

  const label = (i: number) => (i >= last ? "No limit" : f.tenure === "rent" ? "$" + stops[i].toLocaleString("en-US") : i === 0 ? "$0" : moneyShort(stops[i]));
  const chips: { t: string; off: Partial<Filters> }[] = [
    ...(f.q ? [{ t: `“${f.q}”`, off: { q: "" } }] : []), ...(f.city ? [{ t: f.city, off: { city: "" } }] : []), ...f.types.map((t) => ({ t, off: { types: f.types.filter((x) => x !== t) } })),
    ...(f.min > 0 || f.max < last ? [{ t: `${label(f.min)} to ${label(f.max).toLowerCase()}`, off: { min: 0, max: last } }] : []),
    ...(f.beds ? [{ t: `${f.beds}+ beds`, off: { beds: 0 } }] : []), ...(f.baths ? [{ t: `${f.baths}+ baths`, off: { baths: 0 } }] : []),
  ];
  const clear = () => { setQ(""); set({ q: "", city: "", types: [], min: 0, max: last, beds: 0, baths: 0, saved: false }); };

  return (
    <div className="wrap pb-[clamp(5rem,9vw,9rem)] pt-32 lg:pt-40">
      <h1 className="h-xl max-w-[18ch] !leading-[1.1]">
        {f.saved ? "Homes you saved" : <>Homes to{" "}
          <Inline label="Buy or rent" value={f.tenure} text={f.tenure} onChange={(v) => set({ tenure: v as "buy" | "rent", min: 0, max: PRICE_STOPS[v as "buy" | "rent"].length - 1 })}><option value="buy">Buy</option><option value="rent">Rent</option></Inline>{" "}
          {f.city === "Uluwatu" ? "in " : f.city === "Lisbon Coast" || f.city === "Athens Riviera" ? "on the " : f.city ? "in " : ""}
          <Inline label="Location" value={f.city} text={f.city || "anywhere"} onChange={(v) => set({ city: v })}><option value="">Anywhere</option>{CITIES.map((c) => <option key={c}>{c}</option>)}</Inline></>}
      </h1>

      <div className="mt-10 lg:mt-14">
        <button type="button" aria-expanded={open} aria-controls="filters" onClick={() => setOpen((o) => !o)} className="slab slab-line w-full lg:!hidden"><SlidersHorizontal size={18} /> {open ? "Hide filters" : `Filters${chips.length ? ` (${chips.length})` : ""}`}</button>
        <div id="filters" className={`${open ? "grid" : "hidden"} gap-x-10 gap-y-8 pt-8 sm:grid-cols-2 lg:grid lg:grid-cols-12 lg:pt-0`}>
          <label className="block lg:col-span-3"><span className="text-ink-soft">Search by name or area</span>
            <span className="relative block"><Search size={17} className="absolute left-0 top-1/2 -translate-y-1/2" aria-hidden /><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try “Cascais”" className="field !pl-7" /></span></label>
          <div className="lg:col-span-4" role="group" aria-label="Price range">
            <div className="flex justify-between"><span className="text-ink-soft">{f.tenure === "rent" ? "Monthly price" : "Price"}</span><span className="num font-medium">{f.min === 0 && f.max === last ? "Any" : `${label(f.min)} to ${label(f.max).toLowerCase()}`}</span></div>
            <div className="dual" style={{ ["--a" as string]: `${(f.min / last) * 100}%`, ["--b" as string]: `${(f.max / last) * 100}%` }}>
              <input type="range" min={0} max={last} value={f.min} aria-label="Lowest price" aria-valuetext={label(f.min)} onChange={(e) => { const v = +e.target.value; set((c) => ({ min: Math.min(v, c.max - 1) })); }} style={{ zIndex: f.min > last / 2 ? 3 : 2 }} />
              <input type="range" min={0} max={last} value={f.max} aria-label="Highest price" aria-valuetext={label(f.max)} onChange={(e) => { const v = +e.target.value; set((c) => ({ max: Math.max(v, c.min + 1) })); }} style={{ zIndex: 2 }} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6 lg:col-span-5"><Stepper label="Bedrooms" value={f.beds} onChange={(beds) => set({ beds })} /><Stepper label="Bathrooms" value={f.baths} onChange={(baths) => set({ baths })} /></div>
          <div role="group" aria-label="Kind of home" className="flex flex-wrap gap-2 sm:col-span-2 lg:col-span-12">
            {TYPES.map((t) => { const on = f.types.includes(t); return <button key={t} type="button" aria-pressed={on} onClick={() => set({ types: on ? f.types.filter((x) => x !== t) : [...f.types, t] })} className={`min-h-11 px-5 font-medium transition-colors duration-300 ${on ? "bg-dusk-900 text-white shadow-[0_3px_0_var(--color-lamp)]" : "bg-stone-50 hover:bg-white"}`}>{t}</button>; })}
            <button type="button" aria-pressed={f.saved} onClick={() => set({ saved: !f.saved })} className={`min-h-11 px-5 font-medium transition-colors duration-300 ${f.saved ? "bg-dusk-900 text-white shadow-[0_3px_0_var(--color-lamp)]" : "bg-stone-50 hover:bg-white"}`}>Saved{saved.length ? ` (${saved.length})` : ""}</button>
          </div>
        </div>
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-b border-stone-300 pb-3">
        <p className="lead" role="status"><span className="num font-medium">{res.length}</span> {res.length === 1 ? "home" : "homes"}</p>
        <div className="flex items-center gap-5">
          <label className="relative flex items-center gap-2"><span className="sr-only">Sort by</span>
            <select value={f.sort} onChange={(e) => set({ sort: e.target.value as Sort })} className="min-h-11 cursor-pointer appearance-none bg-transparent pr-6 font-medium">{Object.entries(SORTS).map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select><ChevronDown size={16} className="pointer-events-none absolute right-0" aria-hidden /></label>
          <div role="group" aria-label="Layout" className="flex">{([["grid", LayoutGrid, "Grid"], ["list", Rows3, "List"]] as const).map(([k, I, t]) => <button key={k} type="button" aria-label={`${t} view`} aria-pressed={f.view === k} onClick={() => set({ view: k })} className={`grid h-11 w-11 place-items-center border-b-2 transition-colors ${f.view === k ? "border-lamp" : "border-transparent text-ink-soft hover:text-ink"}`}><I size={20} strokeWidth={1.6} /></button>)}</div>
        </div>
      </div>
      {chips.length > 0 && <ul className="mt-5 flex flex-wrap items-center gap-2" aria-label="Active filters">
        {chips.map((c) => <li key={c.t}><button type="button" onClick={() => { if ("q" in c.off) setQ(""); set(c.off); }} className="flex min-h-10 items-center gap-2 bg-stone-200 px-3 text-[0.94rem] hover:bg-stone-300"><span className="sr-only">Remove filter </span>{c.t}<X size={14} aria-hidden /></button></li>)}
        <li><button type="button" onClick={clear} className="link ml-2 py-1 font-medium">Clear all</button></li>
      </ul>}

      {res.length === 0 ? (
        <div className="grid gap-8 py-20 lg:grid-cols-12">
          <div className="lg:col-span-7"><h2 className="h-lg">{f.saved ? "Nothing saved yet" : "Nothing matches all of that"}</h2>
            <p className="lead mt-5 max-w-[34rem] text-ink-soft">{f.saved ? "Tap the heart on any home and it will wait for you here, on this device." : "About half of our homes are sold before they reach the site. Loosen a filter, or tell us what you want and we will look."}</p>
            <div className="mt-8 flex flex-wrap gap-4"><button type="button" onClick={clear} className="slab slab-dark">{f.saved ? "Show all homes" : "Clear filters"}</button><Link href="/contact" className="slab slab-line">Tell us what you want</Link></div></div>
        </div>
      ) : f.view === "grid" ? (
        <ul className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-20">
          <AnimatePresence mode="popLayout" initial={false}>
            {res.slice(0, shown).map((p, i) => { const c = CELLS[i % 7], third = c.endsWith("4"); return (
              <motion.li key={p.slug} layout="position" className={c} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.7, delay: Math.max(0, i % PAGE) * 0.05, ease: [0.22, 0.8, 0.2, 1] } }} exit={{ opacity: 0, transition: { duration: 0.18 } }}>
                <PropertyCard p={p} eager={i < 2} tall={third ? "h-[72vw] sm:h-[20rem] lg:h-[24rem]" : "h-[72vw] sm:h-[20rem] lg:h-[34rem]"} sizes={third ? "(min-width:1024px) 32vw, (min-width:640px) 48vw, 100vw" : "(min-width:1024px) 56vw, (min-width:640px) 48vw, 100vw"} />
              </motion.li>); })}
          </AnimatePresence>
        </ul>
      ) : (
        <ul className="mt-2">
          {res.slice(0, shown).map((p, i) => (
            <motion.li key={p.slug} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: (i % PAGE) * 0.04 }} className="group relative grid grid-cols-[7.5rem_1fr] items-center gap-x-5 gap-y-3 border-b border-stone-300 py-5 sm:grid-cols-[11rem_1fr] lg:grid-cols-[15rem_1.5fr_1fr_13rem_10rem_2.75rem] lg:gap-x-8">
              <div className="relative row-span-2 h-28 overflow-hidden bg-stone-200 lg:row-span-1 lg:h-36"><Img src={p.images[0]} alt="" fill sizes="240px" className="transition-transform duration-1000 ease-settle group-hover:scale-105" /></div>
              <div className="min-w-0 pr-10 lg:pr-0"><h2 className="h-md transition-transform duration-500 ease-settle lg:group-hover:translate-x-2"><Link href={`/properties/${p.slug}`} className="after:absolute after:inset-0 after:z-10">{p.name}</Link></h2><p className="mt-1 text-ink-soft">{p.district}, {p.city}</p></div>
              <p className="num hidden text-ink-soft lg:block">{p.type}<br />{p.beds} beds, {p.baths} baths<br />{p.area} m²</p>
              <div className="hidden lg:block"><EveningBar p={p} /></div>
              <p className="num font-medium lg:text-right">{price(p)}<span className="block font-normal text-ink-soft lg:hidden">{p.beds} beds, {p.area} m²</span></p>
              <SaveButton slug={p.slug} name={p.name} className="!absolute right-0 top-4 z-20 lg:!static" />
            </motion.li>
          ))}
        </ul>
      )}
      {res.length > shown && (
        <div className="mt-16 flex flex-col items-center gap-5">
          <p className="num text-ink-soft">Showing {shown} of {res.length}</p>
          <button type="button" onClick={() => setShown((s) => s + PAGE)} className="slab slab-dark">Show {Math.min(PAGE, res.length - shown)} more</button>
        </div>
      )}
    </div>
  );
}
