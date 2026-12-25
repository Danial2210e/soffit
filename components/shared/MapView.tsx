"use client";

import { ExternalLink } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Map as MapT, Marker } from "maplibre-gl";
import { useNear } from "@/lib/device";

export interface Pin { id: string; lat: number; lng: number; label: string }

/** Night map with raised buildings. Loads only when scrolled near, and falls back to a plain link. */
export default function MapView({ pins, active, zoom = 14.2, className = "" }: { pins: Pin[]; active?: string; zoom?: number; className?: string }) {
  const box = useRef<HTMLDivElement>(null), map = useRef<MapT | null>(null), marks = useRef<Record<string, Marker>>({});
  const { seen } = useNear(box, "400px");
  const [st, set] = useState<"idle" | "ok" | "err">("idle");
  const at = pins.find((p) => p.id === active) ?? pins[0];

  useEffect(() => {
    if (!seen || map.current) return;
    let dead = false;
    const timer = setTimeout(() => { if (!map.current?.isStyleLoaded()) set((s) => (s === "ok" ? s : "err")); }, 14000);
    import("maplibre-gl").then((gl) => {
      if (dead || !box.current) return;
      try {
        gl.setWorkerUrl("/vendor/maplibre-gl-worker.mjs");
        const m = new gl.Map({ container: box.current, style: "https://tiles.openfreemap.org/styles/fiord", center: [at.lng, at.lat], zoom, pitch: 52, bearing: -18, cooperativeGestures: true, attributionControl: { compact: true } });
        map.current = m;
        m.addControl(new gl.NavigationControl({ visualizePitch: true }), "top-right");
        m.setMissingStyleImageResolver((id) => { if (!m.hasImage(id)) m.addImage(id, { width: 1, height: 1, data: new Uint8Array(4) }); });
        m.on("load", () => {
          if (m.getSource("openmaptiles") && !m.getLayer("lit-buildings")) m.addLayer({ id: "lit-buildings", type: "fill-extrusion", source: "openmaptiles", "source-layer": "building", minzoom: 13,
            paint: { "fill-extrusion-color": "#4b6480", "fill-extrusion-height": ["coalesce", ["get", "render_height"], 6], "fill-extrusion-base": ["coalesce", ["get", "render_min_height"], 0], "fill-extrusion-opacity": 0.72 } });
          set("ok");
        });
        pins.forEach((p) => {
          const el = document.createElement("div");
          el.innerHTML = `<span style="display:block;width:16px;height:16px;background:#ffb45e;box-shadow:0 0 0 5px rgb(255 180 94/.25),0 0 34px 10px rgb(255 180 94/.6)"></span>`;
          el.setAttribute("aria-label", p.label); el.setAttribute("role", "img");
          marks.current[p.id] = new gl.Marker({ element: el }).setLngLat([p.lng, p.lat]).addTo(m);
        });
      } catch { set("err"); }
    }).catch(() => set("err"));
    return () => { dead = true; clearTimeout(timer); };
    // The map is created once; later changes of place are handled below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen]);
  useEffect(() => { const m = map.current; if (!m) return; const still = matchMedia("(prefers-reduced-motion: reduce)").matches; const o = { center: [at.lng, at.lat] as [number, number], zoom }; if (still) m.jumpTo(o); else m.flyTo({ ...o, duration: 3200, curve: 1.5 }); }, [at.lat, at.lng, zoom]);
  useEffect(() => () => { map.current?.remove(); map.current = null; }, []);

  return (
    <div className={`on-dark relative overflow-hidden bg-dusk-800 ${className}`}>
      {seen && <link rel="stylesheet" href="/vendor/maplibre-gl.css" precedence="default" />}
      <div ref={box} className="!absolute inset-0" role="region" aria-label={`Map of ${at.label}`} />
      {st !== "ok" && <div className="pointer-events-none absolute inset-0 grid place-items-center bg-dusk-800 text-dusk-100"><p>{st === "err" ? "The map could not load. Use the link below." : "Loading the map…"}</p></div>}
      <a href={`https://www.google.com/maps/search/?api=1&query=${at.lat},${at.lng}`} target="_blank" rel="noopener noreferrer" className="glass absolute bottom-10 left-4 flex min-h-11 items-center gap-2 px-4 text-white transition-colors hover:bg-dusk-900/80">Open in Google Maps <ExternalLink size={15} /></a>
    </div>
  );
}
