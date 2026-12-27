// 3D models for "Xe bơm bê tông": pump unit (cut open), boom with its pipe, pump truck, mixer truck, building site, workers, concrete.
// Geometry numbers come from xb-time.js (XB.PU, XB.BM, XB.PATH …) so the picture, tools/simcheck.mjs and the sound share one source.
import * as THREE from 'three';
import { prng, roundedBox, MAT, buildPerson, makeEnv, buildCabUnit, canvasTex, mesh, rod, between, cyl, box, sideExtrude, paint, M, axle, lerp } from './models-base.js';
export { makeEnv, prng };
const K = window.XB, PU = K.PU, BM = K.BM, DEG = K.DEG, TAU = Math.PI * 2;
const v3 = (a) => new THREE.Vector3(...a);
const hash = (i, k = 0) => { let t = (i * 0x9e3779b1 + k * 0x85ebca6b + 0x6d2b79f5) >>> 0; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export { hash };

// ---------------------------------------------------------------- fading parts: own material copies per group
// shadow of a part that is fading: an ordered 4 x 4 dither in the shadow map, so that the shadow thins out with the part and never switches off in one frame
const fadeShadow = (u) => { const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); m.onBeforeCompile = (s) => { s.uniforms.uFade = u; s.fragmentShader = 'uniform float uFade;\n' + s.fragmentShader.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
  { vec2 p = mod(floor(gl_FragCoord.xy), 4.0), a = mod(p, 2.0), b = floor(p / 2.0); float h = (mod(2.0 * a.x + 3.0 * a.y, 4.0) * 4.0 + mod(2.0 * b.x + 3.0 * b.y, 4.0) + 0.5) / 16.0; if (h > uFade) discard; }`); }; return m; };
export function part(g) { const uF = { value: 1 }, sM = fadeShadow(uF); const map = new Map(); g.traverse((m) => { if (!m.isMesh && !m.isPoints) return; const f = (x) => { if (!map.has(x)) { const c = x.clone(); if (x.clippingPlanes) c.clippingPlanes = x.clippingPlanes; c.userData = { o0: x.opacity, t0: x.transparent, d0: x.depthWrite }; if (!x.transparent) c.forceSinglePass = true; map.set(x, c); } return map.get(x); }; m.material = Array.isArray(m.material) ? m.material.map(f) : f(m.material); m.userData.cs = m.castShadow; });
  const mats = [...map.values()]; let last = -1;
  return { g, mats, set(a) { if (Math.abs(a - last) < 1e-4) return; last = a; g.visible = a > 0.01; for (const c of mats) { const tr = c.userData.t0 || a < 0.99; if (c.transparent !== tr) { c.transparent = tr; c.needsUpdate = true; } c.opacity = c.userData.o0 * a; c.depthWrite = c.userData.d0; } uF.value = a; g.traverse((m) => { if (m.isMesh) m.customDepthMaterial = a < 0.99 ? sM : undefined; }); } }; }

// ---------------------------------------------------------------- concrete: grey paste (canvas texture + bump) + crushed stones (instanced)
const pasteTex = (srgb) => canvasTex(512, 512, (c, w, h) => { const r = prng(srgb ? 21 : 21); c.fillStyle = srgb ? '#8e9090' : '#808080'; c.fillRect(0, 0, w, h);
  const blob = (x, y, q, col) => { c.fillStyle = col; for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { c.beginPath(); c.ellipse(x + dx, y + dy, q, q * (0.6 + 0.4 * r()), r() * 3, 0, TAU); c.fill(); } };
  for (let i = 0; i < 260; i++) { const k = r(); blob(r() * w, r() * h, 14 + 34 * r(), srgb ? (k < 0.5 ? 'rgba(112,114,114,0.20)' : 'rgba(168,168,164,0.18)') : (k < 0.5 ? 'rgba(70,70,70,0.22)' : 'rgba(190,190,190,0.22)')); }
  for (let i = 0; i < 1500; i++) { const k = r(); blob(r() * w, r() * h, 1.2 + 3.2 * r() * r(), srgb ? (k < 0.45 ? 'rgba(88,90,90,0.55)' : k < 0.8 ? 'rgba(178,176,168,0.5)' : 'rgba(140,128,112,0.5)') : (k < 0.45 ? 'rgba(40,40,40,0.6)' : 'rgba(225,225,225,0.6)')); }
}, [1, 1], srgb);
const PT = pasteTex(true), PB = pasteTex(false);
export function pasteMat(ru, rv, o = {}) { const a = PT.clone(), b = PB.clone(); for (const x of [a, b]) { x.repeat.set(ru, rv); x.needsUpdate = true; } const m = M({ color: '#d9dcdc', map: a, bumpMap: b, bumpScale: 1.6, roughness: 0.62, metalness: 0, ...o }); m.userData.tex = [a, b]; return m; }
export const STONE_COL = ['#7f7c74', '#9a968c', '#6d6f70', '#a59d8e', '#86796a', '#b3afa6', '#5f6264'].map((c) => new THREE.Color(c));
const stoneGeo = (() => { const g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position, mv = new Map(); for (let i = 0; i < p.count; i++) { const key = [p.getX(i), p.getY(i), p.getZ(i)].map((v) => v.toFixed(3)).join(); if (!mv.has(key)) mv.set(key, 0.78 + 0.4 * hash(mv.size, 5)); const k = mv.get(key); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k); } g.computeVertexNormals(); return g; })();
export function stones(n, o = {}) { const m = M({ color: '#ffffff', roughness: 0.55, metalness: 0, flatShading: true, ...(o.clippingPlanes ? { clippingPlanes: o.clippingPlanes } : {}) }); const I = new THREE.InstancedMesh(stoneGeo, m, n); I.frustumCulled = false; I.castShadow = false; I.receiveShadow = true; for (let i = 0; i < n; i++) I.setColorAt(i, o.paste ? new THREE.Color('#8d8f8f').multiplyScalar(0.92 + 0.16 * hash(i, 3)) : STONE_COL[Math.floor(hash(i, 3) * STONE_COL.length)].clone().lerp(new THREE.Color('#8d8f8f'), o.wet || 0)); return I; }
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _p = new THREE.Vector3();
export function put(I, i, p, size, k = i) { _e.set(hash(k, 11) * 6.28, hash(k, 12) * 6.28, hash(k, 13) * 6.28); _q.setFromEuler(_e); const s = size; _s.set(s * (0.85 + 0.4 * hash(k, 14)), s * (0.7 + 0.3 * hash(k, 15)), s); _p.set(p[0], p[1], p[2]); _m.compose(_p, _q, _s); I.setMatrixAt(i, _m); }
// one stroke's worth of stones on the surface of the plug: volume label q (0…Vs), angle, size — the same pattern is seen in the cylinders and in the pipe
export const NP = 520; export const PAT = Array.from({ length: NP }, (_, i) => ({ q: (i + hash(i, 1)) / NP * PU.Vs, a: hash(i, 2) * TAU, r: 0.009 + 0.0085 * hash(i, 4) }));

// ---------------------------------------------------------------- swept tubes. fr: [{p, u, w, r}] (centre, two unit normals, radius)
// ang [a0, a1]: kept part of the ring (full ring when a1 − a0 = 2π); outer/inner wall + cut edges
function sweep(fr, rad, a0, a1, n, flip = false, U = null) { const P = [], N = [], T = [], I = []; fr.forEach((f, j) => { const r = rad(f, j); for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n, c = Math.cos(a), s = Math.sin(a), nx = [0, 1, 2].map((k) => f.u[k] * c + f.w[k] * s); P.push(f.p[0] + nx[0] * r, f.p[1] + nx[1] * r, f.p[2] + nx[2] * r); const q = flip ? -1 : 1; N.push(nx[0] * q, nx[1] * q, nx[2] * q); T.push(U ? U(f, j) : j / fr.length, i / n); } });
  const m = n + 1; for (let j = 0; j < fr.length - 1; j++) for (let i = 0; i < n; i++) { const a = j * m + i, b = a + 1, c = a + m, d = c + 1; if (flip) I.push(a, c, b, b, c, d); else I.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2)); g.setIndex(I); return g; }
const dbl = (m) => { m.side = THREE.DoubleSide; return m; };
function shell(fr, ri, ro, a0, a1, n, mo, mi, parent) { const full = a1 - a0 > TAU - 1e-3; mesh(sweep(fr, ro, a0, a1, n), dbl(mo), [0, 0, 0], null, parent); mesh(sweep(fr, ri, a0, a1, n, true), dbl(mi), [0, 0, 0], null, parent);
  const strip = (pts) => { const P = [], I = []; pts.forEach(([a, b]) => P.push(...a, ...b)); for (let i = 0; i < pts.length - 1; i++) { const k = 2 * i; I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; };
  const pt = (f, j, a, r) => [0, 1, 2].map((k) => f.p[k] + (f.u[k] * Math.cos(a) + f.w[k] * Math.sin(a)) * r(f, j));
  const cutM = CUT; if (!full) for (const a of [a0, a1]) mesh(strip(fr.map((f, j) => [pt(f, j, a, ri), pt(f, j, a, ro)])), cutM, [0, 0, 0], null, parent, false);
  for (const j of [0, fr.length - 1]) { const e = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; e.push([pt(fr[j], j, a, ri), pt(fr[j], j, a, ro)]); } mesh(strip(e), cutM, [0, 0, 0], null, parent, false); } }
const CUT = dbl(M({ color: '#e3e6ea', roughness: 0.45, metalness: 0.35 }));          // light cut faces (technical section)
const straight = (z0, z1, x, y, n = 2) => Array.from({ length: n }, (_, j) => ({ p: [x, y, lerp(z0, z1, j / (n - 1))], u: [1, 0, 0], w: [0, 1, 0] }));

// =====================================================================================================================
//  PUMP UNIT (frame P of xb-time.js)
// =====================================================================================================================
export function buildPump() {
  const root = new THREE.Group(); root.position.set(...PU.O); root.rotation.x = PU.tilt;
  const G = (n) => { const g = new THREE.Group(); g.name = n; root.add(g); return g; }, A = {};
  const body = M({ color: '#5b6672', roughness: 0.55, metalness: 0.35 }), chrome = M({ color: '#cfd5da', roughness: 0.22, metalness: 0.85 }), steel = M({ color: '#9aa2aa', roughness: 0.4, metalness: 0.75 }), dark = M({ color: '#2a2e34', roughness: 0.6, metalness: 0.4 }), rubber = M({ color: '#17181a', roughness: 0.7 });
  const clip = new THREE.Plane(new THREE.Vector3(0, Math.sin(PU.tilt), -Math.cos(PU.tilt)), PU.O[2] * Math.cos(PU.tilt) - PU.O[1] * Math.sin(PU.tilt));   // keeps z_P < 0
  A.cyl = [];
  // ---- delivery cylinders (upper part cut away), pistons, rods, drive cylinders
  for (const [i, s] of [[0, -1], [1, 1]]) {
    const g = G('cyl' + i), x = s * PU.cx, oM = body.clone(), iM = chrome.clone(), a0 = 158 * DEG, a1 = (360 + 22) * DEG;     // opening faces up
    shell(straight(PU.zb0, -0.03, x, 0), () => PU.r, () => PU.ro, a0, a1, 26, oM, iM, g);
    for (const z of [PU.zb0 + 0.03, -0.055]) mesh(new THREE.TorusGeometry(PU.ro + 0.012, 0.016, 8, 30, a1 - a0), steel, [x, 0, z], [0, 0, a0], g);          // end flanges
    // role lamp strips along the two cut edges (orange = pushing, blue = sucking)
    const roleM = M({ color: '#ffffff', roughness: 0.4, emissive: '#ffffff', emissiveIntensity: 0 }); for (const a of [a0, a1]) mesh(box(0.012, 0.012, 1.98), roleM, [x + Math.cos(a) * (PU.ro + 0.004), Math.sin(a) * (PU.ro + 0.004), -1.04], null, g, false);
    // concrete plug: fixed to the piston face, clipped at the opening
    const cm = pasteMat(1, 1, { clippingPlanes: [clip] }); cm.userData.tex.forEach((q) => { q.repeat.set(2, 4.4); }); const plug = new THREE.Group(); g.add(plug);
    const pg = cyl(PU.r * 0.965, PU.r * 0.965, PU.L, 32, true); pg.rotateX(Math.PI / 2); mesh(pg, dbl(cm), [0, 0, PU.L / 2], null, plug);
    const st = stones(NP, { clippingPlanes: [clip] }); plug.add(st); PAT.forEach((o, j) => put(st, j, [Math.cos(o.a) * PU.r * 0.89, Math.sin(o.a) * PU.r * 0.89, PU.L - o.q / PU.A], o.r));
    const cap = mesh(new THREE.CircleGeometry(PU.r * 0.965, 30), cm, [0, 0, 0], null, plug); cap.visible = false;
    // concrete piston (rubber cup with steel plate), rod, drive piston
    const pis = new THREE.Group(); g.add(pis); const rodM = chrome.clone(), headM = steel.clone(), headR = rubber.clone(); const D = (r, w, z, m) => mesh(cyl(r, r, w, 30), m, [0, 0, z], [Math.PI / 2, 0, 0], pis);
    D(PU.r * 0.985, 0.075, -0.0375, headR); D(PU.r * 0.9, 0.03, -0.09, headM); D(PU.r * 0.985, 0.03, -0.118, headR); D(PU.rod, PU.zrod - 0.13, -(PU.zrod + 0.13) / 2, rodM); D(PU.rd * 0.985, 0.09, -PU.zrod - 0.045, steel); D(PU.rd * 0.995, 0.02, -PU.zrod - 0.045, rubber);
    pis.position.set(x, 0, 0); plug.position.set(x, 0, 0);
    // drive cylinder: barrel cut open; oil on both sides of the drive piston
    const dg = G('drv' + i), dO = M({ color: '#7b858f', roughness: 0.5, metalness: 0.4 });
    shell(straight(PU.zd1, PU.zb1, x, 0), () => PU.rd, () => PU.rd + 0.018, a0, a1, 22, dO, iM, dg);
    mesh(cyl(PU.rd + 0.03, PU.rd + 0.03, 0.05, 26), dark, [x, 0, PU.zd1 - 0.025], [Math.PI / 2, 0, 0], dg); mesh(cyl(PU.rd + 0.03, PU.rd + 0.03, 0.05, 26), dark, [x, 0, PU.zb1 - 0.025], [Math.PI / 2, 0, 0], dg);
    const oil = (c) => { const m = M({ color: c, roughness: 0.25, emissive: c, emissiveIntensity: 0.35, transparent: true, opacity: 0.86 }); const o = mesh((() => { const q = cyl(PU.rd * 0.96, PU.rd * 0.96, 1, 26); q.rotateX(Math.PI / 2); return q; })(), m, [x, 0, 0], null, dg, false); return { o, m }; };
    const oilP = oil('#ff8a2a'), oilR = oil('#4aa8ff');
    // oil ports: piston side (front end) and rod side
    for (const z of [PU.zd1 + 0.05, PU.zb1 - 0.1]) mesh(cyl(0.028, 0.028, 0.1, 12), steel, [x + s * (PU.rd + 0.05), 0, z], [0, 0, Math.PI / 2], dg);
    // water that follows the back of the concrete piston (from the water box), and the slump of concrete in front of the opening (two cylinders, no valve yet)
    const wM = M({ color: '#4aa3c8', roughness: 0.12, transparent: true, opacity: 0.4, emissive: '#1d6f95', emissiveIntensity: 0.3, depthWrite: false }), wat = mesh((() => { const q = new THREE.CylinderGeometry(PU.r * 0.95, PU.r * 0.95, 1, 26, 1, false, Math.PI * 0.42, Math.PI * 1.16); q.rotateX(Math.PI / 2); return q; })(), wM, [x, 0, 0], null, g, false);
    const slM = pasteMat(1, 1), slump = mesh((() => { const q = new THREE.SphereGeometry(1, 30, 20), p = q.attributes.position; for (let j = 0; j < p.count; j++) { const v = [p.getX(j), p.getY(j), p.getZ(j)], b = 1 + 0.07 * Math.sin(v[0] * 6 + 1) * Math.cos(v[2] * 7) + 0.05 * Math.sin(v[1] * 11 + v[0] * 4); p.setXYZ(j, v[0] * b, v[1] * b, v[2] * b); } q.computeVertexNormals(); return q; })(), slM, [x, 0, 0], null, g, false); slump.visible = false;
    A.cyl.push({ rodM, headM, headR, dO, wM, wat, slump, slM, g, dg, x, s, pis, plug, roleM, oM, oilP, oilR, st, cm });
  }
  // rod-side link pipe between the two drive cylinders (the oil that leaves one rod side pulls the other piston back)
  { const g = G('link'), z = PU.zb1 - 0.1, y = -0.16, x = PU.cx + PU.rd + 0.1, m = M({ color: '#4aa8ff', roughness: 0.4, metalness: 0.2 }); A.linkM = m; const pts = [[-x, 0, z], [-x, y, z], [x, y, z], [x, 0, z]]; for (let i = 0; i < 3; i++) rod(pts[i], pts[i + 1], 0.02, m, g); for (const q of pts) mesh(new THREE.SphereGeometry(0.021, 10, 8), m, q, null, g);
    A.link = part(g); }
  // ---- water box: open steel box between the barrels, water surface, tie rods
  { const g = G('water'), zc = (PU.zb0 + PU.zb1) / 2, w = 0.72, h = 0.42, d = PU.zb0 - PU.zb1; const m = M({ color: '#7b858f', roughness: 0.5, metalness: 0.35 });
    mesh(box(w, 0.02, d), m, [0, -h / 2, zc], null, g); for (const s of [-1, 1]) mesh(box(0.02, h, d), m, [s * w / 2, 0, zc], null, g);
    for (const z of [PU.zb0, PU.zb1]) { const sh = new THREE.Shape(); sh.moveTo(-w / 2, -h / 2); sh.lineTo(w / 2, -h / 2); sh.lineTo(w / 2, h / 2); sh.lineTo(-w / 2, h / 2); sh.closePath(); for (const s of [-1, 1]) { const q = new THREE.Path(); q.absarc(s * PU.cx, 0, z === PU.zb0 ? PU.r : PU.rod + 0.004, 0, TAU, true); sh.holes.push(q); } mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.02, bevelEnabled: false, curveSegments: 18 }), m, [0, 0, z - 0.01], null, g); }
    A.waterM = M({ color: '#4aa3c8', roughness: 0.12, metalness: 0.1, transparent: true, opacity: 0.62, emissive: '#1d6f95', emissiveIntensity: 0.25 }); mesh(box(w - 0.03, 0.27, d - 0.03), A.waterM, [0, -h / 2 + 0.145, zc], null, g, false);
    A.boxM = m; for (const s of [-1, 1]) for (const y of [-0.17, 0.17]) rod([s * 0.32, y, PU.zb0], [s * 0.32, y, -0.05], 0.011, steel, g); }
  // ---- hopper. Section corners at height y; the rear wall leans back with height
  const H = PU.hop, zR = (y) => lerp(H.z1b, H.z1t, (y - H.yb) / (H.yt - H.yb));
  const hopM = dbl(M({ color: '#66727f', roughness: 0.62, metalness: 0.3 }));
  const quad = (a, b, c, d, m, parent) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...c, ...d], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals(); return mesh(g, m, [0, 0, 0], null, parent); };
  const hopL = G('hopL'), hopR = G('hopR'), hopF = G('hopF'), hopB = G('hopB');
  for (const [s, g] of [[-1, hopL], [1, hopR]]) { quad([s * H.xm, H.ym, -0.03], [s * H.xt, H.yt, -0.03], [s * H.xt, H.yt, zR(H.yt)], [s * H.xm, H.ym, zR(H.ym)], hopM, g); mesh(box(0.05, 0.05, H.z1t + 0.05), hopM, [s * (H.xt + 0.01), H.yt, H.z1t / 2], null, g);
    for (const z of [0.2, 0.62]) { const r = mesh(box(0.03, 0.72, 0.05), hopM, [s * ((H.xm + H.xt) / 2 + 0.03), (H.ym + H.yt) / 2, z], [0, 0, -s * Math.atan2(H.xt - H.xm, H.yt - H.ym)], g); } }
  for (const s of [-1, 1]) quad([s * H.xb, H.yb, -0.03], [s * H.xm, H.ym, -0.03], [s * H.xm, H.ym, zR(H.ym)], [s * H.xb, H.yb, zR(H.yb)], hopM, hopF);
  quad([-H.xb, H.yb, 0], [H.xb, H.yb, 0], [H.xb, H.yb, zR(H.yb)], [-H.xb, H.yb, zR(H.yb)], hopM, hopF);
  { const outline = (sh, f = (y) => y) => { sh.moveTo(-H.xb, f(H.yb)); sh.lineTo(H.xb, f(H.yb)); sh.lineTo(H.xm, f(H.ym)); sh.lineTo(H.xt, f(H.yt)); sh.lineTo(-H.xt, f(H.yt)); sh.lineTo(-H.xm, f(H.ym)); sh.closePath(); };
    const f = new THREE.Shape(); outline(f); for (const s of [-1, 1]) { const q = new THREE.Path(); q.absarc(s * PU.cx, 0, PU.r + 0.004, 0, TAU, true); f.holes.push(q); }
    mesh(new THREE.ExtrudeGeometry(f, { depth: 0.056, bevelEnabled: false, curveSegments: 24 }), hopM, [0, 0, -0.06], null, hopF);
    // rear wall: drawn in its own sloping plane, hole for the outlet
    const sl = Math.atan2(H.z1t - H.z1b, H.yt - H.yb), k = 1 / Math.cos(sl), b = new THREE.Shape(); outline(b, (y) => (y - H.yb) * k); const q = new THREE.Path(); q.absellipse(0, (PU.piv - H.yb) * k, 0.125, 0.125 * k, 0, TAU, true); b.holes.push(q);
    const o = mesh(new THREE.ExtrudeGeometry(b, { depth: 0.02, bevelEnabled: false, curveSegments: 24 }), hopM, [0, H.yb, H.z1b], [sl, 0, 0], hopB); mesh(box(2 * H.xt + 0.1, 0.05, 0.05), hopM, [0, H.yt, H.z1t + 0.02], null, hopB); mesh(box(2 * H.xt + 0.1, 0.05, 0.05), hopM, [0, H.yt, -0.04], null, hopF); }
  // spectacle (wear) plate with the two openings
  { const sh = new THREE.Shape(); const w = 0.355, h = 0.185, r = 0.14; sh.moveTo(-w + r, -h); sh.lineTo(w - r, -h); sh.quadraticCurveTo(w, -h, w, -h + r); sh.lineTo(w, h - r); sh.quadraticCurveTo(w, h, w - r, h); sh.lineTo(-w + r, h); sh.quadraticCurveTo(-w, h, -w, h - r); sh.lineTo(-w, -h + r); sh.quadraticCurveTo(-w, -h, -w + r, -h);
    for (const s of [-1, 1]) { const q = new THREE.Path(); q.absarc(s * PU.cx, 0, PU.r, 0, TAU, true); sh.holes.push(q); }
    A.specM = M({ color: '#d7c79a', roughness: 0.28, metalness: 0.75 }); const g = G('spec'); mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.028, bevelEnabled: false, curveSegments: 30 }), A.specM, [0, 0, -0.03], null, g);
    for (const x of [-0.31, 0, 0.31]) for (const y of [-0.15, 0.15]) mesh(cyl(0.012, 0.012, 0.02, 6), dark, [x, y, 0.0], [Math.PI / 2, 0, 0], g); A.role = [-1, 1].map((s) => { const m = M({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0, transparent: true, opacity: 0, roughness: 0.4 }); mesh(new THREE.TorusGeometry(PU.r + 0.008, 0.012, 8, 40), m, [s * PU.cx, 0, 0.004], null, g, false); return m; }); }
  // ---- agitator: one stub shaft with paddles from each side wall, hydraulic motor outside
  A.agit = []; { const ag = PU.ag, agM = M({ color: '#7d6f56', roughness: 0.55, metalness: 0.45 }); for (const s of [-1, 1]) { const p = new THREE.Group(), g = G('ag' + s); p.position.set(0, ag.y, ag.z); g.add(p); rod([s * (ag.x0 + 0.02), 0, 0], [s * 0.88, 0, 0], 0.032, agM, p, 14); mesh(cyl(0.05, 0.05, 0.06, 16), agM, [s * (ag.x0 + 0.03), 0, 0], [0, 0, Math.PI / 2], p);
      for (const [j, xx] of [ag.x0 + 0.08, ag.x1 - 0.05].entries()) for (const q of [0, 1]) { const b = new THREE.Group(); b.rotation.x = q * Math.PI + j * Math.PI / 2; p.add(b); mesh(box(0.022, ag.r - 0.05, 0.03), agM, [s * xx, (ag.r - 0.05) / 2, 0], null, b); mesh(box(0.11, 0.055, 0.016), agM, [s * xx, ag.r - 0.05, 0.004], [0.5, 0, 0], b); }
      mesh(cyl(0.085, 0.085, 0.16, 20), dark, [s * 0.94, ag.y, ag.z], [0, 0, Math.PI / 2], g); A.agit.push(p); } }
  // ---- grate over the hopper + rubber apron rails
  { const g = G('grate'), m = M({ color: '#3d434b', roughness: 0.6, metalness: 0.5 }), y = 0.565, z1 = zR(y) - 0.02; for (let i = 0; i <= 16; i++) rod([-0.96 + i * 0.12, y, 0.02], [-0.96 + i * 0.12, y, z1], 0.009, m, g, 6); for (let i = 0; i <= 6; i++) rod([-0.97, y + 0.012, 0.03 + i * (z1 - 0.05) / 6], [0.97, y + 0.012, 0.03 + i * (z1 - 0.05) / 6], 0.009, m, g, 6); }
  // ---- S-tube (rotates about the pivot axis): wall cut open on top, wear ring, web + shaft, lever
  const S = new THREE.Group(); S.position.set(0, PU.piv, 0); const sG = G('S'); sG.add(S); A.S = S;
  { const N = 44, fr = []; for (let j = 0; j <= N; j++) { const z = j / N * PU.SL, q = K.sLocal(z), a = K.sLocal(Math.max(0, z - 0.005)), b = K.sLocal(Math.min(PU.SL, z + 0.005)), d = K.norm(K.sub(b, a)); const w = K.norm([0, d[2], -d[1]]); fr.push({ p: q, u: [1, 0, 0], w, z, r: K.sRad(z), v: 0 }); }
    A.sFr = fr; const out = M({ color: '#d9a441', roughness: 0.42, metalness: 0.45 }), inn = M({ color: '#b9bfc5', roughness: 0.4, metalness: 0.6 }); A.sM = out; const ro = (f) => f.r + PU.wall, ri = (f) => f.r;
    const pick = (a, b) => fr.filter((f) => f.z >= a - 1e-6 && f.z <= b + 1e-6);
    shell(pick(0.036, 0.11), ri, ro, 0, TAU, 40, out, inn, S); shell(pick(0.109, 0.62), ri, ro, 158 * DEG, 382 * DEG, 30, out, inn, S); shell(pick(0.618, PU.SL), ri, ro, 0, TAU, 40, out, inn, S);
    // wear ring (on the plate) — harder, brighter ring
    A.ringM = M({ color: '#e8d9a8', roughness: 0.22, metalness: 0.85 }); shell(straight(0.002, 0.042, 0, -PU.R).map((f) => f), () => PU.r, () => PU.ringR - 0.012, 0, TAU, 44, A.ringM, A.ringM, S);
    // web between the shaft and the tube mouth, shaft through the front wall, lever outside
    const yW = -PU.R + PU.r + 0.012, sh = new THREE.Shape(); sh.moveTo(-0.05, 0.05 - yW); sh.lineTo(0.05, 0.05 - yW); sh.lineTo(0.075, 0); sh.lineTo(-0.075, 0); sh.closePath(); A.web = mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.055, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2 }), out.clone(), [0, yW, 0.012], null, S);      // own material: it is not wiped but grows out of the tube mouth
    A.shaft = mesh(cyl(0.045, 0.045, 0.2, 22), chrome, [0, 0, -0.06], [Math.PI / 2, 0, 0], S);
    mesh(cyl(0.075, 0.075, 0.06, 22), dark, [0, 0, -0.15], [Math.PI / 2, 0, 0], S); const lv = new THREE.Shape(); lv.moveTo(-0.055, 0); lv.lineTo(0.055, 0); lv.lineTo(0.03, 0.2); lv.lineTo(-0.03, 0.2); lv.closePath(); mesh(new THREE.ExtrudeGeometry(lv, { depth: 0.04, bevelEnabled: false }), out, [0, 0, -0.17], null, S); mesh(new THREE.SphereGeometry(0.04, 16, 12), chrome, [0, 0.2, -0.15], null, S);
    // concrete inside the S-tube; the texture runs with the pumped volume
    const cm = pasteMat(1, 1); cm.userData.tex.forEach((q) => q.repeat.set(1, 2)); const uv = (f) => { let v = 0; const i = f.z / PU.SL * K.NSZ, k = Math.min(K.NSZ - 1, Math.floor(i)); v = lerp(K.SV[k], K.SV[k + 1], i - k); return v / VT; }; mesh(sweep(fr, (f) => f.r * 0.965, 0, TAU, 30, false, uv), cm, [0, 0, 0], null, S); mesh(new THREE.CircleGeometry(PU.r * 0.97, 30), cm, [0, -PU.R, 0.004], [0, Math.PI, 0], S); A.sConc = cm;
    A.sStones = stones(900); S.add(A.sStones); }
  // front-wall shaft seal + two opposed plunger cylinders on the lever
  { const g = G('plg'), m = M({ color: '#d9a441', roughness: 0.42, metalness: 0.4 }); A.plgM = m; mesh(cyl(0.075, 0.075, 0.03, 22), dark, [0, PU.piv, -0.075], [Math.PI / 2, 0, 0], g); A.plg = [-1, 1].map((s) => { const b = new THREE.Group(); b.position.set(s * 0.6, PU.piv + 0.185, -0.15); g.add(b); mesh(cyl(0.05, 0.05, 0.3, 20), m, [0, 0.15, 0], null, b); mesh(cyl(0.056, 0.056, 0.04, 20), dark, [0, 0.31, 0], null, b); const r = mesh(cyl(0.03, 0.03, 0.34, 16), chrome, [0, 0.3, 0], null, b); mesh(box(0.05, 0.1, 0.06), dark, [s * 0.62, PU.piv + 0.13, -0.15], null, g); return { b, r, s }; }); }
  // outlet bearing housing on the rear wall
  { const g = G('collar'), z0 = PU.SL - 0.03; shell(straight(z0, 1.0, 0, PU.piv), () => PU.rS1 + PU.wall + 0.004, () => 0.15, 0, TAU, 36, steel, steel, g); mesh(new THREE.TorusGeometry(0.135, 0.02, 8, 36), dark, [0, PU.piv, 1.0], null, g);
    A.fixM = M({ color: '#e0a21c', emissive: '#ffb21c', emissiveIntensity: 0, transparent: true, opacity: 0, roughness: 0.4 }); mesh(new THREE.TorusGeometry(0.165, 0.016, 10, 44), A.fixM, [0, PU.piv, 1.03], null, g, false); }
  // ---- concrete in the hopper: bed (scene cut) and full level; loose lumps + stones that stream toward the sucking opening
  const field = (y0, amp, x0, z0, z1, seed) => { const nx = 46, nz = 26, g = new THREE.PlaneGeometry(1, 1, nx, nz), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) { const u = uv.getX(i), v = uv.getY(i), x = lerp(-x0, x0, u), z = lerp(z0, z1, v); const h = amp * (Math.sin(x * 13 + seed) * Math.cos(z * 15 + seed * 2) * 0.5 + Math.sin(x * 31 + z * 27) * 0.25 + (hash(i, seed) - 0.5) * 0.7); p.setXYZ(i, x, y0 + h, z); uv.setXY(i, x * 2.4, z * 2.4); } g.computeVertexNormals(); const ix = g.index; g.computeVertexNormals(); return g; };
  { const g = G('bed'), cm = pasteMat(1, 1); mesh(field(-0.115, 0.026, 0.70, 0.004, 0.8, 3), dbl(cm), [0, 0, 0], null, g); const s = stones(230); let n = 0; for (let i = 0; n < 230; i++) { const x = (hash(i, 31) - 0.5) * 1.3, z = 0.03 + hash(i, 32) * 0.72; put(s, n++, [x, -0.118 + 0.016 * hash(i, 33), z], 0.009 + 0.011 * hash(i, 34), i); } g.add(s); A.bed = g; }
  { const g = G('full'), cm = pasteMat(1, 1); mesh(field(0.44, 0.05, 0.915, 0.012, zR(0.44) - 0.01, 5), dbl(cm), [0, 0, 0], null, g); const s = stones(520); for (let n = 0; n < 520; n++) put(s, n, [(hash(n, 41) - 0.5) * 1.8, 0.44 + 0.03 * hash(n, 43), 0.03 + hash(n, 42) * 0.92], 0.010 + 0.013 * hash(n, 44)); g.add(s); A.full = part(g); }
  A.flow = [-1, 1].map((s) => { const I = stones(130, { wet: 0.6 }), J = stones(70, { paste: true }); const g = G('flow' + s); g.add(I, J); return { s, I, J, g }; });
  for (const c of root.children) A[c.name] = A[c.name] || c;
  A.hopRp = part(hopR); A.hopBp = part(hopB); A.grateP = part(A.grate);
  return { root, A };
}
const VT = 0.0062;       // concrete volume of one texture tile (m³): 0,5 m of DN 125 pipe
export { VT };
// stones streaming in the hopper to the opening on side s: progress 0 (upper hopper) → 1 (at the opening), driven by the sucked volume
export function streamPos(s, i, w) {
  const a = hash(i, 51) * TAU, q = Math.sqrt(hash(i, 52)) * PU.r * 0.86, E = [s * PU.cx + Math.cos(a) * q, Math.sin(a) * q, -0.005];
  const S0 = [s * (0.1 + 0.5 * hash(i, 53)), -0.125 + 0.03 * hash(i, 54), 0.16 + 0.46 * hash(i, 55)];
  const C = [lerp(S0[0], E[0], 0.7), Math.max(E[1] * 0.9, -0.1), 0.13 + 0.08 * hash(i, 57)], u = Math.pow(w, 1.5), m = 1 - u; return [0, 1, 2].map((k) => m * m * S0[k] + 2 * m * u * C[k] + u * u * E[k]);
}

// =====================================================================================================================
//  CONCRETE LINE: core (scrolling paste) + stones in a window, glass/steel pipe with couplings along the whole path (working pose)
// =====================================================================================================================
export function buildLine() {
  const g = new THREE.Group(), A = { g }, fr = K.PATH.filter((q, i) => i % 1 === 0);
  const cm = pasteMat(1, 1); cm.userData.tex.forEach((q) => q.repeat.set(1, 1)); A.coreM = cm; A.core = mesh(sweep(fr, (f) => f.r * 0.955, 0, TAU, 16, false, (f) => f.v / VT), cm, [0, 0, 0], null, g, true);
  const pipeFr = fr.filter((f) => f.s <= K.hoseS0 + 0.05), hoseFr = fr.filter((f) => f.s >= K.hoseS0);
  // transparent pipe (seen while the camera follows the concrete)
  A.glassM = M({ color: '#cfe4ee', roughness: 0.08, metalness: 0.0, transparent: true, opacity: 1, depthWrite: false }); A.glassM.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'float fz = 1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))); diffuseColor.a = mix(0.10, 0.92, pow(fz, 2.2)); outgoingLight = mix(outgoingLight, vec3(0.86, 0.95, 1.0), 0.25 * fz);\n#include <opaque_fragment>'); }; A.glass = mesh(sweep(pipeFr, (f) => f.r + 0.009, 0, TAU, 20), A.glassM, [0, 0, 0], null, g, false);
  // couplings: every 3 m on straights and at both ends of every elbow
  const clM = M({ color: '#e2b13c', roughness: 0.4, metalness: 0.5 }), cg = new THREE.Group(); g.add(cg); let last = -9; const clamps = [];
  for (let i = 1; i < pipeFr.length - 1; i++) { const a = pipeFr[i - 1], b = pipeFr[i]; const edge = a.elb !== b.elb; if ((edge || b.s - last > 3) && b.s > 0.35 && b.s < K.MARK.A - 0.25) { if (b.s - last < 0.1) continue; clamps.push(b); last = b.s; } }
  const tg = new THREE.TorusGeometry(1, 0.2, 8, 22); for (const f of clamps) { const m = mesh(tg, clM, f.p, null, cg); m.scale.setScalar(f.r + 0.018); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), v3(f.d)); }
  A.clamps = cg; A.clM = clM; A.hoseFr = hoseFr;
  // steel pipe on the truck (the boom sections carry their own steel pipes)
  const steelM = M({ color: '#c3c9cf', roughness: 0.38, metalness: 0.55 }); A.steelM = steelM; A.steel = mesh(sweep(pipeFr.filter((f) => f.s < K.MARK.A - 0.25), (f) => f.r + 0.008, 0, TAU, 18), steelM, [0, 0, 0], null, g);
  // rubber end hose
  A.hoseM = M({ color: '#24262a', roughness: 0.85 }); A.hose = mesh(sweep(hoseFr, (f) => f.r + 0.014, 0, TAU, 18), A.hoseM, [0, 0, 0], null, g);
  A.stones = stones(2600); g.add(A.stones); return A;
}

// =====================================================================================================================
//  BOOM: turret + 4 sections (each with its own pipe, elbows, joint cheeks, cylinder and links). Same transform rules as XB.boom().
// =====================================================================================================================
export function buildBoom() {
  const g = new THREE.Group(), A = { g }, red = M({ color: '#d2452a', roughness: 0.38, metalness: 0.15 }), redD = M({ color: '#a83420', roughness: 0.45, metalness: 0.2 }), dark = M({ color: '#2b2f35', roughness: 0.55, metalness: 0.4 }), chrome = MAT.chrome, pipeM = M({ color: '#c3c9cf', roughness: 0.38, metalness: 0.55 }), clM = M({ color: '#e2b13c', roughness: 0.4, metalness: 0.5 }); A.pipeMats = [];
  g.position.set(...BM.base);
  // turret column (turns with the boom): slewing ring, tapering column with two cheeks that carry pin A
  const by = BM.base[1]; mesh(cyl(0.62, 0.66, 0.12, 40), dark, [0, 2.42 - by, 0], null, g); mesh(cyl(0.36, 0.52, 0.42, 32), red, [0, 2.69 - by, 0], null, g);
  for (const s of [-1, 1]) { const p = sideExtrude([[-0.34, 2.72 - by], [0.42, 2.72 - by], [0.2, 0.1], [0.1, 0.22], [-0.1, 0.22], [-0.2, 0.1]], 0.05, 0.008); mesh(p, red, [s * 0.26, 0, 0], null, g); }
  mesh(cyl(0.06, 0.06, 0.64, 20), chrome, [0, 0, 0], [0, 0, Math.PI / 2], g);
  // lift cylinders (one each side of section 1)
  A.lift = [-1, 1].map((s) => { const b = new THREE.Group(); g.add(b); const c = mesh(cyl(0.075, 0.075, 1, 18), dark, [0, 0, 0], null, g), r = mesh(cyl(0.042, 0.042, 1, 14), chrome, [0, 0, 0], null, g); mesh(box(0.1, 0.16, 0.16), red, [s * 0.34, -0.93, 0.33], null, g); return { s, c, r }; });
  A.sec = BM.L.map((L, k) => {
    const h = BM.hh[k], w = BM.hw[k], yi = BM.yin[k], yo = BM.yout[k], f = new THREE.Group(); g.add(f);
    // welded box beam: tapers toward the tip (section 1 is deeper, on its upper side)
    const up = k === 0 ? 0.16 : 0, z0 = k ? -0.16 : -0.14, z1 = k < 3 ? L - 0.34 : L - 0.05; mesh(sideExtrude([[z0, -h * 0.75], [0.5, -h], [z1, -h * 0.86], [z1, h * 0.86], [L * 0.45, h + up * 0.75], [1.2, h + up], [z0, h * 0.8]], 2 * w, 0.012), k % 2 ? redD : red, [0, 0, 0], null, f);
    if (k > 0) mesh(cyl(0.17, 0.17, 2 * w, 24), k % 2 ? redD : red, [0, yi, 0], [0, 0, Math.PI / 2], f);
    if (k < 3) for (const s of [-1, 1]) { const sg = Math.sign(yo); mesh(sideExtrude([[L - 0.95, -h * 0.8], [L - 0.95, h * 0.8], [L - 0.1, h * 0.8 * -sg + 0], [L + 0.19, yo + 0.05 * -sg], [L + 0.13, yo + 0.16 * sg], [L - 0.13, yo + 0.16 * sg], [L - 0.5, h * sg]].map(([z, y]) => [z, y]), 0.024, 0.004), k % 2 ? redD : red, [s * (w + 0.0135), 0, 0], null, f); mesh(cyl(0.12, 0.12, 0.03, 20), dark, [s * (w + 0.035), yo, L], [0, 0, Math.PI / 2], f); }
    // delivery pipe of this section, from the in-pin to the out-pin, on its own side; elbows turn into the pin axis (rotating couplings)
    const s = BM.side[k], x = s * BM.lat, pm = pipeM.clone(); A.pipeMats.push(pm); const R = BM.R, pa = [x, yi, 0], pb = [x, yo, L], d = K.norm(K.sub(pb, pa)), a = K.add(pa, d, R), b = K.add(pb, d, k < 3 ? -R : -0.22);
    const pr = K.RP + 0.008; rod(a, b, pr, pm, f, 18);
    const elbow = (c, d1, d2) => { const fr = []; for (let j = 0; j <= 9; j++) { const q = j / 9 * Math.PI / 2; const C = K.add(K.add(c, d1, R), d2, R), p = K.add(K.add(C, d2, -R * Math.cos(q)), d1, -R * Math.sin(q)); const tn = K.norm(K.add(K.V3([0, 0, 0], d1, -Math.cos(q)), d2, Math.sin(q))), u = K.norm(K.cross(d1, d2)); fr.push({ p, u, w: K.cross(tn, u) }); } mesh(dblG(sweep(fr, () => pr, 0, TAU, 16)), dbl(pm), [0, 0, 0], null, f); };
    const lat = [-s, 0, 0], latO = [s, 0, 0], back = [-d[0], -d[1], -d[2]];
    // in-elbow: section 1 comes from the outside riser; the others from the pin axis (through the hollow pin). out-elbow into the next pin axis
    elbow(pa, d, k === 0 ? latO : lat); if (k < 3) { elbow(pb, back, lat); rod([s * (BM.lat - R), yo, L], [-s * (BM.lat - R), yo, L], pr, pm, f, 16); }
    const ring = (p, dir) => { const m = mesh(new THREE.TorusGeometry(pr + 0.012, 0.015, 8, 20), clM, p, null, f); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), v3(dir)); };
    ring(a, d); ring(b, d); for (let q = 3; q < L - 1; q += 3) ring(K.add(pa, d, q), d); if (k) ring([-s * 0 + x - s * R, yi, 0], [1, 0, 0]); if (k < 3) ring([x - s * R, yo, L], [1, 0, 0]);
    for (let q = 1.3; q < L - 0.8; q += 2.1) { const p = K.add(pa, d, q); rod([s * w, p[1], p[2]], [x - s * pr, p[1], p[2]], 0.02, dark, f, 8); }          // pipe brackets
    // hydraulic cylinder + links for the next joint, on the side away from the pipe
    let act = null; if (k < 3) { const m = -s * (w + 0.1); act = { m, sg: -Math.sign(yo), c: mesh(cyl(0.06, 0.06, 1.25, 16), dark, [0, 0, 0], null, f), r: mesh(cyl(0.034, 0.034, 1.5, 12), chrome, [0, 0, 0], null, f), l1: mesh(roundedBox(0.03, 0.65, 0.075, 0.012), redD, [0, 0, 0], null, f), l2: mesh(roundedBox(0.03, 0.65, 0.075, 0.012), redD, [0, 0, 0], null, f) }; rod([-s * w, 0, L - 2.65], [m, 0, L - 2.65], 0.035, dark, f); rod([-s * w, act.sg * 0.1, L - 0.62], [m, act.sg * 0.1, L - 0.62], 0.03, dark, f); }
    if (k > 0) { const m = BM.side[k - 1] * -1 * (BM.hw[k - 1] + 0.1), sg = -Math.sign(BM.yout[k - 1]); rod([Math.sign(m) * w, sg * 0.1, 0.45], [m, sg * 0.1, 0.45], 0.03, dark, f); }
    // hydraulic hoses along the beam
    mesh(box(0.05, 0.03, L - 1.2), MAT.black, [s * (w + 0.02), 0, L / 2], null, f);
    return { f, act, L };
  });
  A.beamMats = [red, redD];
  A.pose = (q) => {
    g.rotation.y = q.psi * DEG; const B = K.boom({ ...q, psi: 0 });
    B.F.forEach((s, k) => { const f = A.sec[k].f; f.position.set(s.O[0] - BM.base[0], s.O[1] - BM.base[1], s.O[2] - BM.base[2]); f.rotation.x = -s.a; });
    // lift cylinders (boom plane: z = u, y up)
    const a = q.a1 * DEG, lug = [Math.cos(a) * 0.95 + Math.sin(a) * 0.2, Math.sin(a) * 0.95 - Math.cos(a) * 0.2], b0 = [0.33, -0.93], Ll = Math.hypot(lug[0] - b0[0], lug[1] - b0[1]); for (const c of A.lift) { const x = c.s * 0.34, P = (u) => [x, lerp(b0[1], lug[1], u), lerp(b0[0], lug[0], u)]; between(c.c, P(0), P(0.9 / Ll)); c.c.scale.y = 0.9; between(c.r, P(0.5 / Ll), P(1)); c.r.scale.y = Ll - 0.5; }
    const bs = [q.b2, q.b3, q.b4]; for (let k = 0; k < 3; k++) { const s = A.sec[k], ac = s.act, P = K.linkP ? null : link(k, bs[k]); const E = [ac.m, 0, s.L - 2.65], Rk = [ac.m, ac.sg * 0.1, s.L - 0.62], p = [ac.m, P.p[1], P.p[0]], lg = [ac.m, P.l[1], P.l[0]]; const dl = K.len(K.sub(p, E)), at = (d) => K.V3(E, p, d / dl); between(ac.c, at(0), at(1.25)); between(ac.r, at(dl - 1.5), p); between(ac.l1, Rk, p); between(ac.l2, p, lg); }
  };
  // 4-bar linkage at joint k (section-k frame): rocker pivot, lug on section k+1, link pin P
  function link(k, beta) { const L = BM.L[k], yo = BM.yout[k], sg = -Math.sign(yo), a = 0.65, b = 0.65, R = [L - 0.62, sg * 0.1], be = beta * DEG, lx = 0.45, ly = sg * 0.31, l = [L + lx * Math.cos(be) - ly * Math.sin(be), yo + lx * Math.sin(be) + ly * Math.cos(be)], d = Math.hypot(l[0] - R[0], l[1] - R[1]), q = Math.min(1, d / (a + b)), h = a * Math.sqrt(Math.max(0, 1 - q * q)), ux = (l[0] - R[0]) / d, uy = (l[1] - R[1]) / d; return { l, p: [(l[0] + R[0]) / 2 - uy * h * sg, (l[1] + R[1]) / 2 + ux * h * sg] }; }
  return A;
}
const dblG = (g) => g;

// =====================================================================================================================
//  PUMP TRUCK (3 axles, 6 × 4): cab-over chassis, deck, outriggers, engine + hydraulic pump (seen when the shell is faded)
// =====================================================================================================================
const FA = -4.2, RA = [1.75, 3.1];
function chassis(g, z0, z1, o = {}) { for (const s of [-1, 1]) mesh(box(0.09, 0.28, z1 - z0), MAT.chassis, [s * 0.43, 0.93, (z0 + z1) / 2], null, g); for (const z of o.cross || []) mesh(box(0.78, 0.1, 0.1), MAT.chassis, [0, 0.86, z], null, g); }
function lights(g, z, y = 0.95) { for (const s of [-1, 1]) { mesh(roundedBox(0.42, 0.15, 0.06, 0.02), MAT.black, [s * 0.86, y, z], null, g); mesh(box(0.14, 0.1, 0.02), MAT.red, [s * 0.76, y, z + 0.035], null, g, false); mesh(box(0.1, 0.1, 0.02), MAT.amber, [s * 0.92, y, z + 0.035], null, g, false); mesh(box(0.08, 0.1, 0.02), MAT.lens, [s * 1.02, y, z + 0.035], null, g, false); } }
export function buildTruck() {
  const g = new THREE.Group(), A = { g };
  const base = new THREE.Group(); g.add(base); chassis(base, -5.4, 3.95, { cross: [-4.8, -3.3, -1.4, 0.2, 2.42, 3.85] });
  axle(FA, 2.06, false, base, true); for (const z of RA) axle(z, 1.84, true, base);
  for (const s of [-1, 1]) { for (const z of RA) { const m = mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.62, 22, 1, true, Math.PI * 0.5 + 0.35, Math.PI - 0.7), dbl(paint('#1b1d20', 0.8)), [s * 0.94, 0.535, z], [0, 0, Math.PI / 2], base); } mesh(box(0.6, 0.5, 0.02), MAT.black, [s * 0.94, 0.55, 3.78], null, base); }
  mesh(roundedBox(0.5, 0.52, 1.25, 0.16), MAT.alu, [-0.88, 0.7, -2.35], null, base); for (const z of [-2.7, -2.0]) mesh(box(0.54, 0.56, 0.04), MAT.black, [-0.88, 0.7, z], null, base);      // fuel tank (left)
  mesh(roundedBox(0.44, 0.44, 0.7, 0.04), MAT.black, [0.88, 0.72, -2.6], null, base); for (const y of [0.58, 0.86]) mesh(cyl(0.11, 0.11, 0.8, 16), MAT.steel, [0.86, y, -1.6], [Math.PI / 2, 0, 0], base);
  lights(base, 3.97, 0.62); mesh(box(2.3, 0.1, 0.1), paint('#d8dce0', 0.5), [0, 0.46, 3.92], null, base);
  const cab = buildCabUnit({ color: '#eef0f1' }); cab.group.position.z = FA; g.add(cab.group); A.cab = part(cab.group);
  // ---- deck: side boxes, walkway plates, pedestal under the turret, water tank, ladder
  const deck = new THREE.Group(); g.add(deck); const cream = M({ color: '#f0b52e', roughness: 0.42, metalness: 0.15 }), dk = M({ color: '#3a4048', roughness: 0.6, metalness: 0.3 });
  const chk = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#9aa1a8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#c7cdd2'; c.lineWidth = 5; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const X = x * 32 + 16, Y = y * 32 + 16, d = (x + y) % 2 ? 1 : -1; c.beginPath(); c.moveTo(X - 9, Y - 9 * d); c.lineTo(X + 9, Y + 9 * d); c.stroke(); } }, [6, 14]);
  mesh(box(2.42, 0.035, 5.2), M({ color: '#ffffff', map: chk, roughness: 0.5, metalness: 0.5 }), [0, 1.925, 1.0], null, deck);
  for (const s of [-1, 1]) { mesh(roundedBox(0.3, 0.36, 5.2, 0.03), cream, [s * 1.07, 1.73, 1.0], null, deck); mesh(box(0.008, 0.02, 5.1), dk, [s * 1.225, 1.62, 1.0], null, deck, false); for (const z of [-0.9, 0.7, 2.3]) mesh(box(0.012, 0.28, 0.015), dk, [s * 1.223, 1.73, z], null, deck, false); }
  mesh(roundedBox(1.5, 0.75, 1.5, 0.05), dk, [0, 1.48, -2.6], null, deck); mesh(cyl(0.6, 0.72, 0.62, 36), cream, [0, 2.06, -2.6], null, deck);
  mesh(roundedBox(0.4, 0.3, 1.2, 0.08), M({ color: '#dfe4e8', roughness: 0.45 }), [-0.95, 2.09, 0.0], null, deck);      // water tank
  for (const s of [-1, 1]) rod([-1.18, 1.95, 1.0 + s * 0.35], [-1.18, 2.75, 1.0 + s * 0.35], 0.018, MAT.chrome, deck); rod([-1.18, 2.75, 0.65], [-1.18, 2.75, 1.35], 0.018, MAT.chrome, deck);
  mesh(box(0.55, 0.03, 0.35), dk, [-1.0, 0.85, 4.3], null, deck); for (const y of [1.2, 1.55]) mesh(box(0.45, 0.03, 0.08), dk, [-1.0, y, 3.75], null, deck);      // rear steps
  for (const z of [3.05, 1.2, -0.8]) rod([1.17, 1.94, z], [1.17, 2.0, z], 0.03, dk, deck);        // pipe saddles
  A.deck = part(deck);
  // ---- outriggers: front telescope diagonally past the cab, rear arms swing out; vertical legs with plates on timber
  const R = K.RIG, rig = new THREE.Group(); g.add(rig); A.rigG = rig; const am = M({ color: '#f0b52e', roughness: 0.42, metalness: 0.15 }), wood = M({ color: '#b98d55', roughness: 0.85 }), stripe = canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#f4f4f2'; c.fillRect(0, 0, w, h); c.fillStyle = '#d0281e'; for (let i = -2; i < 4; i++) { c.beginPath(); c.moveTo(i * 32, 0); c.lineTo(i * 32 + 16, 0); c.lineTo(i * 32 + 16 + 32, 64); c.lineTo(i * 32 + 32, 64); c.fill(); } }, [1, 2]);
  const stM = M({ color: '#ffffff', map: stripe, roughness: 0.5 });
  const leg = (p) => { const l = new THREE.Group(); p.add(l); mesh(cyl(0.105, 0.105, 0.86, 20), am, [0, -0.02, 0], null, l); mesh(cyl(0.111, 0.111, 0.26, 20), stM, [0, 0.12, 0], null, l); const ram = new THREE.Group(); l.add(ram); mesh(cyl(0.07, 0.07, 1.0, 18), MAT.chrome, [0, -0.62, 0], null, ram); mesh(cyl(0.2, 0.24, 0.05, 26), MAT.steel, [0, -1.135, 0], null, ram); return { l, ram }; };
  A.rear = [-1, 1].map((s) => { const p = new THREE.Group(); p.position.set(s * R.rx0, R.y, R.rz0); rig.add(p); const L = Math.hypot(R.rx - R.rx0, R.rz - R.rz0); mesh(roundedBox(0.24, 0.3, L + 0.05, 0.03), am, [0, 0, L / 2], null, p); mesh(cyl(0.14, 0.14, 0.5, 20), MAT.chassis, [0, 0, 0], null, p); const lg = leg(p); lg.l.position.set(0, -0.0, L); mesh(box(0.012, 0.14, 1.5), stM, [s * 0.125, 0, L - 1.0], null, p, false); return { p, s, L, ...lg, open: Math.atan2(R.rx - R.rx0, R.rz - R.rz0) }; });
  A.front = [-1, 1].map((s) => { const p = new THREE.Group(); p.position.set(s * 0.55, R.y - 0.02, R.fz0); const dx = R.fx - 0.55, dz = R.fz - R.fz0, L = Math.hypot(dx, dz); p.rotation.y = Math.atan2(s * dx, dz); rig.add(p); mesh(roundedBox(0.28, 0.32, 1.0, 0.03), dk, [0, 0, 0.28], null, p); const ins = new THREE.Group(); p.add(ins); mesh(roundedBox(0.2, 0.24, L, 0.02), am, [0, 0, -L / 2], null, ins); const lg = leg(ins); lg.l.position.set(0, 0, 0); return { p, ins, s, L, ...lg }; });
  A.pads = [[-R.fx, R.fz], [R.fx, R.fz], [-R.rx, R.rz], [R.rx, R.rz]].map(([x, z]) => { const q = new THREE.Group(); q.position.set(x, 0, z); g.add(q); for (let i = -2; i <= 2; i++) mesh(box(0.19, 0.075, 0.95), wood, [i * 0.2, 0.0475, 0], null, q); for (let i = -2; i <= 2; i++) mesh(box(0.95, 0.07, 0.17), wood, [0, 0.122, i * 0.19], null, q); return q; });
  A.pose = (r) => { for (const a of A.rear) { a.p.rotation.y = a.s * a.open * r.arm; a.ram.position.y = 0.33 * (1 - r.foot); } for (const a of A.front) { a.ins.position.z = lerp(0.95, a.L, r.arm); a.ram.position.y = 0.33 * (1 - r.foot); } };
  // ---- engine under the cab, PTO shaft, hydraulic pump set, oil lines to the drive cylinders (minh hoạ)
  const en = new THREE.Group(); g.add(en); const bl = M({ color: '#5d6a76', roughness: 0.5, metalness: 0.5 }), hd = M({ color: '#8b959e', roughness: 0.4, metalness: 0.6 }); A.engM = bl; A.engH = hd;
  mesh(roundedBox(0.62, 0.62, 1.15, 0.05), bl, [0, 1.12, -4.15], null, en); mesh(roundedBox(0.44, 0.22, 1.1, 0.04), hd, [0, 1.54, -4.15], null, en); for (let i = 0; i < 6; i++) mesh(cyl(0.05, 0.05, 0.05, 14), MAT.chrome, [0, 1.67, -4.6 + i * 0.18], null, en); mesh(roundedBox(0.5, 0.18, 1.0, 0.05), bl, [0, 0.76, -4.15], null, en);
  mesh(cyl(0.32, 0.36, 0.22, 28), bl, [0, 1.1, -3.48], [Math.PI / 2, 0, 0], en); mesh(roundedBox(0.4, 0.42, 0.8, 0.08), hd, [0, 1.02, -3.0], null, en); mesh(cyl(0.09, 0.09, 0.9, 16), hd, [0.36, 1.32, -4.15], [Math.PI / 2, 0, 0], en); mesh(cyl(0.15, 0.1, 0.24, 18), hd, [0.42, 1.36, -3.55], [0, 0, Math.PI / 2], en);
  const fan = new THREE.Group(); fan.position.set(0, 1.18, -4.84); en.add(fan); for (let i = 0; i < 6; i++) { const b = mesh(box(0.09, 0.24, 0.015), MAT.black, [0, 0, 0], null, fan); b.rotation.set(0, K.ENG.pitch, 0); const q = new THREE.Group(); fan.add(q); q.rotation.z = i / 6 * TAU; b.position.set(0, 0.17, 0); q.add(b); } mesh(cyl(0.05, 0.05, 0.06, 16), MAT.steel, [0, 0, 0], [Math.PI / 2, 0, 0], fan); A.fan = fan;
  A.shaft = new THREE.Group(); A.shaft.position.set(0, 1.02, -2.1); en.add(A.shaft); mesh(cyl(0.05, 0.05, 1.2, 18), hd, [0, 0, 0], [Math.PI / 2, 0, 0], A.shaft); mesh(box(0.02, 0.012, 1.0), M({ color: '#ffd25c', emissive: '#ffd25c', emissiveIntensity: 0.5 }), [0, 0.052, 0], null, A.shaft); for (const z of [-0.55, 0.55]) mesh(cyl(0.085, 0.085, 0.09, 18), MAT.steel, [0, 0, z], [Math.PI / 2, 0, 0], A.shaft);
  A.pumpM = M({ color: '#d58b2c', roughness: 0.42, metalness: 0.4 }); mesh(roundedBox(0.52, 0.42, 0.26, 0.05), hd, [0, 1.02, -1.37], null, en); mesh(cyl(0.15, 0.17, 0.42, 24), A.pumpM, [0, 1.02, -1.03], [Math.PI / 2, 0, 0], en); mesh(roundedBox(0.26, 0.24, 0.18, 0.03), A.pumpM, [0, 1.02, -0.78], null, en); mesh(cyl(0.09, 0.1, 0.24, 20), A.pumpM, [0, 1.02, -0.6], [Math.PI / 2, 0, 0], en);
  // pressure lines from the pump to the piston side of each drive cylinder (flow pattern moves away from the pump)
  A.oilT = canvasTex(64, 8, (c, w, h) => { c.fillStyle = '#c2570f'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffd7a0'; c.fillRect(8, 0, 22, h); }, [1, 1]); A.oilM = [0, 1].map(() => { const t = A.oilT.clone(); t.needsUpdate = true; const m = M({ color: '#ffffff', map: t, roughness: 0.4, emissive: '#ff8a2a', emissiveIntensity: 0.4 }); m.userData.t = t; return m; });
  [-1, 1].forEach((s, i) => { const e = K.pw([s * (PU.cx + PU.rd + 0.09), 0, PU.zd1 + 0.05]), P = [[s * 0.13, 1.02, -0.78], [s * 0.36, 1.04, -0.78], [s * 0.42, 1.2, -0.6], [s * 0.4, e[1], e[2] - 0.25], [e[0] + s * 0.03, e[1], e[2]], [e[0] - s * 0.05, e[1], e[2]]].map(v3), c = new THREE.CatmullRomCurve3(P), tg = new THREE.TubeGeometry(c, 60, 0.03, 12), uv = tg.attributes.uv, Ln = c.getLength(); for (let j = 0; j < uv.count; j++) uv.setX(j, uv.getX(j) * Ln / 0.16); mesh(tg, A.oilM[i], [0, 0, 0], null, en); });
  A.eng = part(en); return A;
}

// =====================================================================================================================
//  MIXER TRUCK (backed up to the hopper). Local: forward −z; drum mouth, collector and chute at the rear (+z)
// =====================================================================================================================
export function buildMixer() {
  const g = new THREE.Group(), A = { g }; chassis(g, -8.0, 0.0, { cross: [-7, -5, -2.4, -0.6] });
  const fz = -6.9; axle(fz, 2.06, false, g, true); for (const z of [-2.55, -1.2]) axle(z, 1.84, true, g);
  const cab = buildCabUnit({ color: '#2f7f86' }); cab.group.position.z = fz; g.add(cab.group);
  for (const s of [-1, 1]) { mesh(box(0.6, 0.04, 2.6), MAT.black, [s * 0.94, 1.13, -1.88], null, g); mesh(box(0.6, 0.5, 0.02), MAT.black, [s * 0.94, 0.62, -0.48], null, g); } mesh(roundedBox(0.5, 0.5, 1.1, 0.16), MAT.alu, [-0.88, 0.72, -4.6], null, g); mesh(cyl(0.24, 0.24, 1.0, 20), M({ color: '#dfe4e8', roughness: 0.4 }), [0.86, 0.95, -4.4], [Math.PI / 2, 0, 0], g); lights(g, 0.03, 0.7); mesh(box(2.3, 0.1, 0.1), paint('#d8dce0', 0.5), [0, 0.45, -0.05], null, g);
  const fr = M({ color: '#2f7f86', roughness: 0.45, metalness: 0.2 }), dk = M({ color: '#2f343a', roughness: 0.6, metalness: 0.3 });
  // drum: axis rises to the rear by ≈ 13°; profile (distance along the axis from the front bearing, radius)
  const dr = new THREE.Group(); dr.position.set(0, 1.92, -5.55); dr.rotation.x = -13 * DEG; g.add(dr); const spin = new THREE.Group(); dr.add(spin); A.drum = spin;
  const pf = [[0, 0.25], [0.12, 0.55], [0.75, 0.98], [1.35, 1.14], [2.7, 1.14], [3.5, 0.98], [4.5, 0.62], [4.95, 0.56], [5.05, 0.6]], N = 56, P = [], I = [], C = [], nz = 72, W = new THREE.Color('#eceeec'), S1 = new THREE.Color('#2f7f86'), pitch = 2.4; const rAt = (z) => { let i = 0; while (i < pf.length - 2 && pf[i + 1][0] < z) i++; const u = (z - pf[i][0]) / (pf[i + 1][0] - pf[i][0]); return lerp(pf[i][1], pf[i + 1][1], u); };
  // painted helical bands with the hand of the inner blades: with the discharge direction (clockwise from the rear) they appear to walk to the rear
  const dtx = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#eceeec'; c.fillRect(0, 0, w, h); c.fillStyle = '#2f7f86'; for (let i = -1; i < 3; i++) for (const off of [0, 0.5]) { c.beginPath(); const y0 = (i + off) * h; c.moveTo(0, y0); c.lineTo(w, y0 + h); c.lineTo(w, y0 + h + h * 0.13); c.lineTo(0, y0 + h * 0.13); c.fill(); } c.fillStyle = 'rgba(120,116,106,0.12)'; const r = prng(9); for (let i = 0; i < 90; i++) c.fillRect(r() * w, r() * h, 3 + 20 * r(), 2 + 8 * r()); }, [1, 1]);
  // u = z / pitch, v = angle/2π : a band is u − v = const → angle = 2π z/pitch + const (k > 0, see xb-time.js drum())
  const uvs = []; for (let j = 0; j <= nz; j++) { const z = j / nz * 5.05, r = rAt(z); for (let i = 0; i <= N; i++) { const a = i / N * TAU; P.push(Math.cos(a) * r, Math.sin(a) * r, z); uvs.push(z / pitch, 1 - i / N); } } for (let j = 0; j < nz; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + 1, c = a + N + 1, d = c + 1; I.push(a, b, c, b, d, c); }
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); dg.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2)); dg.setIndex(I); dg.computeVertexNormals(); mesh(dg, dbl(M({ color: '#ffffff', map: dtx, roughness: 0.4, metalness: 0.1 })), [0, 0, 0], null, spin);
  mesh(new THREE.CircleGeometry(0.5, 30), M({ color: '#4d5154', roughness: 0.9 }), [0, 0, 4.7], null, spin); mesh(new THREE.TorusGeometry(0.62, 0.05, 10, 44), MAT.steel, [0, 0, 4.5], null, spin);
  for (const a of [0, 1, 2]) mesh(box(0.05, 0.42, 0.5), M({ color: '#6b6f72', roughness: 0.8 }), [Math.cos(a * TAU / 3) * 0.3, Math.sin(a * TAU / 3) * 0.3, 4.75], [0, 0.5, a * TAU / 3 - Math.PI / 2], spin);     // blade ends seen in the mouth
  // supports: front gearbox pedestal, rear frame with rollers, ladder, collector funnel, chute
  mesh(roundedBox(0.7, 0.9, 0.5, 0.05), dk, [0, 1.5, -5.75], null, g); for (const s of [-1, 1]) { rod([s * 0.5, 1.05, -1.0], [s * 0.62, 2.25, -1.25], 0.06, fr, g); rod([s * 0.5, 1.05, -2.0], [s * 0.62, 2.25, -1.25], 0.05, fr, g); mesh(cyl(0.12, 0.12, 0.12, 18), MAT.steel, [s * 0.46, 2.36, -1.17], [Math.PI / 2 - 0.2, 0, 0], g); } rod([-0.62, 2.25, -1.25], [0.62, 2.25, -1.25], 0.05, fr, g);
  const fun = mesh(cyl(0.42, 0.2, 0.55, 24, true), dbl(fr), [0, 2.5, -0.42], null, g); fun.scale.set(1.15, 1, 0.8); for (const s of [-1, 1]) rod([s * 0.5, 2.6, -0.45], [s * 0.6, 2.25, -1.25], 0.035, fr, g); for (const s of [-1, 1]) rod([s * 0.45, 1.05, -0.2], [s * 0.42, 2.35, -0.42], 0.035, fr, g);
  const lad = [0.75, 1.02]; for (const x of lad) rod([x, 1.0, -0.15], [x, 3.0, -0.75], 0.018, MAT.chrome, g); for (let i = 0; i < 7; i++) { const u = (i + 0.5) / 7; rod([lad[0], 1 + 2 * u, -0.15 - 0.6 * u], [lad[1], 1 + 2 * u, -0.15 - 0.6 * u], 0.012, MAT.chrome, g); }
  // chute: half-round trough from the funnel to its lip (local [0, 2,02, 1,28])
  const cA = [0, 2.36, -0.42], cB = [0, 1.95, 1.18], cd = K.norm(K.sub(cB, cA)), cw = K.norm(K.cross(cd, [1, 0, 0])), cfr = Array.from({ length: 12 }, (_, j) => ({ p: K.V3(cA, cB, j / 11), u: [1, 0, 0], w: cw[1] > 0 ? cw : cw.map((v) => -v) })); shell(cfr, () => 0.2, () => 0.208, 180 * DEG, 360 * DEG, 18, fr, M({ color: '#a9adb0', roughness: 0.5, metalness: 0.5 }), g); rod([0, 1.0, -0.1], [0, 1.92, 0.4], 0.04, dk, g);
  A.chute = { a: cA, b: cB, w: cfr[0].w }; return A;
}

// =====================================================================================================================
//  WORKERS (hard hat, vest). fig(kind, t) poses in the figure's own frame: feet at y = 0, facing −z
// =====================================================================================================================
export function buildWorker(o) { const p = buildPerson({ jacket: o.vest, pants: o.pants || '#2f3e5a', glove: o.glove || '#c9b28a', hardhat: o.hat, vest: true, sleeve: o.sleeve || '#5b6b7c', boots: o.boots }); const g = new THREE.Group(); g.add(p.group); g.position.set(...o.pos); g.rotation.y = o.yaw; g.scale.setScalar(o.k || 1);
  const stand = (P = {}) => { const ly = P.lean || 0, sx = P.sway || 0, fw = P.fwd || 0, bend = P.bend || 0, hy = 0.95 - bend, cz = -0.32 * Math.sin(ly) - fw, cy = 0.36 * Math.cos(ly); const pv = [sx * 0.5, hy, 0 - fw * 0.4], ch = [sx, hy + cy, cz]; p.pose({ pelvis: pv, chest: ch, head: [sx, ch[1] + 0.3, cz - 0.05 - 0.1 * Math.sin(ly)], headPitch: P.look ?? -0.35, headYaw: P.yaw || 0, sh: [[sx - 0.172, ch[1] + 0.072, cz], [sx + 0.172, ch[1] + 0.072, cz]], hand: P.hand, hip: [[pv[0] - 0.1, hy - 0.03, pv[2]], [pv[0] + 0.1, hy - 0.03, pv[2]]], foot: P.foot || [[-0.16, 0.085, -0.18], [0.17, 0.085, 0.16]], elbowPole: P.elb || [[-1, -0.7, 0.4], [1, -0.7, 0.4]], kneePole: [0, 0.1, -1] }); };
  return { g, stand }; }

// =====================================================================================================================
//  SITE: ground, building under construction (9 storeys, slab at +27 m), scaffolding with green net, city, trees, fence
// =====================================================================================================================
export function buildSite() {
  const g = new THREE.Group(), A = { g }, B = K.SITE, H = K.SLAB, rnd = prng(17);
  const soil = canvasTex(512, 512, (c, w, h) => { const r = prng(4); c.fillStyle = '#a3917a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { const k = r(); c.fillStyle = k < 0.4 ? 'rgba(120,104,84,0.45)' : k < 0.75 ? 'rgba(186,172,150,0.4)' : 'rgba(96,88,78,0.4)'; const s = 1 + r() * 4; c.fillRect(r() * w, r() * h, s, s); } for (let i = 0; i < 60; i++) { c.fillStyle = 'rgba(90,78,62,0.07)'; c.beginPath(); c.ellipse(r() * w, r() * h, 20 + r() * 60, 10 + r() * 30, r() * 3, 0, TAU); c.fill(); } }, [34, 34]);
  const gr = mesh(new THREE.PlaneGeometry(260, 260), M({ color: '#ffffff', map: soil, roughness: 0.96 }), [0, 0, 0], [-Math.PI / 2, 0, 0], g, false); gr.receiveShadow = true;
  mesh(new THREE.PlaneGeometry(2400, 2400), M({ color: '#9aa38c', roughness: 1 }), [0, -0.3, 0], [-Math.PI / 2, 0, 0], g, false);
  // concrete hard-standing under the two trucks
  const pad = canvasTex(512, 512, (c, w, h) => { const r = prng(8); c.fillStyle = '#b2b1ab'; c.fillRect(0, 0, w, h); for (let i = 0; i < 420; i++) { const x = r() * w, y = r() * h, q = 12 + 60 * r(), g = c.createRadialGradient(x, y, 0, x, y, q), k = r() < 0.5; g.addColorStop(0, k ? 'rgba(134,132,126,0.16)' : 'rgba(208,206,200,0.16)'); g.addColorStop(1, 'rgba(170,170,165,0)'); c.fillStyle = g; c.fillRect(x - q, y - q, 2 * q, 2 * q); } for (let i = 0; i < 5000; i++) { c.fillStyle = r() < 0.5 ? 'rgba(110,110,106,0.25)' : 'rgba(222,220,214,0.25)'; c.fillRect(r() * w, r() * h, 1.5, 1.5); } c.strokeStyle = 'rgba(90,90,86,0.6)'; c.lineWidth = 3; c.strokeRect(0, 0, w, h); }, [4, 8]); mesh(box(16, 0.02, 34), M({ color: '#ffffff', map: pad, roughness: 0.9 }), [3.0, 0.0, 5], null, g, false).receiveShadow = true;
  // ---- structure
  const conc = M({ color: '#b3b4b0', roughness: 0.85 }), concD = M({ color: '#9a9b97', roughness: 0.9 }), brick = canvasTex(128, 128, (c, w, h) => { const r = prng(3); c.fillStyle = '#c9b9a6'; c.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = -1; x < 4; x++) { const k = Math.floor(r() * 26); c.fillStyle = `rgb(${172 + k},${92 + k},${66 + k})`; c.fillRect(x * 42 + (y % 2 ? 21 : 0) + 2, y * 16 + 2, 38, 12); } }, [1, 1]);
  const W = B.bx1 - B.bx0, D = B.bz1 - B.bz0, xc = (B.bx0 + B.bx1) / 2, zc = (B.bz0 + B.bz1) / 2, inst = (geo, m, list, shadow = true) => { const I = new THREE.InstancedMesh(geo, m, list.length); list.forEach((q, i) => { const mm = new THREE.Matrix4().compose(v3(q.p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...(q.r || [0, 0, 0]))), v3(q.s || [1, 1, 1])); I.setMatrixAt(i, mm); }); I.castShadow = shadow; I.receiveShadow = true; I.frustumCulled = false; g.add(I); return I; };
  const slabs = []; for (let f = 1; f <= B.floors; f++) slabs.push({ p: [xc, f * B.st - 0.1, zc], s: [W, 0.2, D] }); inst(box(1, 1, 1), conc, slabs);
  const gx = [0, 1, 2, 3].map((i) => B.bx0 + 0.35 + i * (W - 0.7) / 3), gz = [0, 1, 2, 3, 4].map((i) => B.bz0 + 0.35 + i * (D - 0.7) / 4), cols = [], beams = []; for (let f = 0; f < B.floors; f++) { for (const x of gx) for (const z of gz) cols.push({ p: [x, f * B.st + 1.4, z], s: [0.4, 2.8, 0.4] }); for (const x of gx) beams.push({ p: [x, (f + 1) * B.st - 0.35, zc], s: [0.25, 0.32, D] }); for (const z of gz) beams.push({ p: [xc, (f + 1) * B.st - 0.35, z], s: [W, 0.32, 0.25] }); } inst(box(1, 1, 1), concD, cols); inst(box(1, 1, 1), concD, beams);
  // brick infill (lower 5 storeys) with window openings, on the two visible faces (+x and +z)
  const bm = M({ color: '#ffffff', map: brick, roughness: 0.92 }); brick.repeat.set(3, 3); const inf = []; for (let f = 0; f < 5; f++) for (let k = 0; k < 4; k++) { const z = (gz[k] + gz[k + 1]) / 2, w = gz[k + 1] - gz[k] - 0.4, y = f * B.st; if (f === 0 && k === 2) continue; inf.push({ p: [B.bx1 - 0.35, y + 0.45, z], s: [0.18, 0.9, w] }, { p: [B.bx1 - 0.35, y + 1.55, z - w / 2 + 0.55], s: [0.18, 1.3, 1.1] }, { p: [B.bx1 - 0.35, y + 1.55, z + w / 2 - 0.55], s: [0.18, 1.3, 1.1] }, { p: [B.bx1 - 0.35, y + 2.38, z], s: [0.18, 0.36, w] }); } for (let f = 0; f < 5; f++) for (let k = 0; k < 3; k++) { const x = (gx[k] + gx[k + 1]) / 2, w = gx[k + 1] - gx[k] - 0.4, y = f * B.st; inf.push({ p: [x, y + 0.45, B.bz1 - 0.35], s: [w, 0.9, 0.18] }, { p: [x - w / 2 + 0.55, y + 1.55, B.bz1 - 0.35], s: [1.1, 1.3, 0.18] }, { p: [x + w / 2 - 0.55, y + 1.55, B.bz1 - 0.35], s: [1.1, 1.3, 0.18] }, { p: [x, y + 2.38, B.bz1 - 0.35], s: [w, 0.36, 0.18] }); } inst(box(1, 1, 1), bm, inf);
  // props under the fresh slab (storeys 8–9)
  const pr = []; for (const f of [7, 8]) for (let x = B.bx0 + 1; x < B.bx1; x += 1.6) for (let z = B.bz0 + 1; z < B.bz1; z += 1.7) pr.push({ p: [x, f * B.st + 1.4, z] }); inst(cyl(0.03, 0.03, 2.8, 6), M({ color: '#b5622f', roughness: 0.6, metalness: 0.3 }), pr, false);
  // scaffold + net on the +z face; edge protection and formwork boards on the slab
  const sc = [], stM = M({ color: '#b9a04a', roughness: 0.5, metalness: 0.5 }); for (let x = B.bx0; x <= B.bx1 + 0.01; x += W / 7) for (const d of [0.35, 1.25]) sc.push({ p: [x, 13.8, B.bz1 + d], s: [1, 27.6, 1] }); inst(cyl(0.028, 0.028, 1, 6), stM, sc, false); const sh = []; for (let y = 1.8; y < 27.5; y += 1.8) for (const d of [0.35, 1.25]) sh.push({ p: [xc, y, B.bz1 + d], r: [0, 0, Math.PI / 2], s: [1, W, 1] }); inst(cyl(0.024, 0.024, 1, 6), stM, sh, false); inst(box(1, 1, 1), M({ color: '#a98a5c', roughness: 0.9 }), Array.from({ length: 14 }, (_, i) => ({ p: [xc, 1.86 + i * 1.8, B.bz1 + 0.8], s: [W, 0.04, 0.7] })));
  const net = canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#2f8f5b'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(15,60,36,0.5)'; c.lineWidth = 2; for (let i = 0; i < 64; i += 8) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, 64); c.moveTo(0, i); c.lineTo(64, i); c.stroke(); } }, [12, 20]); mesh(new THREE.PlaneGeometry(W, 17.5), dbl(M({ color: '#ffffff', map: net, roughness: 0.9, transparent: true, opacity: 0.82 })), [xc, 9.5, B.bz1 + 1.3], null, g);
  // ---- the slab being poured: formwork edge, two-way rebar mesh, starter bars, guard rail
  const ply = M({ color: '#b08a55', roughness: 0.8 }); mesh(box(W, 0.03, D), M({ color: '#a7824f', roughness: 0.85 }), [xc, H - 0.004, zc], null, g).castShadow = false; for (const [p, s] of [[[B.bx1, H + 0.09, zc], [0.05, 0.2, D]], [[B.bx0, H + 0.09, zc], [0.05, 0.2, D]], [[xc, H + 0.09, B.bz0], [W, 0.2, 0.05]], [[xc, H + 0.09, B.bz1], [W, 0.2, 0.05]]]) mesh(box(...s), ply, p, null, g);
  const rb = M({ color: '#7d4b33', roughness: 0.75, metalness: 0.35 }), rx = [], rz = []; for (let z = B.bz0 + 0.15; z < B.bz1; z += 0.2) rx.push({ p: [xc, H + 0.075, z], r: [0, 0, Math.PI / 2], s: [1, W - 0.1, 1] }); for (let x = B.bx0 + 0.15; x < B.bx1; x += 0.2) rz.push({ p: [x, H + 0.09, zc], r: [Math.PI / 2, 0, 0], s: [1, D - 0.1, 1] }); inst(cyl(0.007, 0.007, 1, 5), rb, [...rx, ...rz], false);
  const sb = []; for (const x of gx) for (const z of gz) if (Math.hypot(x - B.pour[0], z - B.pour[2]) > 2) for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, -1], [0, 1]]) sb.push({ p: [x + i * 0.15, H + 0.45, z + j * 0.15] }); inst(cyl(0.01, 0.01, 0.9, 5), rb, sb, false);
  const gp = [], gl = []; const rail = M({ color: '#d9b23c', roughness: 0.5, metalness: 0.4 }); for (let z = B.bz0; z <= B.bz1 + 0.01; z += D / 10) for (const x of [B.bx0, B.bx1]) gp.push({ p: [x + (x < -10 ? -0.06 : 0.06), H + 0.55, z] }); for (let x = B.bx0; x <= B.bx1 + 0.01; x += W / 7) for (const z of [B.bz0 - 0.06, B.bz1 + 0.06]) gp.push({ p: [x, H + 0.55, z] }); for (const y of [0.55, 1.05]) { for (const x of [B.bx0 - 0.06, B.bx1 + 0.06]) gl.push({ p: [x, H + y, zc], r: [Math.PI / 2, 0, 0], s: [1, D, 1] }); for (const z of [B.bz0 - 0.06, B.bz1 + 0.06]) gl.push({ p: [xc, H + y, z], r: [0, 0, Math.PI / 2], s: [1, W, 1] }); } inst(cyl(0.022, 0.022, 1.15, 7), rail, gp); inst(cyl(0.018, 0.018, 1, 6), rail, gl);
  // ---- poured concrete: levelled area toward −x, fresh heap under the hose
  const [px, , pz] = B.pour, cm = pasteMat(1, 1); { const x0 = B.bx0 + 0.05, x1 = px + 1.0, z0 = B.bz0 + 0.05, z1 = pz + 3.3, nx = 90, nz = 90, q = new THREE.PlaneGeometry(1, 1, nx, nz), p = q.attributes.position, uv = q.attributes.uv; for (let i = 0; i < p.count; i++) { const u = uv.getX(i), v = uv.getY(i), z = lerp(z0, z1, v), edge = x1 + 0.35 * Math.sin(z * 1.3) + 0.2 * Math.sin(z * 3.1 + 1), x = lerp(x0, edge, u); const ex = Math.min(1, (edge - x) / 0.7, (z1 - z) / 0.9 + 0.0), h = ex <= 0 ? 0 : Math.sqrt(ex); p.setXYZ(i, x, H + 0.005 + 0.15 * h + 0.012 * Math.sin(x * 6 + z * 2) * h + 0.014 * (hash(i, 7) - 0.5) * h, z); uv.setXY(i, x * 0.9, z * 0.9); } q.computeVertexNormals(); mesh(q, dbl(cm), [0, 0, 0], null, g, false).receiveShadow = true; const s = stones(700); for (let i = 0; i < 700; i++) put(s, i, [lerp(px - 4.5, px + 0.7, hash(i, 61)), H + 0.153, lerp(pz - 3.5, pz + 2.6, hash(i, 62))], 0.010 + 0.011 * hash(i, 63)); g.add(s); }
  { const n = 40, q = new THREE.CircleGeometry(1, 48, 0, TAU), hg = new THREE.PlaneGeometry(2, 2, 44, 44), p = hg.attributes.position, uv = hg.attributes.uv; for (let i = 0; i < p.count; i++) { let x = p.getX(i), z = p.getY(i); const r = Math.min(1, Math.hypot(x, z)), y = Math.pow(1 - r * r, 1.4) * (1 + 0.1 * Math.min(1, Math.max(0, (r - 0.16) / 0.3)) * Math.sin(5 * Math.atan2(z, x))) + 0.13 * (1 - r) * Math.min(1, Math.max(0, (r - 0.16) / 0.25)) * (hash(i, 9) - 0.4) + 0.14 * Math.exp(-((r / 0.16) ** 2)); p.setXYZ(i, x, y, z); uv.setXY(i, x * 1.1, z * 1.1); } hg.computeVertexNormals(); A.heap = new THREE.Group(); A.heap.position.set(px, H + 0.13, pz); g.add(A.heap); mesh(hg, dbl(pasteMat(1, 1)), [0, 0, 0], null, A.heap).castShadow = false; }
  A.heapSt = stones(260); g.add(A.heapSt);
  // ---- surroundings: city blocks, trees, hoarding fence, material piles
  const wins = [['#d8d2c4', '#5f7484'], ['#c7cdd2', '#4d6274'], ['#e2d5bd', '#6b7a80'], ['#b9c4c4', '#52656e']].map(([a, b], s) => { const t = canvasTex(128, 128, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) c.fillRect(x * 32 + 7, y * 32 + 8, 18, 17); }, [1, 1]); return M({ color: '#ffffff', map: t, roughness: 0.85 }); });
  const bG = (w, h, d) => { const q = box(w, h, d), uv = q.attributes.uv; for (let i = 0; i < uv.count; i++) { const f = Math.floor(i / 4); const a = f < 2 ? d : w; uv.setXY(i, uv.getX(i) * Math.round(a / 9), uv.getY(i) * (f === 2 || f === 3 ? 0.001 : Math.round(h / 12.5))); } return q; };
  for (let i = 0; i < 74; i++) { const a = rnd() * TAU, r = 75 + rnd() * 330, x = Math.cos(a) * r - 5, z = Math.sin(a) * r, h = 9 + rnd() * rnd() * (r > 160 ? 62 : 26), w = 10 + rnd() * 12, d = 10 + rnd() * 12; if (x > 15 && z > 15 && r < 110) continue; const m = mesh(bG(w, h, d), wins[i % 4], [x, h / 2 - 0.2, z], [0, Math.round(rnd() * 4) * 0.4, 0], g, false); }
  // no tree may show through the window openings (it reads as a green block) or grow out of the truck's silhouette
  const hidden = (x, z, m) => { const hit = (c, b) => { for (let i = 0; i <= 200; i++) { const u = i / 200, X = lerp(c[0], x, u), Z = lerp(c[1], z, u); if (X > b[0] - m && X < b[1] + m && Z > b[2] - m && Z < b[3] + m) return true; } return false; }, site = [B.bx0, B.bx1, B.bz0, B.bz1]; for (const c of [[2.3, 7], [8, 10], [13.5, 13.5], [20, 21], [30, 31], [40, 42], [50, 52], [57, 55]]) if (hit(c, site)) return true; return hit([13.5, 13.5], [-1.5, 1.5, -5, 5]) || hit([20, 21], [-1.5, 1.5, -5, 5]); };
  const trunk = M({ color: '#5b4636', roughness: 0.9 }), leaf = [M({ color: '#4f8a3c', roughness: 0.85, flatShading: true }), M({ color: '#3f7432', roughness: 0.85, flatShading: true })], tr = [], l1 = [], l2 = []; for (let i = 0; i < 60; i++) { const a = rnd() * TAU, r = 42 + rnd() * 70, x = Math.cos(a) * r, z = Math.sin(a) * r, k = 0.9 + rnd() * 0.8; if (x > 8 && z > 8) continue; if (hidden(x, z, 4 * k)) continue; tr.push({ p: [x, 1.6 * k, z], s: [k, k, k] }); l1.push({ p: [x, 4.1 * k, z], s: [k, k, k] }); l2.push({ p: [x + 0.8 * k, 5.0 * k, z + 0.3], s: [0.75 * k, 0.75 * k, 0.75 * k] }); } inst(cyl(0.13, 0.19, 3.3, 7), trunk, tr); inst(new THREE.IcosahedronGeometry(1.9, 1), leaf[0], l1); inst(new THREE.IcosahedronGeometry(1.8, 1), leaf[1], l2);
  const fe = []; for (let x = -34; x < 34; x += 2.45) fe.push({ p: [x, 1.1, -26], s: [2.4, 2.2, 0.06] }); for (let z = -26; z < 40; z += 2.45) fe.push({ p: [-34, 1.1, z], s: [0.06, 2.2, 2.4] }); inst(box(1, 1, 1), M({ color: '#4e7fa6', roughness: 0.6, metalness: 0.3 }), fe);
  const pile = (x, z, r, h, c) => { const q = new THREE.ConeGeometry(r, h, 26, 5), p = q.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + 0.12 * (hash(i, 77) - 0.5); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } q.computeVertexNormals(); mesh(q, M({ color: c, roughness: 0.95 }), [x, h / 2 - 0.05, z], null, g); }; pile(14, -9, 2.6, 1.5, '#c2a878'); pile(17.5, -12.5, 2.4, 1.3, '#8e9296');
  for (let i = 0; i < 5; i++) mesh(box(1.2, 0.5, 0.9), bm, [11.2 + (i % 3) * 1.4, 0.25 + (i > 2 ? 0.5 : 0), -4.6], null, g); for (let i = 0; i < 14; i++) rod([-4.6 + (i % 7) * 0.05, 0.06 + Math.floor(i / 7) * 0.04, 9.5], [-4.6 + (i % 7) * 0.05, 0.06 + Math.floor(i / 7) * 0.04, 17], 0.014, rb, g, 5);
  // traffic cones round the outrigger feet
  const cone = M({ color: '#f0641e', roughness: 0.5 }), wh = M({ color: '#f3f3f0', roughness: 0.4 }); A.cones = new THREE.Group(); g.add(A.cones); for (const [x, z] of [[4.9, 3.3], [5.0, 1.4], [3.9, -5.2], [6.2, 7.5]]) { mesh(box(0.32, 0.03, 0.32), cone, [x, 0.03, z], null, A.cones); mesh(cyl(0.025, 0.12, 0.6, 16), cone, [x, 0.33, z], null, A.cones); mesh(cyl(0.058, 0.082, 0.14, 16), wh, [x, 0.38, z], null, A.cones); }
  return A;
}

// =====================================================================================================================
//  SCENE 2 RIG: one cylinder with two slide gates (principle of the early single-piston pumps, minh hoạ): side stub from a bin, straight pipe
// =====================================================================================================================
export function buildRig() {
  const g = new THREE.Group(), A = { g }, x = -PU.cx, oM = M({ color: '#5b6672', roughness: 0.55, metalness: 0.35 }), iM = M({ color: '#cfd5da', roughness: 0.22, metalness: 0.85 }), dk = M({ color: '#2a2e34', roughness: 0.6, metalness: 0.4 }), D1 = (a) => a * DEG; g.position.set(...PU.O); g.rotation.x = PU.tilt;
  const sh = (z0, z1, a0, a1) => shell(straight(z0, z1, x, 0), () => PU.r, () => PU.ro, D1(a0), D1(a1), 26, oM, iM, g); sh(0, 0.05, 158, 382); sh(0.05, 0.31, 205, 382); sh(0.31, 1.75, 158, 382);
  const side = [0, 1].map((j) => ({ p: [j ? -1.0 : x - 0.09, 0, 0.18], u: [0, 0, 1], w: [0, 1, 0] })); shell(side, () => PU.r, () => PU.ro, D1(158), D1(382), 26, oM, iM, g);
  // bin of fresh concrete
  const b = dbl(M({ color: '#66727f', roughness: 0.62, metalness: 0.3 })), X0 = -1.72, X1 = -0.98, Z0 = -0.24, Z1 = 0.6; mesh(box(X1 - X0, 0.02, Z1 - Z0), b, [(X0 + X1) / 2, -0.17, 0.18], null, g); for (const z of [Z0, Z1]) mesh(box(X1 - X0, 0.34, 0.02), b, [(X0 + X1) / 2, 0, z], null, g); mesh(box(0.02, 0.34, Z1 - Z0), b, [X0, 0, 0.18], null, g); for (const z of [[Z0, 0.18 - PU.r], [0.18 + PU.r, Z1]]) mesh(box(0.02, 0.34, z[1] - z[0]), b, [X1, 0, (z[0] + z[1]) / 2], null, g);
  { const q = new THREE.PlaneGeometry(X1 - X0 - 0.02, Z1 - Z0 - 0.02, 24, 24), p = q.attributes.position, uv = q.attributes.uv; q.rotateX(-Math.PI / 2); for (let i = 0; i < p.count; i++) { p.setY(i, 0.02 * (hash(i, 71) - 0.5) + 0.015 * Math.sin(p.getX(i) * 14) * Math.cos(p.getZ(i) * 12)); uv.setXY(i, p.getX(i) * 2.2, p.getZ(i) * 2.2); } q.computeVertexNormals(); mesh(q, pasteMat(1, 1), [(X0 + X1) / 2, 0.07, 0.18], null, g); const s = stones(110); for (let i = 0; i < 110; i++) put(s, i, [lerp(X0 + 0.03, X1 - 0.03, hash(i, 72)), 0.076, lerp(Z0 + 0.03, Z1 - 0.03, hash(i, 73))], 0.011 + 0.012 * hash(i, 74)); g.add(s); }
  // concrete in the pipe and in the stub
  const cyl2 = (len) => { const q = cyl(PU.r * 0.965, PU.r * 0.965, len, 30, true); q.rotateX(Math.PI / 2); return q; };
  A.cm = pasteMat(1, 1); A.cm.userData.tex.forEach((q) => q.repeat.set(2, 1.75 * 2.75)); mesh(cyl2(1.75), dbl(A.cm), [x, 0, 0.875], null, g); A.sm = pasteMat(1, 1); A.sm.userData.tex.forEach((q) => q.repeat.set(2, 0.75 * 2.75)); mesh(cyl2(0.72), dbl(A.sm), [x - 0.47, 0, 0.18], [0, Math.PI / 2, 0], g);
  A.pst = stones(1100); A.sst = stones(420); g.add(A.pst, A.sst);
  // gates: steel blades that slide up out of the pipe (open) or down into it (closed)
  const gate = (px, pz, rot) => { const q = new THREE.Group(); q.position.set(px, 0, pz); q.rotation.y = rot; g.add(q); const m = M({ color: '#d9a441', roughness: 0.35, metalness: 0.5 }); const bl = new THREE.Group(); q.add(bl); mesh(box(0.27, 0.3, 0.022), m, [0, 0.01, 0], null, bl); mesh(box(0.31, 0.03, 0.05), dk, [0, 0.175, 0], null, bl); for (const s of [-1, 1]) mesh(box(0.025, 0.62, 0.05), dk, [s * 0.15, 0.16, 0], null, q); return bl; };
  A.gOut = gate(x, 0.42, 0); A.gIn = gate(x - PU.r - 0.1, 0.18, Math.PI / 2); return A;
}
