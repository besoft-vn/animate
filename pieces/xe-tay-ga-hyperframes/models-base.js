// Shared helpers, materials, motorbike and light wheels. Copied from pieces/vuot-xe-khuat-hyperframes/models.js (finished film) and cut down;
// the rider is now the sculpted person of human.js.
import * as THREE from 'three';
import { buildHuman, sculpt } from './human.js';

const DEG = Math.PI / 180;
export function prng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// ---------------------------------------------------------------- materials
export const MATS = [];               // every material, so the scene can tint / ghost them
export const INT_MATS = [];
const M = (o, kind = 'std') => { const m = kind === 'phys' ? new THREE.MeshPhysicalMaterial(o) : kind === 'basic' ? new THREE.MeshBasicMaterial(o) : new THREE.MeshStandardMaterial(o); MATS.push(m); return m; };
function canvasTex(w, h, draw, rep = [1, 1], srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.anisotropy = 4;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t;
}

// ---------------------------------------------------------------- geometry helpers
// smooth shading over shared positions, except across edges sharper than `deg`
export function smoothN(g, deg = 42) {
  if (g.index) g = g.toNonIndexed(); const p = g.attributes.position, n = p.count, F = [], key = (i) => Math.round(p.getX(i) * 2e4) + ',' + Math.round(p.getY(i) * 2e4) + ',' + Math.round(p.getZ(i) * 2e4), map = new Map(), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  for (let i = 0; i < n; i += 3) { a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1).sub(a); c.fromBufferAttribute(p, i + 2).sub(a); const f = b.clone().cross(c); F.push(f, f.clone().normalize()); for (let k = 0; k < 3; k++) { const q = key(i + k); if (!map.has(q)) map.set(q, []); map.get(q).push(i / 3); } }
  const N = new Float32Array(n * 3), cs = Math.cos(deg * Math.PI / 180); for (let i = 0; i < n; i++) { const u = F[2 * (i / 3 | 0) + 1]; a.set(0, 0, 0); for (const t of map.get(key(i))) if (F[2 * t + 1].dot(u) > cs) a.add(F[2 * t]); a.normalize(); N.set([a.x, a.y, a.z], i * 3); }
  g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); return g;
}
export function roundedBox(w, h, d, r = 0.04, seg = 2) {
  r = Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3);
  const s = new THREE.Shape(), x = w / 2 - r, y = h / 2 - r;
  s.moveTo(-x, -h / 2); s.lineTo(x, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -y); s.lineTo(w / 2, y); s.quadraticCurveTo(w / 2, h / 2, x, h / 2);
  s.lineTo(-x, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, y); s.lineTo(-w / 2, -y); s.quadraticCurveTo(-w / 2, -h / 2, -x, -h / 2);
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(1e-3, d - 2 * r), bevelEnabled: true, bevelThickness: r, bevelSize: r * 0.999, bevelSegments: seg > 2 ? 6 : seg, curveSegments: seg > 2 ? 7 : 3 });
  g.translate(0, 0, -(d - 2 * r) / 2); if (seg > 2) return smoothN(g, 50); g.computeVertexNormals(); return g;
}
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (r0, r1, h, n = 20, open = false) => new THREE.CylinderGeometry(r0, r1, h, n, 1, open);
// side-profile extrusion: pts [[z, y], …] in the parent's frame, width along x (centred on x0)
function sideExtrude(pts, width, bevel = 0.02) {
  const s = new THREE.Shape(); pts.forEach(([z, y], i) => (i ? s.lineTo(-z, y) : s.moveTo(-z, y)));
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.001, width - 2 * bevel), bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 8 });
  g.translate(0, 0, -(width - 2 * bevel) / 2); g.rotateY(Math.PI / 2); g.computeVertexNormals(); return g;
}
function mesh(g, m, p = [0, 0, 0], r = null, parent = null, shadow = true) {
  const o = new THREE.Mesh(g, m); o.position.set(p[0], p[1], p[2]); if (r) o.rotation.set(r[0], r[1], r[2]);
  o.castShadow = shadow; o.receiveShadow = true; if (parent) parent.add(o); return o;
}
// cylinder (or any Y-aligned geometry) between two points
const _up = new THREE.Vector3(0, 1, 0);
function between(o, a, b) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A);
  o.position.copy(A).add(B).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(_up, d.clone().normalize()); return o;
}
function rod(a, b, r, m, parent, n = 10) { const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const o = new THREE.Mesh(cyl(r, r, L, n), m); o.castShadow = true; between(o, a, b); parent.add(o); return o; }

// ---------------------------------------------------------------- shared materials
const paint = (c, r = 0.38) => M({ color: c, roughness: r, metalness: 0.15 });
export const MAT = {
  cab: M({ color: '#e8ebee', roughness: 0.32, metalness: 0.12 }),
  cabDark: M({ color: '#2a2f36', roughness: 0.6, metalness: 0.2 }),
  black: M({ color: '#16181c', roughness: 0.7, metalness: 0.1 }),
  plastic: M({ color: '#25282d', roughness: 0.85, metalness: 0.0 }),
  chrome: M({ color: '#d8dde3', roughness: 0.18, metalness: 1.0 }),
  steel: M({ color: '#8d949c', roughness: 0.45, metalness: 0.8 }),
  alu: M({ color: '#c6ccd2', roughness: 0.3, metalness: 0.9 }),
  chassis: M({ color: '#1e2126', roughness: 0.65, metalness: 0.35 }),
  rimSteel: M({ color: '#c9ced4', roughness: 0.35, metalness: 0.75 }),
  rimDark: M({ color: '#3b4048', roughness: 0.5, metalness: 0.6 }),
  glass: M({ color: '#9fb6c8', roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide }),
  glassDark: M({ color: '#1a2530', roughness: 0.08, metalness: 0.4 }),
  mirror: M({ color: '#b9c9d8', roughness: 0.05, metalness: 1.0 }),
  lens: M({ color: '#f4f7fa', roughness: 0.1, metalness: 0.2, emissive: '#fff6e0', emissiveIntensity: 0.15 }),
  amber: M({ color: '#ff9b2a', roughness: 0.3, emissive: '#ff8a00', emissiveIntensity: 0.0 }),
  amberR: M({ color: '#ff9b2a', roughness: 0.3, emissive: '#ff8a00', emissiveIntensity: 0.0 }),   // right indicators (blink)
  red: M({ color: '#c41d1d', roughness: 0.3, emissive: '#ff1a10', emissiveIntensity: 0.35 }),
  interior: M({ color: '#3a3f47', roughness: 0.8 }),
  seat: M({ color: '#4a3c33', roughness: 0.75 }),
};
// tyre with tread (lathe profile, canvas tread texture)
const treadTex = canvasTex(64, 512, (g, w, h) => {
  g.fillStyle = '#2b2d31'; g.fillRect(0, 0, w, h); g.fillStyle = '#121315';
  for (let y = 0; y < h; y += 16) { g.fillRect(6, y, 14, 9); g.fillRect(44, y + 8, 14, 9); g.fillRect(24, y + 3, 16, 3); }
  g.fillRect(29, 0, 6, h);
}, [1, 1]);
MAT.tyre = M({ color: '#ffffff', map: treadTex, roughness: 0.92, metalness: 0 });
MAT.tyreSide = M({ color: '#26282c', roughness: 0.9 });

// ---------------------------------------------------------------- MOTORBIKE (underbone, ≈ 1,9 m) + rider
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm3 = (q) => { q = clamp(q); return q * q * (3 - 2 * q); };
// surface from a function of (u, v), 0…1
const gridG = (nu, nv, f) => { const P = [], I = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) P.push(...f(i / nu, j / nv)); for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; I.push(a, c, b, b, c, d); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; };
// like sideExtrude, with the outline rounded into a closed spline and a fine bevel (close-ups)
function softExtrude(pts, width, bevel = 0.02) {
  const P = pts.map((p) => new THREE.Vector3(p[0], p[1], 0)), q = P.flatMap((a, i) => { const b = P[(i + 1) % P.length]; return [0.14, 0.5, 0.86].map((u) => a.clone().lerp(b, u)); }), c = new THREE.CatmullRomCurve3(q, true, 'centripetal').getPoints(150).slice(0, -1);
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(c.map((v) => new THREE.Vector2(v.x, v.y))), { depth: width - 2 * bevel, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 6 }); g.translate(0, 0, -(width - 2 * bevel) / 2); g.rotateY(-Math.PI / 2); return smoothN(g, 35);
}
export function buildBike(o = {}) {
  const body = M({ color: o.body || '#b8bfc8', roughness: 0.28, metalness: 0.55 }), trim = paint('#1c1e22', 0.5), grey = paint('#9aa1a9', 0.45);
  const ambL = M({ color: '#ff9b2a', roughness: 0.3, emissive: '#ff8a00', emissiveIntensity: 0 }), ambR = M({ color: '#ff9b2a', roughness: 0.3, emissive: '#ff8a00', emissiveIntensity: 0 });
  const tail = M({ color: '#b81a1a', roughness: 0.3, emissive: '#ff1a10', emissiveIntensity: 0.3 }), head = M({ color: '#f4f7fa', roughness: 0.1, emissive: '#fff4d6', emissiveIntensity: 0.6 });
  const SE = o.detail ? softExtrude : sideExtrude;   // close-ups: rounded panels
  const root = new THREE.Group();               // world placement
  const g = new THREE.Group(); root.add(g);     // lean / bob
  const WB = 1.23, zf = -WB / 2, zr = WB / 2, R = 0.3, spokes = [], blurs = [];
  const blurM = M({ color: '#3a3d42', roughness: 0.6, transparent: true, opacity: 0.55, depthWrite: false });
  // wheels: tyre torus + rim + cast spokes + hub + brake disc
  const mkWheel = (front) => {
    const w = new THREE.Group();
    mesh(new THREE.TorusGeometry(0.245, 0.055, 12, 30), MAT.black, [0, 0, 0], [0, Math.PI / 2, 0], w).scale.set(1, 1, 1.0);
    mesh(new THREE.TorusGeometry(0.2, 0.013, 6, 30), MAT.alu, [0, 0, 0], [0, Math.PI / 2, 0], w);
    mesh(cyl(0.2, 0.2, 0.045, 30, true), MAT.alu, [0, 0, 0], [0, 0, Math.PI / 2], w);
    mesh(cyl(0.05, 0.05, 0.12, 14), MAT.alu, [0, 0, 0], [0, 0, Math.PI / 2], w);
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; const s = mesh(box(0.016, 0.16, 0.024), trim, [0, Math.cos(a) * 0.12, Math.sin(a) * 0.12], [a, 0, 0], w); spokes.push(s); }
    const bl = mesh(cyl(0.19, 0.19, 0.03, 30), blurM, [0, 0, 0], [0, 0, Math.PI / 2], w, false); blurs.push(bl); bl.visible = false;
    if (front) mesh(cyl(0.11, 0.11, 0.008, 24), MAT.steel, [-0.06, 0, 0], [0, 0, Math.PI / 2], w);
    else mesh(cyl(0.09, 0.09, 0.05, 20), grey, [-0.04, 0, 0], [0, 0, Math.PI / 2], w);   // drum
    return w;
  };
  const spokeM = trim.clone(); spokeM.transparent = true;
  const fw = mkWheel(true), rw = mkWheel(false); for (const s of spokes) s.material = spokeM; fw.position.set(0, R, zf); rw.position.set(0, R, zr); g.add(fw, rw);
  // steering: fork + front mudguard + headlight cowl + handlebar + mirrors (a group rotated about the steering axis)
  const steer = new THREE.Group(); steer.position.set(0, 0.95, -0.43); steer.rotation.x = 0; g.add(steer);
  const rake = 26 * DEG, forkG = new THREE.Group(); steer.add(forkG);   // fork, mudguard and wheel fold back together in a crash
  const forkTop = [0, 0.0, 0], forkBot = [0, R - 0.95, zf + 0.43];
  for (const s of [-1, 1]) { rod([s * 0.075, 0.02, 0.0], [s * 0.075, forkBot[1] + 0.12, forkBot[2] + 0.06], 0.022, MAT.chrome, forkG); rod([s * 0.075, forkBot[1] + 0.12, forkBot[2] + 0.06], [s * 0.075, forkBot[1], forkBot[2]], 0.027, grey, forkG); }
  // front mudguard: curved shell round the tyre, from ahead of the axle to behind it, with stays to the fork
  { const G = gridG(30, 8, (u, v) => { const a = lerp(-1.02, 1.42, u), x = lerp(-1, 1, v), tap = 1 - 0.35 * Math.max(0, 1 - u * 5) ** 2 - 0.15 * Math.max(0, u * 5 - 4) ** 2, r = R + 0.050 - 0.050 * Math.abs(x) ** 2.6; return [x * 0.076 * tap, R - 0.95 + r * Math.cos(a), zf + 0.43 + r * Math.sin(a)]; }); const m2 = body.clone(); m2.side = THREE.DoubleSide; mesh(G, m2, [0, 0, 0], null, forkG);
    for (const s of [-1, 1]) rod([s * 0.080, forkBot[1] + 0.30, forkBot[2] + 0.105], [s * 0.080, forkBot[1] + 0.02, forkBot[2]], 0.010, grey, forkG); }
  // headlight cowl (front fairing on the handlebar): rounded shape + lens + speedo
  mesh(sculpt.cowl(), body, [0, 0.1, -0.03], [-0.25, 0, 0], steer);
  { const H = new THREE.Group(); H.position.set(0, 0.098, -0.146); H.rotation.x = -0.12; steer.add(H); const lensM = M({ color: '#dfe8f0', roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.30, depthWrite: false });   // bezel, reflector, lamp and clear lens
    const oval = (geo, m, z, sx, sy, sh = false) => { const q = mesh(geo, m, [0, 0, z], null, H, sh); q.scale.set(sx, sy, 1); return q; };
    oval(new THREE.TorusGeometry(0.060, 0.0085, 10, 40), MAT.chrome, 0, 1.55, 1); oval(new THREE.CircleGeometry(0.060, 40).rotateY(Math.PI), M({ color: '#6d747d', roughness: 0.22, metalness: 0.85 }), 0.004, 1.55, 1);
    for (const s of [-1, 1]) mesh(new THREE.SphereGeometry(0.024, 18, 12), head, [s * 0.036, 0.004, 0.002], null, H, false); mesh(roundedBox(0.105, 0.010, 0.012, 0.004), head, [0, -0.036, -0.002], null, H, false);
    const L = mesh(new THREE.SphereGeometry(0.060, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(-Math.PI / 2), lensM, [0, 0, -0.002], null, H, false); L.scale.set(1.55, 1, 0.42); }
  mesh(cyl(0.05, 0.05, 0.02, 16), MAT.glassDark, [0, 0.19, 0.04], [-0.6, 0, 0], steer);
  mesh(cyl(0.017, 0.017, 0.7, 10), MAT.chrome, [0, 0.12, 0.05], [0, 0, Math.PI / 2], steer);
  for (const s of [-1, 1]) {
    mesh(cyl(0.022, 0.022, 0.12, 10), trim, [s * 0.3, 0.12, 0.05], [0, 0, Math.PI / 2], steer);
    rod([s * 0.21, 0.13, 0.05], [s * 0.26, 0.13, -0.05], 0.007, grey, steer);    // brake lever
    rod([s * 0.2, 0.13, 0.04], [s * 0.27, 0.34, 0.04], 0.008, MAT.chrome, steer); // mirror stalk
    const mh = mesh(cyl(0.045, 0.045, 0.02, 18), trim, [s * 0.285, 0.38, 0.045], [Math.PI / 2, 0, 0], steer); mh.scale.set(1.3, 1, 0.9);
    const mg = mesh(cyl(0.04, 0.04, 0.004, 18), MAT.mirror, [s * 0.285, 0.38, 0.06], [Math.PI / 2, 0, 0], steer); mg.scale.set(1.3, 1, 0.9);
    mesh(box(0.05, 0.03, 0.04), s < 0 ? ambL : ambR, [s * 0.13, 0.06, -0.13], null, steer);   // front indicators
  }
  // leg shield / front body (underbone), underbone frame cover, footboard
  mesh(SE([[-0.42, 0.90], [-0.34, 0.92], [-0.28, 0.62], [-0.18, 0.4], [0.02, 0.36], [0.05, 0.46], [-0.12, 0.52], [-0.26, 0.86], [-0.36, 0.94]], 0.20, 0.03), body, [0, 0, 0], null, g);
  { // front shield: nose ahead of the fork, sides swept back into two leg shields, open in the middle for the wheel; dark inner face, light strip
    const m2 = body.clone(), dk = trim.clone(); m2.side = THREE.DoubleSide; dk.side = THREE.DoubleSide;
    const sh = (off) => (u, v) => { const x = lerp(-1, 1, u), ax = Math.abs(x), lo = 0.675 - 0.285 * sm3((ax - 0.40) / 0.34) + 0.10 * Math.max(0, ax - 0.80), hi = 0.985 - 0.045 * ax * ax, y = lerp(lo, hi, v), n = clamp((0.985 - y) / 0.31), w = 0.215 + 0.015 * Math.sin(Math.PI * clamp((y - 0.42) / 0.55)); return [x * w, y, lerp(-0.500, -0.600, Math.sin(n * Math.PI / 2)) + 0.030 * Math.max(0, n - 1) + 0.215 * ax ** 1.7 + off]; };
    mesh(smoothN(gridG(40, 18, sh(0)), 60), m2, [0, 0, 0], null, g); mesh(gridG(24, 10, sh(0.014)), dk, [0, 0, 0], null, g);
    const f = sh(-0.004), line = (v0, v1, u0, u1, m) => mesh(gridG(24, 2, (a, c) => f(lerp(u0, u1, a), lerp(v0, v1, c))), m, [0, 0, 0], null, g, false); const wh = paint('#eef1f4', 0.4); wh.side = THREE.DoubleSide; line(0.52, 0.60, 0.10, 0.36, wh); line(0.52, 0.60, 0.64, 0.90, wh); line(0.10, 0.34, 0.415, 0.585, dk); }
  // engine: crankcase + cylinder with fins + magneto cover (left out with o.detail: sets.js builds the close-up engine)
  const gE = new THREE.Group(); g.add(gE); gE.visible = !o.detail;
  mesh(roundedBox(0.24, 0.24, 0.34, 0.05), grey, [0, 0.33, 0.03], null, gE);
  const cylG = new THREE.Group(); cylG.position.set(0, 0.36, -0.17); cylG.rotation.x = 1.25; gE.add(cylG);
  for (let i = 0; i < 5; i++) mesh(box(0.17, 0.012, 0.15), grey, [0, -0.02 + i * 0.03, 0], null, cylG);
  mesh(box(0.11, 0.15, 0.1), MAT.steel, [0, 0.04, 0], null, cylG);
  mesh(cyl(0.1, 0.1, 0.04, 20), MAT.alu, [-0.13, 0.33, 0.06], [0, 0, Math.PI / 2], gE);
  // exhaust: header pipe under the engine to a muffler on the right, heat shield, chrome tip
  const ex = new THREE.CatmullRomCurve3([[0.03, 0.3, -0.24], [0.06, 0.16, -0.2], [0.12, 0.13, 0.0], [0.16, 0.2, 0.22]].map((p) => new THREE.Vector3(...p)));
  mesh(new THREE.TubeGeometry(ex, 16, 0.022, 8), MAT.steel, [0, 0, 0], null, g);
  rod([0.17, 0.21, 0.18], [0.18, 0.34, 0.74], 0.055, MAT.black, g, 16);
  const hs = rod([0.2, 0.23, 0.28], [0.21, 0.33, 0.62], 0.062, MAT.chrome, g, 16); hs.scale.x = 0.6;
  rod([0.18, 0.34, 0.74], [0.185, 0.357, 0.8], 0.032, MAT.chrome, g, 12);
  // swingarm, rear shocks, chain case
  for (const s of [-1, 1]) { rod([s * 0.1, 0.32, 0.12], [s * 0.1, R, zr], 0.022, trim, g); rod([s * 0.115, R + 0.03, zr - 0.04], [s * 0.115, 0.76, zr - 0.2], 0.026, MAT.chrome, g); rod([s * 0.115, 0.52, zr - 0.1], [s * 0.115, 0.7, zr - 0.18], 0.034, MAT.red, g); }
  mesh(roundedBox(0.04, 0.1, 0.6, 0.02), trim, [-0.13, 0.3, 0.34], [0.03, 0, 0], gE);
  // rear body: side covers + seat base + rear cowl, seat, tail light, rear mudguard, plate
  mesh(SE([[-0.12, 0.5], [-0.05, 0.8], [0.84, 0.86], [0.9, 0.74], [0.6, 0.62], [0.3, 0.5]], 0.3, 0.03), body, [0, 0, 0], null, g);
  mesh(SE([[-0.05, 0.5], [0.05, 0.66], [0.3, 0.62], [0.25, 0.48]], 0.33, 0.02), trim, [0, 0, 0], null, g);
  const seat = mesh(new THREE.CapsuleGeometry(0.12, 0.5, 4, 12), paint('#151618', 0.6), [0, 0.86, 0.34], [Math.PI / 2, 0, 0], g); seat.scale.set(1.15, 1, 0.45);
  mesh(roundedBox(0.2, 0.06, 0.06, 0.02), tail, [0, 0.77, 0.9], [0.4, 0, 0], g);
  for (const s of [-1, 1]) mesh(box(0.05, 0.03, 0.04), s < 0 ? ambL : ambR, [s * 0.13, 0.74, 0.92], null, g);
  { const m2 = trim.clone(); m2.side = THREE.DoubleSide; mesh(gridG(30, 8, (u, v) => { const a = lerp(-0.35, 1.30, u), x = lerp(-1, 1, v), r = R + 0.050 - 0.040 * Math.abs(x) ** 2.6; return [x * 0.074, R + r * Math.cos(a), zr + r * Math.sin(a)]; }), m2, [0, 0, 0], null, g); rod([0, 0.76, 0.86], [0, 0.57, 0.968], 0.014, trim, g, 10); }   // rear mudguard from under the cowl, plate bracket
  mesh(box(0.18, 0.12, 0.01), M({ color: '#eceff2', roughness: 0.5 }), [0, 0.6, 0.98], [0.2, 0, 0], g);
  // footrests (rider), passenger pegs, gear pedal
  const pegs = [-1, 1].map((s) => { const p = new THREE.Group(); p.visible = !(o.detail && s < 0); p.position.set(s * 0.12, 0.3, -0.02); g.add(p); mesh(cyl(0.016, 0.016, 0.13, 8), MAT.chrome, [s * 0.065, 0, 0], [0, 0, Math.PI / 2], p); mesh(cyl(0.022, 0.022, 0.08, 8), MAT.black, [s * 0.10, 0, 0], [0, 0, Math.PI / 2], p); return p; });   // hinged: the left one folds up under a fallen bike
  mesh(cyl(0.016, 0.016, 0.24, 8), MAT.chrome, [0, 0.3, -0.02], [0, 0, Math.PI / 2], g);
  mesh(cyl(0.012, 0.012, 0.36, 6), MAT.chrome, [0, 0.36, 0.42], [0, 0, Math.PI / 2], g);
  // rider
  const P = buildHuman({ top: o.jacket || '#ff7a1a', sleeve: 'long', helmet: o.helmet || '#f1f2f4', stripe: o.stripe, pants: o.pants || '#2a3550', skin: '#c08a63' }); g.add(P.group); P.group.visible = !o.noRider;
  // side-stand (left, behind the footrest): folded up while riding, swung down when parked
  const stand = rod([-0.14, 0.3, 0.12], [-0.34, 0.02, 0.2], 0.018, MAT.black, g); stand.visible = false;
  // ---- fall (r.down 0…1): the bike lies on its left side on bar, leg shield and tyres; the rider lets go, comes off to the left and behind (r.sep 0…1) and lies on left hip, shoulder and forearm.
  // Rider joints are blended in a frame that does not lean with the bike; then both are set on the road by their lowest vertex.
  const low = (grp, skip) => { let m = 9; const v = new THREE.Vector3(); root.updateMatrixWorld(true); const walk = (o) => { if (o === skip || !o.visible) return; if (o.isMesh) { const p = o.geometry.attributes.position, e = o.matrixWorld.elements; for (let i = 0; i < p.count; i++) m = Math.min(m, e[1] * p.getX(i) + e[5] * p.getY(i) + e[9] * p.getZ(i) + e[13]); } for (const c of o.children) walk(c); }; walk(grp); return m; };
  const nz = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); }, ad = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), mx = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u), dt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const quat = (up, face) => { const y = nz(up), z = nz(ad(face, y, -dt(face, y))).map((v) => -v), x = cr(y, z); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(...x), new THREE.Vector3(...y), new THREE.Vector3(...z))); };
  function lieDown(r, pel, sh, hip, foot, grip) {
    const w = r.down, s = r.sep, f = g.rotation.z, c = Math.cos(f), n = Math.sin(f), rt = (p) => [p[0] * c - p[1] * n, p[0] * n + p[1] * c, p[2]];
    pegs[0].rotation.z = -1.45 * Math.min(1, w * 3); root.position.y = 0; root.position.y = -low(g, P.group);
    P.group.rotation.z = -f; P.group.position.y = 0;
    const shC = mx(sh[0], sh[1], 0.5), d = nz(ad(rt(shC), rt(pel), -1)), D = nz([-0.74, 0.10, 0.60]), F1 = nz(cr(D, [0, 1, 0])), S1 = nz(ad([0, 1, 0], F1, -0.42)), sx1 = nz(ad(S1, D, -dt(S1, D)));
    const P1 = [-1.28, 0.20, 2.02], p0 = rt(pel), Pv = [p0[0] + (P1[0] - p0[0]) * w, p0[1] + (P1[1] - p0[1]) * w, p0[2] + (P1[2] - p0[2]) * s], dd = nz(mx(d, D, w)), s0 = rt([1, 0, 0]), sx = nz(mx(s0, sx1, w)), L = Math.hypot(...ad(shC, pel, -1)), C = ad(Pv, dd, L), hx = nz(mx(s0, nz(ad(sx1, F1, 0.10)), w));
    const S = [-1, 1].map((k) => ad(C, sx, 0.19 * k)), H = [-1, 1].map((k) => ad(ad(Pv, hx, 0.10 * k), dd, -0.03));
    const hd = ad(C, mx(rt([0, 0.19, -0.04]), ad(ad([0, 0.045, 0], D, 0.185), F1, 0.03), w)), hq = quat(rt([0, 1, 0]), rt([0, -0.1, -1])).slerp(quat(ad(D, [0, 1, 0], 0.30), ad(F1, [0, 1, 0], 0.10)), w);
    const PF = ad(C, sx1, -0.19), h1 = [{ p: [...ad(ad(PF, F1, 0.40), D, 0.16)], f: nz(ad(F1, D, 0.45)), n: [0, -1, 0] }, { p: [...ad(ad(C, F1, 0.40), D, -0.10)], f: nz(ad(F1, D, -0.2)), n: [0, -1, 0] }]; h1[0].p[1] = 0.045; h1[1].p[1] = 0.05;
    const f0 = rt([0, -0.35, -1]).map((v) => v), f0n = nz(f0), n0 = nz(ad(rt([0, -1, 0]), f0n, -dt(rt([0, -1, 0]), f0n))), hw = Math.min(1, w * 1.6);
    const hands = [0, 1].map((i) => { const g0 = ad(ad(rt(grip[i]), f0n, -0.075), n0, -0.022), h = h1[i]; return { p: ad(mx(g0, h.p, hw), [0, 1, 0], 0.10 * Math.sin(Math.PI * hw)), f: nz(mx(f0n, h.f, hw)), n: nz(mx(n0, h.n, hw)), pose: w < 0.04 ? 'fist' : 0.25 }; });
    const t1 = [ad(ad(Pv, D, -0.60), F1, 0.34), ad(ad(Pv, D, -0.44), F1, 0.50)]; t1[0][1] = 0.075; t1[1][1] = 0.08;
    const feet = [0, 1].map((i) => mx(rt(foot[i]), t1[i], Math.max(w, s * 0.999 > w ? w : w))), fq = [0, 1].map((i) => quat(rt([0, 1, 0]), rt([0, 0, -1])).slerp(quat(ad(ad(D, F1, -0.35), [0, 1, 0], i ? 0.35 : 0.05), ad(F1, [0, 1, 0], i ? -0.35 : 0.1)), w));
    P.pose({ pelvis: Pv, sh: S, head: hd, hip: H, hands, foot: feet, headQ: hq, footQ: fq, slump: -0.02 - 0.03 * w, elbowPole: [mx(rt([-0.6, -1, 0.5]), ad(D, [0, 1, 0], 0.02).map((v) => -v), w), mx(rt([0.6, -1, 0.5]), ad(D.map((v) => -v), [0, 1, 0], 0.9), w)], kneePole: mx(rt([0, 0.5, -1]), ad(F1, [0, 1, 0], 0.10), w) });
    const q = low(P.group), ly = q < 0 ? -q : -q * w; P.group.position.set(ly * n, ly * c, 0);      // rider frame counter-rotated inside the leaning group: a lift along world y
  }
  const st = { foot: 0 };
  function update(r, t) {
    // r: {x,z,a,y,v,foot,dist,headYaw}
    root.position.set(r.x, r.y || 0, r.z); root.rotation.order = 'YXZ'; root.rotation.y = r.a; root.rotation.x = r.pitch || 0;
    const fa = -0.13 * (r.dip || 0), fy = R - 0.95, fz = zf + 0.43; forkG.rotation.x = fa; forkG.position.y = 0.05 * (r.dip || 0); const ay = 0.95 + forkG.position.y + fy * Math.cos(fa) - fz * Math.sin(fa), az = -0.43 + fy * Math.sin(fa) + fz * Math.cos(fa); fw.position.set(0, ay, az);
    if (r.pitch || r.dip) { const p = r.pitch || 0; root.position.y += R - (ay * Math.cos(p) - az * Math.sin(p)); root.position.z += zf - (ay * Math.sin(p) + az * Math.cos(p)); }   // the bike tips about the front axle: that wheel stays on the ground
    const roll = -(r.dist || 0) / R; fw.rotation.x = roll; rw.rotation.x = roll;
    // spokes strobe above ≈ 25°/frame: show a blurred disc instead (v / R rad/s, 30 fps)
    const q = clamp(((r.v || 0) / R / 30 * 57.3 - 16) / 12), w = q * q * (3 - 2 * q); for (const sp of spokes) sp.visible = w < 0.99; spokeM.opacity = 1 - w; spokeM.depthWrite = w < 0.5; for (const b of blurs) b.visible = w > 0.01; blurM.opacity = 0.55 * w;
    const on = (k) => (k ? (Math.floor((t || 0) * 1.5 * 2) % 2 === 0 ? 2.6 : 0) : 0);
    ambL.emissiveIntensity = on(r.blinkL); ambR.emissiveIntensity = on(r.blinkR); ambL.color.set(ambL.emissiveIntensity > 0 ? '#ffc060' : '#c9782a'); ambR.color.set(ambR.emissiveIntensity > 0 ? '#ffc060' : '#c9782a');
    tail.emissiveIntensity = r.brake ? 3.0 : 0.35;
    steer.rotation.y = r.steer || 0;
    const f = r.foot || 0;
    g.rotation.z = -0.07 * f - (r.roll || 0);         // leans onto the left foot when stopped / onto the side-stand when parked
    stand.visible = !!r.stand;
    const lean = 0.06 * f;
    // lunge (0…1): rider thrown forward ≈ 15° at an impact, arms braced on the bars
    const L = r.lunge || 0, F = r.fly || 0;       // fly (0…1): thrown off the seat, chest over the bars, feet off the pegs
    const pel = [-0.03 * F, 0.95 + 0.15 * F, 0.19 - 0.02 * L - 0.24 * F], chest = [-0.07 * F, 1.25 - 0.02 * f - 0.03 * L + 0.02 * F, 0.07 - 0.1 * L - 0.33 * F];
    const sh = [-1, 1].map((s) => [s * 0.19 - 0.08 * F, 1.31 - 0.03 * L + 0.01 * F, 0.06 - 0.1 * L - 0.36 * F]);
    // hands follow the grips (steering axis ≈ vertical through (0, ·, −0,43))
    const th = r.steer || 0, cs = Math.cos(th), sn = Math.sin(th);
    const hand = [-1, 1].map((sd) => { const x = sd * 0.3, z = 0.05; return [x * cs + z * sn, 1.07, -0.43 + (-x * sn + z * cs)]; });
    const hip = [-1, 1].map((s) => [s * 0.1 - 0.03 * F, 0.92 + 0.15 * F, 0.17 - 0.24 * F]);
    const footL = [lerp(-0.22, -0.37, f), lerp(0.33, 0.06 + lean, f), lerp(-0.02, -0.1, f)], footR = [0.22 + 0.03 * F, 0.33 + 0.16 * F, -0.02 + 0.30 * F]; footL[0] -= 0.03 * F; footL[1] += 0.10 * F; footL[2] += 0.22 * F;
    P.pose({ pelvis: pel, chest, head: [-0.10 * F, 1.5 - 0.05 * L - 0.02 * F, 0.02 - 0.15 * L - 0.44 * F], sh, hand, hip, foot: [r.footL || footL, footR], footPitch: [r.pitchL || 0, 0], elbowPole: [[-0.6, -1, 0.5], [0.6, -1, 0.5]], kneePole: [0, 0.5, -1], headYaw: r.headYaw || 0, headPitch: (r.headPitch || 0) + 0.15 * L + 0.10 * F });
    P.group.rotation.z = 0; P.group.position.set(0, 0, 0); pegs[0].rotation.z = 0; if (r.down != null) lieDown(r, pel, sh, hip, [footL, footR], hand);
    P.setFade(r.eyeFade || 0);
  }
  return { group: root, body: g, person: P.group, update, mats: [body], lamps: { ambL, ambR, tail }, wheels: [fw, rw] };
}
const lerp = (a, b, u) => a + (b - a) * u;
export { canvasTex, mesh, rod, between, cyl, box, sideExtrude, paint, M, carWheel, blinkOn };

// image-based lighting for metals / glass: a soft sky dome rendered into a PMREM env map
export function makeEnv(renderer) {
  const sc = new THREE.Scene(), geo = new THREE.SphereGeometry(50, 32, 16), col = [], top = new THREE.Color('#9fc0e6'), hor = new THREE.Color('#e9eef2'), gnd = new THREE.Color('#5a5650');
  const pos = geo.attributes.position; for (let i = 0; i < pos.count; i++) { const y = pos.getY(i) / 50, c = y > 0 ? hor.clone().lerp(top, Math.pow(y, 0.6)) : hor.clone().lerp(gnd, Math.min(1, -y * 4)); col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  sc.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  const sun = new THREE.Mesh(new THREE.SphereGeometry(4, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 5.6, 5) })); sun.position.set(-25, 35, 15); sc.add(sun);
  const pm = new THREE.PMREMGenerator(renderer); const rt = pm.fromScene(sc, 0.02); pm.dispose(); return rt.texture;
}


// =====================================================================================================================
//  LIGHT WHEELS (tyre lathe + steel or alloy rim). Axis along x. side = +1: outer face to +x.
// =====================================================================================================================
function tyreLathe(R, rIn, W, n = 28) {
  const hw = W / 2, prof = [[rIn, -hw * 0.82], [rIn + 0.02, -hw * 0.96], [R - 0.06, -hw], [R - 0.02, -hw * 0.92], [R, -hw * 0.66], [R + 0.003, 0], [R, hw * 0.66], [R - 0.02, hw * 0.92], [R - 0.06, hw], [rIn + 0.02, hw * 0.96], [rIn, hw * 0.82]];
  const g = new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), n); g.rotateZ(Math.PI / 2); return g;
}
const CAR_TYRE = tyreLathe(0.30, 0.19, 0.185);
const rimWhite = M({ color: '#d8dbde', roughness: 0.4, metalness: 0.5 }), hubDark = M({ color: '#2b2e33', roughness: 0.5, metalness: 0.5 });
function carWheel(side) {
  const w = new THREE.Group();
  const t = new THREE.Mesh(CAR_TYRE, MAT.tyre); t.castShadow = t.receiveShadow = true; w.add(t);
  const face = side * 0.07, alloy = M({ color: '#c9cdd2', roughness: 0.25, metalness: 0.85 });
  mesh(cyl(0.19, 0.19, 0.14, 26, true), hubDark, [0, 0, 0], [0, 0, Math.PI / 2], w);
  mesh(cyl(0.19, 0.19, 0.02, 26), M({ color: '#18191c', roughness: 0.7 }), [face - side * 0.03, 0, 0], [0, 0, Math.PI / 2], w);
  mesh(new THREE.TorusGeometry(0.182, 0.014, 6, 28), alloy, [face, 0, 0], [0, Math.PI / 2, 0], w);
  const spokes = new THREE.Group(); w.add(spokes);
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; mesh(box(0.025, 0.14, 0.045), alloy, [face - side * 0.005, Math.cos(a) * 0.1, Math.sin(a) * 0.1], [a, 0, 0], spokes); }
  mesh(cyl(0.05, 0.05, 0.03, 16), alloy, [face, 0, 0], [0, 0, Math.PI / 2], w);
  const blur = mesh(cyl(0.175, 0.175, 0.02, 26), M({ color: '#8d9298', roughness: 0.4, metalness: 0.6, transparent: true, opacity: 0.8, depthWrite: false }), [face - side * 0.004, 0, 0], [0, 0, Math.PI / 2], w, false);
  blur.visible = false;
  return { w, spokes, blur };
}
const blinkOn = (t) => Math.floor(t * 1.5 * 2) % 2 === 0;

