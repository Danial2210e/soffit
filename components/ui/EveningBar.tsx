import { hours } from "@/lib/format";
import type { Property } from "@/lib/types";

const FROM = 14, TO = 21.5;
const dec = (s: string) => { const [h, m] = s.split(":").map(Number); return h + m / 60; };

/** The part of the afternoon when sun reaches the main terrace, drawn on a line from 14:00 to 21:30. */
export default function EveningBar({ p, dark = false, detail = false }: { p: Pick<Property, "evening" | "sunset" | "facing">; dark?: boolean; detail?: boolean }) {
  const end = dec(p.sunset), a = ((end - p.evening - FROM) / (TO - FROM)) * 100, w = (p.evening / (TO - FROM)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-[0.9rem]">
        <span className={dark ? "text-dusk-100" : "text-ink-soft"}>Evening light</span><span className="num font-medium">{hours(p.evening)}</span>
      </div>
      <div className={`relative mt-2 h-[3px] ${dark ? "bg-white/18" : "bg-stone-300/80"}`} aria-hidden>
        <span className="absolute -inset-y-px bg-gradient-to-r from-lamp/50 to-lamp transition-shadow duration-500 group-hover:shadow-[0_4px_18px_2px_rgb(255_180_94/0.9)]" style={{ left: `${a}%`, width: `${w}%` }} />
      </div>
      {detail && <div className={`num relative mt-2 h-5 text-sm ${dark ? "text-dusk-100" : "text-ink-soft"}`}><span className="absolute -translate-x-1/2" style={{ left: `${a}%` }}>{fmt(end - p.evening)}</span><span className="absolute -translate-x-1/2" style={{ left: `${a + w}%` }}>{p.sunset}</span></div>}
    </div>
  );
}
const fmt = (h: number) => `${Math.floor(h)}:${String(Math.round((h % 1) * 60)).padStart(2, "0")}`;
