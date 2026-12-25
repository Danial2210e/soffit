import { Mail, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import ContactForm from "@/components/contact/ContactForm";
import Offices from "@/components/contact/Offices";
import { Rise } from "@/components/ui/Motion";
import Social from "@/components/ui/Social";
import { site, whatsappLink } from "@/lib/site";
export const metadata: Metadata = { title: "Contact", description: "Write, call or message Soffit on WhatsApp, or visit us in Dubai, Lisbon, Marbella or Athens." };

export default function Page() {
  const rows = [[Phone, "Call", site.phone, `tel:${site.phone.replace(/\s/g, "")}`], [Mail, "Write", site.email, `mailto:${site.email}`], [MessageCircle, "WhatsApp", "Usually answered in ten minutes", whatsappLink("Hello Soffit, I would like some help finding a home.")]] as const;
  return (
    <>
      <section className="bg-stone-100 pb-24 pt-36 lg:pb-36 lg:pt-44"><div className="wrap">
        <Rise as="h1" now className="h-xl max-w-[12ch]">What time do you get home?</Rise>
        <div className="mt-14 grid gap-16 lg:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-4"><p className="lead text-ink-soft">Start there and we will work backwards to a house. A person reads every message, and it is usually the person you will end up working with.</p>
            <ul className="mt-10 border-t border-stone-300">{rows.map(([I, a, b, h]) => <li key={a} className="border-b border-stone-300"><a href={h} {...(h.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex items-center gap-5 py-5"><span className="grid h-12 w-12 shrink-0 place-items-center bg-dusk-900 text-white transition-colors duration-300 group-hover:bg-lamp group-hover:text-dusk-950"><I size={19} strokeWidth={1.7} /></span><span><span className="block text-ink-soft">{a}</span><span className="num font-medium">{b}</span></span></a></li>)}</ul>
            <Social className="mt-8" /></div>
          <div className="relative lg:col-span-7 lg:col-start-6"><Suspense fallback={<div className="skeleton h-[34rem]" />}><ContactForm /></Suspense></div>
        </div></div></section>
      <Offices />
    </>
  );
}
