"use client";

import { useState } from "react";
import { hours } from "@/lib/format";
import type { Property } from "@/lib/types";

const FROM = 12, W = 1000, H = 330;
const dec = (s: string) => { const [h, m] = s.split(":").map(Number); return h + m / 60; };
const clock = (t: number) => `${Math.floor(t)}:${String(Math.floor((t % 1) * 60)).padStart(2, "0")}`;
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(" ")})`;

/** Drag the sun from noon to dark and see when it reaches the main terrace. */
export default function SunStudy({ p }: { p: Property }) {
  const set = dec(p.sunset), end = set + 1.1, start = set - p.evening, [t, setT] = useState(set - 0.75);
  const k = (t - FROM) / (end - FROM), alt = (x: number) => Math.cos(((x - FROM) / (set - FROM)) * (Math.PI / 2)), X = (x: number) => 50 + ((x - FROM) / (end - FROM)) * (W - 100), Y = (x: number) => H - 40 - alt(x) * 200;
  const path = (a: number, b: number) => Array.from({ length: 41 }, (_, i) => { const x = a + ((b - a) * i) / 40; return `${i ? "L" : "M"}${X(x).toFixed(1)} ${Y(x).toFixed(1)}`; }).join("");
  const lit = t >= start && t <= set, night = Math.max(0, Math.min(1, (t - set + 1.6) / 2.4));
  const sky = `linear-gradient(${mix([150, 190, 222], [13, 22, 35], night)}, ${mix([222, 232, 238], [90, 72, 92], night)} 78%, ${mix([222, 232, 238], [234, 150, 110], Math.sin(night * Math.PI))})`;
  const fg = night > 0.5 ? "#fff" : "#15202c";
  return (
    <div className="relative overflow-hidden transition-colors" style={{ background: sky, color: fg }}>
      <div className="flex flex-wrap items-start justify-between gap-6 p-6 sm:p-10">
        <div><p className="display num text-[clamp(2.8rem,6vw,5.6rem)] leading-none">{clock(t)}</p>
          <p className="lead mt-3 min-h-[3em] max-w-[24rem] sm:min-h-0" aria-live="polite">{t < start ? "The terrace is still in shade." : lit ? "Direct sun on the main terrace." : t < set + 0.55 ? "Blue hour. Time to turn the lamps on." : "Dark, with the lamps lit."}</p></div>
        <dl className="num grid grid-cols-2 gap-x-10 gap-y-1"><dt>Faces</dt><dd className="font-medium">{p.facing}</dd><dt>Sun arrives</dt><dd className="font-medium">{clock(start)}</dd><dt>Sunset</dt><dd className="font-medium">{p.sunset}</dd><dt>Evening light</dt><dd className="font-medium">{hours(p.evening)}</dd></dl>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" aria-hidden preserveAspectRatio="xMidYMax meet">
        <defs><radialGradient id="sun"><stop offset="0" stopColor="#ffe2b5" /><stop offset=".22" stopColor="#ffb45e" stopOpacity=".75" /><stop offset="1" stopColor="#ffb45e" stopOpacity="0" /></radialGradient></defs>
        <path d={path(FROM, set)} fill="none" stroke={fg} strokeOpacity=".35" strokeWidth="2" /><path d={path(start, set)} fill="none" stroke="#ffb45e" strokeWidth="5" />
        {t <= set + 0.1 && <g transform={`translate(${X(t)} ${Y(t)})`}><circle r="80" fill="url(#sun)" /><circle r="13" fill="#fff3dd" /></g>}
        {/* The house in section: slab, lit soffit, glass, terrace */}
        <rect x="0" y={H - 20} width={W} height="20" fill="#132031" />
        <g transform={`translate(330 ${H - 106})`}>
          <path d="M-46 0h230v14H-46z" fill="#eef0ee" /><path d="M-44 14h226v4H-44z" fill="#ffb45e" opacity={0.25 + night * 0.75} /><path d="M0 18h180v68H0z" fill={lit ? "#ffcf97" : night > 0.6 ? "#ffb45e" : "#4d6379"} opacity=".92" /><path d="M58 18h5v68h-5zM118 18h5v68h-5zM176 14h10v72h-10z" fill="#eef0ee" />
          {lit && <path d={`M-46 86 L0 86 L180 86 L180 ${Math.max(20, 86 - (set - t + 0.25) * 26)} L0 18 L-46 86Z`} fill="#ffd9a6" opacity=".34" />}
        </g>
      </svg>
      <div className="bg-dusk-900 px-[5%] pb-3 text-white"><input type="range" min={FROM} max={end} step={0.05} value={t} onChange={(e) => setT(+e.target.value)} aria-label="Time of day" aria-valuetext={clock(t)} className="range !h-12" style={{ ["--p" as string]: `${k * 100}%` }} /></div>
    </div>
  );
}
