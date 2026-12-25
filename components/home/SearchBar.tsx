"use client";

import { ChevronDown, Search } from "lucide-react";
import { useState } from "react";
import { go } from "@/lib/device";
import { CITIES, PRICE_STOPS, TYPES, toQuery } from "@/lib/filters";
import { moneyShort } from "@/lib/format";

function Select({ label, value, onChange, children }: { label: string; value: string; onChange: (v: string) => void; children: React.ReactNode }) {
  return (
    <label className="relative block grow basis-0 px-5 py-3 transition-colors hover:bg-white/8 focus-within:bg-white/10">
      <span className="block text-[0.82rem] text-dusk-100">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="-mb-3 -mt-6 w-full cursor-pointer appearance-none bg-transparent pb-3 pr-6 pt-6 text-[1.05rem] font-medium text-white outline-none [&>option]:bg-dusk-900">{children}</select>
      <ChevronDown size={16} className="pointer-events-none absolute bottom-4 right-4" aria-hidden />
    </label>
  );
}

export default function SearchBar() {
  const [tenure, setTenure] = useState<"buy" | "rent">("buy");
  const [city, setCity] = useState(""), [type, setType] = useState(""), [max, setMax] = useState("");
  const stops = PRICE_STOPS[tenure];
  return (
    <form role="search" aria-label="Find a home" className="glass flex flex-col lg:flex-row lg:items-stretch"
      onSubmit={(e) => { e.preventDefault(); const q = toQuery({ tenure, city, types: type ? [type] : [], max: max ? +max : undefined }); go("/properties" + (q ? "?" + q : "")); }}>
      <div role="group" aria-label="Buy or rent" className="grid grid-cols-2 border-b border-white/14 lg:w-44 lg:border-b-0 lg:border-r">
        {(["buy", "rent"] as const).map((t) => (
          <button key={t} type="button" aria-pressed={tenure === t} onClick={() => { setTenure(t); setMax(""); }} className={`relative min-h-12 font-medium transition-colors ${tenure === t ? "text-white" : "text-dusk-100/75 hover:text-white"}`}>
            {t === "buy" ? "Buy" : "Rent"}
            <span className={`absolute inset-x-5 bottom-2 h-[2px] bg-lamp shadow-[0_3px_14px_rgb(255_180_94)] transition-transform duration-500 ease-settle ${tenure === t ? "" : "scale-x-0"}`} />
          </button>
        ))}
      </div>
      <div className="grid grow grid-cols-1 divide-y divide-white/14 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <Select label="Where" value={city} onChange={setCity}><option value="">Anywhere</option>{CITIES.map((c) => <option key={c}>{c}</option>)}</Select>
        <Select label="Kind of home" value={type} onChange={setType}><option value="">Any kind</option>{TYPES.map((c) => <option key={c}>{c}</option>)}</Select>
        <Select label={tenure === "buy" ? "Budget" : "Monthly budget"} value={max} onChange={setMax}><option value="">No limit</option>{stops.map((s, i) => i > 0 && i < stops.length - 1 && <option key={s} value={i}>Up to {tenure === "rent" ? "$" + s.toLocaleString("en-US") : moneyShort(s)}</option>)}</Select>
      </div>
      <button type="submit" className="flex min-h-14 items-center justify-center gap-3 bg-lamp px-8 font-semibold text-dusk-950 transition-colors hover:bg-[#ffc988]"><Search size={18} /> Show homes</button>
    </form>
  );
}
