"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Heart, MessageCircle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "@/components/ui/Logo";
import { useSaved } from "@/lib/saved";
import { nav, site, whatsappLink } from "@/lib/site";
import { getLenis } from "./SmoothScroll";

/** Pages that open on a dark or photographic hero */
const DARK_TOP = [/^\/$/, /^\/projects$/, /^\/services$/, /^\/properties\/.+/];

export default function Header() {
  const path = usePathname();
  const saved = useSaved();
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<"top" | "shown" | "hidden">("top");
  const burger = useRef<HTMLButtonElement>(null), panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let last = scrollY;
    const on = () => { const y = scrollY; if (y < 60) setState("top"); else if (Math.abs(y - last) > 6) setState(y > last ? "hidden" : "shown"); last = y; };
    on(); addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, [path]);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const l = getLenis(); l?.stop(); document.documentElement.style.overflow = "hidden";
    const items = () => [burger.current!, ...Array.from(panel.current?.querySelectorAll<HTMLElement>("a,button") ?? [])];
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); burger.current?.focus(); }
      if (e.key === "Tab") { const f = items(), i = f.indexOf(document.activeElement as HTMLElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length]?.focus(); }
    };
    addEventListener("keydown", key);
    return () => { removeEventListener("keydown", key); document.documentElement.style.overflow = ""; l?.start(); };
  }, [open]);

  const dark = open || (state === "top" && DARK_TOP.some((r) => r.test(path)));
  const solid = state === "shown" && !open;
  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,color] duration-500 ease-settle ${state === "hidden" && !open ? "-translate-y-full" : ""} ${solid ? "bg-stone-100/85 backdrop-blur-xl" : ""} ${dark ? "on-dark text-white" : "text-ink"}`}>
        <div className="wrap flex h-20 items-center justify-between gap-6">
          <Link href="/" aria-label="Soffit, home"><Logo /></Link>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-9">
              {nav.map((n) => {
                const on = path.startsWith(n.href);
                return (
                  <li key={n.href}>
                    <Link href={n.href} aria-current={on ? "page" : undefined} className="group relative block py-3 text-[0.97rem] font-medium">
                      {n.label}
                      <span className={`absolute inset-x-0 bottom-2 h-[2px] origin-left bg-lamp shadow-[0_3px_12px_rgb(255_180_94/0.9)] transition-transform duration-500 ease-settle ${on ? "" : "scale-x-0 group-hover:scale-x-100"}`} />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="flex items-center gap-1 sm:gap-3">
            <Link href="/properties?saved=1" className="relative grid h-11 w-11 place-items-center" aria-label={`Saved homes, ${saved.length}`}>
              <Heart size={20} strokeWidth={1.6} />
              {saved.length > 0 && <span className="num absolute right-0.5 top-0.5 grid h-[18px] min-w-[18px] place-items-center bg-lamp px-1 text-[11px] font-semibold leading-none text-dusk-950">{saved.length}</span>}
            </Link>
            <Link href="/contact" className={`slab !hidden !min-h-11 !px-5 text-[0.95rem] sm:!inline-flex ${dark ? "slab-light" : "slab-dark"}`}>Book a viewing</Link>
            <button ref={burger} type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)} className="relative h-11 w-11 lg:hidden">
              <span className={`absolute left-2.5 right-2.5 h-[2px] bg-current transition-all duration-400 ease-settle ${open ? "top-[21px] rotate-45" : "top-[17px]"}`} />
              <span className={`absolute left-2.5 h-[2px] transition-all duration-400 ease-settle ${open ? "right-2.5 top-[21px] -rotate-45 bg-current" : "right-4 top-[25px] bg-lamp"}`} />
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div ref={panel} id="menu" role="dialog" aria-label="Menu" className="on-dark fixed inset-0 z-40 flex flex-col overflow-y-auto bg-dusk-900 pt-24 text-white lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}>
            <nav aria-label="Mobile" className="wrap grow">
              <ul>
                {[{ href: "/", label: "Home" }, ...nav].map((n, i) => (
                  <motion.li key={n.href} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.18 + i * 0.05 }} className="border-b border-white/12">
                    <Link href={n.href} onClick={() => path === n.href && setOpen(false)} aria-current={path === n.href ? "page" : undefined} className="display flex items-center justify-between py-4 text-[2rem]">
                      {n.label}{path === n.href && <span className="h-[3px] w-8 bg-lamp shadow-[0_4px_14px_rgb(255_180_94/0.9)]" />}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="wrap grid gap-4 py-8 text-dusk-100">
              <a href={whatsappLink("Hello Soffit, I would like some help finding a home.")} target="_blank" rel="noopener noreferrer" className="slab slab-light w-full"><MessageCircle size={18} /> Message us on WhatsApp</a>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="py-2">{site.phone}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
