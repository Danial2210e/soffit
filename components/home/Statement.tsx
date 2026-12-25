import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ReadIn } from "@/components/ui/Motion";

export default function Statement() {
  return (
    <section className="section bg-stone-100 !pt-[clamp(3rem,6vw,6rem)]">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <ReadIn className="text-[clamp(1.7rem,3.5vw,3.5rem)] font-normal leading-[1.16] tracking-[-0.035em] [font-stretch:112%] lg:col-span-10">
          Soffit sells, lets and looks after homes on five coasts. We visit every one of them twice, once at noon to check the building and once at dusk to check whether we would want to live there. Most do not pass the second visit.
        </ReadIn>
        <div className="lg:col-span-4 lg:col-start-9">
          <Link href="/about" className="link inline-flex items-center gap-2 font-medium">How we choose <ArrowRight size={17} /></Link>
        </div>
      </div>
    </section>
  );
}
