"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, MessageCircle } from "lucide-react";
import { useId, useRef, useState } from "react";
import { validateInquiry, type InquiryErrors } from "@/lib/inquiry";
import { site, whatsappLink } from "@/lib/site";
import type { Inquiry } from "@/lib/types";

export const INTERESTS = ["Buying a home", "Selling a home", "Renting", "Property management", "Investment", "Commercial space", "Something else"];

export default function InquiryForm({ interest = INTERESTS[0], property, source, message = "", dark = false }: { interest?: string; property?: string; source: string; message?: string; dark?: boolean }) {
  const id = useId(), form = useRef<HTMLFormElement>(null);
  const [v, setV] = useState({ name: "", email: "", phone: "", interest, message });
  const [errs, setErrs] = useState<InquiryErrors>({}), [touched, setTouched] = useState<Record<string, boolean>>({});
  const [st, setSt] = useState<"idle" | "sending" | "sent">("idle"), [fail, setFail] = useState("");
  type K = keyof typeof v;
  const change = (k: K) => (e: { target: { value: string } }) => { const n = { ...v, [k]: e.target.value }; setV(n); if (touched[k]) setErrs(validateInquiry(n)); };
  const blur = (k: K) => () => { setTouched((t) => ({ ...t, [k]: true })); setErrs(validateInquiry(v)); };
  const focusFirst = (e: InquiryErrors) => { const k = (["name", "email", "phone", "message"] as K[]).find((x) => e[x]); if (k) form.current?.querySelector<HTMLElement>(`[name=${k}]`)?.focus(); };

  const submit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault(); setFail("");
    const e = validateInquiry(v); setErrs(e); setTouched({ name: true, email: true, phone: true, message: true });
    if (Object.keys(e).length) { focusFirst(e); return; }
    setSt("sending");
    try {
      const res = await fetch("/api/inquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...v, property, source, website: new FormData(ev.target as HTMLFormElement).get("website") }) });
      const data = (await res.json().catch(() => ({}))) as { errors?: InquiryErrors; message?: string };
      if (res.ok) { setSt("sent"); return; }
      setSt("idle"); if (data.errors) { setErrs(data.errors); focusFirst(data.errors); } else setFail(data.message ?? "Something went wrong on our side. Please try again.");
    } catch { setSt("idle"); setFail("You seem to be offline. Your message is still here, so try again when you reconnect."); }
  };

  const soft = dark ? "text-dusk-100" : "text-ink-soft", bad = dark ? "text-[#ffb3a7]" : "text-[#9c2018]";
  const field = (k: "name" | "email" | "phone", label: string, type: string, auto: string, opt = false) => {
    const err = touched[k] && errs[k];
    return (
      <div>
        <label htmlFor={id + k} className={soft}>{label}{opt && " (optional)"}</label>
        <input id={id + k} name={k} type={type} inputMode={type === "tel" ? "tel" : undefined} autoComplete={auto} value={v[k]} onChange={change(k)} onBlur={blur(k)} required={!opt} aria-invalid={!!err} aria-describedby={err ? id + k + "e" : undefined} className={`field text-lg ${dark ? "!border-white/30" : ""}`} />
        {err && <p id={id + k + "e"} className={`mt-2 text-[0.92rem] ${bad}`}>{err}</p>}
      </div>
    );
  };
  const wa = whatsappLink(property ? `Hello Soffit, I would like to know more about ${property}.` : `Hello Soffit, I am interested in ${v.interest.toLowerCase()}.`);

  return (
    <AnimatePresence mode="wait" initial={false}>
      {st === "sent" ? (
        <motion.div key="done" role="status" tabIndex={-1} ref={(el) => { el?.focus({ preventScroll: true }); }} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="outline-none">
          <motion.div aria-hidden className="mb-8 h-[3px] origin-left bg-lamp shadow-[0_8px_40px_8px_rgb(255_180_94/0.6)]" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.1, ease: [0.22, 0.8, 0.2, 1] }} />
          <p className="h-md display">Thank you, {v.name.trim().split(" ")[0]}. It is with us.</p>
          <p className={`lead mt-4 ${soft}`}>A person will reply to {v.email.trim()} within one working day, usually before dusk.</p>
          <button type="button" onClick={() => { setV({ name: "", email: "", phone: "", interest, message: "" }); setTouched({}); setErrs({}); setSt("idle"); }} className="link mt-8 py-1 font-medium">Send another message</button>
        </motion.div>
      ) : (
        <motion.form key="form" ref={form} noValidate onSubmit={submit} exit={{ opacity: 0, transition: { duration: 0.2 } }} aria-label={property ? `Ask about ${property}` : "Contact Soffit"} className="grid gap-7">
          <div className="grid gap-7 sm:grid-cols-2">{field("name", "Your name", "text", "name")}{field("email", "Email", "email", "email")}</div>
          <div className="grid gap-7 sm:grid-cols-2">
            {field("phone", "Phone", "tel", "tel", true)}
            <div className="relative">
              <label htmlFor={id + "interest"} className={soft}>I am interested in</label>
              <select id={id + "interest"} name="interest" value={v.interest} onChange={change("interest")} className={`field appearance-none text-lg [&>option]:text-ink ${dark ? "!border-white/30" : ""}`}>{INTERESTS.map((x) => <option key={x}>{x}</option>)}</select>
              <ChevronDown size={18} className="pointer-events-none absolute bottom-5 right-1" aria-hidden />
            </div>
          </div>
          <div>
            <label htmlFor={id + "message"} className={soft}>What are you looking for?</label>
            <textarea id={id + "message"} name="message" rows={3} maxLength={2000} value={v.message} onChange={change("message")} onBlur={blur("message")} required aria-invalid={!!(touched.message && errs.message)} aria-describedby={touched.message && errs.message ? id + "me" : undefined} className={`field resize-y text-lg ${dark ? "!border-white/30" : ""}`} />
            {touched.message && errs.message && <p id={id + "me"} className={`mt-2 text-[0.92rem] ${bad}`}>{errs.message}</p>}
          </div>
          <div className="absolute -left-[9999px]" aria-hidden><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          {fail && <p role="alert" className={`border-l-2 border-current pl-4 ${bad}`}>{fail}</p>}
          <div className="flex flex-wrap items-center gap-4">
            <button type="submit" disabled={st === "sending"} className={`slab ${dark ? "slab-light" : "slab-dark"}`}>{st === "sending" ? "Sending…" : "Send message"} <ArrowRight size={18} className="go" /></button>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="slab slab-line"><MessageCircle size={18} /> WhatsApp</a>
          </div>
          <p className={`text-[0.92rem] ${soft}`}>We use these details to answer you and for nothing else. You can also write to <a href={`mailto:${site.email}`} className="link">{site.email}</a>.</p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
