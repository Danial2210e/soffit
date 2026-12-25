export type City = "Dubai" | "Lisbon Coast" | "Marbella" | "Athens Riviera" | "Uluwatu";
export type PropertyType = "Villa" | "Penthouse" | "Apartment" | "Townhouse" | "Estate";
export type Tenure = "buy" | "rent";

export interface Property {
  slug: string; name: string; city: City; district: string; country: string;
  type: PropertyType; tenure: Tenure;
  /** USD. Monthly when tenure is "rent". */
  price: number;
  beds: number; baths: number;
  /** Interior and plot, square metres. */
  area: number; plot?: number; year: number;
  /** Which way the main terrace looks, and how many hours of direct light it gets before sunset. */
  facing: string; evening: number; sunset: string;
  lat: number; lng: number;
  images: string[]; plan: PlanId;
  summary: string; description: string[]; amenities: Amenity[];
  featured?: boolean; listed: string;
}
export type Amenity = "Pool" | "Sea view" | "Garden" | "Home cinema" | "Gym" | "Wine room" | "Staff suite" | "Garage" | "Lift" | "Fireplace" | "Outdoor kitchen" | "Spa" | "Concierge" | "Solar" | "Roof terrace" | "Smart home";

export type PlanId = "villa" | "pavilion" | "penthouse" | "apartment";
export type RoomKind = "living" | "kitchen" | "bed" | "bath" | "hall" | "terrace" | "pool" | "service" | "study";
export interface Room { name: string; kind: RoomKind; x: number; y: number; w: number; h: number }
export interface Level { name: string; rooms: Room[]; doors: { x: number; y: number; dir: "h" | "v"; w?: number }[] }
export interface Plan { width: number; depth: number; levels: Level[] }

export type Massing = "shift" | "terrace" | "court" | "curve" | "wedge";
export interface Development {
  slug: string; name: string; city: City; district: string; category: "Residential" | "Commercial";
  massing: Massing; floors: number; units: number; from: number; area: string;
  progress: number; stage: string; completion: string; architect: string;
  line: string; description: string[]; images: string[]; facts: { label: string; value: string }[];
  /** Homes or suites still available, by floor from the ground up. */
  available: number[];
  milestones: { label: string; date: string; done: boolean }[];
}

export interface Inquiry {
  name: string; email: string; phone?: string; interest: string; message: string; property?: string; source: string;
}
