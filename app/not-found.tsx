import Link from "next/link";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Page not found" };
export default function NotFound() {
  return <section className="overhang bg-stone-100"><div className="wrap flex min-h-[86svh] flex-col justify-center pt-24"><h1 className="h-xl max-w-[12ch]">Nobody is home at this address</h1><p className="lead mt-7 max-w-[32rem] text-ink-soft">The page may have moved, or the house may have sold. These doors are open.</p><div className="mt-9 flex flex-wrap gap-4"><Link href="/properties" className="slab slab-dark">See all homes</Link><Link href="/" className="slab slab-line">Go to the front page</Link></div></div></section>;
}
