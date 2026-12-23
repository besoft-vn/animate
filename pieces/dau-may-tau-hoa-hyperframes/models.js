// 3D models for "Đầu máy diesel–điện" — Three.js primitives only, metres, deterministic (seeded PRNG for textures).
// Helpers, person, track and coach come from pieces/duong-sat-hyperframes/models.js; the locomotive is rebuilt with its machinery (see research.md §8).
import * as THREE from 'three';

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
export function roundedBox(w, h, d, r = 0.04, seg = 2) {
  r = Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3);
  const s = new THREE.Shape(), x = w / 2 - r, y = h / 2 - r;
  s.moveTo(-x, -h / 2); s.lineTo(x, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -y); s.lineTo(w / 2, y); s.quadraticCurveTo(w / 2, h / 2, x, h / 2);
  s.lineTo(-x, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, y); s.lineTo(-w / 2, -y); s.quadraticCurveTo(-w / 2, -h / 2, -x, -h / 2);
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(1e-3, d - 2 * r), bevelEnabled: true, bevelThickness: r, bevelSize: r * 0.999, bevelSegments: seg, curveSegments: 3 });
  g.translate(0, 0, -(d - 2 * r) / 2); g.computeVertexNormals(); return g;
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
function ik(a, b, l1, l2, pole) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A); let L = d.length();
  L = Math.min(L, l1 + l2 - 1e-3); const dn = d.clone().normalize();
  const x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  const P = new THREE.Vector3(...pole); const pp = P.sub(dn.clone().multiplyScalar(P.dot(dn))).normalize();
  return A.clone().add(dn.multiplyScalar(x)).add(pp.multiplyScalar(h)).toArray();
}
export function buildPerson(o = {}) {
  const jacket = paint(o.jacket || '#ff7a1a', 0.75), pants = paint(o.pants || '#28344d', 0.85), skin = paint('#d9a07c', 0.6), shoe = paint('#1d1d1f', 0.6);
  const glove = paint(o.glove || '#202124', 0.7);
  const g = new THREE.Group();
  const cap = (r, L, m) => { const c = new THREE.Mesh(new THREE.CapsuleGeometry(r, L, 4, 10), m); c.castShadow = true; c.receiveShadow = true; g.add(c); return c; };
  const torso = cap(0.15, 0.3, jacket); torso.scale.set(1.12, 1, 0.74);
  const hips = cap(0.13, 0.12, pants); hips.scale.set(1.35, 1, 0.9);
  const neck = cap(0.05, 0.1, skin);
  const headG = new THREE.Group(); g.add(headG);
  mesh(new THREE.SphereGeometry(0.095, 18, 14), skin, [0, 0, 0], null, headG).scale.set(0.92, 1.1, 1.02);
  if (o.helmet) {
    const hc = paint(o.helmet, 0.3);
    const shell = mesh(new THREE.SphereGeometry(0.142, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.62), hc, [0, 0.015, 0.006], null, headG); shell.scale.set(0.95, 1.0, 1.1);
    const visor = mesh(new THREE.SphereGeometry(0.152, 20, 10, -Math.PI * 0.32 - Math.PI / 2, Math.PI * 0.64, Math.PI * 0.30, Math.PI * 0.26), M({ color: '#10161d', roughness: 0.06, metalness: 0.6 }), [0, 0.005, -0.004], null, headG);
    visor.scale.set(0.95, 1.0, 1.1);
    mesh(box(0.02, 0.03, 0.2), MAT.black, [0, 0.14, 0.02], null, headG);   // vent ridge
    // strap
  } else {
    const hair = mesh(new THREE.SphereGeometry(0.102, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), paint('#1b1612', 0.9), [0, 0.012, 0.01], null, headG); hair.scale.set(0.95, 1.05, 1.06);
  }
  const uArm = [cap(0.055, 0.2, jacket), cap(0.055, 0.2, jacket)], fArm = [cap(0.047, 0.2, jacket), cap(0.047, 0.2, jacket)];
  const hands = [0, 1].map(() => mesh(new THREE.SphereGeometry(0.048, 10, 8), glove, [0, 0, 0], null, g));
  const thigh = [cap(0.075, 0.3, pants), cap(0.075, 0.3, pants)], shin = [cap(0.058, 0.32, pants), cap(0.058, 0.32, pants)];
  const shoes = [0, 1].map(() => { const s = mesh(roundedBox(0.1, 0.08, 0.25, 0.03), shoe, [0, 0, 0], null, g); return s; });
  const setCap = (c, a, b, len) => { between(c, a, b); const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); c.scale.y = Math.max(0.2, L / len); };
  const pose = (P) => {
    // P: {pelvis, chest, head, sh:[l,r], hand:[l,r], hip:[l,r], foot:[l,r], elbowPole, kneePole}
    setCap(hips, [P.pelvis[0], P.pelvis[1] - 0.02, P.pelvis[2]], [P.pelvis[0], P.pelvis[1] + 0.05, P.pelvis[2]], 0.12);
    setCap(torso, P.pelvis, P.chest, 0.3);
    const nb = [P.chest[0], P.chest[1] + 0.1, P.chest[2] - 0.01];
    setCap(neck, nb, P.head, 0.1); headG.position.set(P.head[0], P.head[1], P.head[2]); headG.rotation.set(P.headPitch || 0, P.headYaw || 0, 0);
    for (let i = 0; i < 2; i++) {
      const e = ik(P.sh[i], P.hand[i], 0.29, 0.29, P.elbowPole[i]);
      setCap(uArm[i], P.sh[i], e, 0.2); setCap(fArm[i], e, P.hand[i], 0.2); hands[i].position.set(...P.hand[i]);
      const k = ik(P.hip[i], P.foot[i], 0.44, 0.45, P.kneePole);
      setCap(thigh[i], P.hip[i], k, 0.3); setCap(shin[i], k, P.foot[i], 0.32);
      shoes[i].position.set(P.foot[i][0], P.foot[i][1] - 0.035, P.foot[i][2] - 0.06); shoes[i].rotation.set(P.footPitch ? P.footPitch[i] : 0, 0, 0);
    }
  };
  return { group: g, pose, mats: [jacket, pants] };
}

// ---------------------------------------------------------------- MOTORBIKE (underbone, ≈ 1,9 m) + rider
const lerp = (a, b, u) => a + (b - a) * u;
export { canvasTex, mesh, rod, between, cyl, box, sideExtrude, paint, M };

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
//  RAILWAY LEVEL CROSSING (research.md §2, §4, §5). Track along world X, road along world Z, crossing at the origin.
//  Heights: grass −0,12 · ballast top 0,03 · sleeper top 0,05 · rail foot 0,05 · rail top = road top = ROADY 0,19.
// =====================================================================================================================
const RY = 0.19;
const CONC = M({ color: '#b9b6ae', roughness: 0.9 });
const LIV = { blue: '#1f4f9d', red: '#c62a2e', white: '#e4e7ea', orange: '#e88a2a', cream: '#efe9dc', grey: '#3a3e44' };

// gravel texture (ballast) and grass/dirt ground
function gravelTex(seed, base, rep) {
  const rnd = prng(seed);
  return canvasTex(256, 256, (c, w, h) => {
    c.fillStyle = base; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { const k = 70 + Math.floor(rnd() * 90), x = rnd() * w, y = rnd() * h, r = 1.5 + rnd() * 3.5; c.fillStyle = `rgb(${k + 8},${k + 4},${k})`; c.beginPath(); c.ellipse(x, y, r, r * (0.6 + 0.4 * rnd()), rnd() * 3, 0, 7); c.fill(); }
  }, rep);
}

export function buildTrack(len = 1800) {
  const g = new THREE.Group(), x0 = -len / 2;
  // ballast bed: trapezoid prism along X (bottom 3,6 m on the grass at −0,12, top 2,5 m at 0,03)
  const bs = new THREE.Shape(); bs.moveTo(-1.8, -0.12); bs.lineTo(1.8, -0.12); bs.lineTo(1.25, 0.03); bs.lineTo(-1.25, 0.03); bs.lineTo(-1.8, -0.12);
  const bg = new THREE.ExtrudeGeometry(bs, { depth: len, bevelEnabled: false });
  const pos = bg.attributes.position, uv = bg.attributes.uv; for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getZ(i) * 0.35, pos.getX(i) * 0.35 + pos.getY(i) * 0.35);
  const ballM = M({ color: '#ffffff', map: gravelTex(21, '#7d776e', [1, 1]), roughness: 0.95 });
  const ball = mesh(bg, ballM, [x0, 0, 0], [0, Math.PI / 2, 0], g, false); ball.receiveShadow = true;
  // concrete sleepers (≈ 0,6 m apart [E]); length 1,8 m for metre gauge [E]; two-block shape: slightly narrower in the middle
  const slG = new THREE.BoxGeometry(0.24, 0.2, 1.8), slM = M({ color: '#ffffff', map: gravelTex(5, '#a9a59c', [0.3, 0.3]), roughness: 0.92 });
  const N = Math.floor(len / 0.6), sl = new THREE.InstancedMesh(slG, slM, N), o = new THREE.Object3D();
  let k = 0;
  for (let i = 0; i < N; i++) { const x = x0 + 0.3 + i * 0.6; o.position.set(x, -0.05, 0); o.updateMatrix(); sl.setMatrixAt(k++, o.matrix); }
  sl.count = k; sl.receiveShadow = true; sl.castShadow = false; g.add(sl);
  // rails: flat-bottom profile ≈ 43 kg/m (foot 114 mm, height 140 mm, head 70 mm [E]) extruded along X; polished running band on top
  const rp = new THREE.Shape(), P = [[-0.057, 0], [0.057, 0], [0.057, 0.012], [0.012, 0.03], [0.008, 0.095], [0.035, 0.105], [0.035, 0.14], [-0.035, 0.14], [-0.035, 0.105], [-0.008, 0.095], [-0.012, 0.03], [-0.057, 0.012]];
  P.forEach(([a, b], i) => (i ? rp.lineTo(a, b) : rp.moveTo(a, b)));
  const rg50 = new THREE.ExtrudeGeometry(rp, { depth: 50, bevelEnabled: false }), railM = M({ color: '#6e5f53', roughness: 0.55, metalness: 0.55 });
  const headM = M({ color: '#d4d8dc', roughness: 0.22, metalness: 1.0 });
  for (const s of [-1, 1]) {
    for (let xs = x0; xs < -x0; xs += 50) mesh(rg50, railM, [xs, 0.05, s * 0.53], [0, Math.PI / 2, 0], g);
    { const nseg = Math.ceil(len / 25), hm = new THREE.InstancedMesh(new THREE.BoxGeometry(25, 0.004, 0.05), headM, nseg), o2 = new THREE.Object3D(); for (let i = 0; i < nseg; i++) { o2.position.set(x0 + 12.5 + i * 25, RY + 0.001, s * 0.53); o2.updateMatrix(); hm.setMatrixAt(i, o2.matrix); } g.add(hm); }
  }
  // fastenings: clip + pad each side of each rail on every sleeper within ±150 m; fishplates at rail joints every 12,5 m [E]
  const clipG = new THREE.BoxGeometry(0.1, 0.04, 0.05), clipM = M({ color: '#2b2d31', roughness: 0.6, metalness: 0.5 });
  const NC = Math.floor(len / 0.6) * 4, clips = new THREE.InstancedMesh(clipG, clipM, NC); k = 0;
  for (let x = x0 + 0.3; x < -x0 && k < NC - 4; x += 0.6) { for (const zc of [-0.53, 0.53]) for (const d of [-0.075, 0.075]) { o.position.set(x, 0.065, zc + d); o.updateMatrix(); clips.setMatrixAt(k++, o.matrix); } }
  clips.count = k; g.add(clips);
  const fishG = new THREE.BoxGeometry(0.6, 0.08, 0.025), fish = new THREE.InstancedMesh(fishG, clipM, 4 * Math.ceil(len / 12.5)); k = 0;
  for (let x = x0; x < -x0; x += 12.5) for (const zc of [-0.53, 0.53]) for (const d of [-0.025, 0.025]) { o.position.set(x, 0.11, zc + d); o.updateMatrix(); fish.setMatrixAt(k++, o.matrix); }
  fish.count = k; g.add(fish);
  return { group: g };
}

const WHEEL_STEEL = M({ color: '#4a4c50', roughness: 0.45, metalness: 0.85 }), TREAD = M({ color: '#c9ccd0', roughness: 0.25, metalness: 1 });
function railWheel(R) {
  const w = new THREE.Group();
  mesh(cyl(R, R, 0.13, 28), WHEEL_STEEL, [0, 0, 0], [0, 0, Math.PI / 2], w);
  mesh(cyl(R + 0.001, R + 0.001, 0.05, 28, true), TREAD, [0.03, 0, 0], [0, 0, Math.PI / 2], w, false);
  mesh(cyl(R + 0.03, R + 0.03, 0.025, 28), WHEEL_STEEL, [-0.06, 0, 0], [0, 0, Math.PI / 2], w);   // flange (inner side)
  mesh(cyl(R * 0.3, R * 0.3, 0.16, 16), paint('#26282c', 0.5), [0.02, 0, 0], [0, 0, Math.PI / 2], w);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; mesh(box(0.02, R * 0.5, 0.05), paint('#3a3c40', 0.5), [0.07, Math.cos(a) * R * 0.55, Math.sin(a) * R * 0.55], [a, 0, 0], w, false); }
  return w;
}
// wheelset: two wheels (tread on the rail centre lines ±0,53, flanges inside) + axle; returns the spinning group
function wheelset(R, z, parent) {
  const g = new THREE.Group(); g.position.set(0, R, z); parent.add(g);
  for (const s of [-1, 1]) { const w = railWheel(R); w.position.x = s * 0.53; w.scale.x = s; g.add(w); }
  mesh(cyl(0.08, 0.08, 1.2, 12), paint('#2a2c30', 0.5), [0, 0, 0], [0, 0, Math.PI / 2], g);
  return g;
}
function louvreTex() {
  return canvasTex(64, 128, (c, w, h) => { c.fillStyle = '#16365f'; c.fillRect(0, 0, w, h); for (let y = 2; y < h; y += 8) { c.fillStyle = '#0b1d35'; c.fillRect(2, y, w - 4, 4); c.fillStyle = '#3c6297'; c.fillRect(2, y + 4, w - 4, 1); } }, [1, 1]);
}
const LOUV = louvreTex();
const glassCab = M({ color: '#0d151f', roughness: 0.12, metalness: 0.15, envMapIntensity: 0.45, side: THREE.DoubleSide });
const headLens = M({ color: '#fff7e0', roughness: 0.1, emissive: '#fff0c8', emissiveIntensity: 2.2 });
export function buildCoach(seed = 1) {
  const g = new THREE.Group(), L = 20.3, HW = 1.425, YB = 1.1, YT = 3.45, rnd = prng(seed);
  const blue = paint(LIV.blue, 0.38), cream = paint(LIV.cream, 0.4), red = paint(LIV.red, 0.4), roofM = paint('#a9adb2', 0.6), dark = paint(LIV.grey, 0.55);
  const cs = new THREE.Shape(); cs.moveTo(-HW, YB); cs.lineTo(HW, YB); cs.lineTo(HW, YT - 0.1); cs.quadraticCurveTo(HW, YT + 0.2, HW - 0.5, YT + 0.28); cs.lineTo(-HW + 0.5, YT + 0.28); cs.quadraticCurveTo(-HW, YT + 0.2, -HW, YT - 0.1); cs.lineTo(-HW, YB);
  mesh(new THREE.ExtrudeGeometry(cs, { depth: L - 0.7, bevelEnabled: false, curveSegments: 6 }), roofM, [0, 0, 0.35], null, g);
  for (const s of [-1, 1]) {
    const sx = s * (HW + 0.004), zc = L / 2;
    mesh(box(0.008, 0.82, L - 0.7), blue, [sx, 1.51, zc], null, g, false);
    mesh(box(0.008, 0.06, L - 0.7), red, [sx, 1.95, zc], null, g, false);
    mesh(box(0.008, 0.95, L - 0.7), cream, [sx, 2.455, zc], null, g, false);
    mesh(box(0.008, 0.52, L - 0.7), blue, [sx, 3.19, zc], null, g, false);
    // 11 windows (glass + silver frame), doors at both ends with a small window, steps under the doors
    for (let i = 0; i < 11; i++) { const z = 3.1 + i * 1.41; mesh(roundedBox(0.012, 0.66, 1.08, 0.004), paint('#c9ced4', 0.3), [sx + s * 0.003, 2.45, z], null, g, false); mesh(new THREE.PlaneGeometry(1.0, 0.58), glassCab, [sx + s * 0.012, 2.45, z], [0, s * Math.PI / 2, 0], g, false); }
    for (const zd of [1.35, L - 1.35]) {
      mesh(box(0.012, 1.95, 0.84), paint('#18365f', 0.45), [sx + s * 0.002, 2.1, zd], null, g, false);
      mesh(new THREE.PlaneGeometry(0.42, 0.55), glassCab, [sx + s * 0.012, 2.55, zd], [0, s * Math.PI / 2, 0], g, false);
      mesh(box(0.35, 0.04, 0.8), MAT.steel, [s * (HW - 0.05), 0.82, zd], null, g); mesh(box(0.35, 0.04, 0.8), MAT.steel, [s * (HW - 0.05), 0.5, zd], null, g);
      rod([sx + s * 0.05, 1.3, zd - 0.47], [sx + s * 0.05, 2.6, zd - 0.47], 0.014, MAT.chrome, g); rod([sx + s * 0.05, 1.3, zd + 0.47], [sx + s * 0.05, 2.6, zd + 0.47], 0.014, MAT.chrome, g);
    }
  }
  // ends: end walls, gangway bellows, buffer/coupler
  for (const [ze, dir] of [[0.35, -1], [L - 0.35, 1]]) {
    mesh(box(2 * HW, YT - YB + 0.25, 0.04), blue, [0, (YB + YT) / 2 + 0.1, ze], null, g);
    mesh(roundedBox(1.15, 2.15, 0.34, 0.05), MAT.black, [0, 2.25, ze + dir * 0.15], null, g);
    mesh(box(0.34, 0.24, 0.45), paint('#1d1f22', 0.6), [0, 0.86, ze + dir * 0.05], null, g);
  }
  // roof air-conditioning units + underframe equipment boxes
  for (const zc of [3.2, L - 3.2]) mesh(roundedBox(1.7, 0.34, 2.4, 0.08), paint('#cfd3d7', 0.5), [0, YT + 0.4, zc], null, g);
  mesh(box(2.6, 0.18, L - 0.8), dark, [0, 1.02, L / 2], null, g);
  for (const [zc, w] of [[7.0, 2.2], [10.2, 1.6], [13.3, 2.4]]) mesh(roundedBox(1.9, 0.55, w, 0.05), paint('#2c2f34', 0.6), [0, 0.66, zc], null, g);
  // a few passengers seen through the windows (heads and shoulders)
  const pm = [paint('#2b2b2b', 0.8), paint('#6b4a3a', 0.8), paint('#d0d0d0', 0.8)], skin = paint('#d9a07c', 0.6);
  for (let i = 0; i < 11; i++) for (const s of [-1, 1]) { if (rnd() < 0.45) continue; const z = 3.1 + i * 1.41 + (rnd() - 0.5) * 0.4; mesh(new THREE.SphereGeometry(0.1, 10, 8), skin, [s * 1.05, 2.48, z], null, g, false); mesh(new THREE.SphereGeometry(0.105, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), pm[Math.floor(rnd() * 3)], [s * 1.05, 2.5, z], null, g, false); mesh(roundedBox(0.3, 0.3, 0.4, 0.08), pm[Math.floor(rnd() * 3)], [s * 1.05, 2.22, z], null, g, false); }
  const spin = [...bogie(3.2, [-1.2, 1.2], 0.42, g, false), ...bogie(17.1, [-1.2, 1.2], 0.42, g, false)];
  return { group: g, spin, R: 0.42 };
}
function bogie(zc, axles, R, parent, loco) {
  const spin = [], frameM = paint('#24262a', 0.6), yel = paint('#e0b62a', 0.5);
  for (const dz of axles) spin.push(wheelset(R, zc + dz, parent));
  const L = (axles[axles.length - 1] - axles[0]) + 1.4, y = R + 0.12;
  for (const s of [-1, 1]) {
    mesh(roundedBox(0.14, 0.36, L, 0.03), frameM, [s * 0.86, y, zc], null, parent);
    mesh(box(0.1, 0.12, L - 0.6), frameM, [s * 0.86, y - 0.26, zc], null, parent);
    for (const dz of axles) {
      mesh(roundedBox(0.24, 0.26, 0.32, 0.03), frameM, [s * 0.86, R, zc + dz], null, parent);           // axle box
      mesh(cyl(0.07, 0.07, 0.02, 12), yel, [s * 0.99, R, zc + dz], [0, 0, Math.PI / 2], parent);         // axle-box cover
      for (const d2 of [-0.2, 0.2]) { const sp = mesh(cyl(0.075, 0.075, 0.26, 12), paint('#3a3d42', 0.5), [s * 0.86, R + 0.3, zc + dz + d2], null, parent); }
      if (loco) mesh(cyl(0.32, 0.32, 0.6, 16), paint('#2e3034', 0.5), [0, R + 0.05, zc + dz + (dz <= 0 ? 0.42 : -0.42)], [0, 0, Math.PI / 2], parent); // traction motor
    }
    // brake cylinders + shoes
    for (const dz of axles) mesh(box(0.08, 0.3, 0.12), paint('#3a2a20', 0.7), [s * 0.53, R, zc + dz - R - 0.06], null, parent);
  }
  mesh(box(1.6, 0.18, 0.5), frameM, [0, y + 0.08, zc], null, parent);   // bolster
  return spin;
}

// =====================================================================================================================
//  DIESEL–ELECTRIC LOCOMOTIVE, D19E-like (research.md §2–§8). No number, no name, no logo.
//  Local frame: front coupler face z = 0, body to +z (forward = −z), rail top y = 0, track centre x = 0, x = right side.
//  Layout along the body (research §8, generic hood arrangement EMD/GE-style, positions ≈ minh hoạ):
//    cab 1 (0–2,35) · electrical/rectifier cabinet (2,45–3,25) · main alternator (3,30–4,60, on the flywheel end) ·
//    V12 diesel (4,60–7,65: flywheel housing + 2 turbochargers at the alternator end, free end with pumps) · auxiliaries (8–10) ·
//    cooling group (10,4–14,3: side radiator cores + 2 roof fans) · cab 2 (14,54–16,89).
//  Under the frame: fuel tank between the bogies; Co'Co' bogies, axles 1,65 m apart (rigid wheelbase 3,30 m), wheels Ø 1.000 mm,
//  one nose-suspended traction motor per axle with pinion 15 / bull gear 70 teeth (ratio ≈ 4,67 minh hoạ).
// =====================================================================================================================
export const LOCO = {
  L: 16.89, HW: 1.45, YB: 1.25, YT: 3.55, R: 0.5,
  bogies: [4.2, 12.69], AX: 1.65, crankY: 2.05,
  eng: { z0: 4.6, z1: 7.65, cz0: 5.31, pitch: 0.32, bank: 30 * Math.PI / 180, r: 0.095, rod: 0.38, bore: 0.17, deck: 0.62 },
  alt: { z0: 3.3, z1: 4.6, r: 0.62 },
  rect: { z0: 2.45, z1: 3.25 },
  cool: { z0: 10.4, z1: 14.3, fans: [11.45, 13.25] },
  tank: { z0: 7.0, z1: 10.0 },
  gear: { n: 16, N: 64, cd: 0.48, dy: 0.04 }, motor: { r: 0.36, len: 0.74 },
};
LOCO.axles = LOCO.bogies.flatMap((b) => [b - LOCO.AX, b, b + LOCO.AX]);
// motor centre offset along z for each axle in a bogie: toward the bogie centre for the end axles, the middle one toward the rear axle
{ const dz = Math.sqrt(LOCO.gear.cd ** 2 - LOCO.gear.dy ** 2); LOCO.motorOff = [dz, dz, dz, -dz, -dz, -dz]; }   // all motors of a bogie on the same side of their axle (they would collide otherwise)

// ---- part = group + own materials, so each part can be hidden / ghosted / made to glow on its own
function makePart(name) { return { name, g: new THREE.Group(), mats: [], meshes: [], state: '' }; }
function pmat(part, o, kind = 'std') { const m = kind === 'phys' ? new THREE.MeshPhysicalMaterial(o) : new THREE.MeshStandardMaterial(o); m.userData.e0 = m.emissive.clone(); m.userData.ei0 = m.emissiveIntensity; m.userData.o0 = o.opacity ?? 1; m.userData.t0 = !!o.transparent; part.mats.push(m); return m; }
function pm(part, geo, m, p = [0, 0, 0], r = null, parent = null, shadow = true) { const o = mesh(geo, m, p, r, parent || part.g, shadow); o.userData.cs = shadow; part.meshes.push(o); return o; }
const _gc = new THREE.Color();
// look: {vis, a (opacity 0..1), glow (0..1), col (glow colour)}
export function setLook(part, look) {
  const vis = look.vis !== false && (look.a ?? 1) > 0.01; part.g.visible = vis; if (!vis) return;
  const a = look.a ?? 1, glow = look.glow || 0, tr = a < 0.985;
  for (const m of part.mats) {
    if (m.userData.fixed) continue;
    const want = tr || m.userData.t0;
    if (m.transparent !== want) { m.transparent = want; m.needsUpdate = true; }
    m.opacity = m.userData.o0 * a; m.depthWrite = !tr || a > 0.7;
    if (glow > 0.002) { _gc.set(look.col || '#ffffff'); m.emissive.copy(m.userData.e0).lerp(_gc, Math.min(1, glow * 0.22)); m.emissiveIntensity = Math.max(m.userData.ei0, 1); }
    else { m.emissive.copy(m.userData.e0); m.emissiveIntensity = m.userData.ei0; }
  }
  for (const o of part.meshes) o.castShadow = o.userData.cs && a > 0.7;
}

// ---- gears: involute-ish tooth outline (trapezoid teeth) in the y–z plane, axis along x; tooth 0 centred on angle `a0`
// (angle θ measured as atan2(y, z) in the parent's frame; rotation.x = α moves a point from θ to θ − α)
function gearGeo(n, rp, w, a0 = 0, bore = 0.03) {
  const m = 2 * rp / n, ra = rp + m, rf = rp - 1.25 * m, s = new THREE.Shape();
  for (let i = 0; i < n; i++) {
    const c = a0 + i * 2 * Math.PI / n, p = 2 * Math.PI / n;
    const pts = [[rf, c - p * 0.5], [rf, c - p * 0.3], [ra, c - p * 0.14], [ra, c + p * 0.14], [rf, c + p * 0.3]];
    pts.forEach(([r, a], k) => { const zz = r * Math.cos(a), yy = r * Math.sin(a); (i === 0 && k === 0) ? s.moveTo(zz, yy) : s.lineTo(zz, yy); });
  }
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false, curveSegments: 4 });
  g.translate(0, 0, -w / 2); g.rotateY(-Math.PI / 2); g.computeVertexNormals(); return g;   // shape x → +z, shape y → +y, extrude → x
}

// ---- monobloc rail wheel Ø 1.000 mm (lathe profile: flange inside, tread, plate, hub)
function discWheelGeo(R) {
  const P = [[0.09, -0.08], [0.16, -0.08], [0.19, -0.03], [R - 0.07, -0.02], [R - 0.05, -0.065], [R + 0.028, -0.065], [R + 0.03, -0.045], [R, -0.03], [R - 0.004, 0.065], [R - 0.06, 0.07], [R - 0.08, 0.025], [0.2, 0.03], [0.17, 0.09], [0.09, 0.09]];
  const g = new THREE.LatheGeometry(P.map(([r, x]) => new THREE.Vector2(r, x)), 40); g.rotateZ(Math.PI / 2); return g;   // axis along x, +x = outer face
}

// ---- engine piston / rod / crank state (shared with the page): crank angle θ (rad) → pin, piston positions in the cross-section
export function slider(theta, phi, bankSign, E = LOCO.eng) {
  // cross-section plane (x, y) about the crank centre; bank axis tilted ±30° from vertical (bankSign −1 = left bank, x < 0)
  const ax = [bankSign * Math.sin(E.bank), Math.cos(E.bank)], ang = theta + phi;
  const pin = [E.r * Math.sin(ang), E.r * Math.cos(ang)], pa = pin[0] * ax[0] + pin[1] * ax[1], perp2 = E.r * E.r - pa * pa;
  const s = pa + Math.sqrt(E.rod * E.rod - perp2);
  return { pin, s, ax, wp: [ax[0] * s, ax[1] * s] };
}
// crank throws (inline-six pattern 1&6 · 2&5 · 3&4), firing angles evenly every 60° (research §4: 12 cylinders, 4-stroke = 720°/12)
export const THROW = [0, 240, 120, 120, 240, 0].map((d) => d * Math.PI / 180);
export const FIRE = (() => {   // fire angle (deg, 0…720) per [bank 0 = left, 1 = right][j]
  const out = [[], []];
  for (let b = 0; b < 2; b++) for (let j = 0; j < 6; j++) { const bs = b ? 1 : -1, tdc = ((bs * 30 - THROW[j] * 180 / Math.PI) % 360 + 360) % 360; out[b][j] = j < 3 ? tdc : tdc + 360; }
  return out;
})();

export function buildLoco(opt = {}) {
  const P = {}; for (const n of ['shell', 'frame', 'engine', 'engCut', 'alt', 'altCut', 'rect', 'cables', 'bogie', 'tm', 'gearcase', 'cool', 'fuel', 'sand', 'aux']) P[n] = makePart(n);
  const root = new THREE.Group(); for (const k in P) root.add(P[k].g);
  const { L, HW, YB, YT, R } = LOCO, E = LOCO.eng, yc = LOCO.crankY;
  const anim = { wheels: [], pinions: [], crank: null, pistons: [], rods: [], fire: [], rotor: null, fans: [], flows: [], sandPts: [] };
  // ---------------- materials
  const S = P.shell, sh = (c, r = 0.35) => pmat(S, { color: c, roughness: r, metalness: 0.15 });
  const blue = sh(LIV.blue), red = sh(LIV.red), white = sh(LIV.white, 0.3), orange = sh(LIV.orange), sdark = sh(LIV.grey, 0.55);
  const louv = pmat(S, { map: LOUV, roughness: 0.6 }), gl = pmat(S, { color: '#0d151f', roughness: 0.12, metalness: 0.15, envMapIntensity: 0.45, side: THREE.DoubleSide });
  const chrome = pmat(S, { color: '#d8dde3', roughness: 0.18, metalness: 1.0 }), silver = sh('#b4bac2', 0.35);
  const F = P.frame, fdark = pmat(F, { color: '#2e3137', roughness: 0.6, metalness: 0.3 }), fred = pmat(F, { color: LIV.red, roughness: 0.4, metalness: 0.15 }), fsteel = pmat(F, { color: '#8d949c', roughness: 0.45, metalness: 0.8 });
  const lens = pmat(F, { color: '#fff7e0', roughness: 0.1, emissive: '#fff0c8', emissiveIntensity: 2.2 });

  // ================= FRAME: underframe deck, buffer beams, couplers, pilots, steps, walkway floor =================
  pm(F, box(2.8, 0.2, L - 0.8), fdark, [0, 1.15, L / 2]);
  pm(F, box(2.6, 0.03, L - 4.9), pmat(F, { color: '#55585e', roughness: 0.8 }), [0, 1.265, L / 2]);    // floor plate inside the body
  for (const [ze, dir] of [[0.55, 1], [L - 0.55, -1]]) {
    pm(F, box(2.7, 0.55, 0.22), fred, [0, 0.98, ze - dir * 0.1]);
    pm(F, box(0.34, 0.26, 0.5), fdark, [0, 0.86, ze - dir * 0.3]); pm(F, roundedBox(0.36, 0.3, 0.16, 0.04), fdark, [0, 0.86, ze - dir * 0.47]);
    const pil = pm(F, box(2.5, 0.5, 0.06), fdark, [0, 0.42, ze - dir * 0.08], [dir * 0.45, 0, 0]);
    for (const s of [-1, 1]) { pm(F, box(0.5, 0.04, 0.3), fsteel, [s * 1.15, 0.72, ze + dir * 1.05]); pm(F, box(0.5, 0.04, 0.3), fsteel, [s * 1.15, 0.38, ze + dir * 1.05]); pm(F, box(0.04, 0.6, 0.04), fsteel, [s * 1.38, 0.62, ze + dir * 1.05]);
      rod([s * 0.45, 0.85, ze - dir * 0.2], [s * 0.38, 0.45, ze - dir * 0.35], 0.03, fdark, F.g); }
  }
  // air reservoirs along the frame sides (between bogie and tank)
  for (const s of [-1, 1]) pm(F, cyl(0.16, 0.16, 1.0, 14), pmat(F, { color: '#55595f', roughness: 0.5, metalness: 0.4 }), [s * 1.12, 0.85, 6.15], [Math.PI / 2, 0, 0]);

  // ================= SHELL: machinery-room body + two cabs (outside skin, ghosted when we look inside) =================
  {
    const cs = new THREE.Shape(); cs.moveTo(-HW, YB); cs.lineTo(HW, YB); cs.lineTo(HW, YT - 0.12); cs.quadraticCurveTo(HW, YT + 0.16, HW - 0.35, YT + 0.22); cs.lineTo(-HW + 0.35, YT + 0.22); cs.quadraticCurveTo(-HW, YT + 0.16, -HW, YT - 0.12); cs.lineTo(-HW, YB);
    pm(S, new THREE.ExtrudeGeometry(cs, { depth: L - 2 * 2.3, bevelEnabled: false, curveSegments: 6 }), blue, [0, 0, 2.3]);
    for (const s of [-1, 1]) {
      const sx = s * (HW + 0.004);
      pm(S, box(0.008, 0.14, L - 1.2), orange, [sx, 1.47, L / 2], null, null, false); pm(S, box(0.008, 0.13, L - 1.2), white, [sx, 1.61, L / 2], null, null, false);
      for (let i = 0; i < 7; i++) { const zc = 3.2 + i * 1.12; pm(S, new THREE.PlaneGeometry(0.9, 0.95), louv, [sx + s * 0.002, 2.75, zc], [0, s * Math.PI / 2, 0], null, false); }   // engine-room louvres
      pm(S, new THREE.PlaneGeometry(3.6, 1.0), louv, [sx + s * 0.002, 2.7, 12.35], [0, s * Math.PI / 2, 0], null, false);      // radiator air intake
      for (const zc of [2.75, 14.1]) { pm(S, box(0.01, 1.7, 0.02), sdark, [sx, 2.4, zc - 0.33], null, null, false); pm(S, box(0.01, 1.7, 0.02), sdark, [sx, 2.4, zc + 0.33], null, null, false); }
      rod([sx + s * 0.06, 1.75, 1.2], [sx + s * 0.06, 3.2, 1.2], 0.016, chrome, S.g); rod([sx + s * 0.06, 1.75, L - 1.2], [sx + s * 0.06, 3.2, L - 1.2], 0.016, chrome, S.g);
    }
    // exhaust stacks above the turbochargers, horns, antenna
    for (const dx of [-0.32, 0.32]) pm(S, cyl(0.12, 0.14, 0.32, 14), pmat(S, { color: '#1d1f22', roughness: 0.7 }), [dx, YT + 0.36, 4.85]);
    for (const dx of [-0.25, 0.25]) pm(S, cyl(0.05, 0.11, 0.42, 14, true), chrome, [dx, YT + 0.42, 2.1], [Math.PI / 2, 0, 0]);
    rod([0.7, YT + 0.2, 3.0], [0.7, YT + 0.7, 3.0], 0.012, sdark, S.g);
    const cab = (front) => {
      const c = new THREE.Group(); S.g.add(c); if (!front) { c.position.z = L; c.rotation.y = Math.PI; }
      const zf = 0.55;
      const bands = [[YB, 1.5, red], [1.5, 1.75, blue], [1.75, 1.98, red], [1.98, 2.48, blue], [2.48, 2.6, white]];
      for (const [y0, y1, m] of bands) pm(S, box(2 * HW, y1 - y0, 1.8), m, [0, (y0 + y1) / 2, zf + 0.9], null, c);
      for (const s of [-1, 1]) pm(S, box(0.008, 1.0, 1.7), blue, [s * (HW + 0.004), 2.0, zf + 0.95], null, c, false);
      pm(S, sideExtrude([[zf + 0.02, 2.6], [zf + 0.38, 3.55], [zf + 0.6, YT + 0.2], [2.35, YT + 0.2], [2.35, 2.6]], 2 * HW, 0.04), silver, [0, 0, 0], null, c);
      for (const s of [-1, 1]) {
        pm(S, box(0.008, 0.9, 1.25), blue, [s * (HW + 0.002), 3.05, 1.65], null, c, false);
        pm(S, new THREE.PlaneGeometry(0.75, 0.6), gl, [s * (HW + 0.012), 3.08, 1.55], [0, s * Math.PI / 2, 0], c, false);
        pm(S, box(0.01, 1.25, 0.03), sdark, [s * (HW + 0.01), 2.15, 2.05], null, c, false);
        rod([s * (HW + 0.05), 1.3, zf + 0.2], [s * (HW + 0.05), 2.4, zf + 0.2], 0.016, chrome, c);
      }
      const ang = Math.atan2(0.36, 0.95), zw = (y) => zf + 0.02 + 0.36 * (y - 2.6) / 0.95 - 0.055, frame = pmat(S, { color: '#16181b', roughness: 0.5 });
      for (const s of [-1, 1]) {
        const p = pm(S, new THREE.PlaneGeometry(1.18, 0.74), gl, [s * 0.68, 3.08, zw(3.08)], null, c, false); p.rotation.set(ang, Math.PI, 0);
        for (const [dx, dy, w, h] of [[0, 0.39, 1.26, 0.05], [0, -0.39, 1.26, 0.05], [-0.61, 0, 0.05, 0.83], [0.61, 0, 0.05, 0.83]]) { const y = 3.08 + dy * Math.cos(ang), f = pm(S, box(w, h, 0.03), frame, [s * 0.68 + dx, y, zw(y) - 0.004], null, c, false); f.rotation.set(ang, 0, 0); }
        rod([s * 0.68 - 0.35, 2.75, zw(2.75) - 0.03], [s * 0.68 + 0.15, 2.98, zw(2.98) - 0.03], 0.012, frame, c);
      }
      { const y = 3.08, f = pm(S, box(0.12, 0.83, 0.04), white, [0, y, zw(y) - 0.006], null, c, false); f.rotation.set(ang, 0, 0); }
      for (const s of [-1, 1]) { pm(S, new THREE.TorusGeometry(0.12, 0.025, 8, 24), chrome, [s * 0.82, 2.24, zf - 0.005], null, c); pm(F, cyl(0.11, 0.11, 0.03, 22), lens, [s * 0.82, 2.24, zf - 0.01], [Math.PI / 2, 0, 0], c, false); }
      // large round headlight centred above the windscreen, in the silver-grey roof cap (as on the D19E photos)
      pm(S, cyl(0.19, 0.19, 0.1, 28), sdark, [0, 3.665, zf + 0.47], [-0.735, 0, 0], c); pm(S, new THREE.TorusGeometry(0.17, 0.022, 8, 28), chrome, [0, 3.685, zf + 0.445], [Math.PI / 2 - 0.735, 0, 0], c);
      pm(F, cyl(0.15, 0.15, 0.02, 28), lens, [0, 3.69, zf + 0.44], [-0.735, 0, 0], c, false);
      if (front && opt.driver !== false) {
        const d = buildPerson({ jacket: '#2e4a7a', pants: '#23262c', glove: '#d9a07c' }); c.add(d.group); S.g.userData.driver = d.group; S.g.userData.cabInt = c;
        d.pose({ pelvis: [0.62, 2.55, 1.55], chest: [0.62, 2.9, 1.5], head: [0.62, 3.15, 1.38], sh: [[0.42, 3.0, 1.5], [0.82, 3.0, 1.5]], hand: [[0.42, 2.75, 1.0], [0.82, 2.75, 1.0]],
          hip: [[0.52, 2.52, 1.5], [0.72, 2.52, 1.5]], foot: [[0.52, 2.0, 0.95], [0.72, 2.0, 0.95]], elbowPole: [[-1, -1, 0.3], [1, -1, 0.3]], kneePole: [0, 1, -0.6] });
        pm(S, box(2.7, 0.06, 1.6), sh('#3a3f47', 0.8), [0, 2.4, 1.5], null, c);
        pm(S, roundedBox(2.4, 0.35, 0.4, 0.04), sh('#4a4f57', 0.7), [0, 2.62, 0.85], null, c);
      }
    };
    cab(true); cab(false);
  }

  // ================= DIESEL ENGINE: V12, 60° vee, bore 170 / stroke 190 mm, ≈ 3,07 × 1,79 × 1,81 m (research §4) =================
  {
    const G = P.engine, eg = pmat(G, { color: '#56625c', roughness: 0.5, metalness: 0.35 }), egd = pmat(G, { color: '#3b443f', roughness: 0.55, metalness: 0.35 }),
      cast = pmat(G, { color: '#6b6f72', roughness: 0.6, metalness: 0.5 }), hot = pmat(G, { color: '#5b4a3e', roughness: 0.5, metalness: 0.6 }), bolt = pmat(G, { color: '#b9bec4', roughness: 0.3, metalness: 0.9 });
    const shield = pmat(G, { color: '#c9c3b6', roughness: 0.45, metalness: 0.7 }), shieldB = pmat(G, { color: '#8e8a82', roughness: 0.5, metalness: 0.7 });
    const zb0 = 5.0, zb1 = E.cz0 + 5 * E.pitch + 0.26;   // block from flywheel housing to the free end
    // crankcase + banks (cross-section extruded along z)
    const sx = [[-0.45, -0.4], [0.45, -0.4], [0.48, 0.0], [0.475, 0.442], [0.145, 0.632], [0, 0.381], [-0.145, 0.632], [-0.475, 0.442], [-0.48, 0.0]];
    const cs = new THREE.Shape(); sx.forEach(([x, y], i) => (i ? cs.lineTo(x, y) : cs.moveTo(x, y))); cs.closePath();
    const blk = pm(G, new THREE.ExtrudeGeometry(cs, { depth: zb1 - zb0, bevelEnabled: false }), eg, [0, yc, zb0]);
    pm(G, roundedBox(0.92, 0.36, zb1 - zb0 - 0.1, 0.05), egd, [0, yc - 0.56, (zb0 + zb1) / 2]);                // oil pan
    for (let j = 0; j < 7; j++) pm(G, box(0.98, 0.05, 0.05), egd, [0, yc - 0.38, E.cz0 - E.pitch / 2 + j * E.pitch]);   // pan flange ribs
    // cylinder heads (one per cylinder), rocker covers, exhaust manifolds, inlet (aftercooler) in the vee
    for (let b = 0; b < 2; b++) {
      const bs = b ? 1 : -1, ax = [bs * Math.sin(E.bank), Math.cos(E.bank)], pp = [ax[1] * bs, -ax[0] * bs];   // pp = outward perpendicular
      const at = (s, q) => [ax[0] * s + pp[0] * q, yc + ax[1] * s + pp[1] * q];
      for (let j = 0; j < 6; j++) {
        const z = E.cz0 + j * E.pitch + (b ? 0.035 : -0.035);
        const h = at(0.715, 0); pm(G, roundedBox(0.4, 0.19, 0.29, 0.02), cast, [h[0], h[1], z], [0, 0, -bs * E.bank]);
        const c = at(0.86, 0); pm(G, roundedBox(0.3, 0.11, 0.27, 0.03), egd, [c[0], c[1], z], [0, 0, -bs * E.bank]);
        for (const dz of [-0.1, 0.1]) { const q = at(0.92, 0.1); pm(G, cyl(0.012, 0.012, 0.03, 6), bolt, [q[0], q[1], z + dz], [0, 0, -bs * E.bank], null, false); }
        const r0 = at(0.74, -0.17), r1 = at(0.7, -0.28); rod([r0[0], r0[1], z], [r1[0], r1[1], z], 0.04, hot, G.g);        // exhaust port → manifold, inboard (centre of the vee)
        const inj = at(0.95, -0.06); pm(G, cyl(0.018, 0.018, 0.12, 8), bolt, [inj[0], inj[1], z + 0.05], [0, 0, -bs * E.bank], null, false);   // injector / fuel line
      }
      // dry exhaust manifold in the vee (CAT 3512: manifolds, turbos, aftercooler all in the centre of the vee) + bright heat shield over it
      const m0 = at(0.7, -0.28), mlen = 5 * E.pitch + 0.36, mz = E.cz0 + 2.5 * E.pitch - 0.03;
      pm(G, cyl(0.065, 0.065, mlen, 14), hot, [m0[0], m0[1], mz], [Math.PI / 2, 0, 0]);
      pm(G, new THREE.CylinderGeometry(0.095, 0.095, mlen - 0.04, 16, 1, true, -Math.PI / 2 - bs * 0.2, Math.PI), shield, [m0[0], m0[1], mz], [Math.PI / 2, 0, 0]).material.side = THREE.DoubleSide;
      for (let j = 0; j < 7; j++) pm(G, new THREE.TorusGeometry(0.096, 0.008, 4, 16, Math.PI), shieldB, [m0[0], m0[1], E.cz0 - E.pitch / 2 + j * E.pitch], [0, 0, -bs * 0.2], null, false);
      // turbocharger (one per bank) at the flywheel end ("rear-mounted"), low on top of the flywheel housing, fed straight from the manifold
      const tz = 4.86, tx = bs * 0.27, ty = yc + 0.86;
      rod([m0[0], m0[1], E.cz0 - 0.2], [tx * 0.8, ty - 0.02, tz - 0.12], 0.065, hot, G.g);
      pm(G, new THREE.TorusGeometry(0.13, 0.07, 10, 20), hot, [tx, ty, tz - 0.1]); pm(G, cyl(0.09, 0.09, 0.18, 14), cast, [tx, ty, tz], [Math.PI / 2, 0, 0]);
      pm(G, new THREE.TorusGeometry(0.13, 0.065, 10, 20), cast, [tx, ty, tz + 0.12]); pm(G, cyl(0.1, 0.1, 0.07, 18), cast, [tx, ty, tz + 0.18], [Math.PI / 2, 0, 0]);
      rod([tx, ty + 0.1, tz - 0.1], [tx, YT - 0.05, tz - 0.02], 0.09, hot, G.g);   // turbine outlet up to the roof stack
      rod([tx, ty + 0.05, tz + 0.2], [bs * 0.12, yc + 0.92, E.cz0 + 0.05], 0.06, cast, G.g);   // compressor → aftercooler (charge air)
    }
    // aftercooler + inlet plenum on top, in the centre of the vee, above the two manifolds
    pm(G, roundedBox(0.46, 0.2, 5 * E.pitch + 0.25, 0.04), cast, [0, yc + 0.93, E.cz0 + 2.5 * E.pitch]);
    for (let j = 0; j < 6; j++) pm(G, box(0.5, 0.025, 0.03), egd, [0, yc + 1.03, E.cz0 + j * E.pitch]);
    // flywheel housing (bell) at the alternator end, free-end gear cover + damper + water pumps
    pm(G, cyl(0.66, 0.6, 0.4, 32), egd, [0, yc, 4.8], [Math.PI / 2, 0, 0]);
    pm(G, roundedBox(1.0, 1.0, 0.18, 0.08), egd, [0, yc + 0.05, zb1 + 0.09]);
    pm(G, cyl(0.3, 0.3, 0.1, 28), cast, [0, yc, zb1 + 0.24], [Math.PI / 2, 0, 0]);
    for (const s of [-1, 1]) { pm(G, cyl(0.13, 0.13, 0.22, 18), eg, [s * 0.36, yc - 0.15, zb1 + 0.25], [Math.PI / 2, 0, 0]); rod([s * 0.36, yc - 0.02, zb1 + 0.3], [s * 0.36, yc + 0.35, zb1 + 0.45], 0.06, eg, G.g); }
    // common skid (base frame) under engine + alternator, alternator mounting pads on it
    for (const sx2 of [-1, 1]) { pm(G, box(0.16, 0.22, 4.6), egd, [sx2 * 0.55, YB + 0.11, 5.55]); pm(G, box(0.2, yc - LOCO.alt.r - YB - 0.12, 0.7), egd, [sx2 * 0.42, YB + 0.22 + (yc - LOCO.alt.r - YB - 0.12) / 2, (LOCO.alt.z0 + LOCO.alt.z1) / 2]); }
    // engine mounts on the deck
    for (const z of [5.1, zb1 - 0.1]) for (const s of [-1, 1]) pm(G, box(0.2, yc - 0.42 - YB, 0.24), egd, [s * 0.55, (YB + yc - 0.42) / 2, z]);
    G.g.userData.block = blk;
  }
  // ---- engine cutaway: cylinder liners (glass), pistons, rods, crankshaft, combustion glow
  {
    const C = P.engCut, liner = pmat(C, { color: '#cfe3f0', roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide });
    const pist = pmat(C, { color: '#c8ccd0', roughness: 0.3, metalness: 0.85 }), ringM = pmat(C, { color: '#555a60', roughness: 0.4, metalness: 0.8 });
    const rodM = pmat(C, { color: '#9aa1a8', roughness: 0.35, metalness: 0.9 }), crankM = pmat(C, { color: '#b3b8bd', roughness: 0.28, metalness: 0.95 }), cw = pmat(C, { color: '#7d838a', roughness: 0.4, metalness: 0.85 });
    liner.userData.fixed = false;
    const crank = new THREE.Group(); crank.position.set(0, yc, 0); C.g.add(crank); anim.crank = crank;
    // main journals + throws (two webs, a pin shared by the left and right rods, counterweights)
    for (let j = 0; j <= 6; j++) pm(C, cyl(0.07, 0.07, 0.12, 18), crankM, [0, 0, E.cz0 - E.pitch / 2 + j * E.pitch], [Math.PI / 2, 0, 0], crank);
    for (let j = 0; j < 6; j++) {
      const z = E.cz0 + j * E.pitch, a = THROW[j], px = E.r * Math.sin(a), py = E.r * Math.cos(a);
      pm(C, cyl(0.06, 0.06, 0.16, 16), crankM, [px, py, z], [Math.PI / 2, 0, 0], crank);
      for (const dz of [-0.1, 0.1]) {
        const wg = new THREE.Group(); wg.rotation.z = -a; wg.position.z = z + dz; crank.add(wg);
        pm(C, roundedBox(0.17, 0.27, 0.05, 0.03), crankM, [0, E.r * 0.45, 0], null, wg);
        pm(C, new THREE.CylinderGeometry(0.2, 0.2, 0.05, 20, 1, false, -0.9, 1.8), cw, [0, -0.02, 0], [Math.PI / 2, 0, 0], wg);
      }
    }
    pm(C, cyl(0.5, 0.5, 0.1, 36), cw, [0, 0, 4.9], [Math.PI / 2, 0, 0], crank);   // flywheel
    for (let b = 0; b < 2; b++) for (let j = 0; j < 6; j++) {
      const bs = b ? 1 : -1, z = E.cz0 + j * E.pitch + (b ? 0.035 : -0.035);
      const lg = new THREE.Group(); lg.position.set(0, yc, z); lg.rotation.z = -bs * E.bank; C.g.add(lg);
      pm(C, cyl(E.bore / 2 + 0.012, E.bore / 2 + 0.012, 0.36, 20, true), liner, [0, 0.44, 0], null, lg, false);
      const fire = pm(C, cyl(E.bore / 2 - 0.004, E.bore / 2 - 0.02, 0.05, 20), pmat(C, { color: '#ff8a2a', emissive: '#ff6a00', emissiveIntensity: 2.5, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }), [0, 0.5, 0], null, lg, false);
      fire.material.userData.fixed = true;
      const pg = new THREE.Group(); lg.add(pg);
      pm(C, cyl(E.bore / 2 - 0.003, E.bore / 2 - 0.003, 0.17, 20), pist, [0, 0.03, 0], null, pg);
      for (const dy of [0, 1]) pm(C, cyl(E.bore / 2 - 0.001, E.bore / 2 - 0.001, 0.008, 20), ringM, [0, 0.08 + dy * 0.025, 0], null, pg, false);
      const rd = pm(C, box(0.045, 1, 0.03), rodM, [0, 0, 0], null, C.g); rd.userData.cs = true;
      anim.pistons.push({ b, j, bs, z, pg, fire, rd, phi: THROW[j], f: FIRE[b][j] * Math.PI / 180 });
    }
  }
  // ================= MAIN ALTERNATOR (traction alternator, AC, coupled to the flywheel), Ø ≈ 1,24 m minh hoạ =================
  {
    const A = P.alt, ac = LOCO.alt, frameM = pmat(A, { color: '#3d4a5c', roughness: 0.45, metalness: 0.45 }), ribM = pmat(A, { color: '#2d3846', roughness: 0.5, metalness: 0.4 });
    const AC2 = P.altCut, cu = pmat(AC2, { color: '#c8743a', roughness: 0.35, metalness: 0.9 }), cuR = pmat(AC2, { color: '#b86a34', roughness: 0.4, metalness: 0.85 }), cuSR = pmat(AC2, { color: '#d9a066', roughness: 0.25, metalness: 0.95 }), core = pmat(AC2, { color: '#5e6670', roughness: 0.4, metalness: 0.8 }), mark = pmat(AC2, { color: '#f2c230', roughness: 0.4, metalness: 0.2 });
    const len = ac.z1 - ac.z0, zc = (ac.z0 + ac.z1) / 2;
    // stator frame: back half always (θ 90°…270° = the −x side), front half in P.alt (hidden when cut)
    pm(A, new THREE.CylinderGeometry(ac.r, ac.r, len, 40, 1, true, Math.PI, Math.PI), frameM, [0, yc, zc], [Math.PI / 2, 0, 0]).material.side = THREE.DoubleSide;
    const front = new THREE.Mesh(new THREE.CylinderGeometry(ac.r, ac.r, len, 40, 1, true, 0, Math.PI), frameM); front.position.set(0, yc, zc); front.rotation.x = Math.PI / 2; A.g.add(front); A.meshes.push(front); front.userData.cs = true; A.g.userData.front = front;
    for (let k = 0; k < 6; k++) { const zr = ac.z0 + 0.1 + k * (len - 0.2) / 5; pm(A, new THREE.TorusGeometry(ac.r + 0.005, 0.025, 6, 40, Math.PI), ribM, [0, yc, zr], [0, 0, Math.PI / 2]); const fr2 = new THREE.Mesh(new THREE.TorusGeometry(ac.r + 0.005, 0.025, 6, 40, Math.PI), ribM); fr2.position.y = zr - zc; fr2.rotation.set(Math.PI / 2, 0, -Math.PI / 2); front.add(fr2); }
    pm(A, new THREE.RingGeometry(0.2, ac.r, 40, 1, Math.PI / 2, Math.PI), frameM, [0, yc, ac.z0], null).material.side = THREE.DoubleSide; A.g.userData.ring = pm(A, new THREE.RingGeometry(0.2, ac.r, 40, 1, -Math.PI / 2, Math.PI), frameM, [0, yc, ac.z0], null); A.g.userData.ring.material.side = THREE.DoubleSide;
    pm(A, cyl(0.3, 0.45, 0.25, 28), ribM, [0, yc, ac.z0 - 0.1], [Math.PI / 2, 0, 0]);              // end bell + bearing
    pm(A, roundedBox(0.34, 0.14, 0.34, 0.03), ribM, [0, yc + ac.r + 0.06, zc + 0.1]);                // output terminals on top
    // flange: alternator frame bolted straight to the engine flywheel housing (common skid, no separate feet)
    pm(A, new THREE.TorusGeometry(ac.r + 0.02, 0.035, 8, 40, Math.PI), ribM, [0, yc, ac.z1 + 0.02], [0, 0, Math.PI / 2]); { const fl = new THREE.Mesh(new THREE.TorusGeometry(ac.r + 0.02, 0.035, 8, 40, Math.PI), ribM); fl.position.y = ac.z1 + 0.02 - zc; fl.rotation.set(Math.PI / 2, 0, -Math.PI / 2); front.add(fl); }
    // stator core (laminations) + winding end turns (copper)
    pm(AC2, new THREE.CylinderGeometry(ac.r - 0.04, ac.r - 0.04, len - 0.3, 40, 1, true, Math.PI, Math.PI), core, [0, yc, zc], [Math.PI / 2, 0, 0]).material.side = THREE.DoubleSide;
    for (let k = 12; k <= 36; k++) { const a = k / 48 * Math.PI * 2; pm(AC2, box(0.03, 0.06, len - 0.32), cu, [Math.cos(a) * (ac.r - 0.08), yc + Math.sin(a) * (ac.r - 0.08), zc], [0, 0, a], null, false); }
    for (const z of [ac.z0 + 0.13, ac.z1 - 0.13]) pm(AC2, new THREE.TorusGeometry(ac.r - 0.09, 0.045, 8, 40, Math.PI), cu, [0, yc, z], [0, 0, Math.PI / 2]);
    // rotor: shaft + 10 salient poles with field coils, slip rings
    const rot = new THREE.Group(); rot.position.set(0, yc, zc); AC2.g.add(rot); anim.rotor = rot;
    pm(AC2, cyl(0.09, 0.09, len + 0.4, 16), core, [0, 0, -0.1], [Math.PI / 2, 0, 0], rot);
    pm(AC2, cyl(0.24, 0.24, len - 0.34, 24), core, [0, 0, 0], [Math.PI / 2, 0, 0], rot);
    for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2, pg = new THREE.Group(); pg.rotation.z = a; rot.add(pg);
      pm(AC2, box(0.2, 0.14, len - 0.36), core, [0, 0.31, 0], null, pg); pm(AC2, box(0.26, 0.04, len - 0.36), core, [0, 0.39, 0], null, pg);
      pm(AC2, roundedBox(0.25, 0.1, len - 0.3, 0.03), cuR, [0, 0.3, 0], null, pg, false);
      if (k === 0) { pm(AC2, box(0.27, 0.045, len - 0.2), mark, [0, 0.415, 0], null, pg, false); pm(AC2, box(0.08, 0.02, 0.5), mark, [0, 0.1, -len / 2 - 0.12], null, pg, false); } }
    for (let k = 0; k < 3; k++) pm(AC2, cyl(0.14, 0.14, 0.04, 20), cuSR, [0, 0, -len / 2 - 0.12 - k * 0.07], [Math.PI / 2, 0, 0], rot);
    anim.coils = cu; anim.markM = mark;
  }
  // ================= RECTIFIER / ELECTRICAL CABINET (behind cab 1) =================
  {
    const Rr = P.rect, rc = LOCO.rect, cab = pmat(Rr, { color: '#3d434b', roughness: 0.55, metalness: 0.3 }), seam = pmat(Rr, { color: '#1c1f24', roughness: 0.7 }), hnd = pmat(Rr, { color: '#c7ccd2', roughness: 0.3, metalness: 0.9 }), warn = pmat(Rr, { color: '#f2c230', roughness: 0.5 }), fin = pmat(Rr, { color: '#c7ccd2', roughness: 0.3, metalness: 0.9 }); anim.finM = fin; const dio = pmat(Rr, { color: '#2c2f35', roughness: 0.5 });
    const zc = (rc.z0 + rc.z1) / 2;
    pm(Rr, box(2.2, 1.95, rc.z1 - rc.z0), cab, [0, YB + 0.98, zc]);
    for (let i = 0; i < 3; i++) for (let k = 0; k < 4; k++) { // diode modules with heat-sink fins on the face toward the alternator
      const x = -0.7 + i * 0.7, y = YB + 0.55 + k * 0.42;
      pm(Rr, box(0.34, 0.2, 0.05), dio, [x, y, rc.z1 + 0.03]);
      for (let f = 0; f < 6; f++) pm(Rr, box(0.015, 0.18, 0.12), fin, [x - 0.15 + f * 0.06, y, rc.z1 + 0.11], null, null, false);
    }
    pm(Rr, box(0.04, 1.9, 0.02), dio, [0.35, YB + 0.98, rc.z0 - 0.01]);
    // cabinet doors with seams, handles and a warning plate on both long sides
    for (const sx of [-1, 1]) { const xf = sx * 1.103, w = (rc.z1 - rc.z0);
      for (const zz of [rc.z0 + 0.02, zc, rc.z1 - 0.02]) pm(Rr, box(0.006, 1.8, 0.02), seam, [xf, YB + 0.98, zz], null, null, false);
      pm(Rr, box(0.006, 0.02, w), seam, [xf, YB + 1.9, zc], null, null, false); pm(Rr, box(0.006, 0.02, w), seam, [xf, YB + 0.07, zc], null, null, false);
      for (const zz of [zc - 0.07, zc + 0.07]) pm(Rr, box(0.03, 0.22, 0.025), hnd, [xf + sx * 0.015, YB + 1.0, zz], null, null, false);
      pm(Rr, box(0.006, 0.12, 0.12), warn, [xf, YB + 1.45, zc - 0.2], null, null, false); }
    anim.rectGlow = dio;
  }
  // ================= COOLING GROUP: radiator cores on both sides under 2 roof fans =================
  {
    const Cg = P.cool, cc = LOCO.cool, fr = pmat(Cg, { color: '#3a3f46', roughness: 0.5, metalness: 0.4 });
    const coreTex = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#7a6a52'; c.fillRect(0, 0, w, h); c.fillStyle = '#4a3f30'; for (let x = 0; x < w; x += 4) c.fillRect(x, 0, 1, h); for (let y = 0; y < h; y += 16) c.fillRect(0, y, w, 2); }, [6, 2]);
    const coreM = pmat(Cg, { color: '#ffffff', map: coreTex, roughness: 0.6, metalness: 0.6 });
    const zl = cc.z1 - cc.z0 - 0.4, zc = (cc.z0 + cc.z1) / 2;
    for (const s of [-1, 1]) { pm(Cg, box(0.12, 1.15, zl), coreM, [s * 1.22, 2.75, zc]); pm(Cg, box(0.14, 0.08, zl + 0.05), fr, [s * 1.22, 3.36, zc]); pm(Cg, box(0.14, 0.08, zl + 0.05), fr, [s * 1.22, 2.15, zc]);
      pm(Cg, cyl(0.07, 0.07, zl, 12), fr, [s * 1.12, 2.08, zc], [Math.PI / 2, 0, 0]); }
    pm(Cg, box(2.3, 0.06, zl), fr, [0, YT + 0.05, zc]);
    // roof section of the cooling compartment (fans sit in the roof): blue roof skin around the fan openings, edge strips along the sides
    { const roofM = pmat(Cg, { color: LIV.blue, roughness: 0.4, metalness: 0.15 }), zA = cc.z0 + 0.2, zB = cc.z1 - 0.2;
      for (const sx of [-1, 1]) pm(Cg, box(0.62, 0.04, zB - zA), roofM, [sx * 1.0, YT + 0.2, (zA + zB) / 2]);
      const f0 = cc.fans[0], f1 = cc.fans[1], rr = 0.64;
      for (const [z0, z1] of [[zA, f0 - rr], [f0 + rr, f1 - rr], [f1 + rr, zB]]) if (z1 - z0 > 0.02) pm(Cg, box(1.4, 0.04, z1 - z0), roofM, [0, YT + 0.2, (z0 + z1) / 2]);
      for (const sx of [-1, 1]) pm(Cg, box(0.04, 0.06, zB - zA), fr, [sx * 0.7, YT + 0.24, (zA + zB) / 2]); }
    for (const z of cc.fans) {
      pm(Cg, cyl(0.62, 0.62, 0.32, 36, true), fr, [0, YT + 0.2, z]).material.side = THREE.DoubleSide;
      pm(Cg, new THREE.TorusGeometry(0.62, 0.03, 6, 36), fr, [0, YT + 0.36, z], [Math.PI / 2, 0, 0]);
      for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI; pm(Cg, box(1.24, 0.02, 0.025), fr, [0, YT + 0.37, z], [0, a, 0], null, false); }   // guard grille
      const fan = new THREE.Group(); fan.position.set(0, YT + 0.22, z); Cg.g.add(fan); anim.fans.push(fan);
      pm(Cg, cyl(0.12, 0.12, 0.1, 16), fr, [0, 0, 0], null, fan);
      for (let k = 0; k < 8; k++) { const bl = new THREE.Group(); bl.rotation.y = k / 8 * Math.PI * 2; fan.add(bl); pm(Cg, box(0.46, 0.015, 0.16), pmat(Cg, { color: '#9aa0a8', roughness: 0.35, metalness: 0.8 }), [0.34, 0, 0], [0.38, 0, 0], bl); }
      pm(Cg, cyl(0.16, 0.18, 0.3, 16), fr, [0, -0.3, 0], null, fan);  // fan motor
    }
    // coolant pipes from the engine free end to the radiator headers
    for (const s of [-1, 1]) { const pts = [[s * 0.36, LOCO.crankY + 0.35, 7.95], [s * 0.6, 1.5, 8.6], [s * 0.9, 1.5, 10.0], [s * 1.12, 2.08, 10.6]].map((p) => new THREE.Vector3(...p)); pm(Cg, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.06, 8), fr, [0, 0, 0]); }
    anim.coreM = coreM;
  }
  // ================= AUXILIARIES (air compressor, auxiliary generator, battery box) — shown dim only =================
  {
    const X = P.aux, am = pmat(X, { color: '#6c737b', roughness: 0.5, metalness: 0.4 });
    pm(X, roundedBox(0.9, 0.8, 1.0, 0.06), am, [-0.55, YB + 0.4, 8.8]); pm(X, cyl(0.28, 0.28, 0.8, 18), am, [0.6, YB + 0.45, 8.7], [Math.PI / 2, 0, 0]);
    pm(X, box(2.2, 1.3, 0.5), am, [0, YB + 0.65, 9.9]);
  }
  // ================= FUEL TANK (≈ 3.500 L) under the frame between the bogies + feed pipe to the engine =================
  {
    const Fu = P.fuel, tc = LOCO.tank, tm = pmat(Fu, { color: '#2b2e33', roughness: 0.6, metalness: 0.35 }), cap = pmat(Fu, { color: '#c9a227', roughness: 0.4, metalness: 0.5 });
    const zc = (tc.z0 + tc.z1) / 2, tl = tc.z1 - tc.z0;
    pm(Fu, roundedBox(2.2, 0.6, tl, 0.1), tm, [0, 0.75, zc]);
    for (const k of [0.25, 0.5, 0.75]) pm(Fu, box(2.24, 0.62, 0.04), tm, [0, 0.75, tc.z0 + k * tl]);   // baffle bands
    for (const s of [-1, 1]) { pm(Fu, cyl(0.07, 0.07, 0.1, 14), cap, [s * 1.12, 0.95, zc - 0.6], [0, 0, Math.PI / 2]); pm(Fu, box(0.02, 0.36, 0.06), pmat(Fu, { color: '#e8e8e0', roughness: 0.3 }), [s * 1.111, 0.75, zc + 0.4]); }
    anim.tankM = tm;
  }
  // ================= SAND BOXES (4, on the bogie ends outside the wheels, minh hoạ) + sand pipes, nozzle ≈ 50 mm above the rail aimed at the wheel–rail nip =================
  {
    const Sd = P.sand, steel = pmat(Sd, { color: '#4b5563', roughness: 0.5, metalness: 0.45 }), sm2 = pmat(Sd, { color: '#c9a46a', roughness: 0.95 }), pipe = pmat(Sd, { color: '#1c1e22', roughness: 0.5, metalness: 0.6 }), capM = pmat(Sd, { color: '#c9a227', roughness: 0.4, metalness: 0.5 });
    const film = pmat(Sd, { color: '#e9c98e', emissive: '#5a4320', roughness: 1, transparent: true, opacity: 0 }); film.userData.fixed = true;
    const a0 = LOCO.axles[0], a5 = LOCO.axles[5];
    anim.sandNoz = [];
    for (const [az, dir] of [[a0, -1], [a5, 1]]) for (const s of [-1, 1]) {
      const zb = az + dir * 0.78, xb = s * 1.1, yb = 0.74, w = 0.3, h = 0.42, d = 0.42;
      // box with the outboard wall cut away (cutaway so the sand inside shows), hopper bottom, lid + filler cap
      pm(Sd, box(0.02, h, d), steel, [xb - s * w / 2, yb, zb]); pm(Sd, box(w, h, 0.02), steel, [xb, yb, zb - d / 2]); pm(Sd, box(w, h, 0.02), steel, [xb, yb, zb + d / 2]);
      pm(Sd, box(w + 0.03, 0.03, d + 0.03), steel, [xb, yb + h / 2, zb]); pm(Sd, cyl(0.05, 0.05, 0.05, 14), capM, [xb, yb + h / 2 + 0.04, zb]);
      pm(Sd, new THREE.CylinderGeometry(0.2, 0.05, 0.14, 4, 1, true, Math.PI / 4), steel, [xb, yb - h / 2 - 0.07, zb]).material.side = THREE.DoubleSide;
      pm(Sd, box(w - 0.03, h * 0.62, d - 0.03), sm2, [xb, yb - h * 0.17, zb], null, null, false);
      pm(Sd, box(0.012, h * 0.95, 0.025), steel, [xb + s * w / 2, yb, zb - d / 2 + 0.01]); pm(Sd, box(0.012, h * 0.95, 0.025), steel, [xb + s * w / 2, yb, zb + d / 2 - 0.01]);
      // pipe: hopper outlet → down and in → nozzle just ahead of the wheel, ≈ 50 mm above the rail head
      const zn = az + dir * 0.36, nz = [s * 0.535, 0.055, zn];
      const pts = [[xb, yb - h / 2 - 0.14, zb], [xb, 0.36, zb - dir * 0.05], [s * 0.7, 0.2, az + dir * 0.48], [s * 0.56, 0.1, az + dir * 0.4], nz].map((p) => new THREE.Vector3(...p));
      pm(Sd, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 30, 0.022, 8), pipe, [0, 0, 0]);
      const nzl = pm(Sd, cyl(0.03, 0.022, 0.07, 12), pipe, [0, 0, 0]); between(nzl, [s * 0.55, 0.085, az + dir * 0.39], nz);
      // sand film on the rail head ahead of the wheel (shown while sanding)
      pm(Sd, box(0.06, 0.004, 0.42), film, [s * 0.53, 0.003, az + dir * 0.22], null, null, false);
      anim.sandNoz.push({ nz, az, dir, s });
    }
    anim.sandM = steel; anim.sandFilm = film;
  }
  // ================= BOGIES: Co'Co', 3 axles 1,65 m apart, wheels Ø 1.000 mm, outside axle boxes + coil springs =================
  {
    const B = P.bogie, frameM = pmat(B, { color: '#24262a', roughness: 0.6, metalness: 0.35 }), yel = pmat(B, { color: '#e0b62a', roughness: 0.5 }), springM = pmat(B, { color: '#3a3d42', roughness: 0.45, metalness: 0.6 });
    const wheelM = pmat(B, { color: '#4a4c50', roughness: 0.45, metalness: 0.85 }), treadM = pmat(B, { color: '#c9ccd0', roughness: 0.25, metalness: 1 }), axM = pmat(B, { color: '#2a2c30', roughness: 0.5, metalness: 0.6 }), shoeM = pmat(B, { color: '#3a2a20', roughness: 0.8 });
    const WG = discWheelGeo(R), coil = (() => { const pts = []; for (let i = 0; i <= 60; i++) { const a = i / 60 * Math.PI * 2 * 5; pts.push(new THREE.Vector3(Math.cos(a) * 0.075, i / 60 * 0.26 - 0.13, Math.sin(a) * 0.075)); } return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.016, 5); })();
    const T = P.tm, motM = pmat(T, { color: '#30343a', roughness: 0.55, metalness: 0.4 }), motL = pmat(T, { color: '#454a52', roughness: 0.5, metalness: 0.5 }), gearM = pmat(T, { color: '#b9bec4', roughness: 0.3, metalness: 0.95 });
    const pinM = pmat(T, { color: '#d8dde2', roughness: 0.3, metalness: 0.9 });
    const GC = P.gearcase, gcM = pmat(GC, { color: '#2a2d32', roughness: 0.6, metalness: 0.3 });
    const g = LOCO.gear, MO = LOCO.motor, rpB = g.cd * g.N / (g.N + g.n), rpP = g.cd * g.n / (g.N + g.n), GX = 0.36, GW = 0.07;
    anim.near = []; anim.motorMats = []; anim.pinM = pinM;
    const near = (o) => { anim.near.push(o); return o; };
    // pear-shaped gear case outline (convex hull of the two gear circles + margin) in the (z, y) plane
    const caseShape = (dz, dy) => {
      const P2 = []; for (let k = 0; k < 64; k++) { const a = k / 64 * Math.PI * 2; P2.push([Math.cos(a) * (rpB + 0.05), Math.sin(a) * (rpB + 0.05)], [dz + Math.cos(a) * (rpP + 0.06), dy + Math.sin(a) * (rpP + 0.06)]); }
      P2.sort((p, q) => p[0] - q[0] || p[1] - q[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
      const lo = [], up = []; for (const p of P2) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
      for (const p of P2.slice().reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
      const H = lo.slice(0, -1).concat(up.slice(0, -1)), sh = new THREE.Shape(); H.forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y))); sh.closePath();
      const ge = new THREE.ExtrudeGeometry(sh, { depth: GW + 0.07, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 2 }); ge.rotateY(-Math.PI / 2); return ge;
    };
    LOCO.axles.forEach((az, i) => {
      const bz = LOCO.bogies[i < 3 ? 0 : 1], dzM = LOCO.motorOff[i], gam = Math.atan2(g.dy, dzM);
      const ws = new THREE.Group(); ws.position.set(0, R, az); B.g.add(ws); anim.wheels.push(ws);
      for (const s of [-1, 1]) { const w = pm(B, WG, wheelM, [s * 0.53, 0, 0], null, ws); w.scale.x = s; const t = pm(B, cyl(R + 0.001, R + 0.001, 0.06, 40, true), treadM, [s * 0.53 + s * 0.03, 0, 0], [0, 0, Math.PI / 2], ws, false); if (s > 0) { near(w); near(t); } }
      pm(B, cyl(0.085, 0.085, 1.62, 14), axM, [0, 0, 0], [0, 0, Math.PI / 2], ws);
      // bull gear on the axle (spins with the wheelset); tooth 0 points at the motor so the pinion meshes
      pm(T, gearGeo(g.N, rpB, GW, gam), gearM, [GX, 0, 0], null, ws);
      pm(T, cyl(0.12, 0.12, 0.1, 18), gearM, [GX, 0, 0], [0, 0, Math.PI / 2], ws);
      // traction motor (Ø ≈ 0,72 m, frame ≈ 0,74 m long, minh hoạ): nose-suspended — suspension bearings on the axle, nose on the bogie transom
      const mc = [0, R + g.dy, az + dzM], mg = new THREE.Group(); mg.position.set(...mc); T.g.add(mg);
      const mm = pmat(T, { color: '#30343a', roughness: 0.55, metalness: 0.4 }); anim.motorMats.push(mm);
      const xm = GX - 0.06 - MO.len / 2;
      pm(T, cyl(MO.r, MO.r, MO.len, 32), mm, [xm, 0, 0], [0, 0, Math.PI / 2], mg);
      for (let k = 0; k < 10; k++) pm(T, box(MO.len + 0.02, 0.035, 0.05), motL, [xm, Math.cos(k / 10 * Math.PI * 2) * MO.r, Math.sin(k / 10 * Math.PI * 2) * MO.r], [k / 10 * Math.PI * 2, 0, 0], mg, false);
      pm(T, cyl(MO.r - 0.06, MO.r - 0.02, 0.08, 28), motL, [xm - MO.len / 2 - 0.04, 0, 0], [0, 0, Math.PI / 2], mg);           // commutator end bell
      pm(T, cyl(0.16, 0.16, 0.06, 20), motL, [GX - 0.05, 0, 0], [0, 0, Math.PI / 2], mg);                                       // pinion-end bearing cap
      pm(T, roundedBox(0.22, 0.16, 0.22, 0.03), motL, [xm - 0.15, MO.r, 0], null, mg);                                        // terminal box (cables)
      for (const x of [xm - 0.22, xm + 0.22]) { pm(T, box(0.12, 0.2, Math.abs(dzM) - 0.1), motM, [x, -g.dy / 2, -dzM / 2], null, mg); pm(T, cyl(0.13, 0.13, 0.12, 18), motL, [x, -g.dy, -dzM], [0, 0, Math.PI / 2], mg); }   // axle-suspension bearings
      pm(T, roundedBox(0.3, 0.12, 0.26, 0.03), motM, [xm, 0.12, Math.sign(dzM) * (MO.r + 0.1)], null, mg);                  // nose lug (rests on the transom)
      const pin = new THREE.Group(); pin.position.set(GX, 0, 0); mg.add(pin);
      pm(T, gearGeo(g.n, rpP, GW + 0.01, gam + Math.PI + Math.PI / g.n), pinM, [0, 0, 0], null, pin);
      pm(T, cyl(0.05, 0.05, 0.08, 12), pinM, [-0.06, 0, 0], [0, 0, Math.PI / 2], pin);
      anim.pinions.push(pin);
      // gear case: pear shape wrapping bull gear + pinion
      pm(GC, caseShape(dzM, g.dy), gcM, [GX + (GW + 0.07) / 2, R, az]);
      // brake shoes on each wheel (tread brakes)
      for (const s of [-1, 1]) for (const sd of [-1, 1]) { const o = pm(B, box(0.08, 0.3, 0.1), shoeM, [s * 0.56, R, az + sd * (R + 0.06)]); if (s > 0) near(o); }
    });
    const sfPts = (() => { const AX = LOCO.AX, half = AX + 0.95, top = [], bot = [], N = 120;
      const hump = (z) => { let h = 0; for (const a of [-AX, 0, AX]) h = Math.max(h, Math.exp(-(((z - a) / 0.32) ** 2))); return h; };
      for (let k = 0; k <= N; k++) { const z = -half + 2 * half * k / N, e = Math.min(1, (half - Math.abs(z)) / 0.35), h = hump(z);
        top.push([z, R + 0.42 + 0.14 * h + 0.06 * (1 - e)]); bot.push([z, R + 0.42 - (0.08 + 0.16 * (1 - h)) * e - 0.0 * h + (h > 0.5 ? 0.0 : 0)]); }
      for (const p of bot) { const h = hump(p[0]); p[1] = Math.max(R + 0.2, p[1]); if (h > 0.6) p[1] = R + 0.33; }
      return top.concat(bot.reverse()); })();
    const SFG = sideExtrude(sfPts, 0.14, 0.015);
    for (const bz of LOCO.bogies) {
      for (const s of [-1, 1]) {
        const xs = s * 0.84, Lb = 2 * LOCO.AX + 1.9, nb = (o) => (s > 0 ? near(o) : o);
        nb(pm(B, SFG, frameM, [xs, 0, bz]));
        for (const dz of [-LOCO.AX, 0, LOCO.AX]) {
          nb(pm(B, roundedBox(0.22, 0.26, 0.32, 0.03), frameM, [s * 0.8, R, bz + dz])); nb(pm(B, cyl(0.07, 0.07, 0.02, 12), yel, [s * 0.92, R, bz + dz], [0, 0, Math.PI / 2]));
          for (const d2 of [-0.22, 0.22]) nb(pm(B, coil, springM, [s * 0.8, R + 0.27, bz + dz + d2]));
          nb(pm(B, cyl(0.05, 0.05, 0.35, 10), springM, [s * 0.98, R + 0.2, bz + dz + 0.4], [0.5, 0, 0]));   // damper
        }
        nb(pm(B, cyl(0.1, 0.1, 0.35, 12), frameM, [s * 0.98, R + 0.38, bz - 0.85], [Math.PI / 2, 0, 0]));   // brake cylinders
      }
      for (const dz of [-LOCO.AX - 0.85, LOCO.AX + 0.85]) pm(B, box(1.82, 0.22, 0.18), frameM, [0, R + 0.42, bz + dz]);   // end transoms
      { const nz = LOCO.gear.cd + LOCO.motor.r + 0.1 - LOCO.AX; for (const dz of [nz, nz + LOCO.AX]) pm(B, box(1.82, 0.14, 0.14), frameM, [0, R + 0.3, bz + (bz > 8 ? -dz : dz)]); }   // middle transoms (motor noses rest on them)
      pm(B, box(1.7, 0.2, 0.55), frameM, [0, R + 0.62, bz]);                                                          // bolster / pivot
    }
  }
  // ================= CABLES: alternator → rectifier cabinet → down through the floor → each of the 6 traction motors =================
  {
    const Cb = P.cables, sheath = pmat(Cb, { color: '#1b1d21', roughness: 0.7 });
    const flowTex = canvasTex(64, 8, (c, w, h) => { c.clearRect(0, 0, w, h); const gr = c.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, 'rgba(120,230,255,0)'); gr.addColorStop(0.55, 'rgba(160,240,255,1)'); gr.addColorStop(0.7, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(120,230,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); }, [1, 1], true);
    const tube = (Cb, pts, r, kind) => {
      const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'centripetal', 0.2), len = curve.getLength();
      pm(Cb, new THREE.TubeGeometry(curve, Math.max(16, Math.round(len * 10)), r, 8), pmat(Cb, { color: kind === 'fuel' ? '#6d7278' : '#1b1d21', roughness: 0.6, metalness: kind === 'fuel' ? 0.7 : 0 }), [0, 0, 0]);
      const tx = flowTex.clone(); tx.needsUpdate = true; tx.repeat.set(len / 0.35, 1); tx.wrapS = tx.wrapT = THREE.RepeatWrapping;
      const m = new THREE.MeshBasicMaterial({ map: tx, color: kind === 'fuel' ? '#ffd23a' : '#6fe3ff', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false });
      const o = new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(16, Math.round(len * 10)), r * 1.6, 8), m); Cb.g.add(o);
      anim.flows.push({ m, tx, len, kind, part: Cb });
    };
    const ac = LOCO.alt, zt = (ac.z0 + ac.z1) / 2 + 0.1, ytb = yc + ac.r + 0.2;
    for (const dx of [-0.12, 0, 0.12]) tube(Cb, [[dx, ytb, zt], [dx, ytb + 0.25, zt - 0.3], [dx * 1.5, YB + 2.15, LOCO.rect.z1 - 0.25], [dx * 1.5, YB + 1.95, LOCO.rect.z1 - 0.3]], 0.03, 'ac');
    LOCO.axles.forEach((az, i) => {
      const mz = az + LOCO.motorOff[i], x0 = 0.95 + (i % 3) * 0.06;
      tube(Cb, [[0.9, YB + 0.2, LOCO.rect.z0 + 0.3], [x0, 1.02, LOCO.rect.z0 + 0.3], [x0, 1.0, mz + 0.3], [0.5, 0.98, mz], [-0.22, R + LOCO.gear.dy + LOCO.motor.r + 0.08, mz]], 0.028, 'dc');
    });
    // fuel feed: tank top → up through the floor → fuel transfer pump at the engine free end
    tube(P.fuel, [[0.55, 1.06, 8.3], [0.62, 1.3, 8.1], [0.62, 1.45, 7.85], [0.45, LOCO.crankY - 0.25, 7.62]], 0.03, 'fuel');
  }
  // sand particles (Points), placed by the page
  return { group: root, P, anim };
}

// =====================================================================================================================
//  COUNTRYSIDE along a single metre-gauge line (track along world X): grass, rice-field strips, trees, bushes, km posts,
//  low hills on the horizon. Deterministic (seeded PRNG).
// =====================================================================================================================
export function buildWorld(x0 = -300, x1 = 1500) {
  const g = new THREE.Group(), rnd = prng(77), len = x1 - x0, xc = (x0 + x1) / 2;
  const grassTex = canvasTex(256, 256, (c, w, h) => { const r = prng(5); c.fillStyle = '#6f8f45'; c.fillRect(0, 0, w, h); for (let i = 0; i < 3000; i++) { const k = r(); c.fillStyle = k < 0.5 ? 'rgba(80,110,50,0.5)' : 'rgba(140,160,80,0.35)'; c.fillRect(r() * w, r() * h, 2 + r() * 4, 1 + r() * 2); } }, [len / 12, 600 / 12]);
  mesh(new THREE.PlaneGeometry(len, 600), M({ color: '#ffffff', map: grassTex, roughness: 0.95 }), [xc, -0.13, 0], [-Math.PI / 2, 0, 0], g, false).receiveShadow = true;
  // rice-field strips (flat, slightly brighter green / water) beyond the embankment on both sides
  const rice = [M({ color: '#8fb04f', roughness: 0.9 }), M({ color: '#7ea64a', roughness: 0.9 }), M({ color: '#9ab8a8', roughness: 0.25, metalness: 0.2 })];
  for (let x = x0; x < x1; x += 30 + rnd() * 30) for (const s of [-1, 1]) { const w = 25 + rnd() * 25, d = 20 + rnd() * 30, z = s * (14 + rnd() * 8 + d / 2); mesh(new THREE.PlaneGeometry(w - 1.5, d), rice[Math.floor(rnd() * 3)], [x + w / 2, -0.12, z], [-Math.PI / 2, 0, 0], g, false).receiveShadow = true; }
  // trees and bushes
  const trunkM = M({ color: '#5b4636', roughness: 0.9 }), leafM = M({ color: '#4f7f3a', roughness: 0.85, flatShading: true }), leafM2 = M({ color: '#3f6d31', roughness: 0.85, flatShading: true });
  const tree = (x, z, k = 1) => { const t = new THREE.Group(); t.position.set(x, -0.12, z); g.add(t);
    mesh(cyl(0.12 * k, 0.17 * k, 3.2 * k, 7), trunkM, [0, 1.6 * k, 0], null, t);
    mesh(new THREE.IcosahedronGeometry(1.7 * k, 1), leafM, [0, 3.8 * k, 0], null, t); mesh(new THREE.IcosahedronGeometry(1.2 * k, 1), leafM2, [0.8 * k, 4.6 * k, 0.3 * k], null, t); };
  const palm = (x, z, k = 1) => { const t = new THREE.Group(); t.position.set(x, -0.12, z); g.add(t); mesh(cyl(0.12 * k, 0.16 * k, 7 * k, 7), trunkM, [0, 3.5 * k, 0], [0.05, 0, 0.04], t);
    for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, l = mesh(box(0.5 * k, 0.04, 2.6 * k), leafM, [Math.sin(a) * 1.1 * k, 6.9 * k, Math.cos(a) * 1.1 * k], null, t); l.rotation.set(0.5, a, 0, 'YXZ'); } };
  for (let x = x0; x < x1; x += 6 + rnd() * 12) { const s = rnd() < 0.5 ? -1 : 1, r = rnd(); if (r < 0.45) mesh(new THREE.IcosahedronGeometry(0.8, 1), leafM2, [x, 0.25, s * (5.2 + rnd() * 3)], null, g).scale.set(1.5, 0.7, 1.1); else if (r < 0.7) tree(x, s * (8 + rnd() * 6 + (s > 0 ? 10 : 0)), 0.8 + rnd() * 0.5); else if (r < 0.82) palm(x, s * (9 + rnd() * 8 + (s > 0 ? 10 : 0)), 0.9 + rnd() * 0.3); }
  // houses far off (small, low detail)
  const wallM = [M({ color: '#e8dcc0', roughness: 0.8 }), M({ color: '#d9c9a2', roughness: 0.8 }), M({ color: '#f0ece2', roughness: 0.8 })], roofM = M({ color: '#a4472d', roughness: 0.7 });
  for (let x = x0; x < x1; x += 40 + rnd() * 70) { const s = rnd() < 0.5 ? -1 : 1, z = s * (55 + rnd() * 60), w = 6 + rnd() * 4; const h = new THREE.Group(); h.position.set(x, -0.12, z); h.rotation.y = rnd() * 0.4; g.add(h);
    mesh(box(w, 3.2, 6), wallM[Math.floor(rnd() * 3)], [0, 1.6, 0], null, h); const r = mesh(new THREE.CylinderGeometry(0.01, 4.4, 1.8, 4, 1), roofM, [0, 4.1, 0], [0, Math.PI / 4, 0], h); r.scale.set(w / 6, 1, 1); }
  // km posts + telegraph poles along the line
  const postM = M({ color: '#f2f2ee', roughness: 0.6 }), poleM = M({ color: '#b5b2aa', roughness: 0.8 });
  for (let x = Math.ceil(x0 / 100) * 100; x < x1; x += 100) { mesh(box(0.2, 0.9, 0.12), postM, [x, 0.33, -2.6], null, g); }
  for (let x = Math.ceil(x0 / 50) * 50; x < x1; x += 50) { mesh(cyl(0.1, 0.15, 7.5, 8), poleM, [x, 3.6, -4.4], null, g); mesh(box(0.08, 0.08, 1.2), poleM, [x, 7.0, -4.4], null, g); }
  // low hills on the horizon (no fog wall)
  const hillM = M({ color: '#6c8a74', roughness: 1, flatShading: true });
  for (let i = 0; i < 26; i++) { const x = x0 + rnd() * len, s = rnd() < 0.5 ? -1 : 1, r = 60 + rnd() * 90; const hm = mesh(new THREE.SphereGeometry(r, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), hillM, [x, -0.5, s * (330 + rnd() * 150)], null, g, false); hm.scale.y = 0.18 + rnd() * 0.2; }
  return { group: g };
}
