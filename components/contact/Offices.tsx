"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import MapView from "@/components/shared/MapView";
import { site } from "@/lib/site";

const pins = site.offices.map((o) => ({ id: o.city, lat: o.lat, lng: o.lng, label: `Soffit ${o.city}, ${o.address}` }));
export default function Offices() {
  const [at, set] = useState<string>(site.offices[0].city), [now, tick] = useState<Date | null>(null);
  useEffect(() => { tick(new Date()); const t = setInterval(() => tick(new Date()), 20000); return () => clearInterval(t); }, []);
  const time = (tz: string) => now ? new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz }).format(now) : "--:--";
  return (
    <section className="on-dark bg-dusk-900 text-white" aria-labelledby="offices">
      <div className="grid lg:grid-cols-12">
        <div className="px-5 py-20 lg:col-span-5 lg:px-[4vw] lg:py-28">
          <h2 id="offices" className="h-lg">Four doors to knock on</h2>
          <ul className="mt-10 border-t border-white/16">
            {site.offices.map((o) => { const on = o.city === at; return (
              <li key={o.city} className="relative border-b border-white/16"><button type="button" aria-pressed={on} onClick={() => set(o.city)} className="grid w-full grid-cols-[1fr_auto] gap-x-6 py-5 text-left"><span className={`h-md display transition-colors ${on ? "text-white" : "text-dusk-300 hover:text-white"}`}>{o.city}</span><span className="num self-center text-dusk-100">{time(o.tz)}<span className="sr-only"> local time</span></span><span className="mt-1.5 text-dusk-100">{o.address}</span><span className="col-span-2 text-[0.94rem] text-dusk-300">{o.hours}</span></button>{on && <motion.span layoutId="office" className="absolute inset-x-0 -bottom-px h-[2px] bg-lamp shadow-[0_4px_18px_3px_rgb(255_180_94/0.7)]" />}</li>); })}
          </ul>
        </div>
        <MapView pins={pins} active={at} zoom={15} className="h-[32rem] lg:col-span-7 lg:h-auto lg:min-h-[46rem]" />
      </div>
    </section>
  );
}
