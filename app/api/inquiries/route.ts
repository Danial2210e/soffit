import { createInquiry, NoStorageError } from "@/lib/data/repository";
import { validateInquiry } from "@/lib/inquiry";
import type { Inquiry } from "@/lib/types";

const hits = new Map<string, number[]>();
const WINDOW = 60_000, LIMIT = 6;

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local", now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= LIMIT) return Response.json({ message: "Too many messages at once. Please wait a minute and try again." }, { status: 429 });
  hits.set(ip, [...recent, now]); if (hits.size > 5000) hits.clear();

  let body: Partial<Inquiry> & { website?: string };
  try { body = await req.json(); } catch { return Response.json({ message: "We could not read that request." }, { status: 400 }); }
  if (!body || typeof body !== "object") return Response.json({ message: "We could not read that request." }, { status: 400 });
  if (body.website) return Response.json({ ok: true }); // hidden field: only bots fill it
  const s = (k: keyof Inquiry, max = 200) => (typeof body[k] === "string" ? (body[k] as string).trim().slice(0, max) : "");
  const v: Inquiry = { name: s("name"), email: s("email"), phone: s("phone", 40), interest: s("interest"), message: s("message", 2001), property: s("property"), source: s("source") };
  const errors = validateInquiry(v);
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 422 });
  try { await createInquiry(v); return Response.json({ ok: true }, { status: 201 }); }
  catch (e) {
    if (e instanceof NoStorageError) return Response.json({ message: "This is a demo site, so messages are not delivered. Nothing you typed was stored." }, { status: 503 });
    console.error("inquiry failed", e); return Response.json({ message: "We could not save your message. Please try again, or use WhatsApp." }, { status: 502 });
  }
}
