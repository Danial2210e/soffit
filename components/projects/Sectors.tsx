"use client";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Img from "@/components/ui/Img";
import { Drift, Group, Rise } from "@/components/ui/Motion";
import { moneyShort } from "@/lib/format";
import type { Development } from "@/lib/types";
import { openModel } from "./Explorer";

export default function Sectors({ list }: { list: Development[] }) {
  const homes = list.filter((d) => d.category === "Residential"), work = list.filter((d) => d.category === "Commercial");
  return (
    <>
      <section className="bg-stone-50 py-24 lg:py-40" aria-labelledby="res">
        <div className="wrap">
          <Rise id="res" className="h-lg max-w-[14ch]">Places to live</Rise>
          <div className="mt-16 grid gap-24 lg:gap-0">
            {homes.map((d, i) => (
              <Group as="article" key={d.slug} className={`grid items-end gap-6 lg:grid-cols-12 lg:gap-10 ${i ? "lg:-mt-10" : ""}`}>
                <div data-r className={`h-[70vw] lg:h-[38vw] lg:max-h-[38rem] ${i % 2 ? "lg:order-2 lg:col-span-6 lg:col-start-7" : "lg:col-span-7"}`}><Drift className="h-full bg-stone-200" amount={7}><Img src={d.images[0]} alt={d.name} fill sizes="(min-width:1024px) 58vw, 100vw" /></Drift></div>
                <div data-r className={`lg:pb-14 ${i % 2 ? "lg:order-1 lg:col-span-5 lg:row-start-1" : "lg:col-span-5"}`}>
                  <h3 className="h-md">{d.name}</h3><p className="mt-1 text-ink-soft">{d.district}, {d.city}</p><p className="mt-4 max-w-[28rem]">{d.line}</p>
                  <p className="num mt-4 font-medium">{d.units} homes from {moneyShort(d.from)}. {d.completion}.</p>
                  <button type="button" onClick={() => openModel(d.slug)} className="link mt-4 inline-flex min-h-11 items-center gap-2 font-medium">Open the model <ArrowRight size={17} /></button>
                </div>
              </Group>
            ))}
          </div>
        </div>
      </section>
      <section className="on-dark bg-dusk-950 py-24 text-white lg:py-36" aria-labelledby="com">
        <div className="wrap">
          <Rise id="com" className="h-lg max-w-[14ch]">Places to work</Rise>
          <ul className="mt-14 border-t border-white/16">
            {work.map((d) => (
              <li key={d.slug} className="border-b border-white/16"><button type="button" onClick={() => openModel(d.slug)} className="group grid w-full items-center gap-x-10 gap-y-5 py-8 text-left lg:grid-cols-[22rem_1.4fr_1fr_auto]">
                <span className="relative block h-56 overflow-hidden bg-dusk-800 lg:h-48"><Img src={d.images[0]} alt="" fill sizes="(min-width:1024px) 352px, 100vw" className="transition-transform duration-[1.2s] ease-settle group-hover:scale-105" /></span>
                <span><span className="display h-lg block">{d.name}</span><span className="mt-2 block text-dusk-100">{d.line}</span></span>
                <span className="grid gap-1.5">{d.facts.map((f) => <span key={f.label} className="num flex justify-between gap-6"><span className="text-dusk-300">{f.label}</span>{f.value}</span>)}</span>
                <ArrowUpRight size={30} strokeWidth={1.3} className="hidden transition-transform duration-500 ease-settle group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-lamp lg:block" aria-hidden />
              </button></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
