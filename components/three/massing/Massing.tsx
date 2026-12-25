"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import type { Massing as Kind } from "@/lib/types";

export interface ModelSpec { slug: string; massing: Kind; floors: number; bands: number; progress: number }
interface Plate { shape: THREE.Shape; x: number; z: number; y: number; band: number; rot?: number }

const poly = (p: [number, number][]) => new THREE.Shape(p.map(([x, y]) => new THREE.Vector2(x, y)));
const rect = (w: number, d: number, cx = 0, cy = 0) => poly([[cx - w / 2, cy - d / 2], [cx + w / 2, cy - d / 2], [cx + w / 2, cy + d / 2], [cx - w / 2, cy + d / 2]]);
const inset = (s: THREE.Shape, k: number) => {
  const c = new THREE.Box2().setFromPoints(s.getPoints()).getCenter(new THREE.Vector2());
  const out = new THREE.Shape(s.getPoints(24).map((p) => p.clone().sub(c).multiplyScalar(k).add(c)));
  out.holes = s.holes.map((h) => new THREE.Path(h.getPoints(24).map((p) => p.clone().multiplyScalar(2 - k)))); return out;
};

/** Each building is a stack of floor plates; the massing decides the outline and offset of each one. */
function plates(kind: Kind, floors: number, bands: number): { list: Plate[]; h: number; size: number; tall: number } {
  const list: Plate[] = [], h = kind === "terrace" || kind === "court" ? 0.56 : kind === "shift" ? 0.34 : 0.4;
  for (let i = 0; i < floors; i++) {
    const band = Math.min(bands - 1, Math.floor((i / floors) * bands)), y = i * h;
    if (kind === "shift") { const g = Math.floor(i / 4), o = [0, -0.95, 0.35, -0.6, 0.85, -0.25, 0.7, -0.8, 0.2][g % 9]; list.push({ shape: rect(3.9, 3.5), x: o, z: [0, 0.35, -0.3, 0.45, 0.1, -0.35, 0.3, 0, 0.2][g % 9], y, band }); }
    if (kind === "terrace") list.push({ shape: rect(11.4 - i * 0.62, 5.2 - i * 0.42), x: Math.sin(i * 1.7) * 0.5, z: -i * 0.62 + 1.5, y, band });
    if (kind === "court") {
      const low = i > 2, s = low ? poly([[-3.9, -3.6], [3.9, -3.6], [3.9, 3.6], [1.1, 3.6], [1.1, 1.7], [2.1, 1.7], [2.1, -1.8], [-2.1, -1.8], [-2.1, 0.6], [-3.9, 0.6]]) : rect(7.8, 7.2);
      if (!low) s.holes.push(new THREE.Path([[-2.1, -1.8], [-2.1, 1.7], [2.1, 1.7], [2.1, -1.8]].map(([x, y2]) => new THREE.Vector2(x, y2))));
      list.push({ shape: s, x: 0, z: 0, y, band });
    }
    if (kind === "curve") {
      const s = new THREE.Shape(), a0 = 0.42, a1 = Math.PI - 0.42 - i * 0.012, R = 7, r = 4.7;
      s.absarc(0, -5.6, R, a0, a1, false); s.absarc(0, -5.6, r, a1, a0, true); s.closePath();
      list.push({ shape: s, x: 0, z: 0, y, band });
    }
    if (kind === "wedge") { const k = i * 0.045; list.push({ shape: poly([[-4.6 + k, -2.1], [4.9 + k * 0.6, -0.25], [4.9 + k * 0.6, 0.3], [-4.6 + k, 2.3]]), x: 0, z: 0, y, band }); }
  }
  return { list, h, tall: floors * h, size: Math.max(floors * h * 1.12, { shift: 8, terrace: 11, court: 10.5, curve: 12, wedge: 10.5 }[kind]) };
}

function windowTexture() {
  const c = document.createElement("canvas"); c.width = 512; c.height = 32;
  const g = c.getContext("2d")!; g.fillStyle = "#000"; g.fillRect(0, 0, 512, 32);
  let s = 11; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 32; i++) { const v = r(); g.fillStyle = v > 0.66 ? `rgb(${120 + v * 125},${66 + v * 92},${22 + v * 58})` : v > 0.5 ? "#4a3018" : "#05080c"; g.fillRect(i * 16 + 1, 2, 14, 28); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(0.36, 1.6); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function Building({ spec, band, onBand }: { spec: ModelSpec; band: number | null; onBand?: (b: number) => void }) {
  const invalidate = useThree((s) => s.invalidate);
  const { list, h } = useMemo(() => plates(spec.massing, spec.floors, spec.bands), [spec]);
  const built = Math.ceil((spec.floors * Math.min(100, spec.progress + 30)) / 100);
  const win = useMemo(windowTexture, []);
  const mats = useMemo(() => ({
    slab: new THREE.MeshStandardMaterial({ color: "#e9e4da", roughness: 0.72 }),
    slabOn: new THREE.MeshStandardMaterial({ color: "#ffd9a6", roughness: 0.6, emissive: "#ff9f43", emissiveIntensity: 0.55 }),
    glass: new THREE.MeshStandardMaterial({ color: "#26384b", roughness: 0.12, metalness: 0.35, emissive: "#fff", emissiveMap: win, emissiveIntensity: 1.05 }),
    glassOn: new THREE.MeshStandardMaterial({ color: "#ffbf73", roughness: 0.2, emissive: "#ffab4d", emissiveIntensity: 2.4 }),
    ghost: new THREE.MeshStandardMaterial({ color: "#a9bccd", roughness: 0.5, transparent: true, opacity: 0.16, depthWrite: false }),
  }), [win]);
  const geos = useMemo(() => {
    const cache = new Map<string, { slab: THREE.BufferGeometry; glass: THREE.BufferGeometry }>();
    return list.map((p) => {
      const key = p.shape.getPoints(4).map((v) => v.x.toFixed(2) + v.y.toFixed(2)).join() + p.shape.holes.length;
      if (!cache.has(key)) {
        const mk = (s: THREE.Shape, d: number) => new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 32 }).rotateX(-Math.PI / 2);
        cache.set(key, { slab: mk(p.shape, h * 0.24), glass: mk(inset(p.shape, spec.massing === "court" ? 0.965 : 0.93), h * 0.78) });
      }
      return cache.get(key)!;
    });
  }, [list, h, spec.massing]);
  useEffect(() => () => { new Set(geos).forEach((g) => { g.slab.dispose(); g.glass.dispose(); }); Object.values(mats).forEach((m) => m.dispose()); win.dispose(); }, [geos, mats, win]);

  const groups = useRef<(THREE.Group | null)[]>([]), t = useRef(0);
  useEffect(() => { t.current = 0; }, [spec]);
  useFrame((_, dt) => {
    t.current += Math.min(dt, 0.05);
    let moving = t.current < 2;
    groups.current.forEach((g, i) => {
      const p = list[i]; if (!g || !p) return;
      const k = THREE.MathUtils.clamp((t.current - i * (0.9 / list.length)) / 0.8, 0, 1), e = 1 - Math.pow(1 - k, 4);
      const out = band === p.band ? 0.42 : 0, dx = p.x + out - g.position.x;
      g.position.y = p.y + (1 - e) * 2.4; g.scale.setScalar(Math.max(0.001, e));
      g.position.x += dx * 0.14; if (Math.abs(dx) > 0.002) moving = true;
    });
    if (moving) invalidate();
  });
  useEffect(() => invalidate(), [band, invalidate]);

  return (
    <group>
      {list.map((p, i) => {
        const on = band === p.band, ghost = i >= built;
        return (
          <group key={i} ref={(g) => { groups.current[i] = g; }} position={[p.x, p.y, p.z]} scale={0.001}
            onClick={onBand && ((e) => { e.stopPropagation(); if (e.delta < 6) onBand(p.band); })}
            onPointerOver={onBand && ((e) => { e.stopPropagation(); document.body.style.cursor = "pointer"; })} onPointerOut={onBand && (() => { document.body.style.cursor = ""; })}>
            <mesh geometry={geos[i].glass} position-y={h * 0.23} material={ghost && !on ? mats.ghost : on ? mats.glassOn : mats.glass} castShadow={!ghost} />
            <mesh geometry={geos[i].slab} material={ghost && !on ? mats.ghost : on ? mats.slabOn : mats.slab} castShadow={!ghost} receiveShadow />
          </group>
        );
      })}
    </group>
  );
}

/** Grey neighbours and card trees, as on an architect's site model. */
function Site({ size }: { size: number }) {
  const { boxes, trees } = useMemo(() => {
    let s = 5; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const boxes: number[][] = [], trees: number[][] = [];
    for (let i = 0; i < 40; i++) { const a = r() * 6.28, d = 8.6 + r() * 4.6; boxes.push([Math.cos(a) * d, Math.sin(a) * d, 0.8 + r() * 1.5, 0.8 + r() * 1.5, 0.3 + r() * 1.5]); }
    for (let i = 0; i < 60; i++) { const a = r() * 6.28, d = 6.6 + r() * 7; trees.push([Math.cos(a) * d, Math.sin(a) * d, 0.16 + r() * 0.2]); }
    return { boxes, trees };
  }, []);
  return (
    <group position-y={-0.02}>
      <mesh receiveShadow position-y={-0.125}><cylinderGeometry args={[14.6, 14.6, 0.25, 96]} /><meshStandardMaterial color="#8f9aa6" roughness={0.9} /></mesh>
      <mesh receiveShadow position-y={0.02}><cylinderGeometry args={[Math.max(6, size * 0.45), Math.max(6, size * 0.45), 0.05, 64]} /><meshStandardMaterial color="#a9b1b8" roughness={0.9} /></mesh>
      {boxes.map(([x, z, w, d, h], i) => <mesh key={i} position={[x, h / 2, z]} rotation-y={Math.round(x) * 0.12} castShadow receiveShadow><boxGeometry args={[w, h, d]} /><meshStandardMaterial color="#8391a0" roughness={0.95} /></mesh>)}
      {trees.map(([x, z, r], i) => <mesh key={i} position={[x, r * 1.5, z]} castShadow><icosahedronGeometry args={[r, 1]} /><meshStandardMaterial color="#5f7468" roughness={1} flatShading /></mesh>)}
    </group>
  );
}

function Rig({ size, tall, spin, drag }: { size: number; tall: number; spin: boolean; drag: React.RefObject<{ a: number; v: number; down: boolean }> }) {
  const { camera, scene, gl, invalidate, size: vp } = useThree();
  useEffect(() => {
    const p = new THREE.PMREMGenerator(gl), rt = p.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = rt.texture; scene.environmentIntensity = 0.32; invalidate();
    return () => { rt.dispose(); p.dispose(); scene.environment = null; };
  }, [gl, scene, invalidate]);
  const cur = useRef(size), eye = useRef(tall);
  useFrame((_, dt) => {
    const d = drag.current;
    if (!d.down) { d.a += d.v; d.v *= 0.93; if (spin) d.a += Math.min(dt, 0.05) * 0.09; }
    cur.current += (size - cur.current) * 0.06; eye.current += (tall - eye.current) * 0.06;
    const s = cur.current, narrow = vp.width / vp.height < 0.9 ? 1.22 : 1, R = (s * 1.45 + 6.5) * narrow;
    camera.position.set(Math.sin(d.a) * R, s * 0.62 + 2.6, Math.cos(d.a) * R);
    camera.lookAt(0, eye.current * 0.45 - 0.3, 0);
    if (spin || Math.abs(d.v) > 0.0004 || Math.abs(size - cur.current) > 0.02) invalidate();
  });
  return null;
}

export default function MassingCanvas({ spec, band, onBand, active, spin = true, label }: { spec: ModelSpec; band: number | null; onBand?: (b: number) => void; active: boolean; spin?: boolean; label: string }) {
  const drag = useRef({ a: 0.55, v: 0, down: false }), last = useRef(0), box = useRef<HTMLDivElement>(null);
  const [touched, setTouched] = useState(false);
  const { size, tall } = useMemo(() => plates(spec.massing, spec.floors, spec.bands), [spec]);
  return (
    <div ref={box} role="group" tabIndex={0} aria-label={`${label}. Drag, or use the left and right arrow keys, to turn the model.`} className="relative h-full w-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
      onKeyDown={(e) => { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); setTouched(true); drag.current.v += e.key === "ArrowLeft" ? -0.035 : 0.035; } }}
      onPointerDown={(e) => { drag.current.down = true; last.current = e.clientX; }}
      onPointerMove={(e) => { if (!drag.current.down) return; const dx = e.clientX - last.current; if (Math.abs(dx) > 1) setTouched(true); last.current = e.clientX; drag.current.a -= dx * 0.007; drag.current.v = -dx * 0.004; }}
      onPointerUp={() => { drag.current.down = false; }} onPointerLeave={() => { drag.current.down = false; }} onPointerCancel={() => { drag.current.down = false; }}>
      <Canvas shadows="percentage" dpr={[1, 1.75]} frameloop={active ? "always" : "never"} camera={{ fov: 32, near: 0.5, far: 140, position: [10, 8, 18] }} gl={{ antialias: true, alpha: true }}>
        <hemisphereLight args={["#7f9cc4", "#2a2f3a", 0.55]} />
        <directionalLight position={[-12, 9, 9]} intensity={2.6} color="#ffb27a" castShadow shadow-mapSize={[2048, 2048]} shadow-normalBias={0.04} shadow-camera-left={-16} shadow-camera-right={16} shadow-camera-top={18} shadow-camera-bottom={-14} />
        <directionalLight position={[10, 12, -8]} intensity={0.9} color="#7fa6dc" />
        <Site size={size} />
        <Building key={spec.slug} spec={spec} band={band} onBand={onBand} />
        <Rig size={size} tall={tall} spin={spin && !touched} drag={drag} />
      </Canvas>
    </div>
  );
}
