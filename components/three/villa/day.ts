import * as THREE from "three";

export { villa } from "./state";

type Key = {
  t: number; top: string; mid: string; low: string; sun: string; sunI: number;
  hemiSky: string; hemiGround: string; hemiI: number; env: number; lamps: number;
  cloudLit: string; cloudShade: string; cloud: number; fog: string; exposure: number; stars: number;
};

const KEYS: Key[] = [
  { t: 12, top: "#2f74bd", mid: "#7db2de", low: "#d3e4ee", sun: "#fff4e2", sunI: 4.8, hemiSky: "#bcd9f2", hemiGround: "#8b8672", hemiI: 0.7, env: 0.75, lamps: 0.0, cloudLit: "#ffffff", cloudShade: "#b9cbdb", cloud: 0.55, fog: "#c3d7e4", exposure: 1.12, stars: 0 },
  { t: 16, top: "#2c6bb0", mid: "#86b2d6", low: "#ecdfca", sun: "#ffe6bd", sunI: 3.9, hemiSky: "#b9d2ea", hemiGround: "#8c806a", hemiI: 0.6, env: 0.7, lamps: 0.0, cloudLit: "#fff5e6", cloudShade: "#aebed0", cloud: 0.6, fog: "#cfd6d8", exposure: 1.08, stars: 0 },
  { t: 18, top: "#2a5790", mid: "#93a4ba", low: "#f8c184", sun: "#ffb469", sunI: 3.6, hemiSky: "#a5b7d2", hemiGround: "#7a6450", hemiI: 0.5, env: 0.65, lamps: 0.3, cloudLit: "#ffd2a0", cloudShade: "#8c93ab", cloud: 0.75, fog: "#c5b3a6", exposure: 1.02, stars: 0 },
  { t: 19, top: "#1f4371", mid: "#7486a8", low: "#f49a70", sun: "#ff8648", sunI: 1.5, hemiSky: "#8193bb", hemiGround: "#584c52", hemiI: 0.55, env: 0.75, lamps: 0.8, cloudLit: "#ff9f87", cloudShade: "#596484", cloud: 0.9, fog: "#8d8694", exposure: 1.05, stars: 0.05 },
  { t: 19.6, top: "#16335a", mid: "#4c6a96", low: "#e6a08c", sun: "#ff8a66", sunI: 0.28, hemiSky: "#6f8bbd", hemiGround: "#333a4c", hemiI: 0.7, env: 0.95, lamps: 1, cloudLit: "#f7a497", cloudShade: "#3c5078", cloud: 0.95, fog: "#5b6984", exposure: 1.12, stars: 0.04 },
  { t: 20.4, top: "#0d2244", mid: "#28456f", low: "#6c7594", sun: "#6f86b8", sunI: 0.12, hemiSky: "#4a659a", hemiGround: "#1d2536", hemiI: 0.6, env: 0.9, lamps: 1, cloudLit: "#7d7f9c", cloudShade: "#243758", cloud: 0.7, fog: "#2f4362", exposure: 1.15, stars: 0.6 },
  { t: 22, top: "#060e1f", mid: "#0e1c36", low: "#1f3150", sun: "#8fa8da", sunI: 0.22, hemiSky: "#2c426e", hemiGround: "#0e1420", hemiI: 0.5, env: 0.8, lamps: 1, cloudLit: "#2c3a58", cloudShade: "#101d36", cloud: 0.5, fog: "#13213a", exposure: 1.15, stars: 1 },
];

const C = (h: string) => new THREE.Color(h);
const PARSED = KEYS.map((k) => ({
  ...k, top: C(k.top), mid: C(k.mid), low: C(k.low), sun: C(k.sun), hemiSky: C(k.hemiSky),
  hemiGround: C(k.hemiGround), cloudLit: C(k.cloudLit), cloudShade: C(k.cloudShade), fog: C(k.fog),
}));

export const day = {
  top: C("#000"), mid: C("#000"), low: C("#000"), sun: C("#000"), hemiSky: C("#000"), hemiGround: C("#000"),
  cloudLit: C("#000"), cloudShade: C("#000"), fog: C("#000"),
  sunI: 0, hemiI: 0, env: 1, lamps: 0, cloud: 0, exposure: 1, stars: 0,
  sunDir: new THREE.Vector3(0, 1, 0),
};

const COLORS = ["top", "mid", "low", "sun", "hemiSky", "hemiGround", "cloudLit", "cloudShade", "fog"] as const;
const NUMS = ["sunI", "hemiI", "env", "lamps", "cloud", "exposure", "stars"] as const;

/** Writes the interpolated sky, light and lamp values for hour `t` into the shared `day` object. */
export function sampleDay(t: number) {
  const x = THREE.MathUtils.clamp(t, 12, 22);
  let i = 0;
  while (i < PARSED.length - 2 && x > PARSED[i + 1].t) i++;
  const a = PARSED[i], b = PARSED[i + 1];
  const k = THREE.MathUtils.smoothstep(x, a.t, b.t) * 0.5 + THREE.MathUtils.clamp((x - a.t) / (b.t - a.t), 0, 1) * 0.5;
  for (const c of COLORS) day[c].lerpColors(a[c], b[c], k);
  for (const n of NUMS) day[n] = THREE.MathUtils.lerp(a[n], b[n], k);
  // The sun travels from high south to low west (screen left); after sunset it stands in for the moon.
  const h = THREE.MathUtils.clamp((x - 12) / 7.4, 0, 1);
  const elev = THREE.MathUtils.lerp(0.86, 0.06, h);
  const az = THREE.MathUtils.lerp(-0.15, -1.0, h);
  if (x > 20) day.sunDir.set(0.45, 0.75, 0.5).normalize();
  else day.sunDir.set(Math.sin(az) * Math.cos(elev), Math.sin(elev), Math.cos(az) * Math.cos(elev));
  return day;
}
