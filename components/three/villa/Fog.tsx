"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { day, sampleDay, villa } from "./day";
import { fogFrag } from "./shaders";

const END = [0xe6 / 255, 0xe9 / 255, 0xea / 255];

/** Low-resolution fog layer above the 3D canvas. Raw WebGL2: one triangle, one shader. */
export default function Fog({ active }: { active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null), on = useRef(active);
  on.current = active;
  useEffect(() => {
    const cv = ref.current!, gl = cv.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return;
    const sh = (type: number, src: string) => { const o = gl.createShader(type)!; gl.shaderSource(o, src); gl.compileShader(o); return o; };
    const pr = gl.createProgram()!;
    const vs = sh(gl.VERTEX_SHADER, "#version 300 es\nout vec2 vUv2; void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2); vUv2=p; gl_Position=vec4(p*2.-1.,0,1);}");
    const fs = sh(gl.FRAGMENT_SHADER, "#version 300 es\n" + fogFrag.replace("varying vec2 vUv2;", "in vec2 vUv2; out vec4 O;").replace("gl_FragColor=vec4(c,a);", "O=vec4(c*a,a);"));
    gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr); gl.useProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.error(gl.getShaderInfoLog(fs)); return; }
    const U = (n: string) => gl.getUniformLocation(pr, n);
    const u = { t: U("uTime"), s: U("uSurge"), e: U("uEnd"), a: U("uAspect"), g: U("uGlow"), A: U("uFogA"), B: U("uFogB"), C: U("uEndC") };
    const size = () => { const w = Math.round(Math.min(innerWidth, 900)), h = Math.round((w * cv.clientHeight) / Math.max(1, cv.clientWidth)); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); } };
    size(); addEventListener("resize", size);
    const a = new THREE.Color(), b = new THREE.Color(), rgb = { r: 0, g: 0, b: 0 };
    let id = 0;
    const loop = (now: number) => {
      id = requestAnimationFrame(loop);
      if (!on.current) return;
      sampleDay(villa.time);
      a.copy(day.fog).lerp(day.low, 0.45); b.copy(day.fog).lerp(day.mid, 0.35);
      gl.uniform1f(u.t, now / 1000); gl.uniform1f(u.s, villa.surge); gl.uniform1f(u.e, villa.end); gl.uniform1f(u.a, cv.width / cv.height); gl.uniform1f(u.g, day.lamps);
      a.getRGB(rgb, THREE.SRGBColorSpace); gl.uniform3f(u.A, rgb.r, rgb.g, rgb.b); b.getRGB(rgb, THREE.SRGBColorSpace); gl.uniform3f(u.B, rgb.r, rgb.g, rgb.b); gl.uniform3f(u.C, END[0], END[1], END[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    id = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(id); removeEventListener("resize", size); };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
