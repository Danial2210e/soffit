"use client";

import { Canvas } from "@react-three/fiber";
import VillaScene from "./VillaScene";

export default function VillaCanvas({ active, low, onReady, still }: { active: boolean; low: boolean; onReady?: () => void; still?: boolean }) {
  return (
    <Canvas
      shadows="percentage"
      dpr={low ? [1, 1.5] : [1, 1.6]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [-15, 1, 21], fov: 33, near: 0.1, far: 260 }}
      gl={{ antialias: low, alpha: false, powerPreference: "high-performance", preserveDrawingBuffer: still }}
      eventSource={typeof document !== "undefined" ? document.body : undefined}
      eventPrefix="client"
      style={{ pointerEvents: "none" }}
    >
      <VillaScene low={low} onReady={onReady} still={still} />
    </Canvas>
  );
}
