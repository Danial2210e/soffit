import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import Team from "@/components/about/Team";
import Years from "@/components/home/Years";
import Img from "@/components/ui/Img";
import { Drift, Group, ReadIn, Rise } from "@/components/ui/Motion";
import { img } from "@/lib/data/images";

export const metadata: Metadata = { title: "About", description: "Soffit began in Lisbon in 2014 with a rule: see every home twice, once at noon and once at dusk. Meet the people and read how we choose." };
const TRUST = [
  ["We publish our mistakes", "In 2021 we sold a flat above a rehearsal room and did not notice. It is now the first page of our training manual, and the reason we visit in the evening with the windows open."],
  ["Nobody here is paid by the listing", "Partners earn a salary and a share of the whole firm. There is no reason to push you toward one house over another."],
  ["We keep the keys afterwards", "Three in four clients ask us to look after the home they bought. We only sell what we would be willing to maintain."],
  ["You can call the last five buyers", "Ask, and we will give you their numbers. They agreed to it when they signed."],
];
const WINS = [["2026", "Residential agency of the year", "Iberian Property Review"], ["2025", "Best listing standard, for the evening light measure", "Coastal Homes Forum"], ["2024", "Developer advisory of the year, Bancales", "Andalusian Architecture Prize"], ["2022", "Fairest fee structure in Southern Europe", "Buyers’ Union Index"]];

export default function Page() {
  return (
    <>
      <section className="bg-stone-100 pb-20 pt-36 lg:pt-48"><div className="wrap">
        <Rise as="h1" now className="h-xl max-w-[15ch]">We sell houses by the light they keep</Rise>
        <div className="mt-14 grid items-end gap-8 lg:mt-20 lg:grid-cols-12"><Drift className="h-[74vw] bg-stone-200 lg:col-span-8 lg:h-[48vw] lg:max-h-[46rem]" amount={6}><Img src={img.stairWood} alt="A timber stair rising into evening light" fill sizes="(min-width:1024px) 66vw, 100vw" loading="eager" fetchPriority="high" /></Drift>
          <p className="lead text-ink-soft lg:col-span-4 lg:pb-3">Soffit is an independent agency for homes and buildings on five coasts. There are 64 of us. We buy, sell, let, manage and advise, and we go to see everything in person.</p></div>
      </div></section>
      <section className="section bg-stone-100 !pt-10" aria-labelledby="story"><div className="wrap grid gap-12 lg:grid-cols-12">
        <h2 id="story" className="h-md lg:col-span-3">How it started</h2>
        <div className="lg:col-span-8 lg:col-start-5"><ReadIn className="text-[clamp(1.6rem,3vw,3rem)] leading-[1.18] tracking-[-0.035em] [font-stretch:112%]">In the winter of 2014 Inês Carvalho showed the same flat in Graça eleven times. Every visitor came at lunch and every one said no. The twelfth was late, arrived at ten to six, and bought it before the kettle boiled.</ReadIn>
          <Group className="mt-12 grid gap-8 text-[1.06rem] leading-[1.7] text-ink-soft md:grid-cols-2"><p data-r>Nothing about the flat had changed except the hour. She started a second notebook for evening visits, and within a year the second notebook was the only one that mattered.</p><p data-r>The name came from an architect who told her to stop looking at façades. Look up when you reach the door, he said. The underside of the roof is where you can tell whether anyone cared.</p></Group></div>
      </div></section>
      <section className="grid lg:grid-cols-2" aria-label="Mission and vision">
        <div className="on-dark relative flex min-h-[34rem] flex-col justify-end overflow-hidden bg-dusk-900 p-7 text-white lg:min-h-[46rem] lg:p-[5vw]"><Img src={img.deckSunset} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="!opacity-80" /><div className="absolute inset-0 bg-gradient-to-t from-dusk-950/90 to-dusk-950/10" /><div className="relative"><h2 className="h-lg">Our mission</h2><p className="lead mt-5 max-w-[30rem]">Help people choose a home by how it feels to live in at the end of the day, and tell them the truth about the rest.</p></div></div>
        <div className="relative flex min-h-[34rem] flex-col justify-end overflow-hidden bg-lamp p-7 text-dusk-950 lg:min-h-[46rem] lg:p-[5vw]"><h2 className="h-lg">Our vision</h2><p className="lead mt-5 max-w-[30rem]">That within ten years every listing, ours or not, says how many hours of evening sun a home gets, right next to the number of bathrooms.</p></div>
      </section>
      <Years />
      <section className="on-dark section bg-dusk-950 text-white" aria-labelledby="team"><div className="wrap"><div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end"><Rise id="team" className="h-lg lg:col-span-7">Six partners, and what each looks at first</Rise><p className="lead text-dusk-100 lg:col-span-4 lg:col-start-9">You learn more about people from what they notice than from a portrait.</p></div><Team /></div></section>
      <section className="section bg-stone-100" aria-labelledby="trust"><div className="wrap grid gap-14 lg:grid-cols-12"><div className="lg:col-span-4"><Rise id="trust" className="h-lg lg:sticky lg:top-32">Why people trust us with this</Rise></div>
        <Group className="grid gap-12 lg:col-span-7 lg:col-start-6" stagger={0.14}>{TRUST.map(([a, b]) => <div key={a} data-r className="border-t border-stone-300 pt-6"><h3 className="h-md">{a}</h3><p className="lead mt-4 max-w-[38rem] text-ink-soft">{b}</p></div>)}</Group></div></section>
      <section className="bg-stone-50 py-24 lg:py-32" aria-labelledby="wins"><div className="wrap"><h2 id="wins" className="h-lg mb-10">Recognition</h2><ul className="border-t border-stone-300">{WINS.map(([y, a, b]) => <li key={a} className="group grid gap-x-10 gap-y-1 border-b border-stone-300 py-6 md:grid-cols-[8rem_1.6fr_1fr] md:items-baseline"><span className="num text-ink-soft">{y}</span><span className="h-md display transition-transform duration-500 ease-settle md:group-hover:translate-x-3">{a}</span><span className="text-ink-soft md:text-right">{b}</span></li>)}</ul>
        <div className="mt-16 flex flex-wrap gap-4"><Link href="/contact" className="slab slab-dark">Meet us <ArrowRight size={18} className="go" /></Link><Link href="/properties" className="slab slab-line">See what passed</Link></div></div></section>
    </>
  );
}
