"use client";

import { useCallback, useState } from "react";
import { Canvas } from "@react-three/fiber";
import VillaScene from "./VillaScene";

export default function VillaCanvas({ active, low, onReady, still }: { active: boolean; low: boolean; onReady?: () => void; still?: boolean }) {
  // Nothing is drawn until the shaders are built, so opening the page never blocks a tap or a scroll.
  const [warm, setWarm] = useState(false), onWarm = useCallback(() => setWarm(true), []);
  return (
    <Canvas
      shadows="percentage"
      dpr={low ? [1, 1.5] : [1, 1.6]}
      frameloop={active && warm ? "always" : "never"}
      camera={{ position: [-15, 1, 21], fov: 33, near: 0.1, far: 260 }}
      gl={{ antialias: low, alpha: false, powerPreference: "high-performance", preserveDrawingBuffer: still }}
      eventSource={typeof document !== "undefined" ? document.body : undefined}
      eventPrefix="client"
      style={{ pointerEvents: "none" }}
    >
      <VillaScene low={low} onReady={onReady} onWarm={onWarm} still={still} />
    </Canvas>
  );
}
