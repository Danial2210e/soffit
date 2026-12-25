"use client";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

interface Suite { id: string; floor: number; area: number; tenant: string | null }
const WHO = ["Law firm", "Family office", "Architects", "Shipping desk", "Clinic", "Fund manager", "Studio", "Insurer"];
/** Sample rent roll for Harbour Arc: 18 floors, 3 suites each, 10 open. */
const suites: Suite[] = (() => { let s = 23; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647), open = new Set(["2B", "5A", "5C", "7B", "9A", "11C", "12B", "14A", "15C", "17A"]), out: Suite[] = [];
  for (let f = 18; f >= 1; f--) { const a = 240 + Math.round(r() * 38) * 10, b = 300 + Math.round(r() * 50) * 10, c = Math.max(240, 1740 - a - b); [a, b, c].forEach((area, k) => { const id = f + "ABC"[k]; out.push({ id, floor: f, area, tenant: open.has(id) ? null : WHO[Math.floor(r() * WHO.length)] }); }); } return out; })();

export default function Stacking() {
  const [min, setMin] = useState(0), [pick, setPick] = useState(suites.find((s) => !s.tenant)!), fits = (s: Suite) => !s.tenant && s.area >= min;
  const n = useMemo(() => suites.filter(fits).length, [min]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <div className="grid gap-[3px]" role="group" aria-label="Floors of Harbour Arc, top to bottom">
          {Array.from({ length: 18 }, (_, i) => 18 - i).map((f) => <div key={f} className="flex items-stretch gap-[3px]"><span className="num w-9 shrink-0 self-center text-sm text-ink-soft">{f}</span>{suites.filter((s) => s.floor === f).map((s) => { const ok = fits(s), on = pick.id === s.id; return <button key={s.id} type="button" aria-pressed={on} aria-label={`Suite ${s.id}, ${s.area} square metres, ${s.tenant ? "let" : "open"}`} onClick={() => setPick(s)} onPointerEnter={(e) => e.pointerType === "mouse" && setPick(s)} onFocus={() => setPick(s)} style={{ flexGrow: s.area }} className={`h-7 min-w-0 basis-0 transition-all duration-300 sm:h-8 ${ok ? "bg-lamp" : s.tenant ? "bg-dusk-700" : "bg-lamp/30"} ${on ? "relative z-10 scale-y-[1.18] shadow-[0_0_0_2px_var(--color-ink),0_8px_30px_rgb(255_180_94/0.6)]" : ""}`} />; })}</div>)}
        </div>
      </div>
      <div className="flex flex-col justify-between gap-10 lg:col-span-4">
        <div><label className="block"><span className="flex justify-between"><span className="text-ink-soft">I need at least</span><span className="num font-medium">{min ? `${min} m²` : "Any size"}</span></span><input type="range" min={0} max={900} step={50} value={min} onChange={(e) => setMin(+e.target.value)} aria-valuetext={min ? `${min} square metres` : "Any size"} className="range text-stone-300" style={{ ["--p" as string]: `${min / 9}%` }} /></label>
          <p className="lead" role="status">{n ? `${n} open ${n === 1 ? "suite fits" : "suites fit"}.` : "Nothing that large is open. Two neighbouring suites can be joined."}</p>
          <div className="mt-4 flex gap-6 text-ink-soft"><span className="flex items-center gap-2"><span className="h-3 w-5 bg-lamp" />Open</span><span className="flex items-center gap-2"><span className="h-3 w-5 bg-dusk-700" />Let</span></div></div>
        <div className="border-t border-stone-300 pt-6" aria-live="polite"><p className="h-md display">Suite {pick.id}</p><p className="num mt-2 text-ink-soft">Floor {pick.floor}, {pick.area} m²</p><p className="mt-1">{pick.tenant ? `Let to a ${pick.tenant.toLowerCase().replace("architects", "practice of architects")}` : "Open now"}</p>
          <Link href={`/contact?about=${encodeURIComponent(pick.tenant ? "Harbour Arc" : `Harbour Arc, suite ${pick.id}`)}&interest=commercial`} className="slab slab-dark mt-6">{pick.tenant ? "Ask about the building" : `Ask about ${pick.id}`} <ArrowRight size={18} className="go" /></Link></div>
      </div>
    </div>
  );
}
