# Soffit – 3D Real Estate Website

Soffit is a seven-page website for a fictional luxury real estate agency. Visitors can explore a real-time 3D villa, 3D building models and 3D floor plans in the browser. I made it as a portfolio project.

**Live demo:** https://soffit-lovat.vercel.app

## Features

- 3D villa that changes between noon, golden hour, blue hour and night
- 3D building models for new developments
- Floor plans in 2D and 3D
- Home search with filters for place, type and budget
- Saved homes, photo gallery and maps
- Tools for buyers, renters and investors, including a calculator
- Inquiry form that can save to Supabase
- Lighter 3D or still images for phones and slower devices

## Technologies

- Next.js 16, React 19 and TypeScript
- Tailwind CSS 4
- Three.js with React Three Fiber
- GSAP and Framer Motion for animation
- MapLibre for maps
- Supabase for inquiries (optional)
- Vercel for hosting

Built with AI-assisted development using Claude.

## Demo Content

The agency, homes, prices, team, testimonials and company figures are all fictional. Photos come from Unsplash.

## Run it

    npm install
    npm run dev        # http://localhost:3210
    npm run build && npm start

## Make it yours

| What | Where |
| --- | --- |
| Name, phone, WhatsApp, email, offices, social links | `lib/site.ts`, `.env.local` (copy `.env.example`) |
| Homes | `lib/data/properties.ts` |
| Developments and the floors still open | `lib/data/developments.ts` |
| Cities, testimonials, team, company figures | `lib/data/content.ts` |
| Photographs | `lib/data/images.ts` (Unsplash; any URL or `/public` path works) |
| Room layouts (one source for the drawing and the 3D model) | `lib/data/plans.ts` |
| Colours, type, buttons | `app/globals.css` |

Everything in those files is sample content. Rental calendar, monthly report and rent roll samples are at the top of
their components in `components/services`. The claims on the About and Services pages are written into those pages.

## Connect a database

Pages read data only through `lib/data/repository.ts`. Run `supabase/schema.sql`, set `SUPABASE_URL` and
`SUPABASE_SERVICE_ROLE_KEY`, and inquiries are saved to Supabase. Without them, inquiries are appended to
`.data/inquiries.jsonl` on your own machine. On Vercel there is no lasting disk, so the form tells visitors it is a demo
until Supabase is connected. To load homes from the database, replace the
bodies of the `get…` functions; pages stay as they are.

## How the 3D behaves

`lib/device.ts` picks a tier: full effects, a lighter scene for phones, or rendered stills (`public/renders`) when there is
no WebGL, the visitor saves data, or prefers reduced motion. Scenes load when near the viewport and stop when they leave.

## Author

**Danial Ahmed** – [GitHub](https://github.com/Danial2210e) | [LinkedIn](https://www.linkedin.com/in/danial-ahmed-a9b1852a9/)
