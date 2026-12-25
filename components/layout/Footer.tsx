"use client";

import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import Social from "@/components/ui/Social";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { CITIES } from "@/lib/filters";
import { nav, site, whatsappLink } from "@/lib/site";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.timeline({ scrollTrigger: { trigger: ".word", start: "top 95%", end: "bottom bottom", scrub: 0.6 } })
        .from(".word span", { yPercent: 70, stagger: 0.06, ease: "none" }).from(".lampline", { scaleX: 0, ease: "none" }, 0.3).from(".glow", { opacity: 0, ease: "none" }, 0.5);
    });
  }, { scope: ref });
  return (
    <footer ref={ref} className="on-dark relative overflow-hidden bg-dusk-950 text-dusk-100">
      <div className="wrap grid gap-14 pb-16 pt-24 md:grid-cols-12 md:pt-32">
        <div className="md:col-span-6">
          <h2 className="h-lg max-w-[13ch] text-white">Tell us when you get home.</h2>
          <p className="lead mt-6 max-w-[34ch] text-dusk-300">If it is after six, we will look for a house that faces west.</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/contact" className="slab slab-light">Start a conversation</Link>
            <a href={whatsappLink("Hello Soffit, I would like some help finding a home.")} target="_blank" rel="noopener noreferrer" className="slab slab-line text-white"><MessageCircle size={18} /> WhatsApp</a>
          </div>
        </div>
        <nav aria-label="Footer" className="md:col-span-2">
          <h3 className="mb-4 text-base font-semibold !tracking-normal text-white">Explore</h3>
          <ul className="grid">{nav.map((n) => <li key={n.href}><Link href={n.href} className="inline-block py-1.5 transition-colors hover:text-lamp">{n.label}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Homes by place" className="md:col-span-2">
          <h3 className="mb-4 text-base font-semibold !tracking-normal text-white">Homes in</h3>
          <ul className="grid">{CITIES.map((c) => <li key={c}><Link href={`/properties?city=${encodeURIComponent(c)}`} className="inline-block py-1.5 transition-colors hover:text-lamp">{c}</Link></li>)}</ul>
        </nav>
        <div className="md:col-span-2">
          <h3 className="mb-4 text-base font-semibold !tracking-normal text-white">Reach us</h3>
          <a href={`mailto:${site.email}`} className="block py-1.5 transition-colors hover:text-lamp">{site.email}</a>
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="num block py-1.5 transition-colors hover:text-lamp">{site.phone}</a>
          <Social className="mt-5" />
        </div>
      </div>
      <div className="wrap relative">
        <div className="word flex justify-between overflow-hidden text-[29vw] font-medium leading-[0.8] tracking-[-0.02em] text-dusk-800 2xl:text-[28rem]" style={{ fontStretch: "125%" }} aria-hidden>
          {"soffit".split("").map((c, i) => <span key={i} className="inline-block">{c}</span>)}
        </div>
        <div className="lampline relative z-10 h-[2px] origin-left bg-[#ffd9a6] shadow-[0_4px_30px_6px_rgb(255_180_94/0.65)]" aria-hidden />
        <div className="glow absolute inset-x-0 top-full h-40 bg-gradient-to-b from-lamp/30 to-transparent" aria-hidden />
      </div>
      <div className="wrap relative z-10 flex flex-col gap-2 py-8 text-sm text-dusk-300 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Soffit</p>
        <p>Soffit is a fictional company. Listings, people and figures are sample content.</p>
      </div>
    </footer>
  );
}
