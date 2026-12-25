"use client";

import dynamic from "next/dynamic";
import { useMemo, useRef, useState } from "react";
import { plans } from "@/lib/data/plans";
import { useNear, useTier } from "@/lib/device";
import type { PlanId, Room } from "@/lib/types";
import { bounds, walls } from "@/lib/walls";

const PlanScene = dynamic(() => import("@/components/three/plan/PlanScene"), { ssr: false, loading: () => <div className="grid h-full place-items-center text-ink-soft">Raising the walls…</div> });
const FILL: Partial<Record<Room["kind"], string>> = { pool: "#a9d3dc", terrace: "#dfe3e4" };

export default function FloorPlan({ id }: { id: PlanId }) {
  const plan = plans[id], box = useRef<HTMLDivElement>(null), tier = useTier(), { seen } = useNear(box);
  const [lv, setLv] = useState(0), [mode, setMode] = useState<"3d" | "2d">("3d"), [pick, setPick] = useState<number | null>(null);
  const level = plan.levels[lv], b = bounds(level), segs = useMemo(() => walls(level), [level]);
  const can3d = tier !== null && (tier !== "still" || matchMedia("(prefers-reduced-motion: reduce)").matches), show = can3d ? mode : "2d", room = pick === null ? null : level.rooms[pick];
  const tab = "relative min-h-11 px-1 font-medium transition-colors aria-pressed:text-ink aria-pressed:after:absolute aria-pressed:after:inset-x-0 aria-pressed:after:bottom-1 aria-pressed:after:h-[2px] aria-pressed:after:bg-lamp text-ink-soft hover:text-ink";
  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-9">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-x-8">
          <div role="group" aria-label="Level" className="flex gap-7">{plan.levels.map((l, i) => <button key={l.name} type="button" aria-pressed={i === lv} onClick={() => { setLv(i); setPick(null); }} className={tab}>{l.name}</button>)}</div>
          {can3d && <div role="group" aria-label="Plan view" className="flex gap-7">{(["3d", "2d"] as const).map((m) => <button key={m} type="button" aria-pressed={m === show} onClick={() => setMode(m)} className={tab}>{m === "3d" ? "Model" : "Drawing"}</button>)}</div>}
        </div>
        <div ref={box} className="relative h-[92vw] max-h-[42rem] overflow-hidden bg-stone-200 lg:h-[72vh]">
          {seen && tier && show === "3d" && <PlanScene plan={plan} level={lv} pick={pick} onPick={setPick} />}
          {(show === "2d") && (
            <svg viewBox={`${b.x - 0.6} ${b.y - 0.6} ${b.w + 1.2} ${b.d + 1.2}`} className="h-full w-full p-4" role="img" aria-label={`${level.name}: ${level.rooms.map((r) => r.name).join(", ")}`}>
              {level.rooms.map((r, i) => <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} fill={pick === i ? "#ffcf97" : FILL[r.kind] ?? "#f7f7f5"} className="transition-[fill] duration-300" onPointerEnter={() => setPick(i)} onPointerLeave={() => setPick(null)} />)}
              {segs.map((s, i) => <line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={s.kind === "wall" ? "#15202c" : "#6f8aa0"} strokeWidth={s.kind === "wall" ? 0.22 : 0.09} strokeLinecap={s.kind === "wall" ? "square" : "butt"} />)}
              {level.rooms.map((r, i) => r.w > 2.3 && <text key={i} x={r.x + r.w / 2} y={r.y + r.h / 2 + 0.15} fontSize={Math.min(0.52, r.w / (r.name.length * 0.62))} textAnchor="middle" fill="#15202c" pointerEvents="none">{r.name}</text>)}
            </svg>
          )}
          <p aria-live="polite" className={`glass pointer-events-none absolute bottom-4 left-4 px-4 py-2 text-white transition-opacity duration-300 ${room ? "" : "opacity-0"}`}>{room ? <>{room.name} <span className="num text-dusk-100">{room.w} × {room.h} m</span></> : " "}</p>
        </div>
      </div>
      <div className="lg:col-span-3 lg:pt-15">
        <ul className="border-t border-stone-300">
          {level.rooms.map((r, i) => <li key={i} className="border-b border-stone-300"><button type="button" onPointerEnter={() => setPick(i)} onPointerLeave={() => setPick(null)} onFocus={() => setPick(i)} onBlur={() => setPick(null)} onClick={() => setPick(i)} className={`flex w-full justify-between gap-4 py-2.5 text-left transition-colors ${pick === i ? "bg-lamp/30" : ""}`}><span>{r.name}</span><span className="num text-ink-soft">{(r.w * r.h).toFixed(0)} m²</span></button></li>)}
        </ul>
        <p className="mt-4 text-[0.92rem] text-ink-soft">Sample layout for this type of home. Measured drawings come with the viewing pack.</p>
      </div>
    </div>
  );
}
