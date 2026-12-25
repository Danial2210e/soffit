import type { Development } from "@/lib/types";
import { img } from "./images";

export const developments: Development[] = [
  {
    slug: "the-shift-business-bay", name: "The Shift", city: "Dubai", district: "Business Bay", category: "Residential", massing: "shift",
    floors: 34, units: 118, from: 1_250_000, area: "92 to 590 m²", progress: 72, stage: "Façade installation", completion: "Q3 2027", architect: "Studio Halvard",
    line: "Every fourth floor slides west, so each home gets a terrace the tower above cannot shade.",
    description: ["Towers usually stack identical floors and hand the best light to the top. Here the floor plates slide past one another in groups of four. Each slide leaves an uncovered terrace below and shade for the glass beneath it.", "The result is 118 homes with no two outlooks the same, and evening sun on every level from the third floor up."],
    images: [img.skyLounge, img.skyPool, img.livingView, img.lobby], available: [0, 0, 2, 3, 1, 4, 2, 0],
    facts: [{ label: "Homes", value: "118" }, { label: "Terrace per home", value: "38 m² average" }, { label: "Parking", value: "1.8 per home" }, { label: "Energy", value: "LEED Gold target" }],
    milestones: [{ label: "Ground broken", date: "Feb 2025", done: true }, { label: "Structure complete", date: "Sep 2026", done: true }, { label: "Façade closed", date: "Mar 2027", done: false }, { label: "Handover", date: "Sep 2027", done: false }],
  },
  {
    slug: "bancales", name: "Bancales", city: "Marbella", district: "Benahavís", category: "Residential", massing: "terrace",
    floors: 7, units: 42, from: 1_680_000, area: "164 to 410 m²", progress: 91, stage: "Interiors and planting", completion: "Q2 2027", architect: "Taller Ybarra",
    line: "Forty-two homes on planted terraces, built the way this hill was always farmed.",
    description: ["Bancales are the stepped fields that hold the soil on Andalusian slopes. The building borrows the idea: seven terraces cut into the hill, each one roofing the home below with a garden.", "From the valley you see stone walls and trees. From inside you see the coast."],
    images: [img.infinityDusk, img.glassPavilion, img.livingSoft, img.bathGarden], available: [1, 0, 2, 1, 0, 1, 1],
    facts: [{ label: "Homes", value: "42" }, { label: "Roof gardens", value: "All of them" }, { label: "Site", value: "3.1 hectares" }, { label: "Water", value: "82% reused" }],
    milestones: [{ label: "Ground broken", date: "May 2024", done: true }, { label: "Structure complete", date: "Nov 2025", done: true }, { label: "Interiors", date: "Feb 2027", done: false }, { label: "Handover", date: "May 2027", done: false }],
  },
  {
    slug: "patio-alcantara", name: "Pátio Alcântara", city: "Lisbon Coast", district: "Alcântara", category: "Residential", massing: "court",
    floors: 6, units: 64, from: 740_000, area: "71 to 230 m²", progress: 38, stage: "Structure rising", completion: "Q1 2028", architect: "Atelier Norte Sul",
    line: "A city block turned inside out, with its best façade facing a shared garden.",
    description: ["Four sides around one garden, with the western corner cut low so evening light reaches the courtyard floor.", "The ground floor holds a bakery, a nursery and workshops. Homes start above the noise and look inward to the trees."],
    images: [img.gridWhite, img.livingLong, img.kitchenMarble, img.stairSpiral], available: [0, 8, 11, 9, 7, 4],
    facts: [{ label: "Homes", value: "64" }, { label: "Shared garden", value: "1,900 m²" }, { label: "Commerce", value: "7 units" }, { label: "Structure", value: "Hybrid timber" }],
    milestones: [{ label: "Ground broken", date: "Jan 2026", done: true }, { label: "Structure complete", date: "Jun 2027", done: false }, { label: "Façade closed", date: "Oct 2027", done: false }, { label: "Handover", date: "Feb 2028", done: false }],
  },
  {
    slug: "harbour-arc", name: "Harbour Arc", city: "Dubai", district: "Dubai Harbour", category: "Commercial", massing: "curve",
    floors: 18, units: 54, from: 2_900_000, area: "240 to 2,100 m²", progress: 100, stage: "Complete, 81% let", completion: "Delivered 2026", architect: "Ostrander Vale",
    line: "A curved office that turns its narrow end to the afternoon sun.",
    description: ["Glass offices in the Gulf usually fight the sun with machinery. Harbour Arc bends out of its way. The long curve faces north to the marina, and the short western edge is solid stone.", "Cooling costs in the first year came in 31% below the district average."],
    images: [img.curveGlass, img.lobby, img.skylineRoom, img.greenOffice], available: [0, 1, 2, 0, 3, 1, 2, 1],
    facts: [{ label: "Suites", value: "54" }, { label: "Lettable area", value: "31,400 m²" }, { label: "Let", value: "81%" }, { label: "Net yield", value: "7.1%" }],
    milestones: [{ label: "Ground broken", date: "Aug 2023", done: true }, { label: "Structure complete", date: "Feb 2025", done: true }, { label: "Façade closed", date: "Oct 2025", done: true }, { label: "Handover", date: "Apr 2026", done: true }],
  },
  {
    slug: "syngrou-prow", name: "The Prow", city: "Athens Riviera", district: "Syngrou Avenue", category: "Commercial", massing: "wedge",
    floors: 12, units: 28, from: 1_150_000, area: "180 to 940 m²", progress: 55, stage: "Structure complete", completion: "Q4 2027", architect: "Mavros + Lind",
    line: "A sharp corner site, filled to the point, with every desk within six metres of a window.",
    description: ["The plot is a triangle that three developers walked away from. Its narrowness is the advantage: no floor is deep enough to have a dark middle.", "The point of the prow holds a meeting room on every level with views from the Acropolis to the sea."],
    images: [img.cornerOffice, img.wedge, img.skylineRoom, img.stairGlow], available: [2, 2, 1, 3, 2, 4, 2, 3],
    facts: [{ label: "Suites", value: "28" }, { label: "Lettable area", value: "11,800 m²" }, { label: "Pre-let", value: "34%" }, { label: "Projected yield", value: "6.8%" }],
    milestones: [{ label: "Ground broken", date: "Oct 2025", done: true }, { label: "Structure complete", date: "Dec 2026", done: true }, { label: "Façade closed", date: "Jul 2027", done: false }, { label: "Handover", date: "Nov 2027", done: false }],
  },
];
