"use client";

import dynamic from "next/dynamic";
import { useMemo, useRef } from "react";
import { useNear, useTier } from "@/lib/device";
import type { Development } from "@/lib/types";
import Img from "@/components/ui/Img";

const MassingCanvas = dynamic(() => import("@/components/three/massing/Massing"), { ssr: false, loading: () => <div className="grid h-full place-items-center text-dusk-300">Building the model…</div> });

/** Lazy 3D model with a photograph for devices that cannot draw it. */
export default function Model({ dev, band = null, onBand, className = "" }: { dev: Development; band?: number | null; onBand?: (b: number) => void; className?: string }) {
  const ref = useRef<HTMLDivElement>(null), { near, seen } = useNear(ref), tier = useTier();
  const spec = useMemo(() => ({ slug: dev.slug, massing: dev.massing, floors: dev.floors, bands: dev.available.length, progress: dev.progress }), [dev]);
  const webgl = tier && (tier !== "still" || matchMedia("(prefers-reduced-motion: reduce)").matches);
  return (
    <div ref={ref} className={`relative [mask-image:linear-gradient(90deg,transparent,#000_9%,#000_91%,transparent),linear-gradient(#000_86%,transparent)] [mask-composite:intersect] ${className}`}>
      {seen && tier && (webgl ? <MassingCanvas spec={spec} band={band} onBand={onBand} active={near} spin={tier !== "still"} label={`3D model of ${dev.name}`} /> : <Img src={dev.images[0]} alt={dev.name} fill sizes="60vw" />)}
    </div>
  );
}
