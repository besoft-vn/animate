// 3D models for "Hộp số tự động ô tô" — Three.js primitives only, metres, deterministic.
// Gearbox frame G: axis +x (engine side → output), θ = atan2(z, y), rotation.x adds to θ (see at-time.js).
// Layout after the ZF 6HP26 / Lepelletier schematic (research.md §2): flexplate → torque converter (impeller, turbine, stator on a
// one-way clutch, lock-up piston) → crescent oil pump → simple planetary PS1 (sun held) → clutches A (inner) and B (outer) →
// brakes C, D → Ravigneaux set (large sun S3, small sun S2, 3 long + 3 short pinions, ring) → clutch E → output shaft, park gear.
// Car, wheels, materials and helpers come from car.js (pieces/vuot-xe-khuat-hyperframes/models.js).
import * as THREE from 'three';
import { canvasTex, mesh, rod, between, cyl, box, roundedBox, paint, M, MAT, prng, ROADM } from './car.js';

const TP = Math.PI * 2;
// shape (X, Y, extrude Z) → G (x = Z, y = X, z = Y); lathe (X = r·sinφ, Y = axial, Z = r·cosφ) → G (x = Y, y = Z, z = X)
const M_EXT = new THREE.Matrix4().set(0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1);
const M_LATHE = new THREE.Matrix4().set(0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1);
function extrudeG(shape, w, x0 = 0, curve = 6, steps = 1) { const g = new THREE.ExtrudeGeometry(shape, { depth: w, bevelEnabled: false, curveSegments: curve, steps }); g.applyMatrix4(M_EXT); g.translate(x0, 0, 0); g.computeVertexNormals(); return g; }
function latheG(prof, n = 64) { const g = new THREE.LatheGeometry(prof.map(([x, r]) => new THREE.Vector2(r, x)), n); g.applyMatrix4(M_LATHE); return g; }
// tube along x from x0 to x1, radii r0 (in) r1 (out): closed annular cylinder
const tubeG = (x0, x1, r0, r1, n = 64) => latheG([[x0, r0], [x0, r1], [x1, r1], [x1, r0], [x0, r0]], n);
const discG = (x, w, r0, r1, n = 64) => tubeG(x, x + w, r0, r1, n);
// helical teeth: twist a toothed extrusion about the axis, helix angle 20°. The twist pivot xref is ONE plane per gear set, so every
// mesh of the set shares the phase plane (TECHSPEC B4). hand +1 / −1: external meshes take opposite hands, internal meshes the same hand.
const HELIX = Math.tan(20 * Math.PI / 180);
function helical(g, x0, w, rp, hand, xref = x0 + w / 2) {
  if (!hand) return g; const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const a = hand * (p.getX(i) - xref) * HELIX / rp, y = p.getY(i), z = p.getZ(i), c = Math.cos(a), s = Math.sin(a); p.setY(i, y * c - z * s); p.setZ(i, y * s + z * c); }
  p.needsUpdate = true; g.computeVertexNormals(); return g;
}

// ---------------------------------------------------------------- involute tooth outlines (TECHSPEC A4). θ = shape angle; tooth 0 centred at θ = 0
const ALPHA = 20 * Math.PI / 180, inv = (a) => Math.tan(a) - a;
// polar outline of Z teeth (external) or Z tooth spaces (internal ring hole), points as [r, θ]
function toothPolar(Zn, rp, m, x = 0, internal = false, nf = 7) {
  const rb = rp * Math.cos(ALPHA), p = TP / Zn, out = [];
  // external: root rf, tip ra. internal: the outline "teeth" are the ring's tooth spaces, from its tip circle (rp − m) out to its root (rp + 1,25 m)
  const ra = internal ? rp + 1.25 * m : rp + (1 + x) * m, rf = internal ? rp - m : rp - (1.25 - x) * m;
  const s0 = Math.PI / (2 * Zn) + (internal ? 0 : 2 * x * Math.tan(ALPHA) / Zn) + inv(ALPHA), off = internal ? p / 2 : 0;
  const half = (r) => s0 - inv(Math.acos(Math.min(1, rb / Math.max(r, rb))));
  const r0 = Math.max(rf, rb), h0 = half(r0);
  for (let i = 0; i < Zn; i++) {
    const c = i * p + off;
    out.push([rf, c - p / 2]);
    if (!internal) { out.push([rf, c - h0 - 0.075 * p]); out.push([rf + 0.45 * (r0 - rf) + 0.0001, c - h0 - 0.03 * p]); }   // root fillet
    else out.push([rf, c - h0 - 0.02 * p]);
    for (let k = 0; k <= nf; k++) { const r = r0 + (ra - r0) * (k / nf) ** 0.9; out.push([r, c - half(r)]); }
    for (let k = nf; k >= 0; k--) { const r = r0 + (ra - r0) * (k / nf) ** 0.9; out.push([r, c + half(r)]); }
    if (!internal) { out.push([rf + 0.45 * (r0 - rf) + 0.0001, c + h0 + 0.03 * p]); out.push([rf, c + h0 + 0.075 * p]); }
    else out.push([rf, c + h0 + 0.02 * p]);
  }
  return out;
}
const polarTo = (path, pts) => pts.forEach(([r, a], k) => { const X = r * Math.cos(a), Y = r * Math.sin(a); k === 0 ? path.moveTo(X, Y) : path.lineTo(X, Y); });
function gearShape(Zn, rp, m, hole = 0, x = 0) {
  const s = new THREE.Shape(); polarTo(s, toothPolar(Zn, rp, m, x, false)); s.closePath();
  if (hole > 0) { const h = new THREE.Path(); h.absarc(0, 0, hole, 0, TP, true); s.holes.push(h); }
  return s;
}
function ringShape(Zn, rp, m, rOut) {
  const s = new THREE.Shape(); s.absarc(0, 0, rOut, 0, TP, false);
  const h = new THREE.Path(); polarTo(h, toothPolar(Zn, rp, m, 0, true).reverse()); h.closePath(); s.holes.push(h); return s;
}
// spline ring: annulus r0..r1 with Zs teeth of depth d on the inner edge (inner = true) or lugs on the outer edge
function plateShape(r0, r1, Zs, inner, d = 0.0025, duty = 0.42) {
  const s = new THREE.Shape(), h = new THREE.Path(), p = TP / Zs;
  if (inner) {
    s.absarc(0, 0, r1, 0, TP, false);
    const q = []; for (let i = 0; i < Zs; i++) { const c = i * p; q.push([r0, c - p * 0.5], [r0, c - p * duty / 2 - p * 0.04], [r0 - d, c - p * duty / 2], [r0 - d, c + p * duty / 2], [r0, c + p * duty / 2 + p * 0.04]); }
    polarTo(h, q.reverse()); h.closePath();
  } else {
    const q = []; for (let i = 0; i < Zs; i++) { const c = i * p; q.push([r1, c - p * 0.5], [r1, c - p * duty / 2 - p * 0.03], [r1 + d, c - p * duty / 2], [r1 + d, c + p * duty / 2], [r1, c + p * duty / 2 + p * 0.03]); }
    polarTo(s, q); s.closePath(); h.absarc(0, 0, r0, 0, TP, true);
  }
  s.holes.push(h); return s;
}
// external spline (hub): root rr, tip rt, inner bore ri
function splineShape(ri, rr, rt, Zs, duty = 0.45) {
  const s = new THREE.Shape(), p = TP / Zs, q = [];
  for (let i = 0; i < Zs; i++) { const c = i * p; q.push([rr, c - p * 0.5], [rr, c - p * duty / 2 - p * 0.04], [rt, c - p * duty / 2], [rt, c + p * duty / 2], [rr, c + p * duty / 2 + p * 0.04]); }
  polarTo(s, q); s.closePath(); const h = new THREE.Path(); h.absarc(0, 0, ri, 0, TP, true); s.holes.push(h); return s;
}


// ---------------------------------------------------------------- materials (per part, so each part fades on its own)
// every gearbox material: userData {part, mem (member for glow), clip (cut-away), o0 (base opacity), e0 (base emissive)}
export const GBM = [];
export const CLIP = [new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), new THREE.Plane(new THREE.Vector3(0, -1, 0), 0)];
const frictionTex = (() => canvasTex(512, 512, (c, w, h) => {
  c.fillStyle = '#a8703c'; c.fillRect(0, 0, w, h); const rnd = prng(5);
  for (let i = 0; i < 9000; i++) { const k = rnd(); c.fillStyle = k < 0.5 ? 'rgba(120,74,36,0.45)' : 'rgba(196,140,84,0.4)'; c.fillRect(rnd() * w, rnd() * h, 2, 2); }
  c.strokeStyle = 'rgba(58,34,16,0.85)'; c.lineWidth = 5;
  for (let i = 0; i < 36; i++) { const a = i / 36 * TP; c.beginPath(); c.moveTo(w / 2 + Math.cos(a) * 60, h / 2 + Math.sin(a) * 60); c.lineTo(w / 2 + Math.cos(a + 0.18) * 256, h / 2 + Math.sin(a + 0.18) * 256); c.stroke(); }
}, [1, 1]))();
const steelTex = (() => canvasTex(256, 256, (c, w, h) => {
  const g = c.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, 128); g.addColorStop(0, '#9aa2aa'); g.addColorStop(1, '#c8ced4'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.strokeStyle = 'rgba(80,86,94,0.35)'; c.lineWidth = 1; for (let r = 20; r < 128; r += 3) { c.beginPath(); c.arc(w / 2, h / 2, r, 0, TP); c.stroke(); }
}, [1, 1]))();
const DEFS = {
  steel: { color: '#b9c0c7', roughness: 0.32, metalness: 0.9 },
  gear: { color: '#c8cdd2', roughness: 0.28, metalness: 0.95 },
  dark: { color: '#5d646c', roughness: 0.45, metalness: 0.8 },
  cast: { color: '#a9b0b7', roughness: 0.55, metalness: 0.6 },
  blade: { color: '#d4d8dc', roughness: 0.3, metalness: 0.85, side: THREE.DoubleSide },
  friction: { color: '#ffffff', map: frictionTex, roughness: 0.85, metalness: 0.0 },
  plate: { color: '#ffffff', map: steelTex, roughness: 0.3, metalness: 0.85 },
  housing: { color: '#c9d4de', roughness: 0.25, metalness: 0.4, transparent: true, opacity: 0.28, depthWrite: false, side: THREE.DoubleSide },
  black: { color: '#1d2024', roughness: 0.6, metalness: 0.2 },
  copper: { color: '#b8733c', roughness: 0.35, metalness: 0.9 },
  oil: { color: '#ffd23a', roughness: 0.4, metalness: 0.0, emissive: '#ffb000', emissiveIntensity: 0.6, transparent: true, opacity: 0.9 },
  red: { color: '#c0392b', roughness: 0.4, metalness: 0.3 },
};
const _mc = new Map();
function gm(part, kind, mem = null, clip = false, extra = {}) {
  const key = part + '|' + kind + '|' + mem + '|' + clip + '|' + JSON.stringify(extra);
  if (_mc.has(key)) return _mc.get(key);
  const o = { ...DEFS[kind], ...extra }; const mt = new THREE.MeshStandardMaterial(o);
  if (o.map && kind === 'friction') { mt.map = frictionTex.clone(); mt.map.needsUpdate = true; }
  if (clip) { mt.clippingPlanes = CLIP; mt.clipIntersection = true; mt.side = THREE.DoubleSide; capShader(mt, kind); }
  mt.userData = { part, mem, clip, kind, o0: o.opacity ?? 1, t0: !!o.transparent, e0: mt.emissive.clone(), ei0: mt.emissiveIntensity };
  GBM.push(mt); _mc.set(key, mt); return mt;
}
// section cap: a clipped closed solid shows its inside (back faces) through the cut; paint those flat in a section colour with a
// light 45° hatch, like a technical drawing, so the cut faces read as solid (REVIEW: "cap the cut faces")
const CAPC = { friction: [0.55, 0.33, 0.18], plate: [0.72, 0.76, 0.8], housing: null, blade: null, oil: null };
function capShader(mt, kind) {
  if (kind === 'housing' || kind === 'blade' || kind === 'oil') return;
  const c = CAPC[kind] || [0.62, 0.66, 0.7];
  mt.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', `#include <dithering_fragment>
      if (!gl_FrontFacing) { float h = step(0.5, fract((gl_FragCoord.x + gl_FragCoord.y) / 14.0)); gl_FragColor = vec4(vec3(${c.map((v) => v.toFixed(3)).join(',')}) * (0.82 + 0.1 * h), gl_FragColor.a); }`);
  };
  mt.customProgramCacheKey = () => 'cap' + kind;
}
function add(parent, geo, mat, p = null, r = null) { const o = new THREE.Mesh(geo, mat); if (p) o.position.set(...p); if (r) o.rotation.set(...r); parent.add(o); return o; }
export const BLUR = [];

// ---------------------------------------------------------------- geometry helpers
// merge already-positioned geometries into one (non-indexed: position, normal, uv)
function mergeG(list) {
  const gs = list.map((g) => (g.index ? g.toNonIndexed() : g)); let n = 0; for (const g of gs) n += g.attributes.position.count;
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2); let o = 0;
  for (const g of gs) { const c = g.attributes.position.count; pos.set(g.attributes.position.array, o * 3); if (g.attributes.normal) nor.set(g.attributes.normal.array, o * 3); if (g.attributes.uv) uv.set(g.attributes.uv.array.subarray(0, c * 2), o * 2); o += c; }
  const m = new THREE.BufferGeometry(); m.setAttribute('position', new THREE.BufferAttribute(pos, 3)); m.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); m.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return m;
}
// N copies of g rotated about the axis (G x) by k·2π/N + a0
const ringOf = (g, N, a0 = 0) => mergeG(Array.from({ length: N }, (_, k) => g.clone().rotateX(a0 + k * TP / N)));
// box / cylinder placed in G (cylinder axis along x when ax = 'x')
const boxAt = (w, h, d, p, rx = 0) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(...p); if (rx) g.rotateX(rx); return g; };
const cylX = (r, len, x, y = 0, z = 0, n = 12) => { const g = new THREE.CylinderGeometry(r, r, len, n); g.rotateZ(Math.PI / 2); g.translate(x, y, z); return g; };
// thick sheet over a parametric mid-surface F(u, v) → [x, y, z]; two skins ± th/2 along the normal plus edge strips
function sheetGeo(F, nu, nv, th) {
  const P = []; for (let i = 0; i <= nu; i++) { P.push([]); for (let j = 0; j <= nv; j++) P[i].push(F(i / nu, j / nv)); }
  const pos = [], idx = [], id = (s, i, j) => s * (nu + 1) * (nv + 1) + i * (nv + 1) + j;
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  for (const s of [0, 1]) for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
    const du = sub(P[Math.min(nu, i + 1)][j], P[Math.max(0, i - 1)][j]), dv = sub(P[i][Math.min(nv, j + 1)], P[i][Math.max(0, j - 1)]);
    let n = [du[1] * dv[2] - du[2] * dv[1], du[2] * dv[0] - du[0] * dv[2], du[0] * dv[1] - du[1] * dv[0]]; const l = Math.hypot(...n) || 1; n = n.map((c) => c / l);
    const o = (s ? -0.5 : 0.5) * th; pos.push(P[i][j][0] + n[0] * o, P[i][j][1] + n[1] * o, P[i][j][2] + n[2] * o);
  }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = id(0, i, j), b = id(0, i + 1, j), c = id(0, i + 1, j + 1), d = id(0, i, j + 1); idx.push(a, b, c, a, c, d); const A = id(1, i, j), B = id(1, i + 1, j), Cc = id(1, i + 1, j + 1), D = id(1, i, j + 1); idx.push(A, Cc, B, A, D, Cc); }
  const edge = (pairs) => { for (let k = 0; k < pairs.length - 1; k++) { const [i0, j0] = pairs[k], [i1, j1] = pairs[k + 1]; idx.push(id(0, i0, j0), id(1, i0, j0), id(1, i1, j1), id(0, i0, j0), id(1, i1, j1), id(0, i1, j1)); } };
  edge(Array.from({ length: nu + 1 }, (_, i) => [i, 0])); edge(Array.from({ length: nu + 1 }, (_, i) => [nu - i, nv]));
  edge(Array.from({ length: nv + 1 }, (_, j) => [0, nv - j])); edge(Array.from({ length: nv + 1 }, (_, j) => [nu, j]));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g.toNonIndexed();
}
// helical coil spring along a straight axis: centre c, unit axis a, unit side vectors b1 b2, coil radius R, wire radius w, n coils, length L
function coilGeo(c, a, b1, b2, R, w, n, L, seg = 14) {
  const pts = []; const N = Math.round(n * seg);
  for (let i = 0; i <= N; i++) { const u = i / N, s = (u - 0.5) * L, f = u * n * TP; pts.push(new THREE.Vector3(c[0] + a[0] * s + R * (Math.cos(f) * b1[0] + Math.sin(f) * b2[0]), c[1] + a[1] * s + R * (Math.cos(f) * b1[1] + Math.sin(f) * b2[1]), c[2] + a[2] * s + R * (Math.cos(f) * b1[2] + Math.sin(f) * b2[2]))); }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), N, w, 5, false);
}
// carrier bridge leg between two pinion clearance circles: annulus sector r ∈ [ri, ro] from pinion A (θa, radius ρa at rca) to pinion B
function legShape(ri, ro, A, B) {
  if (B.th <= A.th) B = { ...B, th: B.th + TP };                         // the leg always runs forward from A to B (wrap at 2π)
  const ang = (r, p, sgn) => { const c = (r * r + p.rc * p.rc - p.rho * p.rho) / (2 * r * p.rc); return p.th + sgn * Math.acos(Math.max(-1, Math.min(1, c))); };
  const pts = [], circ = (p, r0, r1, sgn) => {         // walk the clearance circle of pinion p from radius r0 to r1 on the leg side
    const cx = p.rc * Math.cos(p.th), cy = p.rc * Math.sin(p.th);
    const P0 = [r0 * Math.cos(ang(r0, p, sgn)), r0 * Math.sin(ang(r0, p, sgn))], P1 = [r1 * Math.cos(ang(r1, p, sgn)), r1 * Math.sin(ang(r1, p, sgn))];
    let a0 = Math.atan2(P0[1] - cy, P0[0] - cx), a1 = Math.atan2(P1[1] - cy, P1[0] - cx), d = a1 - a0;
    while (d > Math.PI) d -= TP; while (d < -Math.PI) d += TP;
    for (let k = 1; k < 8; k++) { const a = a0 + d * k / 8; pts.push([cx + p.rho * Math.cos(a), cy + p.rho * Math.sin(a)]); }
  };
  const tA_o = ang(ro, A, 1), tB_o = ang(ro, B, -1), tA_i = ang(ri, A, 1), tB_i = ang(ri, B, -1);
  for (let k = 0; k <= 10; k++) { const t = tA_o + (tB_o - tA_o) * k / 10; pts.push([ro * Math.cos(t), ro * Math.sin(t)]); }
  circ(B, ro, ri, -1);
  for (let k = 0; k <= 10; k++) { const t = tB_i + (tA_i - tB_i) * k / 10; pts.push([ri * Math.cos(t), ri * Math.sin(t)]); }
  circ(A, ri, ro, 1);
  const s = new THREE.Shape(); pts.forEach(([X, Y], k) => (k ? s.lineTo(X, Y) : s.moveTo(X, Y))); s.closePath(); return s;
}
// thin ring with gap (snap ring)
const snapRingG = (x, r, w = 0.0011) => { const g = new THREE.TorusGeometry(r, w, 6, 64, TP * 0.93); g.rotateY(Math.PI / 2); g.translate(x, 0, 0); return g; };

// ---------------------------------------------------------------- gear assembly
// helical toothed gear (external, or internal ring when rOut). Twist pivot xref is ONE plane per gear set (TECHSPEC B4)
function G3(parent, part, mem, Zn, rp, m, hole, w, x0, clip = false, extra = {}, rOut = 0, hand = 0, xref = x0 + w / 2, xs = 0) {
  const g = new THREE.Group(); parent.add(g);
  const geo = extrudeG(rOut ? ringShape(Zn, rp, m, rOut) : gearShape(Zn, rp, m, hole, xs), w, x0, 24, hand ? 8 : 1);
  add(g, helical(geo, x0, w, rp, hand, xref), gm(part, 'gear', mem, clip, extra));
  return g;
}

// =====================================================================================================================
//  GEARBOX
// =====================================================================================================================
export function buildGearbox(K) {
  const GB = K.GB, Z = K.Z, m = GB.m;
  const root = new THREE.Group();
  const parts = {}; for (const k of K.ALL) { parts[k] = new THREE.Group(); root.add(parts[k]); }
  const R = {}; const mems = ['E', 'T', 'ST', 'C1', 'S2', 'S3', 'CR', 'R']; for (const k of mems) R[k] = [];
  const sp = (part, mem) => { const g = new THREE.Group(); parts[part].add(g); if (mem) R[mem].push(g); return g; };
  const P = { pin1: [], pinL: [], pinSh: [], plates: [], pk: {} };

  // ---------------- flexplate (E): disc, bolt circle to the converter lugs, crank flange
  {
    const g = sp('conv', 'E'), fx = GB.flex.x; P.flex = g;
    add(g, tubeG(fx - 0.05, fx - 0.004, 0, 0.03, 32), gm('conv', 'steel', 'E'));
    // 3 mm plate with eight real lightening holes (cut through the shape, not dark discs on the face) + pressed outer rim
    { const sh = new THREE.Shape(); sh.absarc(0, 0, 0.157, 0, TP, false); const hc = new THREE.Path(); hc.absarc(0, 0, 0.03, 0, TP, true); sh.holes.push(hc);
      for (let k = 0; k < 8; k++) { const a = TP / 16 + k * TP / 8, h = new THREE.Path(); h.absarc(0.085 * Math.cos(a), 0.085 * Math.sin(a), 0.012, 0, TP, true); sh.holes.push(h); }
      add(g, extrudeG(sh, 0.003, fx, 24), gm('conv', 'steel', 'E', true)); }
    add(g, latheG([[fx, 0.157], [fx, 0.16], [fx + 0.004, 0.166], [fx + 0.012, 0.166], [fx + 0.012, 0.162], [fx + 0.003, 0.158], [fx + 0.003, 0.157], [fx, 0.157]], 96), gm('conv', 'steel', 'E', true));
    add(g, ringOf(cylX(0.0055, 0.012, fx - 0.002, 0.135, 0, 10), 6), gm('conv', 'dark', 'E', true));                      // bolts to the lugs
  }
  // ---------------- torque converter (TECHSPEC A1): flat elliptical torus, impeller 31 / turbine 29 thick curved vanes, stator 16 aerofoils
  const cv = GB.cv, { xc, rc, ax, ar, axc, arc } = cv;
  P.cv = cv;
  const Pm = (psi, v) => { const a_ = axc + (ax - axc) * v, b_ = arc + (ar - arc) * v; return [xc + a_ * Math.cos(psi), rc + b_ * Math.sin(psi)]; };
  const D2R = Math.PI / 180;
  // blade wrap θ(u) for one v: integrate tan β along the meridian / radius (A1 snippet)
  function wrap(psi0, psi1, bIn, bOut, v, n) { const th = [0]; let acc = 0; for (let i = 1; i <= n; i++) { const u0 = (i - 1) / n, u1 = i / n, p0 = Pm(psi0 + (psi1 - psi0) * u0, v), p1 = Pm(psi0 + (psi1 - psi0) * u1, v); const ds = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), r = (p0[1] + p1[1]) / 2, b = bIn + (bOut - bIn) * sm01((u0 + u1) / 2); acc += Math.tan(b) * ds / r; th.push(acc); } return th; }
  const sm01 = (u) => u * u * (3 - 2 * u);
  function vaneGeo(psi0, psi1, bIn, bOut, th, nu = 20, nv = 5) {
    const W = []; for (let j = 0; j <= nv; j++) W.push(wrap(psi0, psi1, bIn, bOut, 0.06 + 0.88 * j / nv, nu));
    const mid = W[Math.round(nv / 2)][Math.round(nu / 2)];
    return sheetGeo((u, v) => { const i = Math.round(u * nu), j = Math.round(v * nv), vv = 0.06 + 0.88 * v, [x, r] = Pm(psi0 + (psi1 - psi0) * u, vv), a = W[j][i] - mid; return [x, r * Math.cos(a), r * Math.sin(a)]; }, nu, nv, th);
  }
  {
    const gC = sp('conv', 'E'), gE = sp('conv', 'E'), gT = sp('conv', 'T'); P.cover = gC; P.impeller = gE; P.turbine = gT;
    // cover (front shell, E): front disc + rim welded to the impeller shell at x ≈ xc; 6 drive lugs at r 0,135; pilot hub
    const cov = [[-0.008, 0.0], [-0.008, 0.02], [0.0, 0.03], [0.0, 0.128]]; for (let i = 0; i <= 10; i++) { const s = i / 10 * Math.PI / 2; cov.push([0.003 + 0.03 * (1 - Math.cos(s)), 0.128 + 0.024 * Math.sin(s)]); } cov.push([xc, 0.152]); cov.push([xc, 0.149]); cov.push([0.003, 0.125]); cov.push([0.003, 0.03]); cov.push([-0.005, 0.0]);
    add(gC, latheG(cov, 96), gm('conv', 'steel', 'E', true, { color: '#aeb6bf' }));
    add(gC, ringOf(boxAt(0.006, 0.014, 0.018, [-0.003, 0.135, 0]), 6), gm('conv', 'steel', 'E', true, { color: '#aeb6bf' }));
    // impeller shell (rear half of the torus, ψ −90°…90°) + hub to the pump with 2 drive tangs
    const so = 0.004, imp = []; for (let i = 0; i <= 24; i++) { const s = -Math.PI / 2 + i / 24 * Math.PI; imp.push([xc + (ax + so) * Math.cos(s), rc + (ar + so) * Math.sin(s)]); }
    imp.reverse(); const sh1 = imp.concat([[xc + 0.018, rc - ar - so], [0.099, 0.040], [0.101, 0.0245], [0.128, 0.0245], [0.128, 0.0225], [0.099, 0.0225]]).reverse();
    add(gE, latheG(sh1, 96), gm('conv', 'steel', 'E', true));
    add(gE, ringOf(boxAt(0.006, 0.004, 0.006, [0.129, 0.0235, 0]), 2), gm('conv', 'steel', 'E', true));
    // turbine shell (front half, ψ 90°…270°) + hub splined to the input shaft
    const tur = []; for (let i = 0; i <= 24; i++) { const s = Math.PI / 2 + i / 24 * Math.PI; tur.push([xc - 0.0015 + (ax + so - 0.0015) * Math.cos(s), rc + (ar + so - 0.001) * Math.sin(s)]); }
    tur.push([xc - 0.016, rc - ar - so]); tur.push([0.034, 0.03]); tur.push([0.034, 0.0095]); tur.push([0.03, 0.0095]); tur.push([0.03, 0.03]);
    add(gT, latheG(tur, 96), gm('conv', 'steel', 'T', true));
    // vanes: impeller ψ −65°…85° (β 0° → −15°), turbine 95°…240° (β +35° → −55°); sheet 2,4 mm (×2 of a pressed vane)
    const IMPC = '#d9823e', TURC = '#4a86d0';
    const vI = vaneGeo(-65 * D2R, 85 * D2R, 0, -15 * D2R, 0.0024), vT = vaneGeo(95 * D2R, 240 * D2R, 35 * D2R, -55 * D2R, 0.0024);
    { const a = [], b = []; for (let k = 0; k < 31; k++) (k % 2 ? b : a).push(vI.clone().rotateX(k * TP / 31)); add(gE, mergeG(a), gm('conv', 'blade', 'E', true, { color: IMPC })); add(gE, mergeG(b), gm('conv', 'blade', 'E', true, { color: '#b35f22' })); }
    const tList = [], tDark = []; for (let k = 0; k < 29; k++) (k % 2 ? tDark : tList).push(vT.clone().rotateX(k * TP / 29));
    add(gT, mergeG(tList), gm('conv', 'blade', 'T', true, { color: TURC })); add(gT, mergeG(tDark), gm('conv', 'blade', 'T', true, { color: '#2c5f9e' }));
    // tabs of each vane through slots in the shell (two per vane, small blocks on the outside of the shell)
    const tab = (psi, k, N) => { const [x, r] = [xc + (ax + so + 0.0015) * Math.cos(psi), rc + (ar + so + 0.0015) * Math.sin(psi)]; const g = new THREE.BoxGeometry(0.003, 0.0026, 0.0026); g.translate(x, r, 0); return g.rotateX(k * TP / N); };
    add(gE, mergeG(Array.from({ length: 31 }, (_, k) => [tab(-20 * D2R, k, 31), tab(45 * D2R, k, 31)]).flat()), gm('conv', 'steel', 'E', true, { color: '#8e969e' }));
    add(gT, mergeG(Array.from({ length: 29 }, (_, k) => [tab(135 * D2R, k, 29), tab(205 * D2R, k, 29)]).flat()), gm('conv', 'steel', 'T', true, { color: '#8e969e' }));
    // core ring halves (same ellipse ×0,38): impeller half ψ −65…88°, turbine half 92…242°
    const coreP = (s0, s1, dx) => { const q = [], n = 16, t = 0.0018; for (let i = 0; i <= n; i++) { const s = s0 + (s1 - s0) * i / n; q.push([xc + dx + (axc + t) * Math.cos(s), rc + (arc + t) * Math.sin(s)]); } for (let i = n; i >= 0; i--) { const s = s0 + (s1 - s0) * i / n; q.push([xc + dx + (axc - t) * Math.cos(s), rc + (arc - t) * Math.sin(s)]); } q.push(q[0]); return q; };
    add(gE, latheG(coreP(-65 * D2R, 88 * D2R, 0.0005), 96), gm('conv', 'blade', 'E', true, { color: '#c77432' }));
    add(gT, latheG(coreP(92 * D2R, 242 * D2R, -0.0005), 96), gm('conv', 'blade', 'T', true, { color: '#3a70b5' }));
    P.blades = { imp: gE, tur: gT };
    // ---- stator (ST): 16 cast aerofoil blades in the inner sector (ψ 245°…295°), hub + shroud rings, one-way clutch (14 rollers)
    const gS = sp('conv', 'ST'); P.stator = gS;
    const r0s = 0.0555, r1s = rc - arc - 0.0015, xs0 = Pm(242 * D2R, 0.5)[0], xs1 = Pm(298 * D2R, 0.5)[0], ch = 0.78 * (xs1 - xs0), rm = (r0s + r1s) / 2;
    {
      const n = 24, cam = [[0, 0]]; let dir = 100 * D2R; for (let i = 1; i <= n; i++) { const u = i / n; dir = (100 + (25 - 100) * u) * D2R; const l = cam[i - 1]; cam.push([l[0] + Math.cos(dir) * ch / n, l[1] + Math.sin(dir) * ch / n]); }
      const up = [], lo = [];
      for (let i = 0; i <= n; i++) { const u = i / n, tt = 0.22 * ch * Math.max(0, 2.97 * Math.sqrt(u) - 1.26 * u - 3.52 * u * u + 2.84 * u ** 3 - 1.02 * u ** 4) + 0.0004, a = i < n ? Math.atan2(cam[i + 1][1] - cam[i][1], cam[i + 1][0] - cam[i][0]) : Math.atan2(cam[i][1] - cam[i - 1][1], cam[i][0] - cam[i - 1][0]); const nx = -Math.sin(a), ny = Math.cos(a); up.push([cam[i][0] + nx * tt / 2, cam[i][1] + ny * tt / 2]); lo.push([cam[i][0] - nx * tt / 2, cam[i][1] - ny * tt / 2]); }
      const cx0 = (Math.min(...cam.map((q) => q[0])) + Math.max(...cam.map((q) => q[0]))) / 2, cy0 = (Math.min(...cam.map((q) => q[1])) + Math.max(...cam.map((q) => q[1]))) / 2;
      const s = new THREE.Shape(); up.concat(lo.reverse()).forEach(([X, Y], k) => (k ? s.lineTo(X - cx0, Y - cy0) : s.moveTo(X - cx0, Y - cy0))); s.closePath();
      const g = new THREE.ExtrudeGeometry(s, { depth: r1s - r0s + 0.002, bevelEnabled: false, curveSegments: 4 }), p = g.attributes.position;
      for (let i = 0; i < p.count; i++) { const X = p.getX(i), Y = p.getY(i), Zr = p.getZ(i), r = r0s - 0.001 + Zr, th = Y / rm; p.setXYZ(i, xc + X, r * Math.cos(th), r * Math.sin(th)); }
      g.computeVertexNormals();
      P.statorMat = gm('conv', 'cast', 'ST', true, { color: '#c7ccd2' });
      add(gS, ringOf(g, 16), P.statorMat);
    }
    add(gS, tubeG(xc - 0.014, xc + 0.016, 0.0425, r0s, 64), gm('conv', 'cast', 'ST', true, { color: '#aab1b8' }));                  // hub (outer race)
    add(gS, tubeG(xc - 0.014, xc + 0.014, r1s, r1s + 0.003, 64), gm('conv', 'cast', 'ST', true, { color: '#aab1b8' }));            // shroud = core in this sector
    add(gS, ringOf(cylX(0.0035, 0.022, xc, 0.0385, 0, 10), 14), gm('conv', 'steel', 'ST', true));                                  // freewheel rollers
    P.statorFix = add(parts.conv, tubeG(xc - 0.013, xc + 0.013, 0.0195, 0.0345, 64), gm('conv', 'dark', null, true));                         // inner race on the stator support tube (fixed)
    P.statorTube = add(parts.conv, tubeG(0.045, 0.13, 0.0145, 0.0195, 32), gm('conv', 'dark', null, true));                                    // stator support tube (from the pump housing)
    // ---- lock-up clutch: lined plate (T) between cover and piston; dished piston with outer lip (T); damper: 2 retainer plates, 8 tangential coil springs
    const lk = sp('conv', 'T'); P.lockup = lk;
    const pist = new THREE.Group(); lk.add(pist); P.lockPiston = pist;
    add(pist, latheG([[0.0115, 0.026], [0.0105, 0.06], [0.0085, 0.098], [0.0085, 0.139], [0.0125, 0.143], [0.0135, 0.143], [0.0100, 0.1385], [0.0100, 0.098], [0.012, 0.06], [0.013, 0.026]], 96), gm('conv', 'steel', 'T', true, { color: '#aeb6be' }));
    const lined = new THREE.Group(); lk.add(lined); P.lined = lined;
    add(lined, discG(0.0048, 0.0014, 0.102, 0.137, 96), gm('conv', 'plate', 'T', true));
    P.lockMat = gm('conv', 'friction', 'T', true, { color: '#c08a5a' });
    add(lined, mergeG([discG(0.0040, 0.0008, 0.106, 0.135, 96), discG(0.0062, 0.0008, 0.106, 0.135, 96)]), P.lockMat);
    const ret = (x) => { const s = new THREE.Shape(); s.absarc(0, 0, 0.097, 0, TP, false); const h0 = new THREE.Path(); h0.absarc(0, 0, 0.062, 0, TP, true); s.holes.push(h0);
      for (let k = 0; k < 8; k++) { const a = (k + 0.5) * TP / 8, w = 0.0215, hh = 0.0062, c = [Math.cos(a), Math.sin(a)], t = [-Math.sin(a), Math.cos(a)], q = [[-w, -hh], [w, -hh], [w, hh], [-w, hh]].map(([u, v]) => [0.08 * c[0] + u * t[0] + v * c[0], 0.08 * c[1] + u * t[1] + v * c[1]]); const h = new THREE.Path(); q.reverse().forEach(([X, Y], i) => (i ? h.lineTo(X, Y) : h.moveTo(X, Y))); h.closePath(); s.holes.push(h); }
      return extrudeG(s, 0.0012, x, 4); };
    add(lk, mergeG([ret(0.0125), ret(0.0232)]), gm('conv', 'steel', 'T', true, { color: '#9aa2aa' }));
    { const sg = []; for (let k = 0; k < 8; k++) { const a = (k + 0.5) * TP / 8; sg.push(coilGeo([0.0182, 0.08 * Math.cos(a), 0.08 * Math.sin(a)], [0, -Math.sin(a), Math.cos(a)], [1, 0, 0], [0, Math.cos(a), Math.sin(a)], 0.0048, 0.0011, 7, 0.040)); } add(lk, mergeG(sg), gm('conv', 'steel', 'T', true, { color: '#d0b070', metalness: 0.7 })); }
    add(lk, tubeG(0.012, 0.024, 0.0095, 0.03, 48), gm('conv', 'dark', 'T', true));                                               // damper hub on the turbine hub
    // ---- oil flow: 24 thin ribbons over 360°, each a helix round the core (positions rebuilt per frame in index.html)
    const NS = 24, NP = 120, flow = new THREE.Group(); parts.conv.add(flow);
    const ftx = canvasTex(256, 8, (c, w, h) => { c.clearRect(0, 0, w, h); const g2 = c.createLinearGradient(0, 0, w, 0); g2.addColorStop(0, 'rgba(255,170,30,0)'); g2.addColorStop(0.7, 'rgba(255,214,90,0.9)'); g2.addColorStop(1, 'rgba(255,244,190,1)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); }, [1, 1]);
    const fm = new THREE.MeshBasicMaterial({ map: ftx, color: '#ffd04a', transparent: true, opacity: 0.85, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
    fm.userData = { part: 'conv', flow: true };
    const fg = new THREE.BufferGeometry(), fpos = new Float32Array(NS * (NP + 1) * 2 * 3), fuv = new Float32Array(NS * (NP + 1) * 2 * 2), fidx = [];
    for (let k = 0; k < NS; k++) for (let i = 0; i <= NP; i++) { const b = (k * (NP + 1) + i) * 2; fuv.set([1 - i / NP, 0, 1 - i / NP, 1], b * 2); if (i < NP) fidx.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); }
    fg.setAttribute('position', new THREE.BufferAttribute(fpos, 3)); fg.setAttribute('uv', new THREE.BufferAttribute(fuv, 2)); fg.setIndex(fidx);
    const fmesh = add(flow, fg, fm); fmesh.frustumCulled = false;
    P.convFlow = { g: flow, mat: fm, geo: fg, NS, NP, Pm };
  }
  // ---------------- oil pump (crescent): housing with kidney ports (fixed), inner gear on the impeller hub (E), outer ring eccentric
  {
    const x0 = GB.pump.x0, x1 = GB.pump.x1, body = gm('pump', 'cast', null, true);
    add(parts.pump, latheG([[x0, 0.026], [x0, 0.118], [x1, 0.118], [x1 + 0.012, 0.096], [x1 + 0.012, 0.024], [x1 - 0.01, 0.024], [x0 + 0.02, 0.026], [x0, 0.026]], 72), body);
    const mi = 0.0054, rpi = 11 * mi / 2, rpo = 13 * mi / 2, ecc = rpo - rpi;
    const gi = sp('pump', 'E'); G3(gi, 'pump', 'E', 11, rpi, mi * 0.9, 0.0245, 0.016, x0 - 0.017);
    const go = new THREE.Group(); go.position.set(0, -ecc, 0); parts.pump.add(go); P.pumpOuter = go;
    G3(go, 'pump', null, 13, rpo, mi * 0.9, 0, 0.016, x0 - 0.017, false, {}, rpo + 0.012);
    const cs = new THREE.Shape(); cs.absarc(0, 0, rpo - mi * 0.95, 0.35 * Math.PI, 0.65 * Math.PI, false); cs.absarc(0, -ecc * 0.4, rpi + mi * 1.0, 0.68 * Math.PI, 0.32 * Math.PI, true);
    add(parts.pump, extrudeG(cs, 0.016, x0 - 0.017, 8), gm('pump', 'dark', null));
    // front cover plate of the pump (holds the gears) with suction / pressure kidney ports (dark recesses)
        const kid = (a0, a1) => { const s = new THREE.Shape(); s.absarc(0, -ecc * 0.5, 0.040, a0, a1, false); s.absarc(0, -ecc * 0.5, 0.030, a1, a0, true); s.closePath(); return extrudeG(s, 0.0008, x0 - 0.0012, 8); };
    add(parts.pump, mergeG([kid(-0.15 * Math.PI, 0.25 * Math.PI), kid(0.75 * Math.PI, 1.15 * Math.PI)]), gm('pump', 'black', null));
    P.pump = { ecc, mi };
  }
  // ---------------- shafts (TECHSPEC A0): input (T) to the turret; sun-gear shaft (S2) from the A hub; intermediate shaft (CR) from the E hub;
  // S3 hollow shaft from the B drum; S1 fixed sleeve from the pump housing (held member, glows red as S1)
  {
    add(P.shT = sp('shaft', 'T'), tubeG(0.03, 0.2585, 0, 0.0085, 24), gm('shaft', 'steel', 'T'));
    add(sp('shaft', 'S2'), tubeG(0.2505, 0.484, 0.009, 0.012, 24), gm('shaft', 'steel', 'S2'));
    add(sp('shaft', 'CR'), tubeG(0.3075, 0.4895, 0, 0.0075, 24), gm('shaft', 'steel', 'CR'));
    add(sp('shaft', 'S3'), tubeG(0.355, 0.448, 0.0135, 0.017, 24), gm('shaft', 'steel', 'S3'));
    P.s1Sleeve = add(parts.pump, tubeG(0.13, 0.202, 0.0185, 0.023, 32), gm('pump', 'steel', 'S1', true, { color: '#aab2ba' }));
  }
  // ---------------- carrier builder: two plates + extruded bridge legs between pinion clearance circles + pins
  function carrier(g, part, mem, xa, xb, plateR, ri, ro, pins, extraLeg) {
    const legs = []; for (let k = 0; k < pins.length; k++) { const A = pins[k], B = pins[(k + 1) % pins.length]; legs.push(extrudeG(legShape(ri, ro, extraLeg(A, 1), extraLeg(B, -1)), xb - xa, xa, 4)); }
    const mt = gm(part, 'steel', mem, true, { color: '#9ea6ae' });
    add(g, mergeG(legs), mt);
    return mt;
  }
  // ---------------- front simple planetary P1 inside the A drum: S1 37 (held), 4 × P1 17, R1 71 (input), carrier C1. m1 = 1,7 mm, helix 20°
  {
    const p = GB.ps1, x0 = p.x, w = p.w, m1 = p.m, xr = p.xref;
    const ringG = sp('ps1', 'T');
    const rd = G3(ringG, 'ps1', 'T', Z.R1, p.rR, m1, 0, w, x0, true, {}, p.rR + 1.25 * m1 + 0.006, -1, xr);
    // R1 web behind the set, down to the input shaft (R1 is driven by the input)
    add(ringG, latheG([[x0 - 0.001, p.rR + 1.25 * m1 + 0.006], [0.2095, p.rR + 1.25 * m1 + 0.006], [0.2095, 0.0085], [0.2065, 0.0085], [0.2065, p.rR + 1.25 * m1 + 0.002], [x0 - 0.001, p.rR + 1.25 * m1 + 0.002]], 96), gm('ps1', 'steel', 'T', true));
    P.ps1Sun = add(parts.ps1, helical(extrudeG(gearShape(Z.S1, p.rS, m1, 0.023), w, x0, 24, 8), x0, w, p.rS, 1, xr), gm('ps1', 'gear', 'S1'));        // S1 on the fixed sleeve
    const cg = sp('ps1', 'C1');
    const pr = p.rP, ro = 0.0574, ri = 0.0345, rho = p.rP + m1 + 0.0016;
    P.ps1Front = add(cg, discG(x0 - 0.004, 0.003, 0.024, 0.06, 96), gm('ps1', 'steel', 'C1', true));
    P.ps1Rear = add(cg, discG(x0 + w + 0.001, 0.003, 0.024, 0.06, 96), gm('ps1', 'steel', 'C1', true));
    carrier(cg, 'ps1', 'C1', x0 - 0.001, x0 + w + 0.001, 0.06, ri, ro, [0, 1, 2].map((k) => ({ th: k * TP / 3 })), (q) => ({ th: q.th, rc: p.rc, rho }));
    // pins with visible ends (in the carrier frame, at the pinion centres) — the carrier frame turns, so pins go in cg at fixed angles
    add(cg, mergeG([0, 1, 2].map((k) => cylX(0.42 * pr, w + 0.010, x0 + w / 2, p.rc * Math.cos(k * TP / 3), p.rc * Math.sin(k * TP / 3), 14))), gm('ps1', 'steel', 'C1', false, { color: '#b9c0c7' }));   // pins: never clipped (REVIEW2 M-B)
    add(cg, mergeG([tubeG(x0 - 0.004, x0 - 0.001, 0.0565, 0.06, 96), tubeG(x0 + w + 0.001, x0 + w + 0.004, 0.0565, 0.06, 96)]), gm('ps1', 'steel', 'C1', false));   // thin carrier rims, unclipped, across the gap
    P.ps1Carrier = cg; P.ps1RingG = ringG;
    for (let k = 0; k < 3; k++) {
      const g = new THREE.Group(); parts.ps1.add(g);
      G3(g, 'ps1', 'C1', Z.P1, p.rP, m1, 0.6 * pr, w - 0.002, x0 + 0.001, false, {}, 0, -1, xr);
      add(g, ringOf(cylX(0.075 * pr, w - 0.004, x0 + w / 2, 0.52 * pr, 0, 6), 14), gm('ps1', 'steel', 'C1'));          // needle rollers
      add(g, mergeG([discG(x0 - 0.0004, 0.0009, 0.45 * pr, 0.9 * pr, 32), discG(x0 + w - 0.0005, 0.0009, 0.45 * pr, 0.9 * pr, 32)]), gm('ps1', 'copper', 'C1'));   // thrust washers
      P.pin1.push(g);
    }
    P.ps1Ring = rd;
  }
  // ---------------- clutch / brake pack (TECHSPEC A5): slotted drum (outer), splined hub (inner), lined frictions, steels with lugs,
  // pressure plate + snap ring at the reaction end, waved plate at the piston end, L-section piston with lip seals, return springs.
  // spec.side 0: piston at x0, plates pack toward x1; side 1: the reverse. Positions of plates / piston are set per frame (index.html).
  function pack(part, spec, memO, memI, opt = {}) {
    const { x0, x1, r0, r1, nf, side } = spec, gO = memO ? sp(part, memO) : sp(part, null), gI = memI ? sp(part, memI) : sp(part, null);
    const H = { items: [], x0, x1, r0, r1, side, memO, memI, nf };
    const fm = gm(part, 'friction', memI, true, { color: '#b07848' }), core = gm(part, 'plate', memI, true, { color: '#aeb5bc' }), smt = gm(part, 'plate', memO, true);
    H.fm = fm; H.sm = smt; H.cm = core;
    const Lp = 0.009, px = side ? x1 - Lp : x0, plo = side ? x0 : x0 + Lp, phi = side ? x1 - Lp : x1;   // piston zone / plate zone
    H.plo = plo; H.phi = phi;
    // geometries at x = 0 (thickness along +x)
    const fCore = extrudeG(plateShape(r0, r1 - 0.004, 48, true, 0.0022), 0.0008, 0, 2), fLin = mergeG([discG(-0.0006, 0.0006, r0 + 0.0035, r1 - 0.0045, 72), discG(0.0008, 0.0006, r0 + 0.0035, r1 - 0.0045, 72)]);
    const sG = extrudeG(plateShape(r0 + 0.003, r1, 16, false, 0.003), 0.0016, 0, 2), pG = extrudeG(plateShape(r0 + 0.003, r1, 16, false, 0.003), 0.003, 0, 2);
    const wG = extrudeG(plateShape(r0 + 0.003, r1, 16, false, 0.003), 0.0014, 0, 4, 1); { const p = wG.attributes.position; for (let i = 0; i < p.count; i++) { const th = Math.atan2(p.getZ(i), p.getY(i)); p.setX(i, p.getX(i) + 0.0005 * Math.sin(6 * th)); } wG.computeVertexNormals(); }
    // stack from the reaction end: P, (f, s) × nf, W
    const seq = ['P']; for (let i = 0; i < nf; i++) seq.push('f', 's'); seq.push('W');
    const TH = { P: 0.003, f: 0.002, s: 0.0016, W: 0.0014 };
    for (const k of seq) {
      let o;
      if (k === 'f') { o = new THREE.Group(); gI.add(o); add(o, fCore, core); add(o, fLin, fm); }
      else { o = add(gO, k === 'P' ? pG : k === 'W' ? wG : sG, smt); }
      H.items.push({ o, k, th: TH[k] });
    }
    // snap ring in the drum groove at the reaction end
    const xs = side ? plo - 0.0012 : phi + 0.0012;
    H.snap = add(gO, snapRingG(xs, r1 + 0.0028), gm(part, 'steel', memO, true, { color: '#7d858d' }));
    // drum: 24 slats (windows between) + solid end rings; the steel lugs ride in it
    if (!opt.noDrum) {
      const sl = new THREE.Shape(), ra = r1 + 0.0035, rb = r1 + 0.006; const NSL = 24, dw = TP / NSL * 0.62;
      sl.absarc(0, 0, rb, -dw / 2, dw / 2, false); sl.absarc(0, 0, ra, dw / 2, -dw / 2, true); sl.closePath();
      const xa = Math.min(plo, px) - 0.001, xb = Math.max(phi, px + Lp) + 0.001;
      H.drum = add(gO, mergeG([ringOf(extrudeG(sl, xb - xa - 0.008, xa + 0.004, 4), NSL), tubeG(xa, xa + 0.004, ra, rb, 72), tubeG(xb - 0.004, xb, ra, rb, 72)]), gm(part, opt.drumKind || 'steel', memO, true));
      if (!memO) { // REVIEW2 S-G: the spline section is joined to the case wall by 8 cast webs (radial ribs) and a thin outer band at the housing bore
        const rw0 = rb + 0.0066, rw1 = 0.1495, web = new THREE.Shape(), hw = 0.05; web.absarc(0, 0, rw1, -hw / 2 * rb / rw1 * 2.2, hw / 2 * rb / rw1 * 2.2, false); web.absarc(0, 0, rw0, hw / 2 * 1.1, -hw / 2 * 1.1, true); web.closePath();
        H.case = add(gO, mergeG([tubeG(xa, xb, rb - 0.0004, rb + 0.007, 96), ringOf(extrudeG(web, xb - xa - 0.002, xa + 0.001, 2), 8, TP / 16), tubeG(xa + 0.001, xb - 0.001, rw1 - 0.004, rw1, 96)]), gm(part, 'cast', null, true, { color: '#8e99a6' })); }   // brakes: the slats are the internal splines of a solid case section (REVIEW1 M9)
    }
    // hub: external spline under the frictions
    { const hl = phi - plo + 0.002; H.hub = add(gI, extrudeG(splineShape(r0 - 0.0062, r0 - 0.0035, r0 - 0.0012, 48), hl, plo - 0.001, 2), gm(part, 'dark', memI, true, { color: '#7a828a' })); }
    // piston (L-section) + lip seals, in the outer member (or fixed). Return springs between the piston and a retainer, under the plates' ID
    const pist = new THREE.Group(); (memO ? gO : gO).add(pist);
    const d = side ? -1 : 1, pr0 = r0 - 0.001, pr1 = r1 + 0.003;
    H.pm = gm(part, 'cast', memO, true, { color: '#9aa7b4' });
    add(pist, latheG([[0, pr0], [0, pr1], [d * 0.004, pr1], [d * 0.004, pr1 - 0.006], [d * 0.0018, pr1 - 0.006], [d * 0.0018, pr0]], 96), H.pm);
    add(pist, mergeG([(() => { const g = new THREE.TorusGeometry(pr1 + 0.0006, 0.0009, 6, 72); g.rotateY(Math.PI / 2); g.translate(d * 0.002, 0, 0); return g; })(), (() => { const g = new THREE.TorusGeometry(pr0 - 0.0006, 0.0009, 6, 72); g.rotateY(Math.PI / 2); g.translate(d * 0.0009, 0, 0); return g; })()]), gm(part, 'black', memO, true));
    H.piston = pist; H.px = px; H.d = d; H.pr1 = pr1;
    if (opt.belleville) { const b = latheG([[0, r0 - 0.012], [d * 0.004, r0 - 0.0035], [d * 0.0048, r0 - 0.0035], [d * 0.0008, r0 - 0.012]], 72); b.translate(px + d * 0.0045, 0, 0); H.spr = add(gO, b, gm(part, 'steel', memO, true, { color: '#6d757d' })); }
    else { const sg = []; for (let k = 0; k < 16; k++) { const a = k * TP / 16, c = Math.cos(a), s = Math.sin(a), rr = r0 - 0.0085; sg.push(coilGeo([px + d * 0.0072, rr * c, rr * s], [1, 0, 0], [0, c, s], [0, -s, c], 0.0016, 0.00045, 4, 0.0055, 10)); } H.spr = add(gO, mergeG(sg), gm(part, 'steel', memO, true, { color: '#c9a95a', metalness: 0.7 })); H.sprCoil = true; }
    P.plates.push(H);
    return H;
  }
  // ---- A drum (C1): front wall from the carrier, slats over the A pack, steps out over the E drum, web down to the B inner hub
  {
    const g = sp('clA', 'C1');
    add(g, discG(0.176, 0.003, 0.058, 0.0915, 96), gm('clA', 'steel', 'C1', true));
    add(g, tubeG(0.176, 0.210, 0.089, 0.0915, 96), gm('clA', 'steel', 'C1', true));
    add(sp('clB', 'C1'), mergeG([tubeG(0.2525, 0.2555, 0.089, 0.0955, 96), tubeG(0.2555, 0.315, 0.093, 0.0955, 96), tubeG(0.312, 0.315, 0.0545, 0.093, 96), tubeG(0.315, 0.354, 0.0525, 0.0545, 96)]), gm('clB', 'steel', 'C1', true));
  }
  P.pk.A = pack('clA', GB.clA, 'C1', 'S2', { belleville: true });
  add(sp('clA', 'S2'), tubeG(0.2505, 0.2535, 0.0085, 0.0585, 96), gm('clA', 'dark', 'S2', true));                     // A hub web → sun-gear shaft
  // ---- E drum (input): front web to the input shaft, hub (CR) web at the rear → intermediate shaft
  add(sp('clE', 'T'), tubeG(0.2555, 0.2585, 0.0085, 0.0915, 96), gm('clE', 'steel', 'T', true));
  P.pk.E = pack('clE', GB.clE, 'T', 'CR');
  add(sp('clE', 'CR'), tubeG(0.3075, 0.3105, 0.0, 0.0585, 96), gm('clE', 'dark', 'CR', true));
  // ---- B (inner hub on the A drum = C1, drum = S3) with brake C radially outside on the B drum's outer face
  P.pk.B = pack('clB', GB.clB, 'S3', 'C1', { noHubDrum: true });
  add(sp('clB', 'S3'), mergeG([tubeG(0.355, 0.358, 0.0135, 0.1012, 96)]), gm('clB', 'steel', 'S3', true));           // B drum rear web → S3 shaft and the C hub
  // brakes: fixed slotted drum (in the case) shared by C and D
  P.pk.C = pack('brC', GB.brC, null, 'S3', { drumKind: 'cast' });
  // ---- centre support (fixed): feeds B, holds the C and D pistons
  add(parts.brC, latheG([[GB.cs.x0, 0.0195], [GB.cs.x0, 0.1345], [GB.cs.x1, 0.1345], [GB.cs.x1, 0.03], [GB.cs.x1 - 0.004, 0.024], [GB.cs.x0 + 0.003, 0.0195]], 96), gm('brC', 'cast', null, true));
  P.pk.D = pack('brD', GB.brD, null, 'CR', { drumKind: 'cast' });
  add(sp('brD', 'CR'), tubeG(0.4185, 0.4215, 0.046, 0.0965, 96), gm('brD', 'dark', 'CR', true));                  // brake D hub web → carrier front plate
  // ---------------- Ravigneaux (TECHSPEC A3): S3 38 front, S2 31 rear, 3 long pinions 23 (x = +0,25), 3 short pinions 19, ring 85. One twist plane.
  {
    const r = GB.rav, xr = r.xref;
    G3(P.ravS3 = sp('rav', 'S3'), 'rav', 'S3', Z.S3, r.rS3, m, 0.017, r.xS3[1] - r.xS3[0], r.xS3[0], false, { color: '#a9c4ef' }, 0, 1, xr);
    G3(P.ravS2 = sp('rav', 'S2'), 'rav', 'S2', Z.S2, r.rS2, m, 0.012, r.xS2[1] - r.xS2[0], r.xS2[0], false, { color: '#f0c27a' }, 0, -1, xr);
    const ringG = sp('rav', 'R'), rOut = r.rR + 1.25 * m + 0.006;
    G3(ringG, 'rav', 'R', Z.R, r.rR, m, 0, r.xR[1] - r.xR[0], r.xR[0], true, { color: '#c8cdd2' }, rOut, -1, xr);
    P.ravRing = ringG;
    // carrier CR: front plate (to the brake D hub), rear plate (to the intermediate shaft), 3 legs between the pinion pairs, pins
    // (pins end flush with the rear plate's back face at xb + 0,003; the output drum web is ≥ 5 mm behind it, so nothing turns through it)
    const cg = P.ravCarrier = sp('rav', 'CR'), xa = r.xL[0] - 0.0035, xb = r.xL[1] + 0.0025;
    add(cg, mergeG([discG(xa - 0.0005, 0.003, 0.018, 0.082, 96), discG(xb + 0.0005, 0.003, 0.0, 0.082, 96)]), gm('rav', 'steel', 'CR', true, { color: '#9ea6ae' }));
    const rhoL = r.rL + 1.25 * m + 0.0016, rhoS = r.rSh + m + 0.0016;
    const pins = []; for (let k = 0; k < 3; k++) pins.push({ th: k * TP / 3 + r.dSh, rc: r.rcSh, rho: rhoS }, { th: (k + 1) * TP / 3, rc: r.rcL, rho: rhoL });
    const legs = []; for (let k = 0; k < 3; k++) legs.push(extrudeG(legShape(0.045, 0.074, pins[2 * k], pins[2 * k + 1]), xb - xa, xa, 4));
    add(cg, mergeG(legs), gm('rav', 'steel', 'CR', true, { color: '#9ea6ae' }));
    add(cg, mergeG([0, 1, 2].flatMap((k) => [cylX(0.42 * r.rL * 0.8, xb - xa + 0.0035, (xa + xb) / 2 + 0.00125, r.rcL * Math.cos(k * TP / 3), r.rcL * Math.sin(k * TP / 3), 14), cylX(0.42 * r.rSh, xb + 0.003 - r.xSH[0] + 0.002, (xb + 0.003 + r.xSH[0] - 0.002) / 2, r.rcSh * Math.cos(k * TP / 3 + r.dSh), r.rcSh * Math.sin(k * TP / 3 + r.dSh), 14)])), (() => { const m = gm('rav', 'steel', 'CR', false, { color: '#b9c0c7' }); m.userData.pin = true; return m; })());   // pins: solid steel, never clipped, so a planet crossing the cut keeps its pin (REVIEW2 M-B)
    add(cg, mergeG([tubeG(xa - 0.0035, xa - 0.001, 0.0785, 0.082, 96), tubeG(xb + 0.0005, xb + 0.003, 0.0785, 0.082, 96)]), gm('rav', 'steel', 'CR', false, { color: '#9ea6ae' }));   // thin carrier rims, unclipped, across the gap
    for (let k = 0; k < 3; k++) {
      const gL = new THREE.Group(); parts.rav.add(gL);
      G3(gL, 'rav', 'CR', Z.L, r.rL, m, 0.6 * r.rL * 0.8, r.xL[1] - r.xL[0] - 0.002, r.xL[0] + 0.001, false, { color: '#d8c9a8' }, 0, -1, xr, r.xsL);
      add(gL, ringOf(cylX(0.06 * r.rL, r.xL[1] - r.xL[0] - 0.006, (r.xL[0] + r.xL[1]) / 2, 0.42 * r.rL, 0, 6), 14), gm('rav', 'steel', 'CR'));
      P.pinL.push(gL);
      const gS = new THREE.Group(); parts.rav.add(gS);
      G3(gS, 'rav', 'CR', Z.SH, r.rSh, m, 0.6 * r.rSh, r.xSH[1] - r.xSH[0] - 0.002, r.xSH[0] + 0.001, false, { color: '#b8c8d8' }, 0, 1, xr);
      add(gS, ringOf(cylX(0.075 * r.rSh, r.xSH[1] - r.xSH[0] - 0.006, (r.xSH[0] + r.xSH[1]) / 2, 0.52 * r.rSh, 0, 6), 14), gm('rav', 'steel', 'CR'));
      P.pinSh.push(gS);
    }
    // output drum: ring rim → rear web → output shaft
    add(sp('out', 'R'), latheG([[r.xR[0], rOut], [0.490, rOut], [0.497, rOut - 0.006], [0.499, 0.032], [0.495, 0.026], [0.492, 0.026], [0.494, rOut - 0.008], [r.xR[1], rOut - 0.002]], 96), gm('out', 'steel', 'R', true));
  }
  {
    const go = sp('out', 'R');
    add(go, latheG([[0.495, 0.0], [0.495, 0.026], [0.505, 0.024], [0.70, 0.022], [0.722, 0.022], [0.722, 0.0]], 48), gm('out', 'steel', 'R', true));
    // splined flange + 4-bolt companion flange
    add(go, extrudeG(splineShape(0.022, 0.0255, 0.028, 24), 0.012, 0.708, 2), gm('out', 'dark', 'R'));
    add(go, latheG([[0.722, 0.022], [0.722, 0.056], [0.73, 0.056], [0.73, 0.03], [0.738, 0.026], [0.738, 0.0], [0.72, 0.0]], 72), gm('out', 'steel', 'R'));
    add(go, ringOf(cylX(0.0055, 0.02, 0.728, 0.044, 0, 10), 4, TP / 8), gm('out', 'black', 'R'));
    G3(go, 'out', 'R', 18, 0.0378, 0.0042, 0.022, 0.012, 0.60, false, { color: '#7d858d' });                                   // park gear
    // park pawl: pivoting lever with a tooth (fixed, released), pivot pin, cone actuator on a rod
    const pw = new THREE.Shape(); [[-0.03, -0.004], [0.006, -0.004], [0.006, -0.0005], [0.0085, -0.0005], [0.0085, 0.004], [0.004, 0.004], [-0.03, 0.003]].forEach(([X, Y], i) => (i ? pw.lineTo(X, Y) : pw.moveTo(X, Y))); pw.closePath();
    const pg = new THREE.ExtrudeGeometry(pw, { depth: 0.01, bevelEnabled: false }); pg.translate(0, 0, -0.005); pg.rotateY(Math.PI / 2); pg.rotateX(-Math.PI / 2);
    const pawl = add(parts.out, pg, gm('out', 'dark', null), [0.606, 0.0, 0.05]); pawl.rotation.y = 0; pawl.position.set(0.606, -0.054, 0.0);
    add(parts.out, cylX(0.0028, 0.016, 0.606, -0.058, 0.026, 10).rotateY(Math.PI / 2).translate(0, 0, 0), gm('out', 'steel', null));
    // (the actuator cone + rod is left out: without its linkage to the selector it read as a loose rod, REVIEW1 S12)
  }
  // ---------------- case (TECHSPEC A7): bell cone → 12-faceted barrel with longitudinal ribs, bosses, rear neck, sump flange
  {
    const hm = gm('housing', 'housing', null, true), hr = gm('housing', 'housing', null, true, { opacity: 0.42 });
    add(parts.housing, latheG([[-0.006, 0.19], [0.03, 0.197], [0.1, 0.192], [0.135, 0.17], [0.17, 0.152], [0.172, 0.150]], 96), hm);
    add(parts.housing, latheG([[0.172, 0.150], [0.62, 0.150], [0.635, 0.12], [0.65, 0.075], [0.70, 0.068], [0.70, 0.05]], 12), hm);   // faceted barrel
    add(parts.housing, discG(-0.006, 0.008, 0.185, 0.205, 96), hr);
    add(parts.housing, ringOf(boxAt(0.43, 0.006, 0.008, [0.40, 0.153, 0]), 12, TP / 24), hr);                                  // longitudinal ribs
    add(parts.housing, mergeG([cylX(0.012, 0.02, 0.22, 0.12, 0.10, 12), cylX(0.012, 0.02, 0.50, 0.12, -0.10, 12), cylX(0.01, 0.03, 0.66, 0.06, 0.05, 12)]), hr);   // bosses
    add(parts.housing, mergeG([boxAt(0.36, 0.006, 0.008, [0.35, -0.153, 0.125]), boxAt(0.36, 0.006, 0.008, [0.35, -0.153, -0.125]), boxAt(0.008, 0.006, 0.25, [0.17, -0.153, 0]), boxAt(0.008, 0.006, 0.25, [0.53, -0.153, 0])]), hr);  // sump flange
    // brake drum (fixed slats are in the packs); its outer shell ties to the case
  }
  // ---------------- mechatronic unit under the case (TECHSPEC A6): channel plate with the recessed oil maze, separator plate,
  // valve plate with spool bores along x (end plugs + retaining clips on the +z face), TCU plate, 6 pressure solenoids + 1 on/off valve
  // lying flat along the +z edge with coloured connectors, oil pan + filter
  {
    const v = parts.valve, y0 = -0.163, xm = 0.35, L = 0.34, W = 0.21;
    P.valve = { sol: [], flows: [] };
    const cast = gm('valve', 'cast', null), cast2 = gm('valve', 'cast', null, false, { color: '#b9c0c8' });
    add(v, roundedBox(L, 0.022, W, 0.004), cast, [xm, y0 - 0.011, 0]);                               // channel plate (top, against the case)
    add(v, box(L - 0.004, 0.0016, W - 0.004), gm('valve', 'steel', null, false, { color: '#d6dbe0' }), [xm, y0 - 0.0228, 0]);   // separator plate
    add(v, roundedBox(L - 0.012, 0.03, W - 0.03, 0.004), cast2, [xm, y0 - 0.0386, 0]);                 // valve plate (spool bores)
    add(v, roundedBox(0.10, 0.008, 0.07, 0.003), gm('valve', 'black', null, false, { color: '#2a3a2e' }), [xm - 0.08, y0 - 0.0625, -0.045]);   // TCU
    // oil maze: grooves walked on a grid (deterministic), drawn as recessed channels on the channel plate's top face — glow when pressurised
    const chM = new THREE.MeshStandardMaterial({ color: '#8a7038', roughness: 0.5, emissive: '#ffb000', emissiveIntensity: 0 }); chM.userData = { part: 'valve', o0: 1 }; GBM.push(chM); P.valve.chM = chM;
    const rnd = prng(17), segs = [], NX = 15, NZ = 7, gx = (L - 0.05) / NX, gz = (W - 0.07) / NZ;
    for (let w = 0; w < 7; w++) {
      let i = Math.floor(rnd() * NX), j = Math.floor(rnd() * NZ);
      for (let s = 0; s < 9; s++) {
        const horiz = rnd() < 0.55, n = 1 + Math.floor(rnd() * 3);
        const i1 = horiz ? Math.max(0, Math.min(NX, i + (rnd() < 0.5 ? -n : n))) : i, j1 = horiz ? j : Math.max(0, Math.min(NZ, j + (rnd() < 0.5 ? -n : n)));
        const xa = xm - (L - 0.05) / 2 + Math.min(i, i1) * gx, xb = xm - (L - 0.05) / 2 + Math.max(i, i1) * gx, za = -(W - 0.07) / 2 + Math.min(j, j1) * gz, zb = -(W - 0.07) / 2 + Math.max(j, j1) * gz;
        segs.push(boxAt(xb - xa + 0.006, 0.0012, zb - za + 0.006, [(xa + xb) / 2, y0 - 0.0581, (za + zb) / 2]));
        i = i1; j = j1;
      }
    }
    add(v, mergeG(segs), chM);
    // spool bores: plugs + clips on the +z face of the valve plate, and the spools seen through the cut end (3 bores open on −x end)
    const plugs = [], clips = [];
    for (let i = 0; i < 10; i++) { const x = xm - 0.15 + i * 0.033; const g = new THREE.CylinderGeometry(0.0052, 0.0052, 0.006, 14); g.rotateX(Math.PI / 2); g.translate(x, y0 - 0.0386, (W - 0.03) / 2 + 0.002); plugs.push(g); clips.push(boxAt(0.012, 0.0022, 0.0016, [x, y0 - 0.0386 + 0.0062, (W - 0.03) / 2 + 0.0035])); }
    add(v, mergeG(plugs), gm('valve', 'steel', null)); add(v, mergeG(clips), gm('valve', 'dark', null));
    // 6 EDS + 1 MV lying along x on the +z edge below the valve plate; colour-coded connectors
    const cols = ['#1d1f22', '#2f6fc0', '#d0a020', '#2f6fc0', '#d0a020', '#2f6fc0', '#d0a020'];   // 1 black, 3 blue, 3 yellow connectors (REVIEW4 S5)
    for (let i = 0; i < 7; i++) {
      const x = xm - 0.14 + i * 0.045, g = new THREE.Group(); g.position.set(x, y0 - 0.0705, (W - 0.03) / 2 - 0.012); v.add(g);
      const sm2 = new THREE.MeshStandardMaterial({ color: '#25282d', roughness: 0.5, metalness: 0.2, emissive: '#6fe3ff', emissiveIntensity: 0 }); sm2.userData = { part: 'valve', o0: 1 }; GBM.push(sm2);
      const big = i < 6;
      add(g, cylX(big ? 0.0105 : 0.008, big ? 0.03 : 0.022, 0, 0, 0, 18), sm2);
      add(g, cylX(0.0055, 0.012, (big ? 0.015 : 0.011) + 0.005, 0, 0, 12), gm('valve', 'steel', null));
      add(g, boxAt(0.012, 0.009, 0.011, [-(big ? 0.015 : 0.011) - 0.004, 0.004, 0.004]), gm('valve', 'black', null, false, { color: cols[i] }));
      add(g, boxAt(0.024, 0.002, 0.012, [0, -0.0115, 0]), gm('valve', 'steel', null, false, { color: '#8a9096' }));            // hold-down bracket
      P.valve.sol.push(sm2);
    }
    // lead frame from the TCU to the solenoids
    add(v, boxAt(0.30, 0.0015, 0.006, [xm, y0 - 0.0596, (W - 0.03) / 2 - 0.028]), gm('valve', 'copper', null));
    // oil pan (translucent) + filter
    add(v, roundedBox(0.4, 0.05, 0.27, 0.01), gm('valve', 'housing', null, false, { opacity: 0.12 }), [xm, y0 - 0.1, 0]);
    add(v, roundedBox(0.12, 0.01, 0.07, 0.004), gm('valve', 'black', null), [xm + 0.07, y0 - 0.112, -0.05]);
    // flow paths: pump outlet → valve body; valve body → clutch E (scene 12)
    const flowTex2 = canvasTex(256, 16, (c, w, h) => { c.clearRect(0, 0, w, h); for (let i = 0; i < 4; i++) { const g2 = c.createLinearGradient(i * 64, 0, i * 64 + 48, 0); g2.addColorStop(0, 'rgba(255,200,40,0)'); g2.addColorStop(1, 'rgba(255,214,80,1)'); c.fillStyle = g2; c.fillRect(i * 64, 0, 48, h); } }, [3, 1]);
    const mkFlow = (pts, rad) => { const cv2 = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), tx = flowTex2.clone(); tx.needsUpdate = true; tx.repeat.set(Math.max(1, cv2.getLength() / 0.06), 1);
      const mt = new THREE.MeshBasicMaterial({ map: tx, color: '#ffd23a', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }); mt.userData = { part: 'valve', flow: true };
      const fm = add(v, new THREE.TubeGeometry(cv2, 64, rad * 1.5, 8, false), mt); fm.renderOrder = 6; const sh = add(v, new THREE.TubeGeometry(cv2, 64, rad * 1.6, 8, false), new THREE.MeshStandardMaterial({ color: '#6e5a2a', transparent: true, opacity: 0, depthWrite: false })); sh.material.userData = { part: 'valve', o0: 0.35 }; GBM.push(sh.material); return { mt, tx, sh: sh.material, fm, shm: sh }; };
    P.valve.flows.push(mkFlow([[0.145, -0.10, 0.04], [0.15, -0.135, 0.05], [0.17, -0.16, 0.06], [0.22, -0.162, 0.07]], 0.004));
    P.valve.flows.push(mkFlow([[0.36, -0.162, 0.06], [0.33, -0.15, 0.07], [0.29, -0.12, 0.075], [0.275, -0.095, 0.06], [0.272, -0.08, 0.04]], 0.004));
  }
  return { root, parts, R, P, BLUR };
}

// =====================================================================================================================
//  ENGINE (inline-4, longitudinal; minh hoạ) for the X-ray scene. Origin: rear face at the bell housing, axis −x forward.
// =====================================================================================================================
export function buildEngine() {
  const g = new THREE.Group(), blk = M({ color: '#7d858d', roughness: 0.5, metalness: 0.6 }), head = M({ color: '#9aa2aa', roughness: 0.45, metalness: 0.7 }), dark = M({ color: '#2a2d32', roughness: 0.6, metalness: 0.3 });
  mesh(roundedBox(0.55, 0.36, 0.32, 0.03), blk, [-0.3, 0.05, 0], null, g);
  mesh(roundedBox(0.56, 0.12, 0.3, 0.03), head, [-0.3, 0.29, 0], null, g);
  mesh(roundedBox(0.55, 0.06, 0.2, 0.02), dark, [-0.3, 0.38, 0], null, g);
  mesh(roundedBox(0.5, 0.14, 0.26, 0.03), dark, [-0.3, -0.19, 0], null, g);                                   // oil pan
  for (let i = 0; i < 4; i++) mesh(cyl(0.022, 0.03, 0.18, 10), M({ color: '#5a6068', roughness: 0.5, metalness: 0.6 }), [-0.48 + i * 0.12, 0.24, 0.22], [Math.PI / 2.6, 0, 0], g);   // intake runners
  mesh(roundedBox(0.5, 0.08, 0.1, 0.03), M({ color: '#3a3f46', roughness: 0.6 }), [-0.3, 0.32, 0.3], null, g);
  for (let i = 0; i < 4; i++) mesh(cyl(0.02, 0.02, 0.14, 8), M({ color: '#8a5a3a', roughness: 0.5, metalness: 0.7 }), [-0.48 + i * 0.12, 0.12, -0.22], [Math.PI / 2, 0, 0], g);    // exhaust
  mesh(cyl(0.09, 0.09, 0.03, 24), dark, [-0.6, -0.02, 0], [0, 0, Math.PI / 2], g);                              // pulley
  return g;
}

// =====================================================================================================================
//  CABIN (scene 2): centre console with a P-R-N-D lever, footwell with two pedals (brake, accelerator), dashboard, steering wheel,
//  seats. Left-hand drive. Local: floor y = 0, forward −z, driver at x −0,36.
// =====================================================================================================================
export function buildCabin() {
  const g = new THREE.Group(), trim = M({ color: '#2b2e33', roughness: 0.7, metalness: 0.1 }), soft = M({ color: '#3a3d42', roughness: 0.85 }), leather = M({ color: '#5a4a3e', roughness: 0.6 }), chromeM = MAT.chrome, carpet = M({ color: '#1c1d20', roughness: 0.95 });
  mesh(box(1.6, 0.02, 2.0), carpet, [0, -0.01, -0.2], null, g);                                       // floor
  mesh(box(1.6, 0.4, 0.05), carpet, [0, 0.12, -0.92], [0.7, 0, 0], g);                                // toe board
  // console
  mesh(roundedBox(0.22, 0.5, 1.1, 0.04), trim, [0, 0.42, -0.25], null, g);
  mesh(roundedBox(0.2, 0.04, 0.34, 0.02), M({ color: '#16181b', roughness: 0.25, metalness: 0.3 }), [0, 0.68, -0.3], null, g);
  // gate plate with P R N D (lit) — texture updated per frame
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 256; const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const gate = M({ map: tex, roughness: 0.3, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.9 });
  const gp = mesh(box(0.1, 0.004, 0.2), gate, [0.0, 0.721, -0.3], null, g, false);
  function drawGate(sel) {
    const c = cv.getContext('2d'); c.fillStyle = '#0c0d0f'; c.fillRect(0, 0, 128, 256); c.fillStyle = '#26282c'; c.fillRect(20, 26, 22, 204);
    ['P', 'R', 'N', 'D'].forEach((L, i) => { c.font = 'bold 42px Inter, DejaVu Sans, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = i === sel ? '#ffffff' : '#5c6066'; c.fillText(L, 86, 50 + i * 52); });
    tex.needsUpdate = true;
  }
  drawGate(0);
  // lever (pivot under the gate slot at x −0,04), boot, knob
  const lever = new THREE.Group(); lever.position.set(-0.026, 0.70, -0.3); g.add(lever);
  mesh(cyl(0.032, 0.022, 0.05, 16), M({ color: '#141518', roughness: 0.9 }), [0, 0.02, 0], null, lever);
  mesh(cyl(0.008, 0.008, 0.11, 10), chromeM, [0, 0.08, 0], null, lever);
  const knob = mesh(new THREE.SphereGeometry(0.034, 24, 16), leather, [0, 0.165, 0], null, lever); knob.scale.set(0.8, 1.15, 1.1);
  mesh(box(0.01, 0.03, 0.02), chromeM, [0.0, 0.17, -0.04], null, lever);
  // cupholders, armrest
  mesh(cyl(0.035, 0.035, 0.012, 16), M({ color: '#0b0c0e', roughness: 0.6 }), [0, 0.695, -0.05], null, g, false);
  mesh(roundedBox(0.22, 0.08, 0.36, 0.03), leather, [0, 0.7, 0.2], null, g);
  // dashboard, centre stack, steering wheel
  mesh(roundedBox(1.6, 0.3, 0.4, 0.06), soft, [0, 0.92, -0.98], null, g);
  mesh(roundedBox(0.3, 0.36, 0.1, 0.03), trim, [0, 0.7, -0.82], null, g);
  mesh(box(0.22, 0.13, 0.01), M({ color: '#10161e', roughness: 0.1, emissive: '#1c3550', emissiveIntensity: 0.5 }), [0, 0.86, -0.78], [-0.25, 0, 0], g);
  const sw = new THREE.Group(); sw.position.set(-0.36, 0.95, -0.6); sw.rotation.x = -0.45; g.add(sw);
  mesh(new THREE.TorusGeometry(0.18, 0.016, 10, 40), soft, [0, 0, 0], null, sw);
  mesh(cyl(0.05, 0.05, 0.05, 20), trim, [0, 0, 0], [Math.PI / 2, 0, 0], sw);
  for (const a of [0, Math.PI * 0.8, -Math.PI * 0.8]) { const s = mesh(box(0.13, 0.025, 0.012), trim, [Math.cos(a) * 0.1, Math.sin(a) * -0.1, 0], [0, 0, -a], sw); }
  mesh(cyl(0.03, 0.035, 0.42, 12), trim, [-0.36, 0.82, -0.78], [0.9, 0, 0], g);                    // steering column
  // pedals: brake (wide pad) and accelerator (tall, organ-type), hinged
  // lower dash panel: the brake arm hangs from its pivot bracket under it
  mesh(roundedBox(0.7, 0.16, 0.2, 0.03), soft, [-0.42, 0.55, -0.68], [0.2, 0, 0], g);
  const rubber = M({ color: '#1a1b1e', roughness: 0.9 });
  const ribs = (w, h, n, mat, parent, p, r) => { const gg = new THREE.Group(); gg.position.set(...p); if (r) gg.rotation.set(...r); parent.add(gg);
    mesh(roundedBox(w + 0.012, h + 0.012, 0.008, 0.004), chromeM, [0, 0, -0.008], null, gg);                       // steel pad frame
    mesh(roundedBox(w, h, 0.016, 0.006), mat, [0, 0, 0], null, gg);
    for (let k = 0; k < n; k++) mesh(box(w * 0.86, 0.005, 0.006), rubber, [0, -h / 2 + (k + 1) * h / (n + 1), 0.009], null, gg, false);   // rubber ribs
    return gg; };
  // brake: pivot bracket + pin under the dash, swinging arm, wide ribbed pad
  const brake = new THREE.Group(); brake.position.set(-0.40, 0.47, -0.66); g.add(brake);
  mesh(box(0.05, 0.05, 0.05), trim, [0, 0.01, -0.01], null, brake); mesh(cyl(0.008, 0.008, 0.07, 10), chromeM, [0, 0, 0], [0, 0, Math.PI / 2], brake);
  rod([0, 0, 0], [0, -0.3, 0.06], 0.009, chromeM, brake);
  const brakePadM = M({ color: '#1a1b1e', roughness: 0.9, emissive: '#ffb000', emissiveIntensity: 0 });
  ribs(0.11, 0.08, 5, brakePadM, brake, [0, -0.32, 0.07], [0.3, 0, 0]);
  // accelerator: organ-type, floor hinge, ribbed tall pad
  const gas = new THREE.Group(); gas.position.set(-0.22, 0.04, -0.74); g.add(gas);
  mesh(roundedBox(0.075, 0.03, 0.06, 0.008), M({ color: '#25272b', roughness: 0.7 }), [0, -0.005, 0.01], null, gas);   // floor hinge of the organ-type pedal
  mesh(cyl(0.008, 0.008, 0.08, 10), chromeM, [0, 0.005, 0.0], [0, 0, Math.PI / 2], gas);
  const gasPadM = M({ color: '#1a1b1e', roughness: 0.9, emissive: '#ffb000', emissiveIntensity: 0 });
  ribs(0.06, 0.2, 9, gasPadM, gas, [0, 0.1, 0], null);
  const gasPad = { material: gasPadM }, brakePad = { material: brakePadM };
  gas.rotation.x = -0.55;
  // seats (cushion + back)
  for (const s of [-1, 1]) { mesh(roundedBox(0.5, 0.12, 0.5, 0.05), leather, [s * 0.38, 0.32, 0.15], null, g); mesh(roundedBox(0.5, 0.7, 0.12, 0.05), leather, [s * 0.38, 0.72, 0.45], [-0.15, 0, 0], g); }
  // door trim on the passenger side
  mesh(box(0.05, 0.6, 1.4), soft, [0.8, 0.6, -0.1], null, g);
  return { group: g, lever, drawGate, gas, gasPad, brakePad, brake };
}

// =====================================================================================================================
//  ROAD WORLD: straight 2-lane road along +X (lanes centred z = ±1,75), verges, grass, trees, kerb posts
// =====================================================================================================================
export function buildRoad() {
  const g = new THREE.Group(), L = 1200, x0 = -200;
  const asph = mesh(new THREE.PlaneGeometry(L, 7.4), ROADM.asphalt, [x0 + L / 2, 0.0, 0], [-Math.PI / 2, 0, 0], g, false); asph.receiveShadow = true;
  ROADM.asphalt.map.repeat.set(L / 8, 1);
  const gr = mesh(new THREE.PlaneGeometry(L, 400), ROADM.grass, [x0 + L / 2, -0.03, 0], [-Math.PI / 2, 0, 0], g, false); gr.receiveShadow = true; ROADM.grass.map.repeat.set(L / 10, 40);
  for (const z of [-3.5, 3.5]) mesh(new THREE.PlaneGeometry(L, 0.15), ROADM.white, [x0 + L / 2, 0.004, z], [-Math.PI / 2, 0, 0], g, false);
  for (let x = x0; x < x0 + L; x += 12) mesh(new THREE.PlaneGeometry(3, 0.15), ROADM.white, [x + 1.5, 0.004, 0], [-Math.PI / 2, 0, 0], g, false);
  const rnd = prng(41), trunk = M({ color: '#5b4632', roughness: 0.9 }), leaf = [M({ color: '#3f6b35', roughness: 0.9 }), M({ color: '#4f7d3a', roughness: 0.9 }), M({ color: '#355c2e', roughness: 0.9 })];
  for (let x = x0; x < x0 + L; x += 9 + rnd() * 8) for (const s of [-1, 1]) {
    if (rnd() < 0.35) continue; const z = s > 0 ? 17 + rnd() * 10 : -(15 + rnd() * 12), h = 2.5 + rnd() * 2;
    const tr1 = mesh(cyl(0.12, 0.16, h, 7), trunk, [x, h / 2, z], null, g);
    const tr2 = mesh(new THREE.IcosahedronGeometry(1.4 + rnd() * 0.8, 1), leaf[Math.floor(rnd() * 3)], [x, h + 0.9, z], null, g);
    (g.userData.trees = g.userData.trees || []).push(tr1, tr2);
  }
  for (let x = x0; x < x0 + L; x += 25) for (const s of [-1, 1]) { mesh(box(0.12, 0.8, 0.12), M({ color: '#e9ecef', roughness: 0.6 }), [x, 0.4, s * 4.6], null, g); mesh(box(0.125, 0.12, 0.125), M({ color: '#c0392b', roughness: 0.5 }), [x, 0.72, s * 4.6], null, g); }
  return g;
}
export { capShader, extrudeG, latheG, tubeG, discG, helical, gearShape, ringShape, mergeG, ringOf, cylX, boxAt, coilGeo, gm, add as addMesh };
