"use client";

import { useRef } from "react";
import Img from "@/components/ui/Img";
import { img } from "@/lib/data/images";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const reasons = [
  { title: "We tell you what is wrong with it", text: "Every listing has a paragraph the seller did not enjoy reading. Road noise, a short evening, a neighbour with plans. You will hear it from us first.", image: img.stairDark, fact: "1 in 4", note: "homes we visit make it to the site" },
  { title: "We check the light ourselves", text: "Someone from Soffit stands in the main room at sunset and writes down what happens. The hours on each listing are measured on site, then checked against a sun survey.", image: img.stairUnder, fact: "2 visits", note: "to every home, noon and dusk" },
  { title: "One person, start to finish", text: "The partner who shows you the first house also negotiates, attends the notary and answers in year three when the boiler does something odd.", image: img.livingPanel, fact: "11 clients", note: "at most, for each partner" },
  { title: "We only earn when you are sure", text: "No fees for searching, no exclusivity to sign. You can walk away the morning of completion and owe us nothing but the coffee.", image: img.doorWood, fact: "$0", note: "until the day you hold the keys" },
];

/** Sticky slabs that slide over one another and settle back (MotionSites' stacking cards). */
export default function Why() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const cards = gsap.utils.toArray<HTMLElement>(".stack-card"), n = cards.length;
      cards.forEach((c, i) => {
        if (i === n - 1) return;
        gsap.to(c, { scale: 1 - (n - 1 - i) * 0.03, ease: "none", scrollTrigger: { trigger: cards[i + 1].parentElement, start: "top bottom", endTrigger: root.current, end: "bottom bottom", scrub: true } });
        gsap.to(c.querySelector(".shade"), { opacity: 0.6, ease: "none", scrollTrigger: { trigger: cards[i + 1].parentElement, start: "top 90%", end: "top 12%", scrub: true } });
      });
    });
  }, { scope: root });
  return (
    <section ref={root} aria-labelledby="why" className="on-dark relative bg-dusk-950 pb-[12vh] text-white">
      <div className="wrap pb-[8vh] pt-[clamp(5rem,10vw,10rem)]"><h2 id="why" className="h-lg max-w-[17ch]">Four habits our clients mention to their friends</h2></div>
      {reasons.map((r, i) => (
        <div key={r.title} className="wrap sticky top-0 flex h-[88svh] items-start pt-24">
          <article className="stack-card relative grid h-[min(38rem,74svh)] w-full origin-top overflow-hidden bg-dusk-800 md:grid-cols-2" style={{ top: i * 22 }}>
            <div className="relative order-2 min-h-0 md:order-1"><Img src={r.image} alt="" fill sizes="(min-width:768px) 50vw, 100vw" /></div>
            <div className="order-1 flex flex-col justify-between gap-6 p-6 md:order-2 md:p-12">
              <div><h3 className="h-md md:!text-[clamp(1.8rem,2.9vw,2.9rem)]">{r.title}</h3><p className="mt-4 max-w-[34rem] text-dusk-100 md:mt-6 md:text-xl md:leading-normal">{r.text}</p></div>
              <p className="flex items-end gap-4 border-t border-white/16 pt-5"><span className="display num whitespace-nowrap text-[clamp(1.8rem,4vw,3.6rem)] leading-none text-lamp">{r.fact}</span><span className="pb-0.5 text-dusk-100">{r.note}</span></p>
            </div>
            <div className="shade pointer-events-none absolute inset-0 bg-dusk-950 opacity-0" />
          </article>
        </div>
      ))}
    </section>
  );
}
