"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { price } from "@/lib/format";
import type { Property } from "@/lib/types";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** Sample bookings by month, one string per rental: 1 is taken. Replace with your calendar feed. */
const TAKEN = ["111000110001", "110011100000", "000111110011", "100011111000"];

export default function Renting({ homes }: { homes: Property[] }) {
  const [m, setM] = useState<number | null>(3), rows = useMemo(() => homes.slice(0, 4).map((p, i) => ({ p, taken: TAKEN[i].split("").map((c) => c === "1") })), [homes]);
  const free = m === null ? rows.length : rows.filter((r) => !r.taken[m]).length;
  return (
    <div>
      <p className="lead mb-6 min-h-[2em]" aria-live="polite">{m === null ? "Pick a month." : <>In <strong className="font-semibold">{MONTHS[m]}</strong>, {free} of {rows.length} homes are free.</>}</p>
      <div className="relative overflow-x-auto" tabIndex={0} role="group" aria-label="Rental calendar for 2027">
        <table className="num w-full min-w-[46rem] border-collapse">
          <thead><tr><th scope="col" className="w-64 text-left font-normal text-ink-soft">2027</th>{MONTHS.map((x, k) => <th key={x} scope="col" className="p-0"><button type="button" aria-pressed={m === k} onClick={() => setM(k)} onPointerEnter={(e) => e.pointerType === "mouse" && setM(k)} className={`min-h-11 w-full font-medium transition-colors ${m === k ? "text-ink shadow-[0_2px_0_var(--color-lamp)]" : "text-ink-soft"}`}>{x}</button></th>)}</tr></thead>
          <tbody>{rows.map(({ p, taken }) => (
            <tr key={p.slug} className="border-t border-stone-300"><th scope="row" className="py-4 pr-5 text-left font-normal"><Link href={`/properties/${p.slug}`} className="link font-medium">{p.name}</Link><span className="block text-[0.92rem] text-ink-soft">{price(p)}, {p.city}</span></th>
              {taken.map((t, k) => <td key={k} className={`p-0 transition-colors duration-300 ${m === k ? "bg-lamp/20" : ""}`} onPointerEnter={(e) => e.pointerType === "mouse" && setM(k)}><span className={`mx-[2px] block h-8 transition-all duration-300 ${t ? "bg-stone-300" : m === k ? "bg-lamp shadow-[0_6px_22px_rgb(255_180_94/0.8)]" : "bg-dusk-700"}`} /><span className="sr-only">{t ? "Let" : "Free"}</span></td>)}</tr>))}</tbody>
        </table>
      </div>
      <div className="mt-5 flex flex-wrap gap-6 text-ink-soft"><span className="flex items-center gap-2"><span className="h-3 w-5 bg-dusk-700" />Free</span><span className="flex items-center gap-2"><span className="h-3 w-5 bg-stone-300" />Let</span></div>
    </div>
  );
}
