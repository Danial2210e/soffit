"use client";
import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { price } from "@/lib/format";
import { whatsappLink } from "@/lib/site";
import type { Property } from "@/lib/types";

export default function StickyBar({ p }: { p: Property }) {
  const [on, set] = useState(false);
  useEffect(() => {
    const f = () => { const q = document.getElementById("inquire")?.getBoundingClientRect(); set(scrollY > innerHeight * 0.8 && !!q && q.top > innerHeight * 0.8); };
    f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f);
  }, []);
  return (
    <div inert={!on} className={`on-dark fixed inset-x-0 bottom-0 z-40 bg-dusk-900 pb-[env(safe-area-inset-bottom)] text-white transition-transform duration-500 ease-settle lg:hidden ${on ? "" : "translate-y-full"}`}>
      <div className="flex items-center justify-between gap-3 px-5 py-3">
        <span className="num font-medium">{price(p)}</span>
        <span className="flex gap-2"><a href={whatsappLink(`Hello Soffit, I would like to know more about ${p.name}.`)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-12 w-12 place-items-center border border-white/30"><MessageCircle size={20} /></a><a href="#inquire" className="slab slab-light !min-h-12 !px-5">Ask about it</a></span>
      </div>
    </div>
  );
}
