import { ArrowDown, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Buying from "@/components/services/Buying";
import Calculator from "@/components/services/Calculator";
import Compare from "@/components/services/Compare";
import Renting from "@/components/services/Renting";
import Report from "@/components/services/Report";
import Stacking from "@/components/services/Stacking";
import { Rise } from "@/components/ui/Motion";
import { getProperties } from "@/lib/data/repository";

export const metadata: Metadata = { title: "Services", description: "Buying, selling, renting, property management, investment consulting and commercial property, handled by one person from start to finish." };
const INDEX = [["buying", "Buying"], ["selling", "Selling"], ["renting", "Renting"], ["management", "Management"], ["investment", "Investment"], ["commercial", "Commercial"]];
const Go = ({ i, children, light }: { i: string; children: string; light?: boolean }) => <Link href={`/contact?interest=${i}`} className={`slab ${light ? "slab-light" : "slab-dark"} mt-9`}>{children} <ArrowRight size={18} className="go" /></Link>;

export default async function Page() {
  const rentals = (await getProperties()).filter((p) => p.tenure === "rent");
  return (
    <>
      <section className="on-dark relative flex min-h-svh flex-col justify-between overflow-hidden bg-dusk-950 pt-32 text-white">
        <Image src="/renders/villa-night.jpg" alt="" fill priority sizes="100vw" className="object-cover object-[60%_60%] opacity-90" /><div className="absolute inset-0 bg-gradient-to-b from-dusk-950/75 via-transparent to-dusk-950/95" />
        <div className="wrap relative"><Rise as="h1" now className="h-xl max-w-[12ch]">Six services, one person to call</Rise></div>
        <nav aria-label="Services" className="wrap relative pb-8"><ul className="grid grid-cols-2 border-t border-white/25 md:grid-cols-3 lg:grid-cols-6">{INDEX.map(([id, t]) => <li key={id}><a href={`#${id}`} className="group flex items-center justify-between border-b border-white/25 py-5 pr-6 text-lg font-medium lg:border-b-0"><span className="transition-colors group-hover:text-lamp">{t}</span><ArrowDown size={17} className="transition-transform duration-500 ease-settle group-hover:translate-y-1" /></a></li>)}</ul></nav>
      </section>
      <section id="buying" className="section bg-stone-100"><div className="wrap"><Rise className="h-lg mb-14 max-w-[16ch]">Buying, in twelve quiet weeks</Rise><Buying /><Go i="buying">Start looking</Go></div></section>
      <section id="selling" className="on-dark overhang relative z-10 bg-dusk-950 text-white"><div className="wrap grid gap-8 pb-14 pt-[clamp(5rem,10vw,10rem)] lg:grid-cols-12 lg:items-end"><Rise className="h-lg lg:col-span-7">Selling depends on what time we take the photograph</Rise><p className="lead text-dusk-100 lg:col-span-4 lg:col-start-9">We shoot every house in the eleven minutes after sunset. Same house, same street, two and a half times the inquiries.</p></div><Compare /><div className="wrap grid gap-8 py-14 sm:grid-cols-3">{[["34 days", "median time to an accepted offer"], ["97.8%", "of asking price, on average"], ["1.5%", "fee, paid only when it sells"]].map(([a, b]) => <p key={a}><span className="display num block text-[clamp(2rem,3.4vw,3.4rem)] leading-none">{a}</span><span className="mt-2 block text-dusk-100">{b}</span></p>)}</div><div className="wrap pb-24"><Go i="selling" light>Value my home</Go></div></section>
      <section id="renting" className="bg-stone-100 pb-[clamp(5rem,10vw,10rem)] pt-[clamp(8rem,14vw,14rem)]"><div className="wrap"><div className="mb-12 grid gap-8 lg:grid-cols-12 lg:items-end"><Rise className="h-lg lg:col-span-7">Renting, for a month or for years</Rise><p className="lead text-ink-soft lg:col-span-4 lg:col-start-9">Furnished homes we manage ourselves. One contract in plain language and a deposit you get back.</p></div><Renting homes={rentals} /><Link href="/properties?tenure=rent" className="slab slab-dark mt-9">See homes to rent <ArrowRight size={18} className="go" /></Link></div></section>
      <section id="management" className="on-dark section bg-dusk-800 text-white"><div className="wrap grid gap-16 lg:grid-cols-12"><div className="lg:col-span-5 lg:self-center"><Rise className="h-lg">One page a month is all you should need</Rise><p className="lead mt-7 max-w-[29rem] text-dusk-100">Tenants, taxes, pool pumps, olive trees. We take care of 212 homes for owners who mostly live somewhere else, and write down everything we did.</p><p className="mt-6 max-w-[29rem] text-dusk-100">8% of rent collected. If the house is empty, we charge nothing.</p><Go i="management" light>Hand over the keys</Go></div><div className="lg:col-span-7"><Report /></div></div></section>
      <section id="investment" className="on-dark overhang relative z-10 bg-dusk-900 text-white"><div className="wrap section"><div className="mb-14 grid gap-8 lg:grid-cols-12 lg:items-end"><Rise className="h-lg lg:col-span-7">Investment, with the arithmetic showing</Rise><p className="lead text-dusk-100 lg:col-span-4 lg:col-start-9">Change the numbers yourself. When they look interesting, we will go through the ones this page leaves out.</p></div><Calculator /><Go i="investment" light>Talk it through</Go></div></section>
      <section id="commercial" className="bg-stone-50 pb-[clamp(5rem,10vw,10rem)] pt-[clamp(8rem,14vw,14rem)]"><div className="wrap"><div className="mb-14 grid gap-8 lg:grid-cols-12 lg:items-end"><Rise className="h-lg lg:col-span-7">Commercial, floor by floor</Rise><p className="lead text-ink-soft lg:col-span-4 lg:col-start-9">Offices and retail, shown the way we work with them. This is a sample rent roll for Harbour Arc in Dubai.</p></div><Stacking /></div></section>
    </>
  );
}
