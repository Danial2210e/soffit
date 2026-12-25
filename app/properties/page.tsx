import type { Metadata } from "next";
import { Suspense } from "react";
import Listing from "@/components/properties/Listing";
import ListingSkeleton from "@/components/properties/ListingSkeleton";
import { getProperties } from "@/lib/data/repository";

export const metadata: Metadata = { title: "Homes", description: "Villas, penthouses, apartments and estates to buy or rent in Dubai, Lisbon, Marbella, Athens and Uluwatu, each with its measured hours of evening light." };

export default async function Page() {
  return <Suspense fallback={<ListingSkeleton />}><Listing all={await getProperties()} /></Suspense>;
}
