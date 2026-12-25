"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { getLenis } from "@/components/layout/SmoothScroll";
import Img from "@/components/ui/Img";

export default function Lightbox({ images, at, set, name }: { images: string[]; at: number | null; set: (i: number | null) => void; name: string }) {
  const box = useRef<HTMLDivElement>(null), back = useRef<HTMLElement | null>(null), open = at !== null, n = images.length;
  useEffect(() => {
    if (!open) return;
    back.current = document.activeElement as HTMLElement; box.current?.querySelector("button")?.focus(); getLenis()?.stop(); document.documentElement.style.overflow = "hidden";
    return () => { getLenis()?.start(); document.documentElement.style.overflow = ""; back.current?.focus({ preventScroll: true }); };
  }, [open]);
  useEffect(() => {
    if (at === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") set(null); if (e.key === "ArrowRight") set((at + 1) % n); if (e.key === "ArrowLeft") set((at - 1 + n) % n);
      if (e.key === "Tab") { const f = Array.from(box.current!.querySelectorAll("button")), i = f.indexOf(document.activeElement as HTMLButtonElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
    };
    addEventListener("keydown", key); return () => removeEventListener("keydown", key);
  }, [at, n, set]);
  if (typeof document === "undefined") return null;
  return createPortal(
    <AnimatePresence>
      {at !== null && (
        <motion.div ref={box} role="dialog" aria-modal="true" aria-label={`${name}, photographs`} className="on-dark fixed inset-0 z-[80] bg-dusk-950 text-white" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button type="button" aria-label="Close photographs" onClick={() => set(null)} className="absolute right-4 top-4 z-10 grid h-12 w-12 place-items-center bg-dusk-900"><X /></button>
          <AnimatePresence initial={false}>
            <motion.div key={at} className="absolute inset-x-0 bottom-20 top-20 sm:inset-x-16" initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }} drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.2} onDragEnd={(_, i) => { if (Math.abs(i.offset.x) > 70) set((at + (i.offset.x < 0 ? 1 : -1) + n) % n); }}>
              <Img src={images[at]} alt={`${name}, photograph ${at + 1}`} fill sizes="100vw" className="!object-contain" draggable={false} loading="eager" />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-4">
            <button type="button" aria-label="Previous photograph" onClick={() => set((at - 1 + n) % n)} className="grid h-12 w-12 place-items-center bg-dusk-900"><ArrowLeft size={20} /></button>
            <span className="num min-w-16 text-center">{at + 1} of {n}</span>
            <button type="button" aria-label="Next photograph" onClick={() => set((at + 1) % n)} className="grid h-12 w-12 place-items-center bg-dusk-900"><ArrowRight size={20} /></button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>, document.body);
}
