import type { Metadata } from "next";
import { Suspense } from "react";
import Explorer from "@/components/projects/Explorer";
import Sectors from "@/components/projects/Sectors";
import { getDevelopments } from "@/lib/data/repository";
export const metadata: Metadata = { title: "Developments", description: "Residential and commercial buildings in Dubai, Marbella, Lisbon and Athens. Turn each model, see which floors are open and how far construction has come." };
export default async function Page() {
  const list = await getDevelopments();
  return <><Suspense fallback={<div className="h-screen bg-dusk-900" />}><Explorer list={list} /></Suspense><Sectors list={list} /></>;
}
