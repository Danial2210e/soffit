"use client";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { toggleSaved, useSaved } from "@/lib/saved";

export default function SaveButton({ slug, name, label = false, className = "" }: { slug: string; name: string; label?: boolean; className?: string }) {
  const on = useSaved().includes(slug);
  return (
    <button type="button" aria-pressed={on} aria-label={label ? undefined : `${on ? "Remove" : "Save"} ${name}`} onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleSaved(slug); }} className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-2 ${className}`}>
      <motion.span key={String(on)} initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 14 }}><Heart size={20} strokeWidth={1.7} className={on ? "fill-lamp text-lamp-deep" : ""} /></motion.span>
      {label && (on ? "Saved" : "Save")}
    </button>
  );
}
