"use client";
import { useSearchParams } from "next/navigation";
import InquiryForm, { INTERESTS } from "@/components/shared/InquiryForm";
const MAP: Record<string, string> = { buying: INTERESTS[0], selling: INTERESTS[1], renting: INTERESTS[2], management: INTERESTS[3], investment: INTERESTS[4], commercial: INTERESTS[5] };
export default function ContactForm() {
  const sp = useSearchParams(), about = (sp.get("about") ?? "").slice(0, 80), k = sp.get("interest") ?? "";
  return <InquiryForm key={about + k} source="/contact" property={about || undefined} interest={MAP[k] ?? INTERESTS[0]} message={about ? `I would like to know more about ${about}.` : ""} />;
}
