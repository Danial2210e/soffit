import type { City, Property, PropertyType } from "./types";

export const CITIES: City[] = ["Dubai", "Lisbon Coast", "Marbella", "Athens Riviera", "Uluwatu"];
export const TYPES: PropertyType[] = ["Villa", "Penthouse", "Apartment", "Townhouse", "Estate"];
export const SORTS = { newest: "Newest first", light: "Most evening light", "price-asc": "Price, low to high", "price-desc": "Price, high to low", area: "Largest first" } as const;
export type Sort = keyof typeof SORTS;

/** Slider stops: prices are spread too wide for a linear scale. */
export const PRICE_STOPS = {
  buy: [0, 1e6, 2e6, 3e6, 4e6, 5e6, 6e6, 8e6, 1e7, 1.25e7, 1.5e7, 2e7],
  rent: [0, 2500, 5000, 7500, 10000, 15000, 20000, 25000, 30000],
};

export interface Filters { tenure: "buy" | "rent"; q: string; city: string; types: string[]; min: number; max: number; beds: number; baths: number; sort: Sort; view: "grid" | "list"; saved: boolean }

export function parseFilters(sp: URLSearchParams): Filters {
  const tenure = sp.get("tenure") === "rent" ? "rent" : "buy", last = PRICE_STOPS[tenure].length - 1;
  const n = (k: string, d: number, hi: number) => { const v = parseInt(sp.get(k) ?? "", 10); return Number.isFinite(v) ? Math.min(hi, Math.max(0, v)) : d; };
  const sort = sp.get("sort") as Sort;
  return {
    tenure, q: sp.get("q") ?? "", city: CITIES.includes(sp.get("city") as City) ? sp.get("city")! : "",
    types: (sp.get("type") ?? "").split(",").filter((t) => TYPES.includes(t as PropertyType)),
    min: n("min", 0, last), max: n("max", last, last), beds: n("beds", 0, 9), baths: n("baths", 0, 9),
    sort: sort in SORTS ? sort : "newest", view: sp.get("view") === "list" ? "list" : "grid", saved: sp.get("saved") === "1",
  };
}

export function toQuery(f: Partial<Filters>) {
  const sp = new URLSearchParams(), last = PRICE_STOPS[f.tenure ?? "buy"].length - 1;
  if (f.tenure === "rent") sp.set("tenure", "rent");
  if (f.q) sp.set("q", f.q); if (f.city) sp.set("city", f.city); if (f.types?.length) sp.set("type", f.types.join(","));
  if (f.min) sp.set("min", String(f.min)); if (f.max !== undefined && f.max < last) sp.set("max", String(f.max));
  if (f.beds) sp.set("beds", String(f.beds)); if (f.baths) sp.set("baths", String(f.baths));
  if (f.sort && f.sort !== "newest") sp.set("sort", f.sort); if (f.view === "list") sp.set("view", "list"); if (f.saved) sp.set("saved", "1");
  return sp.toString();
}

export function applyFilters(all: Property[], f: Filters, saved: string[]) {
  const stops = PRICE_STOPS[f.tenure], last = stops.length - 1, q = f.q.trim().toLowerCase();
  const out = all.filter((p) =>
    (f.saved ? saved.includes(p.slug) : p.tenure === f.tenure && p.price >= stops[f.min] && (f.max >= last || p.price <= stops[f.max])) &&
    (!f.city || p.city === f.city) && (!f.types.length || f.types.includes(p.type)) && p.beds >= f.beds && p.baths >= f.baths &&
    (!q || `${p.name} ${p.city} ${p.district} ${p.country} ${p.type}`.toLowerCase().includes(q)));
  const by: Record<Sort, (a: Property, b: Property) => number> = {
    newest: (a, b) => b.listed.localeCompare(a.listed), light: (a, b) => b.evening - a.evening,
    "price-asc": (a, b) => a.price - b.price, "price-desc": (a, b) => b.price - a.price, area: (a, b) => b.area - a.area,
  };
  return out.sort(by[f.sort]);
}
