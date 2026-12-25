import type { Level, Room, RoomKind } from "./types";

export interface Wall { x1: number; y1: number; x2: number; y2: number; kind: "wall" | "glass" }
const OUT: RoomKind[] = ["terrace", "pool"], LIT: RoomKind[] = ["living", "bed", "kitchen", "study"];
const inside = (rooms: Room[], x: number, y: number) => rooms.find((r) => x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h);

/** Outline of one level, so each floor can be centred on its own. */
export function bounds(l: Level) {
  const x = Math.min(...l.rooms.map((r) => r.x)), y = Math.min(...l.rooms.map((r) => r.y));
  return { x, y, w: Math.max(...l.rooms.map((r) => r.x + r.w)) - x, d: Math.max(...l.rooms.map((r) => r.y + r.h)) - y };
}

/** Turns room rectangles and doors into wall and window segments, shared by the 2D plan and the 3D cutaway. */
export function walls(level: Level): Wall[] {
  const out: Wall[] = [], rooms = level.rooms;
  for (const dir of ["h", "v"] as const) {
    const lines = new Map<number, number[]>();
    for (const r of rooms) {
      if (OUT.includes(r.kind)) continue;
      const [a, b, p, q] = dir === "h" ? [r.x, r.x + r.w, r.y, r.y + r.h] : [r.y, r.y + r.h, r.x, r.x + r.w];
      for (const c of [p, q]) lines.set(c, [...(lines.get(c) ?? []), a, b]);
    }
    lines.forEach((pts, c) => {
      const doors = level.doors.filter((d) => d.dir === dir && Math.abs((dir === "h" ? d.y : d.x) - c) < 0.01).map((d) => { const m = dir === "h" ? d.x : d.y, w = d.w ?? 0.95; return [m - w / 2, m + w / 2]; });
      const cuts = [...new Set([...pts, ...doors.flat()])].sort((a, b) => a - b);
      const put = (a: number, b: number, kind: Wall["kind"]) => {
        const l = out[out.length - 1], w = dir === "h" ? { x1: a, y1: c, x2: b, y2: c } : { x1: c, y1: a, x2: c, y2: b };
        if (l && l.kind === kind && l.x2 === w.x1 && l.y2 === w.y1 && (dir === "h" ? l.y1 === c : l.x1 === c)) { l.x2 = w.x2; l.y2 = w.y2; } else out.push({ ...w, kind });
      };
      for (let i = 0; i < cuts.length - 1; i++) {
        const a = cuts[i], b = cuts[i + 1], m = (a + b) / 2; if (b - a < 0.02) continue;
        if (doors.some(([p, q]) => m > p && m < q)) continue;
        const s1 = dir === "h" ? inside(rooms, m, c - 0.05) : inside(rooms, c - 0.05, m), s2 = dir === "h" ? inside(rooms, m, c + 0.05) : inside(rooms, c + 0.05, m);
        const in1 = s1 && !OUT.includes(s1.kind) ? s1 : null, in2 = s2 && !OUT.includes(s2.kind) ? s2 : null;
        if (!in1 && !in2) continue;
        const room = in1 ?? in2!, other = in1 ? s2 : s1;
        if (in1 && in2) put(a, b, "wall");
        else if (other) put(a, b, "glass");
        else if (LIT.includes(room.kind) && b - a > 2.4) { const k = (b - a) * 0.24; put(a, a + k, "wall"); put(a + k, b - k, "glass"); put(b - k, b, "wall"); }
        else put(a, b, "wall");
      }
    });
  }
  return out;
}
