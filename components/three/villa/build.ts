import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { rng } from "./textures";

export type MatKey =
  | "concrete" | "stone" | "paving" | "soffit" | "panel" | "floor" | "frame" | "glass" | "plaster"
  | "fabric" | "dark" | "brass" | "lamp" | "strip" | "shelf" | "curtain" | "lawn" | "tile" | "led";

/** Collects geometry per material so the whole house renders in about twenty draw calls. */
class Builder {
  bins = new Map<MatKey, THREE.BufferGeometry[]>();
  add(mat: MatKey, g: THREE.BufferGeometry) {
    const n = g.index ? g.toNonIndexed() : g;
    for (const k of Object.keys(n.attributes)) if (!["position", "normal", "uv"].includes(k)) n.deleteAttribute(k);
    if (!this.bins.has(mat)) this.bins.set(mat, []);
    this.bins.get(mat)!.push(n);
  }
  /** Box given by min/max corners, with UVs in world metres so textures never stretch. */
  box(mat: MatKey, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, rot?: [number, number, number]) {
    const w = x1 - x0, h = y1 - y0, d = z1 - z0;
    const g = new THREE.BoxGeometry(w, h, d);
    if (rot) g.rotateX(rot[0]).rotateY(rot[1]).rotateZ(rot[2]);
    g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    this.add(mat, worldUV(g));
  }
  /** Extrudes an XY profile along Z. */
  prism(mat: MatKey, pts: [number, number][], z0: number, z1: number) {
    const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
    const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false });
    g.translate(0, 0, z0);
    this.add(mat, worldUV(g));
  }
  cyl(mat: MatKey, x: number, y0: number, y1: number, z: number, r0: number, r1 = r0, seg = 20) {
    const g = new THREE.CylinderGeometry(r1, r0, y1 - y0, seg);
    g.translate(x, (y0 + y1) / 2, z);
    this.add(mat, g);
  }
  ball(mat: MatKey, x: number, y: number, z: number, r: number, sy = 1) {
    const g = new THREE.SphereGeometry(r, 20, 14);
    g.scale(1, sy, 1).translate(x, y, z);
    this.add(mat, g);
  }
  /** Soft-cornered cushion. */
  cushion(mat: MatKey, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, r = 0.09) {
    const w = x1 - x0, d = z1 - z0, h = y1 - y0;
    const s = new THREE.Shape();
    const a = w / 2 - r, b = d / 2 - r;
    s.moveTo(-a, -b - r); s.lineTo(a, -b - r); s.quadraticCurveTo(a + r, -b - r, a + r, -b);
    s.lineTo(a + r, b); s.quadraticCurveTo(a + r, b + r, a, b + r); s.lineTo(-a, b + r);
    s.quadraticCurveTo(-a - r, b + r, -a - r, b); s.lineTo(-a - r, -b); s.quadraticCurveTo(-a - r, -b - r, -a, -b - r);
    const bev = Math.min(0.045, h / 3);
    const g = new THREE.ExtrudeGeometry(s, { depth: h - bev * 2, bevelSize: bev, bevelThickness: bev, bevelSegments: 3, curveSegments: 5 });
    g.rotateX(-Math.PI / 2).translate((x0 + x1) / 2, y0 + bev, (z0 + z1) / 2);
    this.add(mat, g);
  }
  merge() {
    const out: Partial<Record<MatKey, THREE.BufferGeometry>> = {};
    for (const [k, list] of this.bins) { out[k] = mergeGeometries(list, false)!; list.forEach((g) => g.dispose()); }
    return out;
  }
}

function worldUV(src: THREE.BufferGeometry) {
  const g = src.index ? src.toNonIndexed() : src;
  g.computeVertexNormals();
  const p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
    if (ay >= ax && ay >= az) { uv[i * 2] = p.getZ(i); uv[i * 2 + 1] = p.getX(i); }
    else if (ax >= az) { uv[i * 2] = p.getZ(i); uv[i * 2 + 1] = p.getY(i); }
    else { uv[i * 2] = p.getX(i); uv[i * 2 + 1] = p.getY(i); }
  }
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return g;
}

export const POOL = { x0: 3.4, x1: 15.4, z0: 3.6, z1: 8.4, y: -0.1 };

export function buildVilla() {
  const b = new Builder();
  const { x0: px0, x1: px1, z0: pz0, z1: pz1 } = POOL;

  /* ── Ground, plinth, terrace ─────────────────────────────── */
  b.box("paving", -13, px0, -0.35, 0, -10, 7.2);
  b.box("paving", px0, 17.4, -0.35, 0, -10, pz0);
  b.box("paving", px1, 17.4, -0.35, 0, pz0, pz1 - 0.6);
  b.box("stone", -12.8, px0 - 0.02, -1.9, -0.35, -9.8, 7.0);
  b.box("stone", px0 - 0.02, 17.2, -1.9, -0.35, -9.8, pz0);
  b.box("stone", px1 + 0.02, 17.2, -1.9, -0.35, pz0, pz1 - 0.8);
  // Pool shell and its infinity edge
  b.box("tile", px0, px1, -1.5, -1.35, pz0, pz1);
  b.box("tile", px0 - 0.02, px0 + 0.03, -1.4, -0.36, pz0, pz1);
  b.box("tile", px1 - 0.03, px1 + 0.02, -1.4, -0.36, pz0, pz1);
  b.box("tile", px0, px1, -1.4, -0.36, pz0, pz0 + 0.03);
  b.box("stone", px0 - 0.4, px1 + 0.4, -2.0, -0.2, pz1, pz1 + 0.34);
  b.box("stone", px0 - 0.4, px0, -1.9, -0.04, 7.2, pz1 + 0.34);
  b.box("stone", px1, px1 + 0.4, -1.9, -0.04, pz1 - 0.8, pz1 + 0.34);
  b.box("stone", px0 - 1, px1 + 1, -2.1, -1.55, pz1 + 0.34, pz1 + 1.5);
  // Wide steps from lawn to terrace
  for (let i = 0; i < 4; i++) b.box("paving", -8.2, -3.6, -0.35 - (i + 1) * 0.3, -(i + 1) * 0.3, 7.2 + i * 0.52, 7.2 + (i + 1) * 0.52 + 0.05);

  /* ── Volume A, ground floor (living) ─────────────────────── */
  b.box("floor", -8.6, 2.4, 0, 0.03, -7, 1.6);
  b.box("panel", -8.6, 2.4, 0, 3.2, -7.25, -7);
  b.box("concrete", -9, -8.6, 0, 3.2, -7.25, -4.4);
  b.box("plaster", -8.6, 2.4, 3.16, 3.2, -7, 1.6);
  glazing(b, "z", 1.6, -8.6, 2.4, 0, 3.17, 5, 1.6);
  glazing(b, "x", -8.6, -4.4, 1.6, 0, 3.17, 3);

  /* Slab A: a long flat plane, its edge thinner than its body */
  b.prism("concrete", [[-13.4, 3.42], [-12.6, 3.2], [3.4, 3.2], [3.4, 3.78], [-13.4, 3.78]], -8, 5.4);
  b.box("soffit", -12.3, 2.3, 3.165, 3.205, 1.75, 5.1);
  b.box("soffit", -12.3, -8.75, 3.165, 3.205, -7.6, 1.75);
  b.box("led", -12.42, 2.42, 3.17, 3.2, 5.12, 5.16);
  b.box("led", -12.42, -12.38, 3.17, 3.2, -7.6, 5.12);
  // The pier that carries it
  b.prism("concrete", [[-11.3, -1.9], [-10.25, -1.9], [-10.1, 3.25], [-11.5, 3.25]], 3.3, 4.5);

  /* ── Volume A, upper floor (bedroom suite) ───────────────── */
  b.box("floor", -7.6, 1.6, 3.78, 3.81, -7, -0.6);
  b.box("panel", -7.6, 1.6, 3.78, 7.2, -7.25, -7);
  b.box("concrete", -8, -7.6, 3.78, 7.3, -7.25, -3.6);
  b.box("plaster", -7.6, 1.6, 7.08, 7.12, -7, -0.6);
  glazing(b, "z", -0.6, -7.6, 1.6, 3.78, 7.08, 4);
  glazing(b, "x", -7.6, -3.6, -0.6, 3.78, 7.08, 2);
  b.box("paving", -12.8, 2.2, 3.78, 3.82, -0.5, 5);

  /* Folded roof: it kicks up at the left tip and folds down into the fin on the right */
  b.prism("concrete", [[-12.2, 8.62], [-7.8, 7.12], [2.0, 7.12], [2.0, -1.2], [2.9, -1.2], [2.9, 7.78], [-7.6, 7.86], [-12.2, 8.84]], -8.2, 3.9);
  soffitSlope(b, -11.9, 8.5, -7.85, 7.1, -8, 3.65);
  b.box("soffit", -7.8, 1.95, 7.07, 7.115, -0.5, 3.65);
  b.box("led", -7.8, 1.95, 7.06, 7.09, 3.66, 3.7);

  /* Planters and balustrade along the slab edge */
  b.box("concrete", -12.9, 1.9, 3.78, 4.18, 4.55, 5.25);
  b.box("concrete", -12.9, -12.3, 3.78, 4.18, -4, 4.55);
  for (let x = -12; x < 1.6; x += 2.25) b.box("glass", x, x + 2.2, 3.82, 4.85, 4.4, 4.42);
  b.box("frame", -12.1, 1.9, 4.85, 4.88, 4.38, 4.44);

  /* ── Link: slatted screen and entrance ───────────────────── */
  for (let x = 3.0; x < 5.1; x += 0.17) b.box("panel", x, x + 0.07, 0, 3.1, -1.2, -1.02);
  b.box("plaster", 2.9, 5.2, 0, 3.1, -4.2, -4);
  b.box("floor", 2.4, 5.2, 0, 0.03, -7, -0.6);

  /* ── Volume B, ground (dining, library) ──────────────────── */
  b.box("floor", 5.2, 14.4, 0, 0.03, -8.4, -0.6);
  b.box("plaster", 5.2, 14.4, 0, 3.1, -8.65, -8.4);
  b.box("concrete", 14.4, 14.8, 0, 3.1, -8.65, -4.6);
  b.box("concrete", 4.9, 5.2, 0, 3.1, -8.65, -0.6);
  b.box("plaster", 5.2, 14.4, 3.06, 3.1, -8.4, -0.6);
  glazing(b, "z", -0.6, 5.2, 14.4, 0, 3.07, 4);
  glazing(b, "x", 14.4, -4.6, -0.6, 0, 3.07, 2);
  b.prism("concrete", [[2.9, 3.1], [16.9, 3.1], [17.7, 3.3], [17.7, 3.62], [2.9, 3.62]], -9.4, 3.1);
  b.box("soffit", 3.0, 16.7, 3.065, 3.105, -0.45, 2.85);
  b.box("led", 3.0, 16.8, 3.06, 3.09, 2.87, 2.91);
  b.cyl("frame", 16.3, 0, 3.1, 2.4, 0.07);
  b.cyl("frame", 9.6, 0, 3.1, 2.4, 0.07);

  /* ── Volume B, upper (guest suite) ───────────────────────── */
  b.box("floor", 7.2, 14.2, 3.62, 3.65, -8.4, -2.2);
  b.box("panel", 7.2, 14.2, 3.62, 6.5, -8.65, -8.4);
  b.box("concrete", 6.8, 7.2, 3.62, 6.6, -8.65, -2.2);
  b.box("plaster", 7.2, 14.2, 6.42, 6.46, -8.4, -2.2);
  glazing(b, "z", -2.2, 7.2, 14.2, 3.62, 6.42, 3);
  glazing(b, "x", 14.2, -6.4, -2.2, 3.62, 6.42, 2);
  b.box("concrete", 14.2, 14.6, 3.62, 6.6, -8.65, -6.4);
  b.prism("concrete", [[5.6, 6.5], [14.3, 6.46], [18.8, 7.5], [18.8, 7.7], [14.1, 7.05], [5.6, 7.0]], -9.4, 1.0);
  soffitSlope(b, 14.35, 6.44, 18.5, 7.4, -9.2, 0.8);
  b.box("soffit", 5.8, 14.3, 6.41, 6.455, -2.05, 0.8);
  b.box("led", 5.8, 14.3, 6.4, 6.43, 0.81, 0.85);
  b.box("concrete", 7.0, 17.2, 3.62, 3.95, 2.3, 2.9);

  /* ── Interior: living ────────────────────────────────────── */
  b.cushion("dark", -7.6, -2.6, 0.05, 0.075, -4.2, 0.4, 0.02);
  b.cushion("fabric", -7.4, -3.4, 0.12, 0.48, -4.3, -3.2); b.cushion("fabric", -7.4, -3.4, 0.48, 0.92, -4.4, -4.05);
  b.cushion("fabric", -7.5, -6.5, 0.12, 0.48, -3.3, -1.2); b.cushion("fabric", -7.6, -7.3, 0.48, 0.88, -3.4, -1.2);
  for (const x of [-6.9, -5.6, -4.3]) b.cushion("dark", x, x + 0.55, 0.5, 0.92, -4.02, -3.86, 0.12);
  b.cyl("dark", -5.0, 0.05, 0.36, -1.9, 0.62, 0.62, 32); b.cyl("brass", -4.0, 0.05, 0.28, -1.4, 0.38, 0.38, 28);
  chair(b, -3.0, -0.6, "fabric"); chair(b, -3.0, -2.0, "fabric");
  b.cyl("brass", -7.9, 0.03, 1.55, 0.5, 0.02); b.ball("lamp", -7.9, 1.72, 0.5, 0.19);
  b.box("plaster", -6.6, -4.2, 1.2, 2.5, -6.98, -6.93); // artwork
  b.box("dark", -6.5, -4.3, 1.3, 2.4, -6.94, -6.92);
  // Kitchen
  b.box("dark", -1.4, 1.8, 0, 0.92, -3.6, -2.6); b.box("plaster", -1.5, 1.9, 0.92, 0.98, -3.7, -2.5);
  b.box("dark", -1.6, 2.2, 0, 0.92, -7, -6.35); b.box("shelf", -1.5, 2.1, 1.45, 1.5, -6.98, -6.6);
  b.box("shelf", -1.5, 2.1, 2.05, 2.1, -6.98, -6.6);
  for (const x of [-0.7, 0.2, 1.1]) { b.cyl("brass", x, 2.0, 3.16, -3.1, 0.008); b.ball("lamp", x, 1.92, -3.1, 0.14, 0.75); stool(b, x, -2.1); }
  for (const x of [-8.35, 2.0]) curtain(b, x, 1.3, 0.05, 3.14);

  /* Interior: suite above */
  b.cushion("fabric", -5.2, -2.6, 4.0, 4.4, -5.9, -3.6, 0.14); b.cushion("dark", -5.6, -2.2, 3.85, 5.0, -6.2, -5.95, 0.06);
  b.cushion("plaster", -4.9, -4.0, 4.4, 4.62, -5.8, -5.3, 0.14); b.cushion("plaster", -3.8, -2.9, 4.4, 4.62, -5.8, -5.3, 0.14);
  for (const x of [-6.1, -1.7]) { b.box("dark", x - 0.25, x + 0.25, 3.81, 4.3, -6.1, -5.6); b.ball("lamp", x, 4.55, -5.85, 0.15); }
  b.ball("lamp", -0.4, 6.0, -3.4, 0.24, 0.7); b.cyl("brass", -0.4, 6.1, 7.08, -3.4, 0.01);
  for (const x of [-7.3, -1.2, 1.2]) curtain(b, x, -0.95, 3.82, 7.05);

  /* Interior: dining, library wall */
  b.box("panel", 7.2, 11.4, 0.7, 0.76, -5.3, -4.0); for (const x of [7.7, 10.9]) b.box("dark", x - 0.06, x + 0.06, 0, 0.7, -5.0, -4.3);
  for (const x of [7.8, 8.8, 9.8, 10.8]) { seat(b, x, -3.7); seat(b, x, -5.6); }
  b.box("lamp", 7.8, 10.8, 1.98, 2.03, -4.7, -4.6); for (const x of [8.2, 10.4]) b.cyl("brass", x, 2.03, 3.06, -4.65, 0.008);
  for (let y = 0.5; y < 3; y += 0.62) b.box("shelf", 5.6, 13.8, y, y + 0.04, -8.38, -8.0);
  const r = rng(21);
  for (let y = 0.54; y < 2.9; y += 0.62) for (let x = 5.7; x < 13.6; x += 0.09 + r() * 0.14) if (r() > 0.35) b.box(r() > 0.6 ? "plaster" : r() > 0.4 ? "dark" : "fabric", x, x + 0.05 + r() * 0.05, y, y + 0.22 + r() * 0.2, -8.3, -8.08);
  b.ball("lamp", 9, 5.6, -5, 0.22, 0.7); b.ball("lamp", 12, 4.5, -7.6, 0.16);
  b.cushion("fabric", 9.2, 11.6, 3.85, 4.2, -7.6, -5.4, 0.12);
  for (const x of [7.5, 13.8]) curtain(b, x, -2.5, 3.66, 6.4);

  /* ── Terrace life ────────────────────────────────────────── */
  b.cushion("dark", -9.2, -5.8, 0.06, 0.3, 3.0, 4.0); b.cushion("fabric", -9.2, -5.8, 0.3, 0.52, 3.0, 4.0); b.cushion("fabric", -9.2, -5.8, 0.52, 0.88, 2.95, 3.2);
  b.cushion("dark", -8.4, -6.6, 0.0, 0.34, 4.7, 5.6, 0.05); chair(b, -4.6, 4.2, "fabric"); chair(b, -4.6, 5.4, "fabric");
  for (const x of [5.2, 7.0, 11.2, 13.0]) lounger(b, x, 1.9);
  // Parasol
  b.cyl("frame", 1.6, 0, 2.7, 5.4, 0.035); { const g = new THREE.ConeGeometry(1.7, 0.42, 8, 1, true); g.translate(1.6, 2.72, 5.4); b.add("fabric", g); }
  lounger(b, 0.6, 5.0); lounger(b, 2.3, 5.0);
  for (const [x, z] of [[-9.8, 6.2], [2.6, 7.0], [16.6, 6.6], [3.2, 0.3], [-3.2, 6.8], [-8.6, 6.8]] as const) { b.box("frame", x - 0.07, x + 0.07, 0, 0.5, z - 0.07, z + 0.07); b.box("lamp", x - 0.055, x + 0.055, 0.36, 0.46, z - 0.08, z + 0.08); }
  for (const [x, z, s] of [[-11.7, 1.6, 0.55], [2.6, 2.4, 0.42], [15.9, 0.6, 0.5]] as const) b.cyl("concrete", x, 0, s * 1.3, z, s * 0.62, s, 28);

  return b.merge();
}

/** Glass wall with slim bronze mullions, running along x (axis "z") or along z (axis "x"). */
function glazing(b: Builder, axis: "x" | "z", at: number, a0: number, a1: number, y0: number, y1: number, bays: number, skipFrom = Infinity) {
  const t = 0.035, step = (a1 - a0) / bays;
  const put = (m: MatKey, u0: number, u1: number, v0: number, v1: number, th: number) =>
    axis === "z" ? b.box(m, u0, u1, v0, v1, at - th, at + th) : b.box(m, at - th, at + th, v0, v1, u0, u1);
  for (let i = 0; i <= bays; i++) put("frame", a0 + i * step - t, a0 + i * step + t, y0, y1, 0.06);
  put("frame", a0, a1, y0, y0 + 0.05, 0.06); put("frame", a0, a1, y1 - 0.07, y1, 0.06);
  // One bay of the living room stands open to the terrace
  for (let i = 0; i < bays; i++) if (!(skipFrom !== Infinity && i === 1)) put("glass", a0 + i * step + t, a0 + (i + 1) * step - t, y0 + 0.05, y1 - 0.07, 0.008);
}

function soffitSlope(b: Builder, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number) {
  const len = Math.hypot(x1 - x0, y1 - y0), g = new THREE.BoxGeometry(len, 0.03, z1 - z0);
  const uv = g.attributes.uv, p = g.attributes.position;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getZ(i), p.getX(i));
  g.rotateZ(Math.atan2(y1 - y0, x1 - x0)).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  b.add("soffit", g);
}
function chair(b: Builder, x: number, z: number, m: MatKey) {
  b.cushion(m, x - 0.4, x + 0.4, 0.22, 0.44, z - 0.4, z + 0.4, 0.12); b.cushion(m, x + 0.28, x + 0.44, 0.3, 0.82, z - 0.4, z + 0.4, 0.07);
  for (const [i, j] of [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]]) b.cyl("frame", x + i, 0, 0.24, z + j, 0.018, 0.018, 8);
}
function stool(b: Builder, x: number, z: number) {
  b.cyl("dark", x, 0.66, 0.72, z, 0.19, 0.19, 20); b.cyl("frame", x, 0, 0.66, z, 0.022, 0.022, 8); b.cyl("frame", x, 0, 0.03, z, 0.18, 0.18, 20);
}
function seat(b: Builder, x: number, z: number) {
  const back = z > -4.6 ? 0.2 : -0.2;
  b.cushion("fabric", x - 0.23, x + 0.23, 0.42, 0.5, z - 0.23, z + 0.23, 0.08);
  b.cushion("fabric", x - 0.23, x + 0.23, 0.5, 0.9, z + back - 0.03, z + back + 0.03, 0.02);
  for (const [i, j] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) b.cyl("frame", x + i, 0, 0.43, z + j, 0.014, 0.014, 6);
}
function lounger(b: Builder, x: number, z: number) {
  b.box("panel", x - 0.36, x + 0.36, 0.2, 0.26, z - 1, z + 1);
  b.cushion("fabric", x - 0.34, x + 0.34, 0.26, 0.4, z - 0.4, z + 1);
  const g = new THREE.BoxGeometry(0.66, 0.12, 0.8); g.rotateX(0.62).translate(x, 0.52, z - 0.7); b.add("fabric", g);
  for (const i of [-0.3, 0.3]) for (const j of [-0.8, 0.8]) b.box("panel", x + i - 0.03, x + i + 0.03, 0, 0.2, z + j - 0.03, z + j + 0.03);
}
function curtain(b: Builder, x: number, z: number, y0: number, y1: number) {
  const g = new THREE.PlaneGeometry(1.1, y1 - y0, 44, 1), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 34) * 0.055);
  g.computeVertexNormals(); g.translate(x + (x < 0 ? 0.3 : -0.3), (y0 + y1) / 2, z); b.add("curtain", g);
}

/* ── Planting ───────────────────────────────────────────────── */

type Blob = [x: number, y: number, z: number, r: number, sy: number, cards: number, size: number];

/** Leaf cards on blobs, with normals pointing out of the blob so the canopy shades as one soft mass. */
function leafCards(blobs: Blob[], seed: number) {
  const r = rng(seed), n = blobs.reduce((s, b) => s + b[5], 0);
  const pos = new Float32Array(n * 18), nor = new Float32Array(n * 18), uv = new Float32Array(n * 12), col = new Float32Array(n * 18);
  const Q = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]];
  const q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), d = new THREE.Vector3();
  let k = 0;
  for (const [bx, by, bz, br, sy, cards, size] of blobs) for (let i = 0; i < cards; i++, k++) {
    const u = r() * 2 - 1, a = r() * Math.PI * 2, s = Math.sqrt(1 - u * u), rad = br * (0.55 + 0.45 * Math.cbrt(r()));
    d.set(s * Math.cos(a), u, s * Math.sin(a));
    const cx = bx + d.x * rad, cy = by + d.y * rad * sy, cz = bz + d.z * rad;
    q.setFromEuler(e.set(r() * 6.3, r() * 6.3, r() * 6.3));
    const half = size * (0.7 + r() * 0.6), shade = 0.34 + 0.66 * THREE.MathUtils.clamp((rad / br) * 0.75 + d.y * 0.35, 0, 1), warm = 0.9 + r() * 0.25;
    for (let j = 0; j < 6; j++) {
      v.set(Q[j][0] * half, Q[j][1] * half, 0).applyQuaternion(q);
      const o = (k * 6 + j) * 3;
      pos[o] = cx + v.x; pos[o + 1] = cy + v.y; pos[o + 2] = cz + v.z;
      nor[o] = d.x; nor[o + 1] = d.y * 0.8 + 0.35; nor[o + 2] = d.z;
      col[o] = shade * warm; col[o + 1] = shade; col[o + 2] = shade * 0.86;
      uv[(k * 6 + j) * 2] = (Q[j][0] + 1) / 2; uv[(k * 6 + j) * 2 + 1] = (Q[j][1] + 1) / 2;
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  return g;
}

export function buildPlanting(low: boolean) {
  const r = rng(5), blobs: Blob[] = [], k = low ? 0.45 : 1;
  const trunks: THREE.BufferGeometry[] = [], fronds: THREE.BufferGeometry[] = [];
  const limb = (pts: number[][], r0: number, r1: number) => {
    const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...(p as [number, number, number]))));
    const g = new THREE.TubeGeometry(c, 14, 1, 8, false), p = g.attributes.position, n = g.attributes.normal;
    for (let i = 0; i < p.count; i++) {
      const t = Math.floor(i / 9) / 14, c0 = c.getPoint(t), rr = THREE.MathUtils.lerp(r0, r1, t);
      p.setXYZ(i, c0.x + n.getX(i) * rr, c0.y + n.getY(i) * rr, c0.z + n.getZ(i) * rr);
    }
    trunks.push(g.toNonIndexed());
  };
  const tree = (x: number, y: number, z: number, h: number, spread: number, cards: number, size = 0.42) => {
    limb([[x, y, z], [x + 0.15, y + h * 0.3, z], [x - 0.1, y + h * 0.62, z + 0.1]], h * 0.032, h * 0.014);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * 6.28 + r(), d = spread * (0.35 + r() * 0.5), by = y + h * (0.58 + r() * 0.36);
      limb([[x - 0.05, y + h * 0.45, z], [x + Math.cos(a) * d * 0.5, by - 0.5, z + Math.sin(a) * d * 0.5], [x + Math.cos(a) * d, by, z + Math.sin(a) * d]], h * 0.012, h * 0.004);
      blobs.push([x + Math.cos(a) * d, by, z + Math.sin(a) * d, spread * (0.42 + r() * 0.22), 0.72, Math.round(cards * k), size]);
    }
  };
  const palm = (x: number, y: number, z: number, h: number, lean: number, scale = 1) => {
    limb([[x, y, z], [x + lean * 0.3, y + h * 0.4, z], [x + lean, y + h, z]], 0.21 * scale, 0.13 * scale);
    const top = new THREE.Vector3(x + lean, y + h, z), N = low ? 18 : 30;
    for (let i = 0; i < N; i++) {
      const a = i * 2.39996, up = 1.15 - (i / N) * 1.75, L = (2.5 + r() * 0.7) * scale, seg = 8, w = 0.52 * scale;
      const P: number[] = [], U: number[] = [], Nn: number[] = [];
      const pt = (t: number) => { const out = L * t * Math.cos(up * (1 - t * 0.35)), yy = L * t * Math.sin(up) - t * t * L * 0.62; return new THREE.Vector3(top.x + Math.cos(a) * out, top.y + yy, top.z + Math.sin(a) * out); };
      const side = new THREE.Vector3(-Math.sin(a), 0, Math.cos(a));
      for (let s = 0; s < seg; s++) {
        const t0 = s / seg, t1 = (s + 1) / seg, a0 = pt(t0), a1 = pt(t1);
        for (const sg of [-1, 1]) {
          const o0 = a0.clone().addScaledVector(side, sg * w).add(new THREE.Vector3(0, -0.16 * scale, 0)), o1 = a1.clone().addScaledVector(side, sg * w).add(new THREE.Vector3(0, -0.16 * scale, 0));
          const v0 = 0.5, v1 = sg > 0 ? 1 : 0;
          for (const [p, u, v] of [[a0, t0, v0], [a1, t1, v0], [o1, t1, v1], [a0, t0, v0], [o1, t1, v1], [o0, t0, v1]] as const) { P.push(p.x, p.y, p.z); U.push(u, v); Nn.push(Math.cos(a) * 0.35, 0.85, Math.sin(a) * 0.35); }
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(Nn, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2));
      fronds.push(g);
    }
  };

  tree(-20.5, -1.6, 2.5, 9.5, 3.6, 230); tree(-24, -1.9, 15, 10.5, 4, 240); tree(-19.5, -1.6, -7, 11, 4.2, 210); tree(-13.5, -0.5, -12.5, 10.5, 3.8, 190);
  tree(20.5, -1.4, -9, 10, 4, 200); tree(3, -0.4, -14, 9.4, 3.8, 160);
  tree(-11.7, 0.5, 1.6, 2.6, 0.75, 34, 0.16); tree(15.9, 0.5, 0.6, 2.5, 0.7, 34, 0.16);
  palm(8.5, -0.4, -13, 11.4, 0.9); palm(12.2, -0.4, -14.5, 13.2, -0.7); palm(18.6, -1.2, -3.2, 9.2, 1.0); palm(21.6, -1.4, 1.2, 7.4, 0.9); palm(-6, -0.4, -13.5, 12.4, -0.6);
  // Hedges and planters
  for (let x = -12.6; x < 1.8; x += 0.62) blobs.push([x, 4.28 + r() * 0.08, 4.95, 0.42, 0.75, Math.round(26 * k), 0.17], [x + 0.2, 3.98, 5.32, 0.24, 1.5, Math.round(11 * k), 0.13]);
  for (let x = 7.2; x < 17; x += 0.7) blobs.push([x, 4.04, 2.65, 0.38, 0.7, Math.round(20 * k), 0.16]);
  for (let i = 0; i < 34; i++) { const x = -13.6 + r() * 5, z = 6.6 + r() * 2.6; blobs.push([x, -1.35 + r() * 0.35, z, 0.55 + r() * 0.55, 0.8, Math.round(48 * k), 0.21]); }
  for (let i = 0; i < 26; i++) blobs.push([-3.2 + r() * 5.8, -1.45 + r() * 0.3, 7.7 + r() * 1.2, 0.45 + r() * 0.4, 0.85, Math.round(44 * k), 0.19]);
  for (let i = 0; i < 26; i++) blobs.push([17.8 + r() * 4, -1 + r() * 0.8, -4 + r() * 13, 0.7 + r() * 0.7, 0.85, Math.round(52 * k), 0.25]);
  for (let i = 0; i < 20; i++) blobs.push([-15.5 + r() * 2, -1 + r() * 0.6, -8 + r() * 14, 0.7 + r() * 0.6, 0.85, Math.round(52 * k), 0.24]);
  // Tree line behind the site
  for (let i = 0; i < 46; i++) { const a = -2.75 + (i / 45) * 2.36, d = 33 + r() * 12; blobs.push([Math.cos(a) * d * 1.25, 1.2 + r() * 3.2, Math.sin(a) * d, 3 + r() * 2.8, 1.15, Math.round(80 * k), 0.95]); }

  // Grass tufts across the near lawn
  const N = low ? 5000 : 20000, gp = new Float32Array(N * 9), gn = new Float32Array(N * 9), gc = new Float32Array(N * 9);
  for (let i = 0; i < N; i++) {
    const x = -27 + r() * 46, z = 7.6 + Math.pow(r(), 0.8) * 15, h = 0.09 + r() * 0.15, a = r() * 3.14, y = lawnY(x, z), sh = 0.55 + r() * 0.6;
    const hidden = (x > POOL.x0 - 1.2 && x < POOL.x1 + 1.2 && z < POOL.z1 + 1.6) || (x > -8.4 && x < -3.4 && z < 9.4);
    const w = hidden ? 0 : 0.016, dx = Math.cos(a) * w, dz = Math.sin(a) * w, lx = (r() - 0.5) * 0.1, lz = (r() - 0.5) * 0.1;
    gp.set([x - dx, y, z - dz, x + dx, y, z + dz, x + lx, y + (hidden ? 0 : h), z + lz], i * 9);
    gn.set([0, 1, 0.2, 0, 1, 0.2, 0, 1, 0.2], i * 9);
    gc.set([0.05 * sh, 0.075 * sh, 0.025 * sh, 0.05 * sh, 0.075 * sh, 0.025 * sh, 0.2 * sh, 0.27 * sh, 0.09 * sh], i * 9);
  }
  const grass = new THREE.BufferGeometry();
  grass.setAttribute("position", new THREE.BufferAttribute(gp, 3)); grass.setAttribute("normal", new THREE.BufferAttribute(gn, 3)); grass.setAttribute("color", new THREE.BufferAttribute(gc, 3));

  return { leaves: leafCards(blobs, 9), trunks: mergeGeometries(trunks)!, fronds: mergeGeometries(fronds)!, grass };
}

export function lawnY(x: number, z: number) {
  return -1.72 - Math.max(0, z - 9) * 0.045 + Math.sin(x * 0.21) * 0.07 + Math.sin(z * 0.33 + x * 0.1) * 0.05;
}
export function buildLawn() {
  const g = new THREE.PlaneGeometry(150, 120, 90, 70); g.rotateX(-Math.PI / 2).translate(0, 0, -14);
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, z < 6 ? -1.72 : lawnY(x, z)); uv.setXY(i, x, z); }
  g.computeVertexNormals();
  return g;
}
/** Three overlapping ridgelines that catch the horizon colour. */
export function buildHills() {
  return [0, 1, 2].map((k) => {
    const r = rng(40 + k), n = 300, R = 120 + k * 32, P: number[] = [], ph = [r() * 9, r() * 9, r() * 9];
    const y = (a: number) => (5 + k * 5.5) * (Math.sin(a) < 0 ? 1 : 0.55) + Math.sin(a * 3 + ph[0]) * 3.2 + Math.sin(a * 7.3 + ph[1]) * 1.7 + Math.sin(a * 17 + ph[2]) * 0.6;
    for (let i = 0; i < n; i++) {
      const a0 = Math.PI + (i / n) * Math.PI * 2, a1 = Math.PI + ((i + 1) / n) * Math.PI * 2, c = (a: number, h: number) => [Math.cos(a) * R, h, Math.sin(a) * R];
      P.push(...c(a0, -12), ...c(a1, -12), ...c(a1, y(a1)), ...c(a0, -12), ...c(a1, y(a1)), ...c(a0, y(a0)));
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); return g;
  });
}
export function buildTownLights() {
  const r = rng(77), P: number[] = [], S: number[] = [];
  for (let i = 0; i < 700; i++) { const a = Math.PI * r() * 2, R = 112 + r() * 5; P.push(Math.cos(a) * R, -1 + Math.pow(r(), 2.2) * 8, Math.sin(a) * R); S.push(r()); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("seed", new THREE.Float32BufferAttribute(S, 1)); return g;
}
