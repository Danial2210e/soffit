"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer, N8AO, SMAA, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import { Reflector } from "three/addons/objects/Reflector.js";
import { POOL, buildHills, buildLawn, buildPlanting, buildTownLights, buildVilla, type MatKey } from "./build";
import { day, sampleDay, villa } from "./day";
import { fallFrag, skyFrag, skyVert, waterFrag, waterVert } from "./shaders";
import { makeTextures } from "./textures";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/** Camera stations: approach, under the soffit, inside looking back out. */
const PATH = new THREE.CatmullRomCurve3(
  [V(-15.5, 2.7, 31), V(-14.6, 1.9, 21), V(-11.4, 1.35, 11), V(-8.2, 1.45, 6.2), V(-5.6, 1.6, 2.2), V(-1.6, 1.66, -2.2), V(0.6, 1.62, -5.4)],
  false, "centripetal",
);
const LOOK = new THREE.CatmullRomCurve3(
  [V(-0.4, 5.0, 0), V(-1.0, 4.4, 0), V(-4.2, 3.9, 0), V(-5.0, 3.2, -2), V(-6.4, 1.9, -5), V(-9.5, 1.5, -1), V(-8.0, 1.5, 6)],
  false, "centripetal",
);

function useVillaMaterials() {
  return useMemo(() => {
    const t = makeTextures();
    const std = (p: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial(p);
    const lampC = new THREE.Color("#ffb869");
    const m: Record<MatKey, THREE.MeshStandardMaterial> = {
      concrete: std({ map: t.concrete, roughness: 0.82, color: "#f3efe8" }),
      stone: std({ map: t.stone, roughness: 0.92, bumpMap: t.stone, bumpScale: 1.6 }),
      paving: std({ map: t.paving, roughness: 0.5, color: "#e4ded4" }),
      soffit: std({ map: t.soffit, roughness: 0.55, emissive: lampC, emissiveMap: t.soffit, emissiveIntensity: 0 }),
      panel: std({ map: t.panel, roughness: 0.55, color: "#c2b3a4" }),
      floor: std({ map: t.floor, roughness: 0.38 }),
      frame: std({ color: "#23211f", roughness: 0.42, metalness: 0.75 }),
      glass: std({ color: "#9fb4c0", roughness: 0.03, metalness: 0.1, transparent: true, opacity: 0.16, envMapIntensity: 2.4, depthWrite: false }),
      plaster: std({ color: "#ded4c4", roughness: 0.9 }),
      fabric: std({ color: "#cfc4b2", roughness: 0.95 }),
      dark: std({ color: "#3a332d", roughness: 0.7 }),
      brass: std({ color: "#a37a45", roughness: 0.34, metalness: 0.9 }),
      lamp: std({ color: "#fff1dc", emissive: "#ffc27a", emissiveIntensity: 0 }),
      strip: std({ color: "#fff1dc", emissive: "#ffb765", emissiveIntensity: 0 }),
      led: std({ color: "#d8c8b0", emissive: "#ffae5c", emissiveIntensity: 0 }),
      shelf: std({ color: "#8a6440", roughness: 0.6, emissive: "#ff9d47", emissiveIntensity: 0 }),
      curtain: std({ color: "#e9dfcf", roughness: 1, side: THREE.DoubleSide, transparent: true, opacity: 0.82 }),
      lawn: std({ map: t.lawn, roughness: 1, color: "#aab391" }),
      tile: std({ color: "#3e8a93", roughness: 0.3 }),
    };
    const sway = { value: 0 };
    const windy = (mat: THREE.Material, amt: number) => {
      mat.onBeforeCompile = (s) => {
        s.uniforms.uSway = sway;
        s.vertexShader = "uniform float uSway;\n" + s.vertexShader.replace("#include <begin_vertex>",
          `#include <begin_vertex>\n float k=sin(uSway*1.1+position.x*.7+position.z*.5)+.5*sin(uSway*2.3+position.x*2.1); transformed.x+=k*${amt.toFixed(3)}; transformed.y+=k*${(amt * 0.4).toFixed(3)};`);
      };
      return mat;
    };
    const plants = {
      leaves: windy(new THREE.MeshStandardMaterial({ map: t.leaf, alphaTest: 0.42, side: THREE.DoubleSide, vertexColors: true, roughness: 0.85, envMapIntensity: 0.55 }), 0.018),
      fronds: windy(new THREE.MeshStandardMaterial({ map: t.frond, alphaTest: 0.3, side: THREE.DoubleSide, roughness: 0.7, envMapIntensity: 0.6, color: "#c3cba6" }), 0.03),
      trunks: std({ color: "#5b4b3c", roughness: 1 }),
      grass: new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 1, envMapIntensity: 0.5 }),
    };
    const washMat = new THREE.MeshBasicMaterial({ map: t.wash, color: "#ff9e4a", transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    return { t, m, plants, sway, washMat };
  }, []);
}

const skyUniforms = () => ({
  uTop: { value: day.top }, uMid: { value: day.mid }, uLow: { value: day.low }, uSun: { value: day.sun }, uLit: { value: day.cloudLit },
  uShade: { value: day.cloudShade }, uSunDir: { value: day.sunDir }, uCloud: { value: 0 }, uStars: { value: 0 }, uTime: { value: 0 }, uSunI: { value: 0 }, uSoft: { value: 1 },
});

/** Warm interior and terrace lights: [x, y, z, candela, range] */
const LAMPS: [number, number, number, number, number][] = [
  [-5.0, 1.75, -2.4, 15, 12], [0.2, 1.7, -4.4, 13, 11], [-3.2, 5.4, -3.6, 17, 11], [9.6, 1.6, -4.6, 19, 13], [10.6, 5.0, -5, 14, 11],
  [-8.5, 1.3, 3.7, 11, 11], [-1.5, 1.3, 3.8, 10, 11], [9.5, 1.3, 1.2, 11, 11],
];

export default function VillaScene({ low = false, onReady, onWarm, still = false }: { low?: boolean; onReady?: () => void; onWarm?: () => void; still?: boolean }) {
  const { gl, scene, camera, size } = useThree();
  const { m, plants, sway, washMat } = useVillaMaterials();
  const parts = useMemo(() => buildVilla(), []);
  const green = useMemo(() => buildPlanting(low), [low]);
  const lawn = useMemo(() => buildLawn(), []);
  const hills = useMemo(() => buildHills(), []);
  const town = useMemo(() => buildTownLights(), []);

  const sky = useMemo(() => new THREE.ShaderMaterial({ vertexShader: skyVert, fragmentShader: skyFrag, uniforms: skyUniforms(), side: THREE.BackSide, depthWrite: false }), []);
  const hillMats = useMemo(() => [0, 1, 2].map(() => new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, fog: false })), []);
  const townMat = useMemo(() => new THREE.PointsMaterial({ size: 1.8, sizeAttenuation: false, color: "#ffc98a", transparent: true, opacity: 0, fog: false, depthWrite: false }), []);
  const fall = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: "varying vec2 vUv2; void main(){vUv2=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: fallFrag, transparent: true, depthWrite: false, uniforms: { uTime: { value: 0 }, uLamps: { value: 0 }, uDay: { value: 0 } },
  }), []);

  const water = useMemo(() => {
    const g = new THREE.PlaneGeometry(POOL.x1 - POOL.x0, POOL.z1 - POOL.z0 + 0.3);
    const r = new Reflector(g, {
      textureWidth: low ? 512 : 1024, textureHeight: low ? 288 : 576, multisample: low ? 0 : 4, clipBias: 0.002,
      shader: {
        name: "Pool", vertexShader: waterVert, fragmentShader: waterFrag,
        uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, uTime: { value: 0 }, uLamps: { value: 0 }, uDay: { value: 0 }, uSkyC: { value: new THREE.Color() }, uSunC: { value: new THREE.Color() }, uSunDir: { value: V(0, 1, 0) } },
      },
    });
    r.rotation.x = -Math.PI / 2;
    r.position.set((POOL.x0 + POOL.x1) / 2, POOL.y, (POOL.z0 + POOL.z1) / 2 + 0.15);
    return r;
  }, [low]);

  const sun = useRef<THREE.DirectionalLight>(null!);
  const hemi = useRef<THREE.HemisphereLight>(null!);
  const lampRefs = useRef<(THREE.PointLight | null)[]>([]);

  // The sky doubles as the image-based light: re-baked only when the hour moves.
  const env = useMemo(() => {
    const s = new THREE.Scene();
    const mat = sky.clone(); mat.uniforms = { ...skyUniforms(), uSoft: { value: 0 } };
    s.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 20), mat));
    return { s, mat, pmrem: new THREE.PMREMGenerator(gl), rt: null as THREE.WebGLRenderTarget | null, at: -99 };
  }, [gl, sky]);

  useEffect(() => {
    gl.shadowMap.autoUpdate = false;
    scene.fog = new THREE.FogExp2("#000", 0.0062);
    return () => { env.rt?.dispose(); env.pmrem.dispose(); scene.environment = null; };
  }, [gl, scene, env]);

  // Build every shader off the main thread first. Two variants: into a texture (pool mirror, effects) and onto the canvas.
  useEffect(() => {
    let off = false;
    const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType });
    const build = (rt: THREE.WebGLRenderTarget | null) => {
      gl.setRenderTarget(rt); const done = gl.compileAsync(scene, camera); gl.setRenderTarget(null); return done;
    };
    const warm = async () => {
      if (!scene.environment) {
        const tm = gl.toneMapping; gl.toneMapping = THREE.NoToneMapping;
        env.rt = env.pmrem.fromScene(env.s, 0.03, 0.1, 100); gl.toneMapping = tm;
        scene.environment = env.rt.texture;
      }
      await build(target); if (low && !off) await build(null);
    };
    const limit = new Promise((r) => setTimeout(r, 8000)); // never leave the still up for good
    Promise.race([warm(), limit]).catch(() => {}).then(() => { if (!off) onWarm?.(); });
    return () => { off = true; target.dispose(); };
  }, [gl, scene, camera, env, low, onWarm]);

  const cam = useMemo(() => ({ p: V(0, 0, 0), l: V(0, 0, 0), px: 0, py: 0, frames: 0 }), []);

  useFrame((state, rawDt) => {
    const dt = Math.min(rawDt, 0.05), T = state.clock.elapsedTime;
    villa.time = still ? villa.target : villa.time + (villa.target - villa.time) * (1 - Math.exp(-dt * 1.25));
    const d = sampleDay(villa.time);

    /* Sky and image-based light */
    for (const mat of [sky, env.mat]) { const u = mat.uniforms; u.uCloud.value = d.cloud; u.uStars.value = d.stars; u.uTime.value = T; u.uSunI.value = d.sunI; }
    env.mat.uniforms.uStars.value = 0;
    if (Math.abs(env.at - villa.time) > (low ? 0.16 : 0.035)) {
      const tm = gl.toneMapping; gl.toneMapping = THREE.NoToneMapping;
      const rt = env.pmrem.fromScene(env.s, 0.03, 0.1, 100);
      gl.toneMapping = tm;
      scene.environment = rt.texture; env.rt?.dispose(); env.rt = rt; env.at = villa.time;
      gl.shadowMap.needsUpdate = true;
    }
    scene.environmentIntensity = d.env;
    (scene.fog as THREE.FogExp2 | null)?.color.copy(d.fog);
    gl.toneMappingExposure = d.exposure;

    sun.current.color.copy(d.sun); sun.current.intensity = d.sunI;
    sun.current.position.copy(d.sunDir).multiplyScalar(48);
    hemi.current.color.copy(d.hemiSky); hemi.current.groundColor.copy(d.hemiGround); hemi.current.intensity = d.hemiI;

    /* Lamps come on one after another rather than all at once */
    const L = d.lamps, on = (i: number) => THREE.MathUtils.smoothstep(L * 1.5 - i * 0.06, 0, 1);
    lampRefs.current.forEach((l, i) => { if (l) l.intensity = LAMPS[i][3] * on(i); });
    m.lamp.emissiveIntensity = 5.5 * on(0); m.led.emissiveIntensity = 7 * on(6); m.shelf.emissiveIntensity = 1.5 * on(3);
    m.soffit.emissiveIntensity = 0.5 * on(5); m.soffit.color.setScalar(THREE.MathUtils.lerp(1, 0.75, L));
    washMat.opacity = 0.85 * on(7); townMat.opacity = 0.9 * THREE.MathUtils.smoothstep(villa.time, 18.8, 20);

    hillMats.forEach((h, i) => h.color.copy(d.fog).lerp(d.low, 0.12 + i * 0.26).multiplyScalar(0.5 + i * 0.2));

    const dayness = 1 - THREE.MathUtils.smoothstep(villa.time, 17.6, 19.3);
    const w = (water.material as THREE.ShaderMaterial).uniforms;
    w.uTime.value = T; w.uLamps.value = L; w.uDay.value = dayness; w.uSunDir.value.copy(d.sunDir); w.uSunC.value.copy(d.sun).multiplyScalar(Math.min(1, d.sunI));
    fall.uniforms.uTime.value = T; fall.uniforms.uLamps.value = L; fall.uniforms.uDay.value = dayness;
    sway.value = T;

    /* Camera: scroll path + pointer drift + the sink used when the hour changes */
    villa.smooth += (villa.progress - villa.smooth) * (still ? 1 : 1 - Math.exp(-dt * 5));
    const s = THREE.MathUtils.clamp(villa.smooth, 0, 1);
    PATH.getPoint(s, cam.p); LOOK.getPoint(s, cam.l);
    const pc = camera as THREE.PerspectiveCamera, aspect = size.width / size.height;
    const back = THREE.MathUtils.clamp((1.6 - aspect) / 1.1, 0, 1), wide = 1 - THREE.MathUtils.smoothstep(s, 0, 0.35);
    // Portrait screens frame the lit corner of the house rather than all of it
    cam.l.x += back * -4.6 * wide; cam.p.z += back * 1.5 * wide; cam.l.y += back * -0.9 * wide;
    const k = 1 - Math.exp(-dt * 2.6);
    cam.px += (state.pointer.x - cam.px) * k; cam.py += (state.pointer.y - cam.py) * k;
    const amp = still ? 0 : THREE.MathUtils.lerp(1, 0.25, s);
    camera.position.set(cam.p.x + cam.px * 1.1 * amp, cam.p.y + (cam.py * 0.35 + 0.1) * amp, cam.p.z);
    camera.lookAt(cam.l.x + cam.px * 0.25 * amp, cam.l.y + back * wide * 1.2, cam.l.z); // portrait: house sits lower, clear of the copy
    if (villa.sink) camera.rotateX(villa.sink * THREE.MathUtils.degToRad(pc.fov));
    const fov = THREE.MathUtils.lerp(35, 58, THREE.MathUtils.smoothstep(s, 0.15, 0.85)) + back * 15;
    if (Math.abs(pc.fov - fov) > 0.01) { pc.fov = fov; pc.updateProjectionMatrix(); }

    if (++cam.frames === 4) { gl.shadowMap.needsUpdate = true; onReady?.(); }
  });

  const cast = new Set<MatKey>(["concrete", "stone", "soffit", "panel", "frame", "fabric", "dark", "paving", "plaster"]);
  return (
    <>
      <mesh material={sky} frustumCulled={false} renderOrder={-10}><sphereGeometry args={[80, 48, 32]} /></mesh>
      <directionalLight ref={sun} castShadow shadow-mapSize={low ? [1024, 1024] : [3072, 3072]} shadow-normalBias={0.05} shadow-bias={-0.0002} shadow-radius={3}>
        <orthographicCamera attach="shadow-camera" args={[-30, 30, 24, -18, 1, 110]} />
      </directionalLight>
      <hemisphereLight ref={hemi} />
      {LAMPS.map(([x, y, z, , r], i) => (low && i % 2 ? null : <pointLight key={i} ref={(l) => { lampRefs.current[i] = l; }} position={[x, y, z]} distance={r} decay={1.6} color="#ffb067" intensity={0} />))}

      {Object.entries(parts).map(([k, g]) => (
        <mesh key={k} geometry={g} material={m[k as MatKey]} castShadow={cast.has(k as MatKey)} receiveShadow={k !== "glass"} renderOrder={k === "glass" ? 3 : 0} />
      ))}
      <mesh geometry={lawn} material={m.lawn} receiveShadow />
      <mesh geometry={green.grass} material={plants.grass} receiveShadow />
      <mesh geometry={green.trunks} material={plants.trunks} castShadow />
      <mesh geometry={green.leaves} material={plants.leaves} castShadow receiveShadow />
      <mesh geometry={green.fronds} material={plants.fronds} castShadow />
      {hills.map((g, i) => <mesh key={i} geometry={g} material={hillMats[i]} renderOrder={-5 - i} />)}
      <points geometry={town} material={townMat} />

      <primitive object={water} />
      <mesh material={fall} position={[(POOL.x0 + POOL.x1) / 2, -0.95, POOL.z1 + 0.36]}><planeGeometry args={[POOL.x1 - POOL.x0 + 0.2, 1.55]} /></mesh>

      {/* Uplights grazing the plinth, and the pier */}
      {[-11.6, -9.6, -2.4, 0.2, 2.4].map((x) => <mesh key={x} material={washMat} position={[x, -0.95, 7.03]}><planeGeometry args={[2.1, 1.75]} /></mesh>)}
      <mesh material={washMat} position={[-10.8, 1.0, 4.53]}><planeGeometry args={[1.3, 3.6]} /></mesh>

      {!low && (
        <EffectComposer multisampling={4} enableNormalPass={false}>
          <N8AO halfRes aoRadius={1.6} distanceFalloff={0.6} intensity={2.6} color="#0b1422" />
          <Bloom mipmapBlur intensity={0.75} luminanceThreshold={1} luminanceSmoothing={0.35} radius={0.72} />
          <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
          <Vignette offset={0.28} darkness={0.5} />
          <SMAA />
        </EffectComposer>
      )}
    </>
  );
}
