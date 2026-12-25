"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import EveningBar from "@/components/ui/EveningBar";
import Img from "@/components/ui/Img";
import { price } from "@/lib/format";
import { DESKTOP, gsap, useGSAP } from "@/lib/gsap";
import type { Property } from "@/lib/types";

/* Frames hang at different heights, like slabs stepping out of a building. */
const FRAMES = [
  { w: "lg:w-[46vw]", h: "lg:h-[60vh]", mt: "lg:mt-0" }, { w: "lg:w-[27vw]", h: "lg:h-[44vh]", mt: "lg:mt-[16vh]" }, { w: "lg:w-[38vw]", h: "lg:h-[54vh]", mt: "lg:mt-[4vh]" },
  { w: "lg:w-[30vw]", h: "lg:h-[60vh]", mt: "lg:mt-0" }, { w: "lg:w-[42vw]", h: "lg:h-[48vh]", mt: "lg:mt-[12vh]" }, { w: "lg:w-[30vw]", h: "lg:h-[56vh]", mt: "lg:mt-[4vh]" },
];

export default function Featured({ homes }: { homes: Property[] }) {
  const root = useRef<HTMLElement>(null), track = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(DESKTOP, () => {
      const el = track.current!, dist = () => el.scrollWidth - innerWidth;
      const move = gsap.to(el, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 } });
      gsap.utils.toArray<HTMLElement>(".pan", el).forEach((p) => gsap.fromTo(p, { xPercent: -7 }, { xPercent: 7, ease: "none", scrollTrigger: { trigger: p.parentElement, containerAnimation: move, start: "left right", end: "right left", scrub: true } }));
    });
  }, { scope: root });
  return (
    <section ref={root} aria-labelledby="featured" className="overflow-hidden bg-stone-100 lg:h-screen">
      <div ref={track} className="rail gap-5 px-5 pb-16 max-lg:scroll-px-5 lg:h-full lg:w-max lg:items-start lg:gap-[5vw] lg:overflow-visible lg:px-[4vw] lg:pt-[13vh]">
        <div className="flex w-[78vw] flex-col justify-between sm:w-[46vw] lg:h-[70vh] lg:w-[27vw]">
          <div>
            <h2 id="featured" className="h-lg">Six homes that passed at dusk</h2>
            <p className="lead mt-6 max-w-[26rem] text-ink-soft">Chosen this month by the people who stood in them. The amber line shows when the sun reaches the terrace.</p>
          </div>
          <Link href="/properties" className="slab slab-dark mt-10 w-fit">All homes <ArrowRight size={18} className="go" /></Link>
        </div>
        {homes.map((p, i) => {
          const f = FRAMES[i % FRAMES.length];
          return (
            <Link key={p.slug} href={`/properties/${p.slug}`} className={`group block w-[82vw] sm:w-[56vw] ${f.w} ${f.mt}`}>
              <div className={`relative h-[58vw] overflow-hidden bg-stone-200 sm:h-[40vw] ${f.h}`}>
                <div className="pan absolute inset-y-0 -inset-x-[8%]"><Img src={p.images[0]} alt={`${p.name}, ${p.district}`} fill sizes="(min-width:1024px) 50vw, 90vw" className="transition-transform duration-[1.4s] ease-settle group-hover:scale-[1.04]" /></div>
              </div>
              <div className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-[1fr_12rem]">
                <div><h3 className="h-md">{p.name}</h3><p className="mt-1.5 text-ink-soft">{p.district}, {p.city}</p><p className="num mt-1 font-medium">{price(p)}</p></div>
                <EveningBar p={p} />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
