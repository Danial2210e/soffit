"use client";
import { useState } from "react";
import Img from "@/components/ui/Img";
import { Drift } from "@/components/ui/Motion";
import Lightbox from "./Lightbox";

const SPOT = ["md:col-span-8 md:h-[46vw] md:max-h-[44rem]", "md:col-span-4 md:h-[34vw] md:max-h-[33rem] md:self-end", "md:col-span-5 md:h-[36vw] md:max-h-[35rem]", "md:col-span-7 md:h-[42vw] md:max-h-[40rem]", "md:col-span-12 md:h-[46vw] md:max-h-[44rem]"];
export default function Photos({ images, name }: { images: string[]; name: string }) {
  const [at, set] = useState<number | null>(null);
  return (
    <>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-12 lg:gap-8">
        {images.slice(1).map((s, i) => <button key={s} type="button" onClick={() => set(i + 1)} aria-label={`Open photograph ${i + 2} of ${images.length}`} className={`group block h-[68vw] w-full cursor-zoom-in ${SPOT[i % 5]}`}><Drift className="h-full w-full bg-stone-200" amount={6}><Img src={s} alt={`${name}, photograph ${i + 2}`} fill sizes="(min-width:768px) 65vw, 100vw" className="transition-transform duration-[1.4s] ease-settle group-hover:scale-[1.03]" /></Drift></button>)}
      </div>
      <Lightbox images={images} at={at} set={set} name={name} />
    </>
  );
}
