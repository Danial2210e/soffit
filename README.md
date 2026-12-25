# Soffit

A seven-page real estate site with a real-time 3D villa, 3D building models and 3D floor plans.
Next.js 16, React 19, TypeScript, Tailwind 4, React Three Fiber, GSAP, Framer Motion.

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
