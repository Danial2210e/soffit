"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { Mark } from "./Logo";

/** next/image with a tone behind it while loading, and a drawn fallback if the file never arrives. */
export default function Img({ className = "", alt, ...p }: ImageProps) {
  const [st, set] = useState<"load" | "ok" | "err">("load");
  if (st === "err") return <span role="img" aria-label={alt} className="absolute inset-0 grid place-items-center bg-dusk-800 text-dusk-500"><Mark className="w-14" /></span>;
  return <Image {...p} alt={alt} ref={(el) => { if (el?.complete && el.naturalWidth && st === "load") set("ok"); }} onLoad={() => set("ok")} onError={() => set("err")} className={`object-cover transition-opacity duration-700 ${st === "ok" ? "opacity-100" : "opacity-0"} ${className}`} />;
}
