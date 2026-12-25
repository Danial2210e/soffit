import type { Inquiry } from "./types";

export type InquiryErrors = Partial<Record<keyof Inquiry, string>>;

/** One validator, used by the form as you type and by the API before anything is stored. */
export function validateInquiry(v: Partial<Inquiry>): InquiryErrors {
  const e: InquiryErrors = {};
  if (!v.name || v.name.trim().length < 2) e.name = "Enter your name so we know who to ask for.";
  if (!v.email?.trim()) e.email = "Enter your email so we can reply.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "That email looks incomplete. Check the part after the @.";
  if (v.phone?.trim() && !/^\+?[\d\s().-]{7,20}$/.test(v.phone.trim())) e.phone = "Use digits with a country code, such as +971 50 123 4567.";
  if (!v.message || v.message.trim().length < 10) e.message = "Add a sentence about what you are looking for.";
  if ((v.message?.length ?? 0) > 2000) e.message = "Keep it under 2,000 characters.";
  return e;
}
