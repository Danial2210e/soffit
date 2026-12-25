"use client";
import { useSyncExternalStore } from "react";

const KEY = "soffit:saved", EMPTY: string[] = [];
let cache: string[] | null = null;
const subs = new Set<() => void>();
const read = () => { if (cache) return cache; try { cache = JSON.parse(localStorage.getItem(KEY) ?? "[]"); } catch { cache = []; } return cache!; };

export function toggleSaved(slug: string) {
  const now = read(); cache = now.includes(slug) ? now.filter((s) => s !== slug) : [...now, slug];
  try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch { /* private mode: keep it for this visit */ }
  subs.forEach((f) => f());
}
export function useSaved() {
  return useSyncExternalStore((f) => { subs.add(f); const s = () => { cache = null; f(); }; addEventListener("storage", s); return () => { subs.delete(f); removeEventListener("storage", s); }; }, read, () => EMPTY);
}
