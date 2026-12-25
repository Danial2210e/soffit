"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { changeHour, HOURS, villa } from "@/components/three/villa/state";
import { useNear, useTier } from "@/lib/device";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import SearchBar from "./SearchBar";

const HeroStage = dynamic(() => import("./HeroStage"), { ssr: false });

export default function Hero() {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null);
  const tier = useTier(), { near } = useNear(root, "0px");
  const [ready, setReady] = useState(false), [hour, setHour] = useState<(typeof HOURS)[number]["id"]>("blue");
  const now = HOURS.find((h) => h.id === hour)!;
  const live = tier === "high" || tier === "low";

  useEffect(() => { villa.time = 17.1; villa.target = 19.6; villa.progress = villa.smooth = villa.end = villa.sink = villa.surge = 0; }, []);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.timeline({ defaults: { ease: "expo.out", duration: 1.3 } })
        .from(".h-word", { yPercent: 112, stagger: 0.09 }, 0.25)
        .from(".h-fade", { y: 22, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out" }, 0.75);
      // Camera travels while there is something to read; then fog takes over (after "Freight Scroll Hero").
      const KNEE = 0.8;
      ScrollTrigger.create({
        trigger: root.current, start: "top top", end: "bottom bottom",
        onUpdate: ({ progress: p }) => { villa.progress = Math.min(1, p / KNEE); villa.end = gsap.utils.clamp(0, 1, (p - KNEE + 0.02) / (1 - KNEE)); },
      });
      gsap.to(stage.current, { "--still-end": 1, ease: "none", scrollTrigger: { trigger: root.current, start: "80% bottom", end: "bottom bottom", scrub: true } });
      gsap.to(".hero-copy", { "--lift": 1, ease: "none", scrollTrigger: { trigger: ".hero-copy", start: "top top", end: "55% top", scrub: true } });
      gsap.to(stage.current, { "--lift2": 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "+=60%", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".beat").forEach((b) => {
        gsap.from(b.querySelectorAll("[data-line]"), { yPercent: 60, opacity: 0, stagger: 0.08, duration: 1, ease: "power3.out", scrollTrigger: { trigger: b, start: "top 72%", toggleActions: "play none none reverse" } });
      });
    });
  }, { scope: root });

  const pick = (h: (typeof HOURS)[number]) => {
    if (h.id === hour) return;
    setHour(h.id);
    changeHour(h.t, (dip) => root.current?.style.setProperty("--dip", dip.toFixed(3)));
  };

  return (
    <section ref={root} aria-label="Introduction" className="on-dark relative bg-dusk-950 text-white motion-safe:h-[430svh]">
      <div ref={stage} className="sticky top-0 h-svh overflow-hidden">
        <div className="absolute inset-0"><Image key={live ? "blue" : hour} src={`/renders/villa-${live ? "blue" : hour}.jpg`} alt="A cantilevered white villa with lit timber ceilings, an infinity pool and palms" fill priority sizes="100vw" className={`object-cover object-[38%_50%] transition-opacity duration-1000 ${ready && live ? "opacity-0" : ""}`} /></div>
        {live && <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "" : "opacity-0"}`}><HeroStage active={near} low={tier === "low"} onReady={() => setReady(true)} /></div>}
        {!live && <div aria-hidden className="absolute inset-0 bg-stone-100" style={{ opacity: "var(--still-end, 0)" }} />}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-[34svh] bg-gradient-to-t from-dusk-950/80 to-transparent" style={{ opacity: "calc(1 - var(--lift2, 0))" }} />
        <div aria-hidden className="absolute inset-x-0 top-0 h-[46%] bg-gradient-to-b from-dusk-950/70 via-dusk-950/25 to-transparent" style={{ opacity: "calc(1 - var(--still-end, 0))" }} />
      </div>

      <div className="absolute inset-0 -mt-0">
        {/* Opening frame */}
        <div className="hero-copy relative flex h-svh min-h-[37rem] flex-col pb-5 pt-24 sm:pb-8 md:pt-28" style={{ opacity: "calc(1 - var(--lift, 0))" }}>
          <div className="wrap" style={{ opacity: "calc(1 - var(--dip, 0) * .82)" }}>
            <h1 className="text-[clamp(2.9rem,6.35vw,7.4rem)] leading-[0.98] tracking-[-0.05em]" aria-live="polite">
              <span className="inline-block overflow-hidden pb-[0.12em] align-bottom"><span className="h-word inline-block">Come home&nbsp;</span></span>
              <span className="relative inline-block overflow-hidden pb-[0.12em] align-bottom text-[#ffdcb0]"><span className="h-word inline-block">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={hour} className="inline-block" initial={{ y: "105%" }} animate={{ y: 0, transition: { duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] } }} exit={{ y: "-105%", transition: { duration: 0.2, ease: "easeIn" } }}>{now.words}</motion.span>
                </AnimatePresence>
              </span></span>
            </h1>
          </div>
          <div className="wrap mt-4 md:mt-6">
            <div className="max-w-[26rem] md:ml-auto">
              <p className="h-fade text-base leading-normal text-white/90 md:text-lg md:leading-relaxed">Any house looks good at noon. We find the ones that look better once the lights come on.</p>
              <div className="h-fade mt-5 hidden flex-wrap gap-3 md:flex">
                <Link href="/properties" className="slab slab-light">See the homes <ArrowRight size={18} className="go" /></Link>
                <Link href="/contact" className="slab slab-line glass !border-0">Book a viewing</Link>
              </div>
            </div>
          </div>

          <div className="wrap mt-auto">
            <div role="group" aria-label="Change the time of day" className="h-fade mb-3 flex w-full bg-dusk-950/45 backdrop-blur-md md:ml-auto md:w-fit">
              {HOURS.map((h) => {
                const on = h.id === hour;
                return (
                  <button key={h.id} type="button" aria-pressed={on} onClick={() => pick(h)} className="group relative min-h-12 grow px-1.5 py-2 text-left sm:px-4 md:grow-0">
                    <span className={`num block text-[0.8rem] transition-colors ${on ? "text-lamp" : "text-white/85"}`}>{h.clock}</span>
                    <span className={`block whitespace-nowrap text-[0.86rem] font-medium transition-colors sm:text-base ${on ? "" : "text-white/85 group-hover:text-white"}`}>{h.label}</span>
                    <span className="absolute inset-x-0 bottom-0 h-px bg-white/30" />
                    {on && <motion.span layoutId="hour" className="absolute inset-x-0 bottom-0 h-[2px] bg-lamp shadow-[0_4px_22px_4px_rgb(255_180_94/0.7)]" transition={{ duration: 0.9, ease: [0.22, 0.8, 0.2, 1] }} />}
                  </button>
                );
              })}
            </div>
            <div className="h-fade hidden md:block"><SearchBar /></div>
            <Link href="/properties" className="h-fade slab slab-light w-full md:!hidden">See the homes <ArrowRight size={18} className="go" /></Link>
          </div>
        </div>

        {/* Under the soffit */}
        <div className="beat wrap absolute inset-x-0 top-[178svh] motion-reduce:hidden">
          <div className="max-w-[46rem]">
            <p data-line className="display text-[clamp(3.4rem,10vw,10rem)] leading-[0.9] drop-shadow-[0_4px_40px_rgb(13_22_35/0.6)]">soffit</p>
            <p data-line className="lead mt-6 max-w-[31rem] bg-dusk-950/55 p-6 backdrop-blur-md">The underside of a roof. You only see it when you are standing at the door, which is why it says more about a house than the front does.</p>
          </div>
        </div>

        {/* Inside, looking out */}
        <div className="beat wrap absolute inset-x-0 top-[284svh] motion-reduce:hidden">
          <div className="max-w-[34rem] md:ml-auto">
            <p data-line className="h-lg display drop-shadow-[0_2px_30px_rgb(13_22_35/0.7)]">This is the view that decides it.</p>
            <p data-line className="lead mt-5 max-w-[28rem] bg-dusk-950/55 p-6 backdrop-blur-md">So we measure it. Every home we list shows which way it faces and how many hours of evening sun reach the main room.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
