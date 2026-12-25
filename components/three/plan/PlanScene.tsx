"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import type { Level, Plan, Room } from "@/lib/types";
import { bounds, walls } from "@/lib/walls";

const FLOOR: Record<Room["kind"], string> = { living: "#c08d5c", kitchen: "#cfc6b8", bed: "#b98a60", bath: "#c9cdd0", hall: "#d2cabd", terrace: "#a9b0b4", pool: "#1f8fa6", service: "#bcb8b0", study: "#9d7350" };
const H = 1.7;
type B = [number, number, number, number, number, number, string];

/** A few honest blocks per room so the scale reads at a glance: [x, y, z, w, h, d, colour]. */
function furniture(r: Room): B[] {
  const cx = r.x + r.w / 2, cz = r.y + r.h / 2, cloth = "#efe8dc", wood = "#6d4a31", stone = "#e4e1da";
  if (r.kind === "bed" && r.w > 2.4 && r.h > 2.2) { const d = Math.min(2.05, r.h - 0.5); return [[cx, 0.24, r.y + 0.25 + d / 2, 1.8, 0.42, d, cloth], [cx, 0.5, r.y + 0.2, 2.1, 0.95, 0.12, wood], [cx, 0.5, r.y + 0.55, 1.5, 0.16, 0.42, "#fff"]]; }
  if (r.kind === "living" && r.h > 4.6) return [[cx, 0.24, cz + 0.6, 2.9, 0.42, 0.95, cloth], [cx, 0.5, cz + 1.0, 2.9, 0.5, 0.2, cloth], [cx - 1.9, 0.24, cz - 0.6, 0.95, 0.42, 2.0, cloth], [cx + 0.2, 0.17, cz - 0.8, 1.3, 0.3, 0.8, wood]];
  if (r.kind === "living") return [[cx, 0.72, cz, Math.min(3.4, r.w - 1.6), 0.08, 1.05, wood], [cx, 0.36, cz, 0.6, 0.7, 0.4, wood], ...[-1.1, 0, 1.1].flatMap((o): B[] => [[cx + o, 0.24, cz - 0.95, 0.46, 0.46, 0.46, cloth], [cx + o, 0.24, cz + 0.95, 0.46, 0.46, 0.46, cloth]])];
  if (r.kind === "kitchen") return [[cx, 0.45, r.y + 0.4, r.w - 0.9, 0.9, 0.6, wood], [cx, 0.45, cz + 0.3, Math.min(2.8, r.w - 1.8), 0.9, 0.95, stone]];
  if (r.kind === "bath" && r.w > 2.4 && r.h > 1.7) return [[cx, 0.28, r.y + 0.6, 1.7, 0.54, 0.78, "#fff"]];
  if (r.kind === "study") return [[cx, 0.7, cz, 1.7, 0.07, 0.75, wood], [cx, 0.24, cz + 0.75, 0.5, 0.46, 0.5, cloth]];
  if (r.kind === "terrace" && r.w > 9) return [-0.3, -0.18, 0.18, 0.3].map((k): B => [cx + r.w * k, 0.2, cz, 0.7, 0.26, Math.min(1.8, r.h - 0.4), cloth]);
  return [];
}

function Floor({ level, pick, onPick }: { level: Level; pick: number | null; onPick: (i: number | null) => void }) {
  const segs = useMemo(() => walls(level), [level]);
  const m = useMemo(() => ({ wall: new THREE.MeshStandardMaterial({ color: "#f1eee8", roughness: 0.85 }), glass: new THREE.MeshStandardMaterial({ color: "#a8c6d4", roughness: 0.05, transparent: true, opacity: 0.34, depthWrite: false }) }), []);
  useEffect(() => () => { m.wall.dispose(); m.glass.dispose(); }, [m]);
  return (
    <group>
      {level.rooms.map((r, i) => {
        const pool = r.kind === "pool", on = pick === i;
        return (
          <group key={i}>
            <mesh receiveShadow position={[r.x + r.w / 2, pool ? -0.2 : 0.02, r.y + r.h / 2]} onPointerOver={(e) => { e.stopPropagation(); onPick(i); }} onClick={(e) => { e.stopPropagation(); onPick(i); }}>
              <boxGeometry args={[r.w - (pool ? 0.6 : 0.02), 0.06, r.h - (pool ? 0.6 : 0.02)]} />
              <meshStandardMaterial color={FLOOR[r.kind]} roughness={pool ? 0.08 : 0.75} emissive={pool ? "#0f6f86" : "#ff9a3c"} emissiveIntensity={pool ? (on ? 0.9 : 0.45) : on ? 0.55 : 0} />
            </mesh>
            {furniture(r).map(([x, y, z, w, h, d, c], k) => <mesh key={k} castShadow receiveShadow position={[x, y + 0.05, z]}><boxGeometry args={[w, h, d]} /><meshStandardMaterial color={c} roughness={0.85} /></mesh>)}
          </group>
        );
      })}
      {segs.map((s, i) => {
        const hz = s.y1 === s.y2, len = hz ? s.x2 - s.x1 : s.y2 - s.y1, t = s.kind === "glass" ? 0.06 : 0.2, L = len + (s.kind === "wall" ? 0.2 : -0.2);
        if (L <= 0) return null;
        return <mesh key={i} castShadow={s.kind === "wall"} receiveShadow position={[(s.x1 + s.x2) / 2, H / 2, (s.y1 + s.y2) / 2]} material={m[s.kind]}><boxGeometry args={hz ? [L, H, t] : [t, H, L]} /></mesh>;
      })}
    </group>
  );
}

function Rig({ size: plan, drag }: { size: { width: number; depth: number }; drag: React.RefObject<{ a: number; e: number; down: boolean }> }) {
  const { camera, gl, scene, size, invalidate } = useThree(), cur = useRef({ a: 1.4, e: 1.3 });
  useEffect(() => { const p = new THREE.PMREMGenerator(gl), rt = p.fromScene(new RoomEnvironment(), 0.04); scene.environment = rt.texture; scene.environmentIntensity = 0.4; invalidate(); return () => { rt.dispose(); p.dispose(); scene.environment = null; }; }, [gl, scene, invalidate]);
  useFrame(() => {
    const c = cur.current, d = drag.current; c.a += (d.a - c.a) * 0.09; c.e += (d.e - c.e) * 0.09;
    const asp = size.width / size.height, R = Math.max(plan.width / Math.min(asp, 1.7), plan.depth) * (asp < 1.15 ? 1.98 : 2.3);
    camera.position.set(Math.sin(c.a) * Math.cos(c.e) * R, Math.sin(c.e) * R, Math.cos(c.a) * Math.cos(c.e) * R); camera.lookAt(0, 0, 0.4);
    if (Math.abs(d.a - c.a) + Math.abs(d.e - c.e) > 0.001) invalidate();
  });
  return null;
}

export default function PlanScene({ plan, level, pick, onPick }: { plan: Plan; level: number; pick: number | null; onPick: (i: number | null) => void }) {
  const b = bounds(plan.levels[level]), drag = useRef({ a: 0.42, e: 0.86, down: false }), last = useRef([0, 0]), kick = useRef<() => void>(() => {});
  const turn = (da: number, de: number) => { drag.current.a += da; drag.current.e = THREE.MathUtils.clamp(drag.current.e + de, 0.35, 1.45); kick.current(); };
  return (
    <div role="group" tabIndex={0} aria-label="3D floor plan. Drag or use the arrow keys to turn it." className="h-full w-full cursor-grab touch-pan-y active:cursor-grabbing" onPointerLeave={() => { drag.current.down = false; onPick(null); }}
      onKeyDown={(e) => { const k = { ArrowLeft: [-0.2, 0], ArrowRight: [0.2, 0], ArrowUp: [0, 0.12], ArrowDown: [0, -0.12] }[e.key]; if (k) { e.preventDefault(); turn(k[0], k[1]); } }}
      onPointerDown={(e) => { drag.current.down = true; last.current = [e.clientX, e.clientY]; }} onPointerUp={() => { drag.current.down = false; }} onPointerCancel={() => { drag.current.down = false; }}
      onPointerMove={(e) => { if (!drag.current.down) return; turn((last.current[0] - e.clientX) * 0.007, e.pointerType === "mouse" ? (e.clientY - last.current[1]) * 0.005 : 0); last.current = [e.clientX, e.clientY]; }}>
      <Canvas shadows="percentage" dpr={[1, 1.75]} frameloop="demand" camera={{ fov: 30, near: 1, far: 200, position: [10, 30, 30] }} onCreated={(s) => { kick.current = s.invalidate; }} gl={{ alpha: true, antialias: true }}>
        <hemisphereLight args={["#cfe0f4", "#8a7c6c", 0.7]} />
        <directionalLight position={[-16, 15, 12]} intensity={3} color="#ffc58c" castShadow shadow-mapSize={[2048, 2048]} shadow-normalBias={0.05} shadow-camera-left={-20} shadow-camera-right={20} shadow-camera-top={20} shadow-camera-bottom={-20} />
        <group position={[-b.x - b.w / 2, 0, -b.y - b.d / 2]}>
          <mesh receiveShadow position={[b.x + b.w / 2, -0.42, b.y + b.d / 2]}><boxGeometry args={[b.w + 1.2, 0.3, b.d + 1.2]} /><meshStandardMaterial color="#c4cacd" roughness={0.95} /></mesh>
          <Floor key={level} level={plan.levels[level]} pick={pick} onPick={onPick} />
        </group>
        <Rig key={level} size={{ width: b.w, depth: b.d }} drag={drag} />
      </Canvas>
    </div>
  );
}
