import Developments from "@/components/home/Developments";
import Featured from "@/components/home/Featured";
import Hero from "@/components/home/Hero";
import Invest from "@/components/home/Invest";
import Places from "@/components/home/Places";
import Statement from "@/components/home/Statement";
import Voices from "@/components/home/Voices";
import Why from "@/components/home/Why";
import Years from "@/components/home/Years";
import { getDevelopments, getFeatured, getProperties } from "@/lib/data/repository";

export default async function Home() {
  const [all, featured, devs] = await Promise.all([getProperties(), getFeatured(), getDevelopments()]);
  const counts = all.reduce<Record<string, number>>((m, p) => ({ ...m, [p.city]: (m[p.city] ?? 0) + 1 }), {});
  return (<><Hero /><Statement /><Featured homes={featured} /><Developments list={devs} /><Places counts={counts} /><Why /><Years /><Voices /><Invest /><div className="bg-dusk-950 pt-[clamp(4rem,8vw,8rem)]" /></>);
}
