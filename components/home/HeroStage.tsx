"use client";

import Fog from "@/components/three/villa/Fog";
import VillaCanvas from "@/components/three/villa/VillaCanvas";

export default function HeroStage({ active, low, onReady }: { active: boolean; low: boolean; onReady: () => void }) {
  return (<><VillaCanvas active={active} low={low} onReady={onReady} /><Fog active={active} /></>);
}
