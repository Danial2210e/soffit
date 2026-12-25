import { ArrowRight, Armchair, Building2, Car, Check, ChefHat, ConciergeBell, Dumbbell, Fence, Film, Flame, Flower2, MessageCircle, SunMedium, Waves, Wifi, Wine } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import FloorPlan from "@/components/properties/FloorPlan";
import Gallery from "@/components/properties/Gallery";
import Photos from "@/components/properties/Photos";
import PropertyCard from "@/components/properties/PropertyCard";
import StickyBar from "@/components/properties/StickyBar";
import SunStudy from "@/components/properties/SunStudy";
import InquiryForm from "@/components/shared/InquiryForm";
import MapView from "@/components/shared/MapView";
import { Group, Rise } from "@/components/ui/Motion";
import SaveButton from "@/components/ui/SaveButton";
import { getProperties, getProperty, getSimilar } from "@/lib/data/repository";
import { price, sqft } from "@/lib/format";
import { whatsappLink } from "@/lib/site";
import type { Amenity } from "@/lib/types";

const ICON: Partial<Record<Amenity, typeof Check>> = { Pool: Waves, "Sea view": Waves, Garden: Flower2, "Home cinema": Film, Gym: Dumbbell, "Wine room": Wine, "Staff suite": Armchair, Garage: Car, Lift: Building2, Fireplace: Flame, "Outdoor kitchen": ChefHat, Spa: Flower2, Concierge: ConciergeBell, Solar: SunMedium, "Roof terrace": Fence, "Smart home": Wifi };
type P = { params: Promise<{ slug: string }> };

export async function generateStaticParams() { return (await getProperties()).map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = await getProperty((await params).slug);
  return p ? { title: `${p.name}, ${p.district}`, description: p.summary, openGraph: { title: p.name, description: p.summary, images: [`${p.images[0]}?w=1200&q=75&auto=format&fit=crop`] } } : {};
}

export default async function Page({ params }: P) {
  const p = await getProperty((await params).slug);
  if (!p) notFound();
  const similar = await getSimilar(p.slug);
  const facts: [string, string][] = [["Bedrooms", String(p.beds)], ["Bathrooms", String(p.baths)], ["Interior", `${p.area.toLocaleString("en-US")} m²`], ...(p.plot ? [["Plot", `${p.plot.toLocaleString("en-US")} m²`] as [string, string]] : []), ["Built", String(p.year)]];
  const ld = { "@context": "https://schema.org", "@type": "RealEstateListing", name: p.name, description: p.summary, datePosted: p.listed, image: p.images, offers: { "@type": "Offer", price: p.price, priceCurrency: "USD" } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <Gallery p={p} />
      <section className="wrap grid gap-14 pb-24 pt-10 lg:grid-cols-12 lg:pb-36 lg:pt-16" aria-labelledby="overview">
        <div className="lg:col-span-7">
          <h2 id="overview" className="text-[clamp(1.6rem,2.9vw,2.9rem)] !leading-[1.14]">{p.summary}</h2>
          <Group className="mt-10 grid gap-5 text-[1.08rem] leading-[1.7] text-ink-soft md:max-w-[42rem]">{p.description.map((d) => <p key={d} data-r>{d}</p>)}</Group>
          <h3 className="mt-14 text-xl">What comes with it</h3>
          <ul className="mt-5 grid grid-cols-2 gap-x-8 gap-y-1 sm:grid-cols-3">{p.amenities.map((a) => { const I = ICON[a] ?? Check; return <li key={a} className="flex items-center gap-3 border-b border-stone-300 py-3"><I size={19} strokeWidth={1.5} className="shrink-0 text-lamp-deep" aria-hidden />{a}</li>; })}</ul>
        </div>
        <aside className="lg:col-span-4 lg:col-start-9" aria-label="Key facts">
          <div className="lg:sticky lg:top-28">
            <p className="display num text-[clamp(1.9rem,2.8vw,2.7rem)] leading-tight">{price(p)}</p>
            <p className="mt-1 text-ink-soft">{p.type}, {p.tenure === "rent" ? "to rent" : "for sale"}</p>
            <dl className="mt-7 border-t border-stone-300">{facts.map(([a, b]) => <div key={a} className="flex justify-between border-b border-stone-300 py-3"><dt className="text-ink-soft">{a}</dt><dd className="num font-medium">{b}</dd></div>)}</dl>
            <p className="num mt-2 text-[0.92rem] text-ink-soft">{sqft(p.area)} sq ft interior</p>
            <div className="mt-7 grid gap-3">
              <a href="#inquire" className="slab slab-dark">Book a viewing <ArrowRight size={18} className="go" /></a>
              <a href={whatsappLink(`Hello Soffit, I would like to know more about ${p.name} in ${p.district}.`)} target="_blank" rel="noopener noreferrer" className="slab slab-line"><MessageCircle size={18} /> Ask on WhatsApp</a>
              <SaveButton slug={p.slug} name={p.name} label className="font-medium" />
            </div>
          </div>
        </aside>
      </section>

      <section className="wrap pb-24 lg:pb-36" aria-labelledby="light"><Rise id="light" className="h-lg mb-10 max-w-[16ch]">Follow the sun across the terrace</Rise><SunStudy p={p} /></section>
      <section className="bg-stone-50 py-24 lg:py-36" aria-labelledby="plan"><div className="wrap"><Rise id="plan" className="h-lg mb-10">Walk the plan</Rise><FloorPlan id={p.plan} /></div></section>
      <section className="wrap py-24 lg:py-36" aria-labelledby="photos"><h2 id="photos" className="sr-only">More photographs</h2><Photos images={p.images} name={p.name} /></section>
      <section className="on-dark bg-dusk-900 text-white" aria-labelledby="where">
        <div className="wrap flex flex-col justify-between gap-6 pb-12 pt-24 md:flex-row md:items-end"><Rise id="where" className="h-lg">{`${p.district}, ${p.city}`}</Rise><p className="max-w-[24rem] text-dusk-100">The pin shows the neighbourhood. We share the exact address when a viewing is booked.</p></div>
        <MapView pins={[{ id: p.slug, lat: p.lat, lng: p.lng, label: `${p.district}, ${p.city}` }]} className="h-[34rem] lg:h-[76vh]" />
      </section>
      <section id="inquire" className="wrap relative grid scroll-mt-10 gap-12 py-24 lg:grid-cols-12 lg:py-36" aria-labelledby="ask">
        <div className="lg:col-span-5"><Rise id="ask" className="h-lg max-w-[12ch]">See it for yourself, at dusk</Rise><p className="lead mt-6 max-w-[27rem] text-ink-soft">Viewings start about an hour before sunset, so at {p.name} that is close to {(() => { const [h, m] = p.sunset.split(":"); return `${+h - 1}:${m}`; })()}. Bring someone whose opinion you trust.</p></div>
        <div className="lg:col-span-7"><InquiryForm property={p.name} source={`/properties/${p.slug}`} interest={p.tenure === "rent" ? "Renting" : "Buying a home"} message={`I would like to see ${p.name}.`} /></div>
      </section>
      <section className="bg-stone-50 py-24 lg:py-32" aria-labelledby="similar">
        <div className="wrap"><div className="mb-12 flex flex-wrap items-end justify-between gap-6"><h2 id="similar" className="h-lg">You might also like</h2><Link href={`/properties?${p.tenure === "rent" ? "tenure=rent" : ""}`} className="link font-medium">All homes {p.tenure === "rent" ? "to rent" : "for sale"}</Link></div>
          <ul className="grid gap-x-8 gap-y-14 md:grid-cols-3">{similar.map((s, i) => <li key={s.slug} className={i === 1 ? "md:mt-16" : ""}><PropertyCard p={s} sizes="(min-width:768px) 32vw, 100vw" /></li>)}</ul></div>
      </section>
      <StickyBar p={p} />
    </>
  );
}
