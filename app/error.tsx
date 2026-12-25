"use client";
import { useEffect } from "react";
import { whatsappLink } from "@/lib/site";
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return <section role="alert" className="bg-stone-100"><div className="wrap flex min-h-[86svh] flex-col justify-center pt-24"><h1 className="h-xl max-w-[13ch]">The lights went out on this page</h1><p className="lead mt-7 max-w-[32rem] text-ink-soft">Something failed on our side. Trying again usually fixes it. If not, message us and we will send what you were looking for.</p><div className="mt-9 flex flex-wrap gap-4"><button type="button" onClick={reset} className="slab slab-dark">Try again</button><a href={whatsappLink("Hello Soffit, a page on your site did not load for me.")} target="_blank" rel="noopener noreferrer" className="slab slab-line">Message us</a></div></div></section>;
}
