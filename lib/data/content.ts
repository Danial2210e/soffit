import type { City } from "@/lib/types";
import { img } from "./images";

export const cities: { name: City; image: string; line: string; yield: number; growth: number; light: string }[] = [
  { name: "Dubai", image: img.dubai, line: "New towers, old creek, sun until the last minute", yield: 6.9, growth: 8.4, light: "Dusk lasts 24 minutes" },
  { name: "Lisbon Coast", image: img.lisbon, line: "Atlantic light from Belém to Guincho", yield: 4.6, growth: 6.1, light: "Dusk lasts 29 minutes" },
  { name: "Marbella", image: img.marbella, line: "Mountains behind, Africa in front", yield: 5.2, growth: 7.3, light: "Dusk lasts 28 minutes" },
  { name: "Athens Riviera", image: img.athens, line: "Pine headlands and a sun that sets in the sea", yield: 5.8, growth: 9.2, light: "Dusk lasts 28 minutes" },
  { name: "Uluwatu", image: img.junglePool, line: "Cliffs, green pools and warm evenings all year", yield: 8.3, growth: 5.4, light: "Dusk lasts 22 minutes" },
];

export const testimonials = [
  { quote: "They made us come back at seven in the evening. We had already said no to the house at noon. We signed that week.", name: "Helena and Marc D.", detail: "Bought in Kavouri, 2026", image: img.bayPool },
  { quote: "Our agent told us the south terrace would lose the sun by five. Nobody else had mentioned it. That is why we trusted the rest.", name: "Omar R.", detail: "Bought in Nueva Andalucía, 2025", image: img.brickWhite },
  { quote: "Sold in nineteen days, above asking, to people who had seen it once. The photographs were taken in eleven minutes and they were right.", name: "Beatriz L.", detail: "Sold in Cascais, 2026", image: img.pineWhite },
  { quote: "I live nine time zones away. Every month I get one page about my apartment. It is the only property email I read.", name: "Kenji T.", detail: "Managed in Dubai since 2022", image: img.livingView },
];

/** Cumulative company figures by year, driven by the timeline on the home page. */
export const years = [
  { year: 2014, homes: 9, value: 0.02, days: 118, cities: 1, note: "Founded in Lisbon with two people and a borrowed camera." },
  { year: 2016, homes: 74, value: 0.13, days: 96, cities: 1, note: "First home sold from a dusk viewing alone." },
  { year: 2018, homes: 231, value: 0.46, days: 81, cities: 2, note: "Marbella opens. Management begins with four villas." },
  { year: 2020, homes: 418, value: 0.88, days: 74, cities: 3, note: "Athens opens. Viewings move to live video at sunset." },
  { year: 2022, homes: 790, value: 1.71, days: 52, cities: 4, note: "Dubai opens. Evening light added to every listing." },
  { year: 2024, homes: 1240, value: 2.94, days: 41, cities: 5, note: "Uluwatu opens. First development completed." },
  { year: 2026, homes: 1812, value: 4.6, days: 34, cities: 5, note: "Five coasts, 64 people, one evening rule." },
];

export const team = [
  { name: "Inês Carvalho", role: "Founder, Lisbon", looks: "The stair", why: "A house that hides its stair is hiding something else.", image: img.stairWood },
  { name: "Tariq Al Amin", role: "Managing partner, Dubai", looks: "The door handle", why: "You touch it first. Someone either thought about that or did not.", image: img.doorShadow },
  { name: "Lucía Ferrer", role: "Head of sales, Marbella", looks: "The far end of the pool", why: "Where the water stops tells you who the house was built for.", image: img.longPoolFire },
  { name: "Nikos Vale", role: "Developments, Athens", looks: "The corner", why: "Two walls and a slab have to meet. That is where budgets run out.", image: img.wedge },
  { name: "Wayan Suarta", role: "Residences, Uluwatu", looks: "The bathroom window", why: "If it opens to a garden, everything else will be fine.", image: img.bathGarden },
  { name: "Mara Lindqvist", role: "Photography", looks: "The ceiling at 19:40", why: "It is the only wall that nobody has put furniture against.", image: img.stairUnder },
];
