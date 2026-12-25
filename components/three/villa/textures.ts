import * as THREE from "three";

function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export { rng };

function canvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  return [c, c.getContext("2d")!] as const;
}

/** metres = how many world metres one tile of the texture covers */
function finish(c: HTMLCanvasElement, mx: number, my: number, srgb = true) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(1 / mx, 1 / my);
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function speckle(g: CanvasRenderingContext2D, w: number, h: number, n: number, a: number, r: () => number, size = 1.6) {
  for (let i = 0; i < n; i++) {
    g.fillStyle = r() > 0.5 ? `rgba(255,255,255,${r() * a})` : `rgba(40,34,26,${r() * a})`;
    const s = r() * size + 0.4;
    g.fillRect(r() * w, r() * h, s, s);
  }
}

function clouds(g: CanvasRenderingContext2D, w: number, h: number, n: number, a: number, r: () => number, rad = 160) {
  for (let i = 0; i < n; i++) {
    const x = r() * w, y = r() * h, s = rad * (0.3 + r());
    const v = r() > 0.5 ? "255,255,255" : "70,62,52";
    for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) {
      const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, s);
      gr.addColorStop(0, `rgba(${v},${a * r()})`); gr.addColorStop(1, `rgba(${v},0)`);
      g.fillStyle = gr; g.fillRect(x + ox - s, y + oy - s, s * 2, s * 2);
    }
  }
}

export function makeTextures() {
  const r = rng(7);

  const [cc, cg] = canvas(1024, 1024);
  cg.fillStyle = "#dcd9d2"; cg.fillRect(0, 0, 1024, 1024);
  clouds(cg, 1024, 1024, 60, 0.07, r); speckle(cg, 1024, 1024, 9000, 0.07, r);
  const concrete = finish(cc, 6, 6);

  const [sc, sg] = canvas(1024, 1024);
  sg.fillStyle = "#8f887d"; sg.fillRect(0, 0, 1024, 1024);
  for (let y = 0; y < 16; y++) {
    let x = -r() * 200;
    while (x < 1024) {
      const w = 90 + r() * 220, l = 42 + r() * 20;
      sg.fillStyle = `hsl(${32 + r() * 8} ${7 + r() * 7}% ${l}%)`;
      sg.fillRect(x + 1.5, y * 64 + 1.5, w - 3, 61); x += w;
    }
  }
  clouds(sg, 1024, 1024, 40, 0.12, r, 90); speckle(sg, 1024, 1024, 16000, 0.16, r, 2.4);
  const stone = finish(sc, 3.2, 3.2);

  const [pc, pg] = canvas(1024, 1024);
  pg.fillStyle = "#bdb7ab"; pg.fillRect(0, 0, 1024, 1024);
  for (let y = 0; y < 4; y++) for (let x = 0; x < 2; x++) {
    pg.fillStyle = `hsl(38 9% ${66 + r() * 7}%)`;
    pg.fillRect(x * 512 + (y % 2 ? 256 : 0) - (y % 2 && x ? 1024 : 0), y * 256, 512, 256);
    pg.fillRect(x * 512 + (y % 2 ? 256 : 0), y * 256, 512, 256);
  }
  clouds(pg, 1024, 1024, 50, 0.07, r, 120); speckle(pg, 1024, 1024, 14000, 0.1, r);
  pg.strokeStyle = "rgba(60,54,46,.55)"; pg.lineWidth = 3;
  for (let y = 0; y < 4; y++) {
    pg.beginPath(); pg.moveTo(0, y * 256); pg.lineTo(1024, y * 256); pg.stroke();
    for (const x of y % 2 ? [256, 768] : [0, 512]) { pg.beginPath(); pg.moveTo(x, y * 256); pg.lineTo(x, y * 256 + 256); pg.stroke(); }
  }
  const paving = finish(pc, 2.4, 2.4);

  const wood = (light: number, plank: number, seedHue: number) => {
    const [wc, wg] = canvas(1024, 1024);
    const n = Math.round(1024 / plank);
    for (let i = 0; i < n; i++) {
      const l = light + r() * 9;
      wg.fillStyle = `hsl(${seedHue + r() * 6} ${30 + r() * 9}% ${l}%)`;
      wg.fillRect(0, i * plank, 1024, plank);
      for (let k = 0; k < 26; k++) {
        const y = i * plank + r() * plank;
        wg.strokeStyle = `rgba(48,24,8,${r() * 0.2})`; wg.lineWidth = r() * 1.6 + 0.3;
        wg.beginPath(); wg.moveTo(0, y);
        wg.bezierCurveTo(340, y + (r() - 0.5) * 8, 680, y + (r() - 0.5) * 8, 1024, y); wg.stroke();
      }
      wg.fillStyle = "rgba(20,9,2,.75)"; wg.fillRect(0, i * plank, 1024, 2.5);
    }
    return wc;
  };
  const soffit = finish(wood(43, 64, 27), 2.6, 2.6);
  const panel = finish(wood(30, 128, 22), 3.4, 3.4);
  const floor = finish(wood(50, 85, 30), 3, 3);

  const [lc, lg] = canvas(512, 512);
  lg.fillStyle = "#4b5e35"; lg.fillRect(0, 0, 512, 512);
  clouds(lg, 512, 512, 50, 0.16, r, 70);
  for (let i = 0; i < 26000; i++) {
    lg.strokeStyle = `hsla(${82 + r() * 24} ${28 + r() * 20}% ${16 + r() * 26}% / .55)`;
    const x = r() * 512, y = r() * 512; lg.beginPath(); lg.moveTo(x, y); lg.lineTo(x + (r() - 0.5) * 5, y - r() * 8); lg.stroke();
  }
  const lawn = finish(lc, 5, 5);

  // Leaf cluster card (alpha tested)
  const [ec, eg] = canvas(256, 256);
  for (let i = 0; i < 120; i++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 104, x = 128 + Math.cos(a) * d, y = 128 + Math.sin(a) * d;
    eg.save(); eg.translate(x, y); eg.rotate(r() * 6.3);
    eg.fillStyle = `hsl(${88 + r() * 26} ${26 + r() * 20}% ${26 + r() * 26}%)`;
    eg.beginPath(); eg.ellipse(0, 0, 13 + r() * 7, 4.5 + r() * 2.5, 0, 0, 6.3); eg.fill(); eg.restore();
  }
  const leaf = new THREE.CanvasTexture(ec); leaf.colorSpace = THREE.SRGBColorSpace;

  // Palm frond: leaflets either side of a spine running along u
  const [fc, fg] = canvas(512, 128);
  for (let i = 0; i < 58; i++) {
    const u = i / 58, x = 8 + u * 496, len = Math.sin(Math.PI * Math.min(1, u * 0.86 + 0.13)) * 60;
    for (const s of [-1, 1]) {
      fg.strokeStyle = `hsl(${86 + r() * 16} ${28 + r() * 14}% ${27 + r() * 17}%)`; fg.lineWidth = 2.7 + (1 - u) * 1.2;
      fg.beginPath(); fg.moveTo(x, 64); fg.quadraticCurveTo(x + 8, 64 + s * len * 0.6, x + 30, 64 + s * len); fg.stroke();
    }
  }
  fg.strokeStyle = "#80895a"; fg.lineWidth = 4; fg.beginPath(); fg.moveTo(0, 64); fg.lineTo(508, 64); fg.stroke();
  const frond = new THREE.CanvasTexture(fc); frond.colorSpace = THREE.SRGBColorSpace;

  // Soft radial falloff for wall washers and floor pools of light
  const [gc, gg] = canvas(256, 256);
  const gr = gg.createRadialGradient(128, 256, 0, 128, 256, 250);
  gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.25, "rgba(255,255,255,.45)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  gg.fillStyle = gr; gg.fillRect(0, 0, 256, 256);
  const wash = new THREE.CanvasTexture(gc);

  return { concrete, stone, paving, soffit, panel, floor, lawn, leaf, frond, wash };
}
export type Textures = ReturnType<typeof makeTextures>;
