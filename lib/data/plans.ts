import type { Plan, PlanId } from "@/lib/types";

/** Room rectangles in metres. The same data draws the 2D plan and the 3D cutaway. */
export const plans: Record<PlanId, Plan> = {
  villa: {
    width: 22, depth: 15,
    levels: [
      { name: "Ground floor", rooms: [
        { name: "Living", kind: "living", x: 0, y: 0, w: 9, h: 7 }, { name: "Kitchen", kind: "kitchen", x: 9, y: 0, w: 6, h: 7 }, { name: "Dining", kind: "living", x: 15, y: 0, w: 7, h: 4.5 },
        { name: "Study", kind: "study", x: 15, y: 4.5, w: 3.6, h: 4.5 }, { name: "Pantry", kind: "service", x: 18.6, y: 4.5, w: 3.4, h: 4.5 }, { name: "Hall", kind: "hall", x: 9, y: 7, w: 6, h: 2 }, { name: "Guest suite", kind: "bed", x: 0, y: 7, w: 6, h: 2 + 0 },
        { name: "Terrace", kind: "terrace", x: 0, y: 9, w: 22, h: 2.4 }, { name: "Pool", kind: "pool", x: 7, y: 11.4, w: 14, h: 3.6 }, { name: "Cloaks", kind: "bath", x: 6, y: 7, w: 3, h: 2 } ],
        doors: [{ x: 9, y: 3.5, dir: "v", w: 2.6 }, { x: 15, y: 2.2, dir: "v", w: 1.8 }, { x: 12, y: 7, dir: "h", w: 2 }, { x: 3, y: 7, dir: "h" }, { x: 7.5, y: 7, dir: "h" }, { x: 16.8, y: 4.5, dir: "h" }, { x: 20, y: 4.5, dir: "h" }, { x: 12, y: 9, dir: "h", w: 3 }, { x: 3, y: 9, dir: "h", w: 2 }, { x: 16.8, y: 9, dir: "h", w: 1.8 }] },
      { name: "First floor", rooms: [
        { name: "Main bedroom", kind: "bed", x: 0, y: 0, w: 7, h: 6 }, { name: "Dressing", kind: "service", x: 7, y: 0, w: 3, h: 6 }, { name: "Main bath", kind: "bath", x: 10, y: 0, w: 4, h: 6 }, { name: "Bedroom 2", kind: "bed", x: 14, y: 0, w: 4, h: 6 }, { name: "Bedroom 3", kind: "bed", x: 18, y: 0, w: 4, h: 6 },
        { name: "Landing", kind: "hall", x: 0, y: 6, w: 22, h: 2 }, { name: "Balcony", kind: "terrace", x: 0, y: 8, w: 22, h: 2.2 } ],
        doors: [{ x: 3.5, y: 6, dir: "h" }, { x: 7, y: 3, dir: "v" }, { x: 10, y: 3, dir: "v" }, { x: 16, y: 6, dir: "h" }, { x: 20, y: 6, dir: "h" }, { x: 11, y: 8, dir: "h", w: 3 }] },
    ],
  },
  pavilion: {
    width: 24, depth: 13,
    levels: [
      { name: "Single level", rooms: [
        { name: "Main bedroom", kind: "bed", x: 0, y: 0, w: 5, h: 5 }, { name: "Bath", kind: "bath", x: 5, y: 0, w: 3, h: 5 }, { name: "Living", kind: "living", x: 8, y: 0, w: 7, h: 7 }, { name: "Kitchen", kind: "kitchen", x: 15, y: 0, w: 4, h: 7 },
        { name: "Bedroom 2", kind: "bed", x: 19, y: 0, w: 5, h: 3.5 }, { name: "Bedroom 3", kind: "bed", x: 19, y: 3.5, w: 5, h: 3.5 }, { name: "Gallery", kind: "hall", x: 0, y: 5, w: 8, h: 2 },
        { name: "Terrace", kind: "terrace", x: 0, y: 7, w: 24, h: 2.6 }, { name: "Pool", kind: "pool", x: 2, y: 9.6, w: 20, h: 3.4 } ],
        doors: [{ x: 2.5, y: 5, dir: "h" }, { x: 6.5, y: 5, dir: "h" }, { x: 8, y: 6, dir: "v", w: 1.4 }, { x: 15, y: 3.5, dir: "v", w: 3 }, { x: 19, y: 1.8, dir: "v" }, { x: 19, y: 5.2, dir: "v" }, { x: 11.5, y: 7, dir: "h", w: 4.5 }, { x: 4, y: 7, dir: "h", w: 2 }, { x: 17, y: 7, dir: "h", w: 2 }] },
    ],
  },
  penthouse: {
    width: 20, depth: 15,
    levels: [
      { name: "Main level", rooms: [
        { name: "Lift lobby", kind: "hall", x: 8, y: 0, w: 4, h: 3 }, { name: "Bedroom 2", kind: "bed", x: 0, y: 0, w: 5, h: 4.5 }, { name: "Bath", kind: "bath", x: 5, y: 0, w: 3, h: 3 }, { name: "Hall", kind: "hall", x: 5, y: 3, w: 10, h: 1.5 }, { name: "Bedroom 3", kind: "bed", x: 15, y: 0, w: 5, h: 4.5 }, { name: "Bath", kind: "bath", x: 12, y: 0, w: 3, h: 3 },
        { name: "Living", kind: "living", x: 0, y: 4.5, w: 12, h: 6 }, { name: "Kitchen", kind: "kitchen", x: 12, y: 4.5, w: 8, h: 6 }, { name: "Terrace", kind: "terrace", x: 0, y: 10.5, w: 6, h: 4.5 }, { name: "Pool court", kind: "pool", x: 6, y: 10.5, w: 14, h: 4.5 } ],
        doors: [{ x: 10, y: 3, dir: "h", w: 1.8 }, { x: 5, y: 3.8, dir: "v" }, { x: 6.5, y: 3, dir: "h" }, { x: 13.5, y: 3, dir: "h" }, { x: 15, y: 3.8, dir: "v" }, { x: 9, y: 4.5, dir: "h", w: 3 }, { x: 12, y: 7.5, dir: "v", w: 4 }, { x: 3, y: 10.5, dir: "h", w: 4 }] },
      { name: "Upper level", rooms: [
        { name: "Main bedroom", kind: "bed", x: 0, y: 0, w: 8, h: 6 }, { name: "Main bath", kind: "bath", x: 8, y: 0, w: 5, h: 6 }, { name: "Dressing", kind: "service", x: 13, y: 0, w: 3, h: 6 }, { name: "Study", kind: "study", x: 16, y: 0, w: 4, h: 6 }, { name: "Roof garden", kind: "terrace", x: 0, y: 6, w: 20, h: 4 } ],
        doors: [{ x: 8, y: 3, dir: "v" }, { x: 13, y: 3, dir: "v" }, { x: 16, y: 3, dir: "v" }, { x: 4, y: 6, dir: "h", w: 3 }, { x: 18, y: 6, dir: "h", w: 2 }] },
    ],
  },
  apartment: {
    width: 15, depth: 12,
    levels: [
      { name: "Apartment", rooms: [
        { name: "Entrance", kind: "hall", x: 5.5, y: 0, w: 2.5, h: 5 }, { name: "Bedroom 2", kind: "bed", x: 0, y: 0, w: 5.5, h: 3.2 }, { name: "Bath", kind: "bath", x: 0, y: 3.2, w: 5.5, h: 1.8 }, { name: "Kitchen", kind: "kitchen", x: 8, y: 0, w: 7, h: 3.4 }, { name: "Laundry", kind: "service", x: 8, y: 3.4, w: 3, h: 1.6 }, { name: "Ensuite", kind: "bath", x: 11, y: 3.4, w: 4, h: 1.6 },
        { name: "Living", kind: "living", x: 0, y: 5, w: 9.5, h: 4.8 }, { name: "Main bedroom", kind: "bed", x: 9.5, y: 5, w: 5.5, h: 4.8 }, { name: "Terrace", kind: "terrace", x: 0, y: 9.8, w: 15, h: 2.2 } ],
        doors: [{ x: 5.5, y: 1.6, dir: "v" }, { x: 5.5, y: 4.1, dir: "v" }, { x: 8, y: 1.6, dir: "v", w: 1.6 }, { x: 8, y: 4.2, dir: "v" }, { x: 6.8, y: 5, dir: "h", w: 1.8 }, { x: 9.5, y: 6, dir: "v" }, { x: 13, y: 5, dir: "h" }, { x: 4.5, y: 9.8, dir: "h", w: 4 }, { x: 12.2, y: 9.8, dir: "h", w: 2 }] },
    ],
  },
};
