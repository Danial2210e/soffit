import type { Property } from "@/lib/types";
import { img } from "./images";

const place = {
  dubai: { city: "Dubai", country: "United Arab Emirates", sunset: "18:42" },
  lisbon: { city: "Lisbon Coast", country: "Portugal", sunset: "20:14" },
  marbella: { city: "Marbella", country: "Spain", sunset: "20:47" },
  athens: { city: "Athens Riviera", country: "Greece", sunset: "20:21" },
  bali: { city: "Uluwatu", country: "Indonesia", sunset: "18:19" },
} as const;

export const properties: Property[] = [
  {
    slug: "casa-poniente", name: "Casa Poniente", ...place.marbella, district: "Sierra Blanca", type: "Villa", tenure: "buy", price: 7_850_000,
    beds: 6, baths: 7, area: 742, plot: 2150, year: 2024, facing: "West-south-west", evening: 3.2, lat: 36.5236, lng: -4.9105, plan: "villa", featured: true, listed: "2026-12-04",
    images: [img.casaWhite, img.atrium, img.casaWhiteB, img.kitchenMarble, img.bedWood, img.bathLight],
    summary: "A white villa set side-on to the hill so every main room gets the last three hours of sun.",
    description: [
      "Casa Poniente is named after the west wind, and the plan follows it. The house is one room deep, so air crosses from the pine side to the pool side and the air conditioning spends most of the summer switched off.",
      "The living room opens on two sides and shares a level threshold with the terrace. Upstairs, four suites sit behind a deep overhang that keeps out the noon sun and lets in the evening. The lower floor holds a guest apartment, a cinema and parking for five cars.",
    ],
    amenities: ["Pool", "Sea view", "Garden", "Home cinema", "Garage", "Staff suite", "Solar", "Smart home"],
  },
  {
    slug: "the-lantern-house", name: "The Lantern House", ...place.dubai, district: "Dubai Hills", type: "Villa", tenure: "buy", price: 11_400_000,
    beds: 7, baths: 8, area: 1080, plot: 1840, year: 2025, facing: "West", evening: 2.8, lat: 25.1112, lng: 55.2486, plan: "villa", featured: true, listed: "2026-12-16",
    images: [img.whiteDusk, img.livingPanel, img.stairWood, img.kitchenDark, img.bedSlat, img.bathStone],
    summary: "Two floating storeys of white stone and warm timber that read as a lamp from the street.",
    description: [
      "By day the Lantern House keeps to itself: pale stone, deep shade, very little on show. After sunset the timber ceilings take over and the whole upper floor glows through a single uninterrupted window.",
      "It was completed in spring 2025 and has never been lived in. Kitchens and joinery were made in Italy, and the ground floor is planned so a dinner for thirty can happen without anyone walking through the family rooms.",
    ],
    amenities: ["Pool", "Garden", "Home cinema", "Gym", "Lift", "Garage", "Staff suite", "Smart home"],
  },
  {
    slug: "long-pool-house", name: "Long Pool House", ...place.dubai, district: "Al Barari", type: "Villa", tenure: "buy", price: 6_200_000,
    beds: 5, baths: 5, area: 610, plot: 2400, year: 2021, facing: "South-west", evening: 2.6, lat: 25.0967, lng: 55.3206, plan: "pavilion", featured: true, listed: "2026-11-22",
    images: [img.longPool, img.longPoolFire, img.longPoolNight, img.livingWarm, img.bedMoss, img.longPoolRocks],
    summary: "A single-storey house in a dry garden, with a 22-metre pool and a fire pit at the end of it.",
    description: [
      "Everything here happens on one level. The house is a long bar of rooms facing a long bar of water, and the desert garden between them needs almost no irrigation.",
      "The roof lifts at the front to let the low sun travel right through to the back wall. The fire pit sits where the pool ends, which is where evenings tend to finish.",
    ],
    amenities: ["Pool", "Garden", "Fireplace", "Outdoor kitchen", "Garage", "Solar"],
  },
  {
    slug: "sky-court-penthouse", name: "Sky Court Penthouse", ...place.dubai, district: "Business Bay", type: "Penthouse", tenure: "buy", price: 9_100_000,
    beds: 4, baths: 5, area: 590, year: 2025, facing: "West", evening: 3.6, lat: 25.1857, lng: 55.2721, plan: "penthouse", featured: true, listed: "2026-12-19",
    images: [img.skyPool, img.skyLounge, img.livingView, img.skyBalcony, img.kitchenStone, img.bathStone],
    summary: "The top two floors of a slender tower, with a stone-framed pool court open to the sky.",
    description: [
      "Most penthouses give you a view and then ask you to look at it through glass. This one puts a 14-metre pool outside, in a court framed by stone, sixty floors above the canal.",
      "The west side is clear of taller buildings, and the neighbouring plots are already built out, so it will stay that way.",
    ],
    amenities: ["Pool", "Roof terrace", "Concierge", "Gym", "Lift", "Wine room", "Smart home"],
  },
  {
    slug: "casa-da-ribeira", name: "Casa da Ribeira", ...place.lisbon, district: "Cascais", type: "Estate", tenure: "buy", price: 12_900_000,
    beds: 8, baths: 9, area: 1320, plot: 5200, year: 2022, facing: "South-west", evening: 3.9, lat: 38.7032, lng: -9.4378, plan: "villa", featured: true, listed: "2026-10-30",
    images: [img.ribbon, img.ribbonDeck, img.livingSoft, img.kitchenOpen, img.bedSoft, img.bathGarden],
    summary: "A ribbon of concrete along the coast road, with planting that hangs from every floor.",
    description: [
      "The house is ninety metres long and never more than nine deep. Each floor steps back from the one below, and the edge of every slab is planted, so from the garden the building looks half grown over.",
      "Main rooms face the Atlantic and the sunset together, which on this coast is rarer than it sounds. A separate wing has its own entrance and works as an office or a home for grown-up children.",
    ],
    amenities: ["Pool", "Sea view", "Garden", "Spa", "Gym", "Wine room", "Garage", "Staff suite", "Solar"],
  },
  {
    slug: "pinhal-house", name: "Pinhal House", ...place.lisbon, district: "Quinta da Marinha", type: "Villa", tenure: "buy", price: 5_400_000,
    beds: 5, baths: 6, area: 520, plot: 1700, year: 2019, facing: "West", evening: 2.9, lat: 38.7108, lng: -9.4622, plan: "villa", listed: "2026-11-11",
    images: [img.pineWhite, img.livingLong, img.kitchenMarble, img.bedWood, img.bathLight],
    summary: "Three white volumes under old stone pines, a short walk from Guincho beach.",
    description: [
      "The pines were here first and the architect worked around them. The three volumes slide past each other to leave each tree its space, and the gaps became courtyards.",
      "It is a calm, practical family house with a proper laundry, a boot room for wet dogs and a study that closes.",
    ],
    amenities: ["Pool", "Garden", "Fireplace", "Garage", "Solar", "Smart home"],
  },
  {
    slug: "serra-concrete-house", name: "Serra House", ...place.lisbon, district: "Sintra", type: "Villa", tenure: "buy", price: 3_950_000,
    beds: 4, baths: 4, area: 380, plot: 8600, year: 2020, facing: "West", evening: 2.1, lat: 38.7876, lng: -9.4203, plan: "pavilion", listed: "2026-09-18",
    images: [img.forestConcrete, img.livingWarm, img.stairDark, img.bedMoss, img.bathPlaster],
    summary: "A concrete frame suspended over the forest, with nothing in view that anyone built.",
    description: [
      "You arrive from above and walk down into the trees. The house is a single concrete frame with one glass side, and that side looks across the canopy to the sea.",
      "The plot is more than eight thousand square metres of protected woodland. Nobody can build in front of you.",
    ],
    amenities: ["Garden", "Fireplace", "Sea view", "Garage", "Solar"],
  },
  {
    slug: "rua-das-flores-townhouse", name: "Timber Box Townhouse", ...place.lisbon, district: "Estoril", type: "Townhouse", tenure: "buy", price: 2_350_000,
    beds: 4, baths: 4, area: 290, plot: 340, year: 2023, facing: "South-west", evening: 2.2, lat: 38.7057, lng: -9.3977, plan: "apartment", listed: "2026-12-08",
    images: [img.timberBox, img.livingView, img.kitchenDark, img.bedWood, img.bathStone],
    summary: "A narrow city house with a shuttered timber storey floating over the front garden.",
    description: [
      "The timber shutters are the clever part. Closed, they make the upper floor private from the street. Open, they fold flat and the bedrooms become balconies.",
      "Three floors, a lift that reaches all of them, and the train to central Lisbon six minutes away on foot.",
    ],
    amenities: ["Garden", "Lift", "Garage", "Solar", "Smart home"],
  },
  {
    slug: "villa-kavouri", name: "Villa Kavouri", ...place.athens, district: "Kavouri", type: "Villa", tenure: "buy", price: 8_600_000,
    beds: 6, baths: 6, area: 560, plot: 1450, year: 2023, facing: "West", evening: 4.1, lat: 37.8208, lng: 23.7689, plan: "villa", featured: true, listed: "2026-12-12",
    images: [img.bayPool, img.seaGlass, img.livingSoft, img.kitchenOpen, img.bedSoft, img.athens],
    summary: "An infinity pool level with the Saronic Gulf, and four hours of evening sun on it.",
    description: [
      "The best evening light of any home we currently represent. The terrace faces due west across open water, and the sun drops into the sea rather than behind a hill.",
      "Inside, the house is deliberately quiet: lime plaster, pale oak, and windows that slide away into the walls.",
    ],
    amenities: ["Pool", "Sea view", "Outdoor kitchen", "Spa", "Garage", "Lift", "Smart home"],
  },
  {
    slug: "bougainvillea-house", name: "Bougainvillea House", ...place.athens, district: "Vouliagmeni", type: "Villa", tenure: "rent", price: 28_000,
    beds: 5, baths: 5, area: 430, plot: 1200, year: 2018, facing: "South-west", evening: 3.4, lat: 37.8121, lng: 23.7855, plan: "pavilion", listed: "2026-11-28",
    images: [img.bougainvillea, img.livingRattan, img.bedMoss, img.bathPlaster, img.kitchenOpen],
    summary: "Whitewashed walls, a round-edged pool and a garden that turns pink every May.",
    description: [
      "Let by the month, furnished, with a housekeeper three days a week. The owners live here in winter and look after it accordingly.",
      "The beach at Vouliagmeni is nine minutes on foot, downhill on the way there.",
    ],
    amenities: ["Pool", "Garden", "Outdoor kitchen", "Staff suite", "Garage"],
  },
  {
    slug: "marina-white-house", name: "Lagonisi White House", ...place.athens, district: "Lagonisi", type: "Villa", tenure: "buy", price: 4_750_000,
    beds: 5, baths: 5, area: 460, plot: 1100, year: 2022, facing: "West", evening: 3.7, lat: 37.7826, lng: 23.8917, plan: "villa", listed: "2026-10-05",
    images: [img.whiteCube, img.livingLong, img.kitchenStone, img.bedSoft, img.bathLight],
    summary: "Stacked white terraces that step up so all five bedrooms see over the one in front.",
    description: [
      "Each floor is set back from the last, which gives every bedroom its own terrace and its own piece of sea.",
      "The pool wraps the ground floor on two sides and has a shallow shelf for small children and tired adults.",
    ],
    amenities: ["Pool", "Sea view", "Roof terrace", "Garage", "Solar"],
  },
  {
    slug: "poseidonos-apartment", name: "Poseidonos Apartment", ...place.athens, district: "Glyfada", type: "Apartment", tenure: "rent", price: 6_400,
    beds: 3, baths: 2, area: 165, year: 2021, facing: "West", evening: 3.0, lat: 37.8634, lng: 23.7423, plan: "apartment", listed: "2026-12-14",
    images: [img.balconies, img.livingView, img.kitchenMarble, img.bedWood, img.bathStone],
    summary: "A corner apartment on the sixth floor with a balcony deep enough for a real table.",
    description: [
      "Bright, simple and close to everything. The balcony runs the length of the living room and catches the sun until it sets.",
      "Unfurnished or furnished, twelve-month minimum. Building has a doorman and secure parking.",
    ],
    amenities: ["Sea view", "Concierge", "Lift", "Garage"],
  },
  {
    slug: "casa-alta", name: "Casa Alta", ...place.marbella, district: "La Zagaleta", type: "Estate", tenure: "buy", price: 18_500_000,
    beds: 9, baths: 11, area: 1650, plot: 9800, year: 2024, facing: "South-west", evening: 3.5, lat: 36.5562, lng: -5.0231, plan: "villa", listed: "2026-12-01",
    images: [img.whiteFrame, img.livingLeather, img.stairSpiral, img.kitchenDark, img.bedWave, img.bathGarden],
    summary: "A mountain estate with timber-lined loggias and a clear line to Gibraltar and Morocco.",
    description: [
      "Two storeys of loggia face the coast, lined in red cedar so the ceilings carry the sunset indoors. On a clear evening you can see Africa.",
      "The estate sits inside a gated valley with its own golf course and very little traffic. Staff, guests and cars each have their own way in.",
    ],
    amenities: ["Pool", "Sea view", "Garden", "Home cinema", "Spa", "Gym", "Wine room", "Lift", "Garage", "Staff suite"],
  },
  {
    slug: "casa-ladrillo", name: "Casa Ladrillo", ...place.marbella, district: "Nueva Andalucía", type: "Villa", tenure: "buy", price: 3_650_000,
    beds: 5, baths: 5, area: 415, plot: 1050, year: 2020, facing: "South", evening: 1.8, lat: 36.4987, lng: -4.9582, plan: "villa", listed: "2026-10-21",
    images: [img.brickWhite, img.livingWarm, img.kitchenOpen, img.bedSoft, img.bathLight],
    summary: "Whitewashed render over hand-made brick, ten minutes from Puerto Banús.",
    description: [
      "A generous family house on a quiet street. The brick was fired in Córdoba and gives the pool terrace a warmth that plain white houses miss.",
      "The south aspect means more sun over the year and a shorter evening. We mention it because agents often do not.",
    ],
    amenities: ["Pool", "Garden", "Garage", "Fireplace", "Solar"],
  },
  {
    slug: "marbella-coast-apartment", name: "Paseo Apartment", ...place.marbella, district: "Golden Mile", type: "Apartment", tenure: "buy", price: 1_480_000,
    beds: 3, baths: 3, area: 188, year: 2022, facing: "South-west", evening: 2.7, lat: 36.5052, lng: -4.9071, plan: "apartment", listed: "2026-11-30",
    images: [img.coastBlock, img.livingSoft, img.kitchenStone, img.bedWood, img.bathStone],
    summary: "First line to the beach, with a wraparound terrace and two parking spaces.",
    description: [
      "The building steps back at every floor, so the terrace is open to the sky rather than covered by the neighbour above.",
      "A good lock-up-and-leave: concierge all year, and a rental history we can share.",
    ],
    amenities: ["Sea view", "Pool", "Concierge", "Lift", "Garage"],
  },
  {
    slug: "villa-dua-pohon", name: "Villa Dua Pohon", ...place.bali, district: "Bingin", type: "Villa", tenure: "buy", price: 1_950_000,
    beds: 4, baths: 5, area: 360, plot: 1400, year: 2023, facing: "West", evening: 2.4, lat: -8.8057, lng: 115.1131, plan: "pavilion", featured: true, listed: "2026-12-10",
    images: [img.jungleDeck, img.jungleHall, img.livingRattan, img.bathGarden, img.bedWave],
    summary: "Open pavilions around a green pool, built between two old frangipani trees.",
    description: [
      "Dua pohon means two trees. They stand either side of the pool and shade it from two in the afternoon, then let the low sun through beneath the branches.",
      "Bedrooms are separate pavilions, each with an outdoor bath. Long leasehold, with the paperwork already reviewed by our lawyers in Denpasar.",
    ],
    amenities: ["Pool", "Garden", "Outdoor kitchen", "Spa", "Staff suite", "Solar"],
  },
  {
    slug: "palm-lane-villa", name: "Palm Lane Villa", ...place.bali, district: "Pecatu", type: "Villa", tenure: "rent", price: 9_800,
    beds: 3, baths: 3, area: 240, plot: 900, year: 2019, facing: "West", evening: 2.0, lat: -8.8322, lng: 115.1265, plan: "pavilion", listed: "2026-12-06",
    images: [img.palmPool, img.junglePool, img.bedMoss, img.bathPlaster],
    summary: "A narrow black-stone pool that runs from the bedroom steps to the coconut palms.",
    description: [
      "Let by the month with staff included. The pool is lined in local green stone, which keeps the water cool and the colour of the leaves above it.",
      "Fibre internet, a proper desk, and surf at Uluwatu ten minutes away by scooter.",
    ],
    amenities: ["Pool", "Garden", "Staff suite", "Outdoor kitchen"],
  },
  {
    slug: "canal-view-residence", name: "Roofline Residence", ...place.dubai, district: "Jumeirah", type: "Penthouse", tenure: "rent", price: 21_500,
    beds: 3, baths: 4, area: 310, year: 2024, facing: "West", evening: 3.3, lat: 25.2032, lng: 55.2396, plan: "penthouse", listed: "2026-12-18",
    images: [img.roofPool, img.atrium, img.kitchenDark, img.bedSlat, img.bathStone],
    summary: "A low-rise rooftop with a private pool deck facing the Gulf.",
    description: [
      "Only four floors up, which means you hear the sea and skip the lift. The deck is teak, the pool is private, and the sun sets straight ahead.",
      "Available furnished from January on a twelve-month lease.",
    ],
    amenities: ["Pool", "Sea view", "Roof terrace", "Concierge", "Garage", "Smart home"],
  },
];
