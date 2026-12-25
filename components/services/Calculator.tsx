"use client";
import { useId, useMemo, useRef, useState } from "react";
import { cities } from "@/lib/data/content";
import { money, moneyShort } from "@/lib/format";

const RENT = "#c98030", GROWTH = "#4f8fd0", W = 760, H = 380, L = 64, R = 12, T = 14, B = 34;
function Slide({ label, value, min, max, step, text, set }: { label: string; value: number; min: number; max: number; step: number; text: string; set: (n: number) => void }) {
  const id = useId();
  return <div><div className="flex justify-between gap-4"><label htmlFor={id} className="text-dusk-100">{label}</label><output htmlFor={id} className="num font-medium">{text}</output></div><input id={id} type="range" className="range text-white/25" min={min} max={max} step={step} value={value} aria-valuetext={text} onChange={(e) => set(+e.target.value)} style={{ ["--p" as string]: `${((value - min) / (max - min)) * 100}%` }} /></div>;
}
export default function Calculator() {
  const [amt, setAmt] = useState(1.5e6), [yrs, setYrs] = useState(10), [cost, setCost] = useState(22), [city, setCity] = useState(cities[0].name as string), [hov, setHov] = useState<number | null>(null), svg = useRef<SVGSVGElement>(null);
  const c = cities.find((x) => x.name === city)!;
  const rows = useMemo(() => { const o = [{ y: 0, rent: 0, growth: 0 }]; let v = amt, rent = 0; for (let y = 1; y <= yrs; y++) { rent += v * (c.yield / 100) * (1 - cost / 100); v *= 1 + (c.growth / 100) * 0.55; o.push({ y, rent, growth: v - amt }); } return o; }, [amt, yrs, cost, c]);
  const end = rows[rows.length - 1], raw = end.rent + end.growth, pow = 10 ** Math.floor(Math.log10(raw / 4)), step = [1, 2, 2.5, 5, 10].map((k) => k * pow).find((k) => raw / k <= 4.6)!, top = Math.ceil(raw / step) * step;
  const x = (y: number) => L + (y / yrs) * (W - L - R), y = (v: number) => H - B - (v / top) * (H - T - B);
  const area = (lo: (r: (typeof rows)[0]) => number, hi: (r: (typeof rows)[0]) => number) => "M" + rows.map((r) => `${x(r.y)},${y(hi(r))}`).join("L") + "L" + [...rows].reverse().map((r) => `${x(r.y)},${y(lo(r))}`).join("L") + "Z", line = (f: (r: (typeof rows)[0]) => number) => "M" + rows.map((r) => `${x(r.y)},${y(f(r))}`).join("L");
  const at = rows[Math.min(hov ?? yrs, yrs)];
  const move = (e: React.PointerEvent) => { const b = svg.current!.getBoundingClientRect(); setHov(Math.max(0, Math.min(yrs, Math.round((((e.clientX - b.left) / b.width) * W - L) / ((W - L - R) / yrs))))); };
  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="grid content-start gap-5 lg:col-span-4">
        <label className="block"><span className="text-dusk-100">Where</span><select value={city} onChange={(e) => setCity(e.target.value)} className="field !border-white/30 text-lg [&>option]:text-ink">{cities.map((k) => <option key={k.name}>{k.name}</option>)}</select></label>
        <Slide label="You invest" value={amt} min={3e5} max={1e7} step={1e5} text={money(amt)} set={setAmt} /><Slide label="Years held" value={yrs} min={3} max={20} step={1} text={`${yrs} years`} set={(n) => { setYrs(n); setHov(null); }} /><Slide label="Running costs, share of rent" value={cost} min={10} max={40} step={1} text={`${cost}%`} set={setCost} />
        <p className="num text-dusk-100">{city}: {c.yield}% gross yield. Growth counted at 55% of the recent {c.growth}% a year.</p>
      </div>
      <figure className="lg:col-span-8">
        <figcaption className="mb-5 flex flex-wrap items-end justify-between gap-x-10 gap-y-4" aria-live="polite">
          <span><span className="num block text-dusk-100">Total return after {at.y} {at.y === 1 ? "year" : "years"}</span><span className="display text-[clamp(2.4rem,4.6vw,4.6rem)] leading-none">{moneyShort(at.rent + at.growth)}</span></span>
          <span className="num grid gap-1"><span className="flex items-center gap-3"><span className="h-3 w-3" style={{ background: GROWTH }} />Growth in value <b className="ml-auto pl-6 font-semibold">{moneyShort(at.growth)}</b></span><span className="flex items-center gap-3"><span className="h-3 w-3" style={{ background: RENT }} />Net rent <b className="ml-auto pl-6 font-semibold">{moneyShort(at.rent)}</b></span></span>
        </figcaption>
        <svg ref={svg} viewBox={`0 0 ${W} ${H}`} className="num w-full touch-pan-y outline-offset-4" role="img" tabIndex={0} aria-label={`Net rent and growth over ${yrs} years. Use the arrow keys to read each year.`} onPointerMove={move} onPointerDown={move} onPointerLeave={() => setHov(null)} onKeyDown={(e) => { const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (d) { e.preventDefault(); setHov((h) => Math.max(0, Math.min(yrs, (h ?? yrs) + d))); } }} onBlur={() => setHov(null)}>
          {Array.from({ length: Math.round(top / step) + 1 }, (_, i) => i * step).map((v) => <g key={v}><line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="#fff" strokeOpacity={v ? 0.1 : 0.4} /><text x={L - 10} y={y(v) + 5} textAnchor="end" fontSize="14" fill="#a3b4c4">{v ? moneyShort(v) : "$0"}</text></g>)}
          {rows.filter((r) => r.y && r.y % (yrs > 12 ? 4 : yrs > 6 ? 2 : 1) === 0).map((r) => <text key={r.y} x={x(r.y)} y={H - 8} textAnchor={r.y === yrs ? "end" : "middle"} fontSize="14" fill="#a3b4c4">Year {r.y}</text>)}
          <path d={area(() => 0, (r) => r.rent)} fill={RENT} fillOpacity=".5" /><path d={area((r) => r.rent, (r) => r.rent + r.growth)} fill={GROWTH} fillOpacity=".42" />
          <path d={line((r) => r.rent)} fill="none" stroke="#132031" strokeWidth="5" /><path d={line((r) => r.rent)} fill="none" stroke={RENT} strokeWidth="2.5" /><path d={line((r) => r.rent + r.growth)} fill="none" stroke={GROWTH} strokeWidth="2.5" />
          <line x1={x(at.y)} x2={x(at.y)} y1={T} y2={H - B} stroke="#ffe3bd" strokeOpacity={hov === null ? 0 : 0.8} />{[[at.rent, RENT], [at.rent + at.growth, GROWTH]].map(([v, col]) => <circle key={col} cx={x(at.y)} cy={y(v as number)} r="6" fill={col as string} stroke="#132031" strokeWidth="2" />)}
        </svg>
        <details className="mt-5"><summary className="link w-fit py-1 font-medium">See the numbers year by year</summary><div className="relative mt-4 max-h-72 overflow-auto" tabIndex={0} role="group" aria-label="Yearly figures"><table className="num w-full text-left"><thead className="sticky top-0 bg-dusk-900"><tr>{["Year", "Net rent", "Growth", "Total"].map((h) => <th key={h} scope="col" className="py-2 font-medium">{h}</th>)}</tr></thead><tbody>{rows.slice(1).map((r) => <tr key={r.y} className="border-t border-white/14"><td className="py-2">{r.y}</td><td>{money(r.rent)}</td><td>{money(r.growth)}</td><td>{money(r.rent + r.growth)}</td></tr>)}</tbody></table></div></details>
        <p className="mt-5 max-w-[44rem] text-[0.92rem] text-dusk-300">An illustration using sample rates, before tax and buying costs. Property values can fall as well as rise. This is not financial advice.</p>
      </figure>
    </div>
  );
}
