import "server-only";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import type { Inquiry } from "@/lib/types";
import { developments } from "./developments";
import { properties } from "./properties";

/**
 * The only place pages read data from. To move to Supabase or any database,
 * replace the bodies here; signatures are already async and pages stay untouched.
 */
export async function getProperties() { return properties; }
export async function getProperty(slug: string) { return properties.find((p) => p.slug === slug) ?? null; }
export async function getFeatured() { return properties.filter((p) => p.featured); }
export async function getDevelopments() { return developments; }

export async function getSimilar(slug: string, n = 3) {
  const me = properties.find((p) => p.slug === slug);
  if (!me) return [];
  const score = (p: (typeof properties)[number]) =>
    (p.city === me.city ? 3 : 0) + (p.type === me.type ? 2 : 0) + (p.tenure === me.tenure ? 3 : 0) - Math.abs(Math.log(p.price / me.price)) - Math.abs(p.beds - me.beds) * 0.3;
  return properties.filter((p) => p.slug !== slug).sort((a, b) => score(b) - score(a)).slice(0, n);
}

/** Hosted without a database: nowhere durable to keep a message, so say so instead of pretending. */
export class NoStorageError extends Error {}

export async function createInquiry(input: Inquiry) {
  const row = { ...input, created_at: new Date().toISOString() };
  const { SUPABASE_URL: url, SUPABASE_SERVICE_ROLE_KEY: key } = process.env;
  if (url && key) {
    const res = await fetch(`${url}/rest/v1/inquiries`, {
      method: "POST", headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" }, body: JSON.stringify(row),
    });
    if (!res.ok) throw new Error(`Supabase responded ${res.status}`);
    return;
  }
  if (process.env.VERCEL) throw new NoStorageError("Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to store inquiries");
  const dir = path.join(process.cwd(), ".data");
  await mkdir(dir, { recursive: true });
  await appendFile(path.join(dir, "inquiries.jsonl"), JSON.stringify(row) + "\n", "utf8");
}
