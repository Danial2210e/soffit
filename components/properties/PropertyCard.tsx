"use client";

import Link from "next/link";
import { useState } from "react";
import EveningBar from "@/components/ui/EveningBar";
import Img from "@/components/ui/Img";
import SaveButton from "@/components/ui/SaveButton";
import { price } from "@/lib/format";
import type { Property } from "@/lib/types";

/** Move across the photograph to walk through the house. */
export default function PropertyCard({ p, tall = "h-[72vw] sm:h-[22rem]", sizes = "(min-width:1024px) 40vw, 100vw", eager = false }: { p: Property; tall?: string; sizes?: string; eager?: boolean }) {
  const shots = p.images.slice(0, 5), [i, set] = useState(0), [woke, wake] = useState(false);
  return (
    <article className="group relative">
      <div className={`relative overflow-hidden bg-stone-200 ${tall}`} onPointerEnter={(e) => e.pointerType === "mouse" && wake(true)} onPointerLeave={() => set(0)}
        onPointerMove={(e) => { if (e.pointerType !== "mouse") return; const r = e.currentTarget.getBoundingClientRect(); set(Math.max(0, Math.min(shots.length - 1, Math.floor(((e.clientX - r.left) / r.width) * shots.length)))); }}>
        {shots.map((s, k) => (k === 0 || woke) && <div key={s} className={`absolute inset-0 transition-opacity duration-300 ${k === i ? "opacity-100" : "opacity-0"}`}><Img src={s} alt={k === 0 ? `${p.name}, ${p.district}` : ""} fill sizes={sizes} loading={eager && k === 0 ? "eager" : "lazy"} /></div>)}
        <div aria-hidden className="absolute inset-x-3 bottom-3 flex gap-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100">{shots.map((s, k) => <span key={s} className={`h-[2px] grow transition-colors ${k === i ? "bg-lamp shadow-[0_2px_12px_rgb(255_180_94)]" : "bg-white/60"}`} />)}</div>
      </div>
      <SaveButton slug={p.slug} name={p.name} className="absolute right-3 top-3 z-20 bg-stone-50/90 text-ink backdrop-blur" />
      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6">
        <h3 className="h-md"><Link href={`/properties/${p.slug}`} className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-lamp-deep">{p.name}</Link></h3>
        <p className="num font-medium">{price(p)}</p>
      </div>
      <p className="mb-4 mt-1.5 text-ink-soft">{p.district}, {p.city}. <span className="num">{p.beds} beds, {p.baths} baths, {p.area} m²</span></p>
      <EveningBar p={p} />
    </article>
  );
}
