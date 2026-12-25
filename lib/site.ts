const vercelHost = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Everything a new owner needs to change lives here or in .env.local (see .env.example). */
export const site = {
  name: "Soffit",
  tagline: "Residences and developments, chosen at dusk",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (vercelHost ? `https://${vercelHost}` : "http://localhost:3210"),
  email: "homes@soffit.example",
  phone: "+44 20 7946 0142", // Ofcom's reserved fictional range
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "447700900142", // digits only, fictional range
  social: {
    Instagram: "https://www.instagram.com/",
    LinkedIn: "https://www.linkedin.com/",
    YouTube: "https://www.youtube.com/",
  },
  offices: [
    { city: "Dubai", address: "Gate Avenue, Level 3, DIFC", hours: "Sun to Fri, 9:00 to 20:00", lat: 25.2106, lng: 55.2796, tz: "Asia/Dubai" },
    { city: "Lisbon", address: "Rua do Alecrim 48, Chiado", hours: "Mon to Sat, 9:30 to 19:00", lat: 38.7087, lng: -9.1431, tz: "Europe/Lisbon" },
    { city: "Marbella", address: "Avenida Ricardo Soriano 22", hours: "Mon to Sat, 10:00 to 19:30", lat: 36.5099, lng: -4.8896, tz: "Europe/Madrid" },
    { city: "Athens", address: "Leoforos Poseidonos 14, Vouliagmeni", hours: "Mon to Sat, 9:30 to 19:00", lat: 37.8166, lng: 23.7812, tz: "Europe/Athens" },
  ],
} as const;

export const nav = [
  { href: "/properties", label: "Homes" },
  { href: "/projects", label: "Developments" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
