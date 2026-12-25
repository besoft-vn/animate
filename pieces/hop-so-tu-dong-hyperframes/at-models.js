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
// helical teeth: twist a toothed extrusion about the axis, helix angle 20°, about its mid-plane (tooth phase is defined there).
// hand +1 / −1: external meshes take opposite hands, internal (ring–pinion) meshes the same hand.
const HELIX = Math.tan(20 * Math.PI / 180);
function helical(g, x0, w, rp, hand) {
  if (!hand) return g; const p = g.attributes.position, xm = x0 + w / 2;
  for (let i = 0; i < p.count; i++) { const a = hand * (p.getX(i) - xm) * HELIX / rp, y = p.getY(i), z = p.getZ(i), c = Math.cos(a), s = Math.sin(a); p.setY(i, y * c - z * s); p.setZ(i, y * s + z * c); }
  p.needsUpdate = true; g.computeVertexNormals(); return g;
}

// ---------------------------------------------------------------- tooth outlines (θ = shape angle; tooth 0 centred at θ = 0)
function gearShape(Zn, rp, m, hole = 0) {
  const ra = rp + m, rf = rp - 1.25 * m, s = new THREE.Shape(), p = TP / Zn;
  for (let i = 0; i < Zn; i++) {
    const c = i * p, pts = [[rf, c - p * 0.5], [rf, c - p * 0.32], [rp - 0.2 * m, c - p * 0.24], [ra, c - p * 0.13], [ra, c + p * 0.13], [rp - 0.2 * m, c + p * 0.24], [rf, c + p * 0.32]];
    pts.forEach(([r, a], k) => { const x = r * Math.cos(a), y = r * Math.sin(a); (i === 0 && k === 0) ? s.moveTo(x, y) : s.lineTo(x, y); });
  }
  s.closePath();
  if (hole > 0) { const h = new THREE.Path(); h.absarc(0, 0, hole, 0, TP, true); s.holes.push(h); }
  return s;
}
// internal (ring) gear: outer circle rOut, internal teeth (tooth tip at rp − m, root rp + 1,25 m)
function ringShape(Zn, rp, m, rOut) {
  const s = new THREE.Shape(); s.absarc(0, 0, rOut, 0, TP, false);
  const h = new THREE.Path(), p = TP / Zn, ri = rp - m, rr = rp + 1.25 * m;
  for (let i = 0; i < Zn; i++) {
    const c = i * p, pts = [[ri, c - p * 0.13], [rp + 0.2 * m, c - p * 0.24], [rr, c - p * 0.32], [rr, c - p * 0.5]];
    // tooth i centred at c (points inward); the gap between tooth i and i+1 is at the root
    const q = [[ri, c - p * 0.13], [ri, c + p * 0.13], [rp + 0.2 * m, c + p * 0.24], [rr, c + p * 0.32], [rr, c + p * 0.68], [rp + 0.2 * m, c + p * 0.76]];
    q.forEach(([r, a], k) => { const x = r * Math.cos(a), y = r * Math.sin(a); (i === 0 && k === 0) ? h.moveTo(x, y) : h.lineTo(x, y); });
  }
  h.closePath(); s.holes.push(h); return s;
}
// spline ring: plain annulus with Zs small spline teeth on the inner (inner = true) or tabs on the outer edge
function plateShape(r0, r1, Zs, inner) {
  const s = new THREE.Shape(), h = new THREE.Path(), p = TP / Zs, d = 0.0035;
  if (inner) {
    s.absarc(0, 0, r1, 0, TP, false);
    for (let i = 0; i < Zs; i++) { const c = i * p; [[r0, c - p * 0.5], [r0, c - p * 0.22], [r0 - d, c - p * 0.18], [r0 - d, c + p * 0.18], [r0, c + p * 0.22]].forEach(([r, a], k) => { const x = r * Math.cos(a), y = r * Math.sin(a); (i === 0 && k === 0) ? h.moveTo(x, y) : h.lineTo(x, y); }); }
    h.closePath();
  } else {
    for (let i = 0; i < Zs; i++) { const c = i * p; [[r1, c - p * 0.5], [r1, c - p * 0.2], [r1 + d, c - p * 0.16], [r1 + d, c + p * 0.16], [r1, c + p * 0.2]].forEach(([r, a], k) => { const x = r * Math.cos(a), y = r * Math.sin(a); (i === 0 && k === 0) ? s.moveTo(x, y) : s.lineTo(x, y); }); }
    s.closePath(); h.absarc(0, 0, r0, 0, TP, true);
  }
  s.holes.push(h); return s;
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
  if (clip) { mt.clippingPlanes = CLIP; mt.clipIntersection = true; mt.side = THREE.DoubleSide; }
  mt.userData = { part, mem, clip, kind, o0: o.opacity ?? 1, t0: !!o.transparent, e0: mt.emissive.clone(), ei0: mt.emissiveIntensity };
  GBM.push(mt); _mc.set(key, mt); return mt;
}
function add(parent, geo, mat, p = null, r = null) { const o = new THREE.Mesh(geo, mat); if (p) o.position.set(...p); if (r) o.rotation.set(...r); parent.add(o); return o; }

// ---------------------------------------------------------------- gear assembly helpers
// rotating member group on the axis (rotation.x = member angle). blur: smooth proxy shown instead of teeth when turning fast
function spinner(parent) { const g = new THREE.Group(); parent.add(g); return g; }
export const BLUR = [];       // {key (member or pinion key), detail: [obj], proxy, pitch (rad of one repeating feature)}
function gearPair(part, mem, Zn, rp, m, x0, w, hole, clip = false) {
  const det = add(new THREE.Group(), extrudeG(gearShape(Zn, rp, m, hole), w, x0, 2), gm(part, 'gear', mem, clip));
  const prox = add(new THREE.Group(), tubeG(x0, x0 + w, hole, rp - 1.25 * m, 48), gm(part, 'gear', mem, clip));
  const band = add(prox, tubeG(x0 + 0.0005, x0 + w - 0.0005, rp - 1.25 * m, rp + m, 48), gm(part, 'gear', mem, clip, { transparent: true, opacity: 0.55, depthWrite: false }));
  return { det, prox };
}

// toothed gear (external, or internal ring when rOut given) with a smooth translucent proxy used when it turns fast (motion blur)
function G3(parent, part, mem, Zn, rp, m, hole, w, x0, clip = false, extra = {}, key = null, rOut = 0, hand = 0) {
  const g = new THREE.Group(); parent.add(g);
  const det = add(g, helical(extrudeG(rOut ? ringShape(Zn, rp, m, rOut) : gearShape(Zn, rp, m, hole), w, x0, 2, hand ? 4 : 1), x0, w, rp, hand), gm(part, 'gear', mem, clip, extra));
  const prox = new THREE.Group(); g.add(prox);
  if (rOut) { add(prox, tubeG(x0, x0 + w, rp + 1.25 * m, rOut, 64), gm(part, 'gear', mem, clip, extra)); add(prox, tubeG(x0 + 0.0005, x0 + w - 0.0005, rp - m, rp + 1.25 * m, 64), gm(part, 'gear', mem, clip, { ...extra, transparent: true, opacity: 0.5, depthWrite: false })); }
  else { add(prox, tubeG(x0, x0 + w, hole, rp - 1.25 * m, 48), gm(part, 'gear', mem, clip, extra)); add(prox, tubeG(x0 + 0.0005, x0 + w - 0.0005, rp - 1.25 * m, rp + m, 48), gm(part, 'gear', mem, clip, { ...extra, transparent: true, opacity: 0.5, depthWrite: false })); }
  prox.visible = false; BLUR.push({ key: key || mem, detail: [det], proxy: prox, pitch: TP / Zn });
  return g;
}

// =====================================================================================================================
//  GEARBOX
// =====================================================================================================================
export function buildGearbox(K) {
  const GB = K.GB, Z = K.Z, m = GB.m;
  const root = new THREE.Group();
  const parts = {}; for (const k of K.ALL) { parts[k] = new THREE.Group(); root.add(parts[k]); }
  const R = {};   // rotating handles: R.E, R.T, ... → arrays of groups whose rotation.x = member angle
  const mems = ['E', 'T', 'ST', 'C1', 'S2', 'S3', 'CR', 'R'];
  for (const k of mems) R[k] = [];
  const sp = (part, mem) => { const g = spinner(parts[part]); R[mem].push(g); return g; };
  const blurReg = (key, detail, proxy, pitch) => { BLUR.push({ key, detail, proxy, pitch }); proxy.visible = false; };
  const P = {};   // per-frame handles: pinions, plates, pistons, flows
  P.pin1 = []; P.pinL = []; P.pinSh = []; P.plates = []; P.flows = []; P.blades = {};

  // ---------------- flexplate + crank flange (E)
  {
    const g = sp('conv', 'E'), fx = GB.flex.x;
    add(g, tubeG(fx - 0.05, fx - 0.004, 0, 0.03, 32), gm('conv', 'steel', 'E'));                                  // crankshaft flange from the engine
    add(g, discG(fx, 0.003, 0.03, GB.flex.R - 0.006, 72), gm('conv', 'steel', 'E', true));
    G3(g, 'conv', 'E', 132, GB.flex.R - 0.004, 0.0024, GB.flex.R - 0.012, 0.012, fx - 0.004, true);   // starter ring gear
    const holes = new THREE.Group(); g.add(holes);
    for (let i = 0; i < 6; i++) { const a = i / 6 * TP; add(holes, cyl(0.007, 0.007, 0.012, 10), gm('conv', 'black', 'E'), [fx + 0.004, Math.cos(a) * 0.135, Math.sin(a) * 0.135], [0, 0, Math.PI / 2]); }
    for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * TP; add(holes, cyl(0.012, 0.012, 0.0035, 14), gm('conv', 'black', 'E'), [fx, Math.cos(a) * 0.085, Math.sin(a) * 0.085], [0, 0, Math.PI / 2]); }
    const prox = new THREE.Group(); g.add(prox); add(prox, discG(fx - 0.0005, 0.004, 0.06, 0.15), gm('conv', 'steel', 'E', true, { transparent: true, opacity: 0.6, depthWrite: false }));
    blurReg('E', [holes], prox, TP / 6);
  }
  // ---------------- torque converter. torus meridian centre (xc, rc), radius a; core ring radius ac
  const xc = 0.06, rc = 0.10, a = 0.045, ac = 0.017;
  P.tor = { xc, rc, a, ac };
  {
    // cover (front shell, E): disc + rim, welded to the impeller shell
    const gE = sp('conv', 'E');
    const cov = []; cov.push([0.000, 0.03]); cov.push([0.000, 0.125]); for (let i = 0; i <= 10; i++) { const s = i / 10 * Math.PI / 2; cov.push([0.004 + 0.03 * (1 - Math.cos(s)), 0.125 + 0.027 * Math.sin(s)]); } cov.push([xc, 0.152]);
    add(gE, latheG(cov, 72), gm('conv', 'steel', 'E', true));
    // impeller shell (rear half torus outer wall) + hub to the pump
    const imp = []; for (let i = 0; i <= 16; i++) { const s = Math.PI / 2 - i / 16 * Math.PI; imp.push([xc + (a + 0.005) * Math.cos(s), rc + (a + 0.005) * Math.sin(s)]); } imp.push([xc + 0.02, 0.05]); imp.push([0.13, 0.028]); imp.push([0.145, 0.026]);
    add(gE, latheG(imp, 72), gm('conv', 'steel', 'E', true));
    // turbine shell (front half torus) on the turbine hub (T)
    const gT = sp('conv', 'T');
    const tur = []; for (let i = 0; i <= 16; i++) { const s = Math.PI / 2 + i / 16 * Math.PI; tur.push([xc - 0.004 + (a + 0.003) * Math.cos(s), rc + (a + 0.003) * Math.sin(s)]); } tur.push([0.03, 0.03]); tur.push([0.03, 0.012]);
    add(gT, latheG(tur, 72), gm('conv', 'steel', 'T', true));
    // core rings (inner guide ring split between impeller and turbine)
    const core = (s0, s1, dx) => { const q = []; for (let i = 0; i <= 12; i++) { const s = s0 + (s1 - s0) * i / 12; q.push([xc + dx + ac * Math.cos(s), rc + ac * Math.sin(s)]); } return q; };
    const IMPC = '#f2a35e', TURC = '#5f9be0';
    add(gE, latheG(core(-Math.PI / 2, Math.PI / 2, 0.002), 64), gm('conv', 'blade', 'E', false, { color: '#d9823e' }));
    add(gT, latheG(core(Math.PI / 2, 1.5 * Math.PI, -0.002), 64), gm('conv', 'blade', 'T', false, { color: '#3f78c0' }));
    // core ring tube (torus) on each half, so the guide ring reads as a solid ring
    { const tg = new THREE.TorusGeometry(rc, 0.0045, 8, 72); tg.rotateY(Math.PI / 2);
      add(gE, tg, gm('conv', 'blade', 'E', false, { color: '#d9823e' }), [xc + 0.002 + ac, 0, 0]);
      add(gT, tg, gm('conv', 'blade', 'T', false, { color: '#3f78c0' }), [xc - 0.002 - ac, 0, 0]); }
    // curved blades: surface over (ψ along the half meridian, ρ from core to shell), twisted tangentially by tw(ψ)
    function bladeGeo(psi0, psi1, dx, tw, nu = 10, nv = 4) {
      const pos = [], idx = [];
      for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
        const u = i / nu, v = j / nv, psi = psi0 + (psi1 - psi0) * u, rho = ac + 0.001 + (a - ac - 0.001) * v;
        const x = xc + dx + rho * Math.cos(psi), r = rc + rho * Math.sin(psi), th = tw(u, v);
        pos.push(x, r * Math.cos(th), r * Math.sin(th));
      }
      for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const q = i * (nv + 1) + j; idx.push(q, q + nv + 1, q + 1, q + 1, q + nv + 1, q + nv + 2); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
    }
    const impB = new THREE.Group(), turB = new THREE.Group(); gE.add(impB); gT.add(turB);
    const gI = bladeGeo(-Math.PI / 2 + 0.12, Math.PI / 2 - 0.12, 0.002, (u, v) => 0.06 * Math.sin(Math.PI * u) - 0.02 * u);
    const gTb = bladeGeo(Math.PI / 2 + 0.12, 1.5 * Math.PI - 0.12, -0.004, (u, v) => -0.32 * (u - 0.5) * (u - 0.5) * 4 + 0.16 + 0.05 * v);
    for (let i = 0; i < 26; i++) { const b = add(impB, gI, gm('conv', 'blade', 'E', false, { color: IMPC })); b.rotation.x = i / 26 * TP; }
    for (let i = 0; i < 28; i++) { const b = add(turB, gTb, gm('conv', 'blade', 'T', false, { color: i % 7 === 0 ? '#16243a' : TURC })); b.rotation.x = i / 28 * TP; }
    P.blades.imp = impB; P.blades.tur = turB;
    const pI = new THREE.Group(), pT = new THREE.Group(); gE.add(pI); gT.add(pT);
    const half = (s0, s1, dx) => { const q = []; for (let i = 0; i <= 12; i++) { const s = s0 + (s1 - s0) * i / 12; q.push([xc + dx + (a * 0.6) * Math.cos(s), rc + (a * 0.6) * Math.sin(s)]); } return q; };
    // streaked translucent discs in the blade colour (a blurred bladed wheel, not an empty torus)
    const streak = (col) => canvasTex(512, 32, (c, w, h) => { c.fillStyle = col; c.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { c.fillStyle = i % 2 ? 'rgba(255,255,255,0.28)' : 'rgba(0,0,0,0.22)'; c.fillRect(i / 26 * w, 0, w / 52, h); } }, [1, 1]);
    const lI = latheG(half(-Math.PI / 2, Math.PI / 2, 0.002), 64), lT = latheG(half(Math.PI / 2, 1.5 * Math.PI, -0.004), 64);
    add(pI, lI, gm('conv', 'blade', 'E', false, { color: '#ffffff', map: streak(IMPC), transparent: true, opacity: 0.8, depthWrite: false }));
    add(pT, lT, gm('conv', 'blade', 'T', false, { color: '#ffffff', map: streak(TURC), transparent: true, opacity: 0.8, depthWrite: false }));
    blurReg('E', [impB], pI, TP / 26); blurReg('T', [turB], pT, TP / 28);
    // stator (ST): hub on the one-way clutch + 13 cambered blades + outer band, at the torus inner side
    const gS = spinner(parts.conv); R.ST.push(gS); P.stator = gS;
    const sx0 = xc - 0.012, sx1 = xc + 0.012, sr0 = 0.034, sr1 = rc - a + 0.004;
    add(gS, tubeG(sx0, sx1, 0.022, sr0, 48), gm('conv', 'dark', 'ST', false));
    add(gS, tubeG(sx0, sx1, sr1, sr1 + 0.004, 48), gm('conv', 'dark', 'ST', false));
    const stB = new THREE.Group(); gS.add(stB);
    {
      const pos = [], idx = [], nu = 6, nv = 3;
      for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const u = i / nu, v = j / nv, x = sx0 + (sx1 - sx0) * u, r = sr0 + (sr1 - sr0) * v, th = 0.32 * (u - 0.5) + 0.25 * (u - 0.5) * (u - 0.5); pos.push(x, r * Math.cos(th), r * Math.sin(th)); }
      for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const q = i * (nv + 1) + j; idx.push(q, q + nv + 1, q + 1, q + 1, q + nv + 1, q + nv + 2); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
      for (let i = 0; i < 13; i++) { const b = add(stB, g, gm('conv', 'blade', 'ST', false, { color: '#e8c070' })); b.rotation.x = i / 13 * TP; }
    }
    // one-way clutch rollers inside the stator hub
    for (let i = 0; i < 12; i++) { const an = i / 12 * TP; add(gS, cyl(0.0028, 0.0028, 0.018, 8), gm('conv', 'steel', 'ST'), [xc, Math.cos(an) * 0.028, Math.sin(an) * 0.028], [0, 0, Math.PI / 2]); }
    P.statorMat = gm('conv', 'blade', 'ST', false, { color: '#e8c070' });
    // lock-up piston with friction lining (T, on the turbine hub via the damper), moves toward the cover when applied
    const lp = new THREE.Group(); parts.conv.add(lp); R.T.push(lp); P.lockup = lp;
    add(lp, latheG([[0.013, 0.03], [0.013, 0.142], [0.017, 0.142], [0.017, 0.034], [0.024, 0.03]], 72), gm('conv', 'steel', 'T', true));
    add(lp, discG(0.0095, 0.0035, 0.10, 0.138, 72), gm('conv', 'friction', 'T', true, { color: '#d09a60' }));
    P.lockMat = gm('conv', 'friction', 'T', true, { color: '#d09a60' });
    // damper springs (on the piston, T)
    for (let i = 0; i < 8; i++) { const an = (i + 0.5) / 8 * TP, sg = new THREE.TorusGeometry(0.012, 0.0022, 6, 10); const sp2 = add(lp, sg, gm('conv', 'steel', 'T'), [0.022, Math.cos(an) * 0.078, Math.sin(an) * 0.078], [0, 0, 0]); sp2.rotation.y = Math.PI / 2; sp2.scale.set(1, 1, 1.6); }
    // oil circulation loops (scrolling dashes): impeller (rear) outward → turbine (front) inward → stator → impeller
    const flowTex = canvasTex(256, 16, (c, w, h) => { c.clearRect(0, 0, w, h); for (let i = 0; i < 4; i++) { const g2 = c.createLinearGradient(i * 64, 0, i * 64 + 48, 0); g2.addColorStop(0, 'rgba(255,200,40,0)'); g2.addColorStop(1, 'rgba(255,214,80,1)'); c.fillStyle = g2; c.fillRect(i * 64, 0, 48, h); } }, [3, 1]);
    const flowGroup = new THREE.Group(); parts.conv.add(flowGroup); P.convFlow = { g: flowGroup, mats: [] };
    for (let k = 0; k < 7; k++) {
      const th0 = 0.2 + k * 0.2, rr = 0.029;
      const pts = []; for (let i = 0; i <= 48; i++) { const s = i / 48 * TP, x = xc + rr * Math.cos(s), r = rc + rr * Math.sin(s) * 1.05, th = th0 + 0.07 * Math.sin(s); pts.push(new THREE.Vector3(x, r * Math.cos(th), r * Math.sin(th))); }
      const cv = new THREE.CatmullRomCurve3(pts, true), tx = flowTex.clone(); tx.needsUpdate = true; tx.repeat.set(3, 1);
      const mt = new THREE.MeshBasicMaterial({ map: tx, color: '#ffd23a', transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
      mt.userData = { part: 'conv', flow: true };
      add(flowGroup, new THREE.TubeGeometry(cv, 96, 0.0035, 6, true), mt); P.convFlow.mats.push(mt);
    }
    // converter hub, stator support (fixed)
    add(parts.conv, tubeG(0.03, 0.20, 0.0145, 0.019, 32), gm('conv', 'dark', null));
  }
  // ---------------- oil pump (crescent): body fixed, inner gear on the converter hub (E), outer ring eccentric
  {
    const x0 = GB.pump.x0, x1 = GB.pump.x1, body = gm('pump', 'cast', null, true);
    add(parts.pump, latheG([[x0, 0.03], [x0, 0.112], [x1, 0.112], [x1 + 0.012, 0.09], [x1 + 0.012, 0.03], [x0, 0.03]], 64), body);
    const mi = 0.0054, rpi = 11 * mi / 2, rpo = 13 * mi / 2, ecc = rpo - rpi;
    const gi = sp('pump', 'E'); G3(gi, 'pump', 'E', 11, rpi, mi * 0.9, 0.027, 0.016, x0 + 0.004);
    const go = new THREE.Group(); go.position.set(0, -ecc, 0); parts.pump.add(go); P.pumpOuter = go;
    G3(go, 'pump', null, 13, rpo, mi * 0.9, 0, 0.016, x0 + 0.004, false, {}, 'PO', rpo + 0.012);
    // crescent
    const cs = new THREE.Shape(); cs.absarc(0, 0, rpo - mi * 0.95, 0.35 * Math.PI, 0.65 * Math.PI, false); cs.absarc(0, -ecc * 0.4, rpi + mi * 1.0, 0.68 * Math.PI, 0.32 * Math.PI, true);
    const cg = extrudeG(cs, 0.016, x0 + 0.004, 8); add(parts.pump, cg, gm('pump', 'dark', null)).position.y = 0;
    P.pump = { ecc, mi };
  }
  // ---------------- shafts: input (T), S2 tube, S3 tube
  {
    add(sp('shaft', 'T'), tubeG(0.03, 0.556, 0, 0.011, 24), gm('shaft', 'steel', 'T'));
    add(sp('shaft', 'S2'), tubeG(0.272, 0.486, 0.0125, 0.0165, 24), gm('shaft', 'steel', 'S2'));
    add(sp('shaft', 'S3'), tubeG(0.318, 0.452, 0.019, 0.023, 24), gm('shaft', 'steel', 'S3'));
  }
  // ---------------- PS1 front simple planetary: ring R1 (T, via a drum from the input shaft), sun S1 fixed, carrier C1, 4 pinions
  {
    const p = GB.ps1, x0 = p.x, w = p.w;
    const ringG = sp('ps1', 'T');
    const rd = G3(ringG, 'ps1', 'T', Z.R1, p.rR, m, 0, w, x0, true, {}, 'R1', p.rR + 0.009, -1);
    add(ringG, latheG([[x0 - 0.002, p.rR + 0.009], [x0 - 0.002, p.rR + 0.004], [x0 - 0.012, 0.09], [x0 - 0.016, 0.03], [x0 - 0.016, 0.011], [x0 - 0.012, 0.011], [x0 - 0.008, 0.028], [x0 - 0.006, p.rR + 0.002]], 64), gm('ps1', 'steel', 'T', true));
    add(parts.ps1, helical(extrudeG(gearShape(Z.S1, p.rS, m, 0.0195), w, x0, 2, 4), x0, w, p.rS, 1), gm('ps1', 'gear', 'S1'));     // fixed sun (on the stator support)
    const cg = sp('ps1', 'C1');
    add(cg, discG(x0 - 0.004, 0.004, 0.02, p.rc + 0.014), gm('ps1', 'steel', 'C1', true));
    add(cg, discG(x0 + w, 0.004, 0.02, p.rc + 0.014), gm('ps1', 'steel', 'C1', true));
    for (let k = 0; k < 4; k++) { const an = k / 4 * TP + TP / 8; add(cg, box(w, 0.012, 0.014), gm('ps1', 'dark', 'C1'), [x0 + w / 2, Math.cos(an) * (p.rc), Math.sin(an) * (p.rc)], [an, 0, 0]); }
    for (let k = 0; k < 4; k++) { const g = new THREE.Group(); parts.ps1.add(g); G3(g, 'ps1', 'C1', Z.P1, p.rP, m, 0.004, w - 0.002, x0 + 0.001, false, {}, 'P1_' + k, 0, -1); add(g, tubeG(x0 - 0.006, x0 + w + 0.006, 0, 0.0035, 12), gm('ps1', 'dark', 'C1')); P.pin1.push(g); }
    // C1 rear web to clutch A drum (outer) and clutch B hub (inner)
    add(cg, latheG([[x0 + w + 0.004, 0.02], [x0 + w + 0.004, p.rc + 0.014], [x0 + w + 0.016, 0.076], [0.25, 0.078], [0.25, 0.076]], 64), gm('ps1', 'steel', 'C1', true));
    P.ps1Ring = rd;
    { const pr = new THREE.Group(); parts.ps1.add(pr); add(pr, tubeG(x0 + 0.001, x0 + w - 0.001, p.rc - p.rP - m, p.rc + p.rP + m, 48), gm('ps1', 'gear', 'C1', false, { transparent: true, opacity: 0.45, depthWrite: false })); BLUR.push({ key: 'C1', detail: P.pin1.slice(), proxy: pr, pitch: TP / 4, orbit: true }); pr.visible = false; }
  }
  // ---------------- clutch / brake packs: outer drum (memO), inner hub (memI); nf friction plates on the inner, nf+1 steel on the outer.
  // apply moves the piston and closes the gaps (released gap ≈ 1,6 mm per plate pair, exaggerated ×2 for the picture)
  function pack(part, spec, memO, memI, nf, opt = {}) {
    const { x0, x1, r0, r1 } = spec, gO = memO ? sp(part, memO) : parts[part], gI = memI ? sp(part, memI) : parts[part];
    const H = { plates: [], piston: null, x0, x1, nf, memO, memI };
    // drum (outer): cylinder + back wall (on the x1 side), hub (inner) cylinder + web (x0 side)
    if (!opt.noDrum) add(gO, latheG([[x0 - 0.008, r1 + 0.006], [x1 + 0.004, r1 + 0.006], [x1 + 0.004, r1 + 0.010], [x0 - 0.012, r1 + 0.010], [x0 - 0.012, opt.drumIn ?? r0], [x0 - 0.008, opt.drumIn ?? r0], [x0 - 0.008, r1 + 0.006]], 72), gm(part, opt.drumKind || 'steel', memO, true));
    add(gI, latheG([[x0 - 0.002, r0 - 0.006], [x1 + 0.002, r0 - 0.006], [x1 + 0.002, r0 - 0.002], [x0 - 0.002, r0 - 0.002], [x0 - 0.002, r0 - 0.006]], 64), gm(part, 'dark', memI, true));
    if (opt.hubWeb) add(gI, latheG([[x1 + 0.002, r0 - 0.006], [x1 + 0.006, r0 - 0.006], [x1 + 0.006, opt.hubWeb], [x1 + 0.002, opt.hubWeb]], 48), gm(part, 'dark', memI, true));
    // piston (outer member side, at x0)
    const pg = new THREE.Group(); gO.add(pg); H.pm = gm(part, 'cast', memO, true, { color: '#9aa7b4' }); add(pg, latheG([[0, r0 + 0.002], [0, r1 + 0.004], [0.006, r1 + 0.004], [0.006, r0 + 0.002], [0, r0 + 0.002]], 72), H.pm); H.piston = pg;
    // plates (each its own mesh; friction plates rotate with memI, steel with memO)
    const fG = extrudeG(plateShape(r0, r1 - 0.004, 36, true), 0.0024, 0, 1), sG = extrudeG(plateShape(r0 + 0.004, r1, 14, false), 0.0018, 0, 1);
    const fm = gm(part, 'friction', memI, true), smt = gm(part, 'plate', memO, true);
    for (let i = 0; i < 2 * nf + 1; i++) { const st = i % 2 === 0; const o = add(st ? gO : gI, st ? sG : fG, st ? smt : fm); H.plates.push({ o, st }); }
    H.fm = fm; H.sm = smt; P.plates.push(H);
    return H;
  }
  P.pk = {};
  P.pk.A = pack('clA', GB.clA, 'C1', 'S2', 4, { hubWeb: 0.0165 });
  P.pk.B = pack('clB', GB.clB, 'S3', 'C1', 4, { drumIn: 0.023, hubWeb: 0.078 });
  P.pk.C = pack('brC', GB.brC, null, 'S3', 3, { drumKind: 'cast', hubWeb: 0.023 });
  P.pk.D = pack('brD', GB.brD, null, 'CR', 3, { drumKind: 'cast' });
  P.pk.E = pack('clE', GB.clE, 'T', 'CR', 4, { drumIn: 0.011 });
  // brake D hub → Ravigneaux carrier front plate (CR)
  add(sp('brD', 'CR'), latheG([[0.404, 0.094], [0.408, 0.094], [0.424, 0.075], [0.424, 0.02], [0.42, 0.02], [0.42, 0.074], [0.404, 0.09]], 64), gm('brD', 'dark', 'CR', true));
  // ---------------- Ravigneaux
  {
    const r = GB.rav;
    G3(sp('rav', 'S3'), 'rav', 'S3', Z.S3, r.rS3, m, 0.024, r.xS3[1] - r.xS3[0], r.xS3[0], false, { color: '#a9c4ef' }, null, 0, 1);
    G3(sp('rav', 'S2'), 'rav', 'S2', Z.S2, r.rS2, m, 0.0165, r.xS2[1] - r.xS2[0], r.xS2[0], false, { color: '#f0c27a' }, null, 0, -1);
    const ringG = sp('rav', 'R');
    G3(ringG, 'rav', 'R', Z.R, r.rR, m, 0, r.xS2[1] - r.xS2[0] + 0.002, r.xS2[0] - 0.001, true, {}, 'R', r.rR + 0.008, -1);
    // carrier (CR): two plates + pins
    const cg = sp('rav', 'CR');
    add(cg, discG(0.424, 0.004, 0.02, r.rcL + 0.016), gm('rav', 'steel', 'CR', true));
    add(cg, discG(0.488, 0.004, 0.012, r.rcL + 0.016), gm('rav', 'steel', 'CR', true));
    for (let k = 0; k < 3; k++) { const an = k / 3 * TP - 0.75; add(cg, box(0.06, 0.012, 0.012), gm('rav', 'dark', 'CR'), [0.458, Math.cos(an) * (r.rcL + 0.004), Math.sin(an) * (r.rcL + 0.004)], [an, 0, 0]); }
    // E hub sleeve on the carrier rear
    add(cg, tubeG(0.488, 0.512, 0.032, 0.039, 48), gm('rav', 'dark', 'CR'));
    for (let k = 0; k < 3; k++) {
      const gL = new THREE.Group(); parts.rav.add(gL); G3(gL, 'rav', 'CR', Z.L, r.rL, m, 0.004, r.xL1 - r.xL0 - 0.002, r.xL0 + 0.001, false, { color: '#d8c9a8' }, 'L_' + k, 0, -1); add(gL, tubeG(0.424, 0.492, 0, 0.0035, 10), gm('rav', 'dark', 'CR')); P.pinL.push(gL);
      const gS = new THREE.Group(); parts.rav.add(gS); G3(gS, 'rav', 'CR', Z.SH, r.rSh, m, 0.004, r.xS2[1] - r.xS2[0] - 0.002, r.xS2[0] + 0.001, false, { color: '#b8c8d8' }, 'SH_' + k, 0, 1); add(gS, tubeG(0.452, 0.492, 0, 0.0035, 10), gm('rav', 'dark', 'CR')); P.pinSh.push(gS);
    }
    { const pr = new THREE.Group(); parts.rav.add(pr); add(pr, tubeG(r.xL0 + 0.001, r.xL1 - 0.001, r.rcSh - r.rSh - m, r.rcL + r.rL + m, 48), gm('rav', 'gear', 'CR', false, { transparent: true, opacity: 0.45, depthWrite: false })); BLUR.push({ key: 'CR', detail: [...P.pinL, ...P.pinSh], proxy: pr, pitch: TP / 3, orbit: true }); pr.visible = false; }
    // output drum: ring → around clutch E → output shaft
    add(sp('out', 'R'), latheG([[r.xS2[1] + 0.001, r.rR + 0.008], [0.572, 0.104], [0.572, 0.108], [r.xS2[1] - 0.003, r.rR + 0.010]], 64), gm('out', 'steel', 'R', true));
  }
  {
    const go = sp('out', 'R');
    add(go, latheG([[0.568, 0.106], [0.578, 0.106], [0.584, 0.03], [0.70, 0.022], [0.70, 0.0], [0.574, 0.0], [0.574, 0.03], [0.568, 0.10]], 64), gm('out', 'steel', 'R', true));
    add(go, discG(0.70, 0.008, 0.0, 0.052, 48), gm('out', 'steel', 'R'));
    const bolts = new THREE.Group(); go.add(bolts);
    for (let i = 0; i < 4; i++) { const an = i / 4 * TP; add(bolts, cyl(0.006, 0.006, 0.014, 8), gm('out', 'black', 'R'), [0.709, Math.cos(an) * 0.036, Math.sin(an) * 0.036], [0, 0, Math.PI / 2]); }
    const pr = new THREE.Group(); go.add(pr); add(pr, discG(0.715, 0.002, 0.03, 0.042), gm('out', 'black', 'R', false, { transparent: true, opacity: 0.6, depthWrite: false }));
    blurReg('R', [bolts], pr, TP / 4);
    G3(go, 'out', 'R', 18, 0.042, 0.0042, 0.02, 0.012, 0.605, false, { color: '#7d858d' });               // park gear
    const pawl = add(parts.out, box(0.012, 0.01, 0.04), gm('out', 'dark', null), [0.611, 0.056, 0], [0, 0, 0]);         // park pawl (released)
  }
  // ---------------- housing (translucent cast aluminium) with ribs
  {
    const hp = [[-0.006, 0.19], [0.03, 0.195], [0.11, 0.185], [0.135, 0.152], [0.6, 0.15], [0.615, 0.12], [0.63, 0.075], [0.69, 0.068], [0.69, 0.05]];
    add(parts.housing, latheG(hp, 72), gm('housing', 'housing', null, true));
    for (const x of [0.2, 0.32, 0.44, 0.56]) add(parts.housing, discG(x, 0.006, 0.149, 0.158, 72), gm('housing', 'housing', null, true, { opacity: 0.4 }));
    add(parts.housing, discG(-0.006, 0.008, 0.185, 0.205, 72), gm('housing', 'housing', null, true, { opacity: 0.4 }));
  }
  // ---------------- valve body + solenoids + oil pan (under the case)
  {
    const v = parts.valve, y0 = -0.165;
    P.valve = { sol: [], flows: [] };
    add(v, roundedBox(0.34, 0.035, 0.22, 0.006), gm('valve', 'cast', null), [0.33, y0 - 0.02, 0]);
    add(v, box(0.34, 0.003, 0.22), gm('valve', 'steel', null), [0.33, y0 - 0.0015, 0]);
    add(v, roundedBox(0.3, 0.03, 0.19, 0.006), gm('valve', 'cast', null, false, { color: '#b9c0c8' }), [0.33, y0 - 0.052, 0]);
    // spool valve bores (end plugs visible on the +z face)
    for (let i = 0; i < 9; i++) add(v, cyl(0.006, 0.006, 0.01, 12), gm('valve', 'steel', null), [0.18 + i * 0.037, y0 - 0.052, 0.098], [Math.PI / 2, 0, 0]);
    // oil channels on the top plate (glow when pressurised)
    const chM = new THREE.MeshStandardMaterial({ color: '#7a6a3a', roughness: 0.5, emissive: '#ffb000', emissiveIntensity: 0 }); chM.userData = { part: 'valve', o0: 1 }; GBM.push(chM); P.valve.chM = chM;
    const rnd = prng(9);
    for (let i = 0; i < 14; i++) { const x = 0.18 + rnd() * 0.3, z = -0.09 + rnd() * 0.18, L = 0.04 + rnd() * 0.09; add(v, box(rnd() < 0.5 ? L : 0.008, 0.002, rnd() < 0.5 ? 0.008 : L), chM, [x, y0 - 0.039, z]); }
    // 6 solenoids (black body, steel sleeve, connector) along the +z side
    for (let i = 0; i < 6; i++) {
      const x = 0.2 + i * 0.052, g = new THREE.Group(); g.position.set(x, y0 - 0.02, 0.118); v.add(g);
      const sm2 = new THREE.MeshStandardMaterial({ color: '#25282d', roughness: 0.5, metalness: 0.2, emissive: '#6fe3ff', emissiveIntensity: 0 }); sm2.userData = { part: 'valve', o0: 1 }; GBM.push(sm2);
      add(g, cyl(0.013, 0.013, 0.034, 16), sm2, [0, 0, 0.017], [Math.PI / 2, 0, 0]);
      add(g, cyl(0.007, 0.007, 0.012, 12), gm('valve', 'steel', null), [0, 0, -0.004], [Math.PI / 2, 0, 0]);
      add(g, box(0.014, 0.012, 0.012), gm('valve', 'black', null), [0, 0.012, 0.03]);
      P.valve.sol.push(sm2);
    }
    // oil pan (translucent) + filter
    add(v, roundedBox(0.4, 0.05, 0.27, 0.01), gm('valve', 'housing', null, false, { opacity: 0.18 }), [0.33, y0 - 0.095, 0]);
    add(v, roundedBox(0.16, 0.012, 0.1, 0.004), gm('valve', 'black', null), [0.30, y0 - 0.1, 0]);
    // flow paths: pump outlet → valve body; valve body → clutch E (scene 12)
    const flowTex2 = canvasTex(256, 16, (c, w, h) => { c.clearRect(0, 0, w, h); for (let i = 0; i < 4; i++) { const g2 = c.createLinearGradient(i * 64, 0, i * 64 + 48, 0); g2.addColorStop(0, 'rgba(255,200,40,0)'); g2.addColorStop(1, 'rgba(255,214,80,1)'); c.fillStyle = g2; c.fillRect(i * 64, 0, 48, h); } }, [3, 1]);
    const mkFlow = (pts, rad) => { const cv = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), tx = flowTex2.clone(); tx.needsUpdate = true; tx.repeat.set(Math.max(1, cv.getLength() / 0.06), 1);
      const mt = new THREE.MeshBasicMaterial({ map: tx, color: '#ffd23a', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }); mt.userData = { part: 'valve', flow: true };
      const tube = add(v, new THREE.TubeGeometry(cv, 64, rad, 8, false), mt); const sh = add(v, new THREE.TubeGeometry(cv, 64, rad * 1.6, 8, false), new THREE.MeshStandardMaterial({ color: '#6e5a2a', transparent: true, opacity: 0, depthWrite: false })); sh.material.userData = { part: 'valve', o0: 0.35 }; GBM.push(sh.material); return { mt, tx, sh: sh.material }; };
    P.valve.flows.push(mkFlow([[0.145, -0.10, 0.04], [0.15, -0.14, 0.05], [0.17, -0.165, 0.06], [0.22, -0.168, 0.07]], 0.004));
    P.valve.flows.push(mkFlow([[0.40, -0.168, 0.06], [0.48, -0.16, 0.07], [0.52, -0.12, 0.07], [0.525, -0.07, 0.05], [0.522, -0.05, 0.03]], 0.004));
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
  const brake = new THREE.Group(); brake.position.set(-0.40, 0.45, -0.66); g.add(brake);
  rod([0, 0, 0], [0, -0.3, 0.06], 0.008, chromeM, brake); mesh(roundedBox(0.11, 0.08, 0.02, 0.008), M({ color: '#1a1b1e', roughness: 0.9 }), [0, -0.32, 0.07], [0.3, 0, 0], brake);
  const gas = new THREE.Group(); gas.position.set(-0.22, 0.04, -0.74); g.add(gas);
  const gasPad = mesh(roundedBox(0.06, 0.2, 0.018, 0.008), M({ color: '#1a1b1e', roughness: 0.9, emissive: '#ffb000', emissiveIntensity: 0 }), [0, 0.1, 0], null, gas);
  gas.rotation.x = -0.55;
  // seats (cushion + back)
  for (const s of [-1, 1]) { mesh(roundedBox(0.5, 0.12, 0.5, 0.05), leather, [s * 0.38, 0.32, 0.15], null, g); mesh(roundedBox(0.5, 0.7, 0.12, 0.05), leather, [s * 0.38, 0.72, 0.45], [-0.15, 0, 0], g); }
  // door trim on the passenger side
  mesh(box(0.05, 0.6, 1.4), soft, [0.8, 0.6, -0.1], null, g);
  return { group: g, lever, drawGate, gas, gasPad };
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
    mesh(cyl(0.12, 0.16, h, 7), trunk, [x, h / 2, z], null, g);
    mesh(new THREE.IcosahedronGeometry(1.4 + rnd() * 0.8, 1), leaf[Math.floor(rnd() * 3)], [x, h + 0.9, z], null, g);
  }
  for (let x = x0; x < x0 + L; x += 25) for (const s of [-1, 1]) { mesh(box(0.12, 0.8, 0.12), M({ color: '#e9ecef', roughness: 0.6 }), [x, 0.4, s * 4.6], null, g); mesh(box(0.125, 0.12, 0.125), M({ color: '#c0392b', roughness: 0.5 }), [x, 0.72, s * 4.6], null, g); }
  return g;
}
