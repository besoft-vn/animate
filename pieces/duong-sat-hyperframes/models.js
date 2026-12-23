// 3D models for "Băng qua đường sắt" — Three.js primitives only, metres, deterministic (seeded PRNG for textures).
// Person, motorbike, materials and helpers are reused from pieces/diem-mu-xe-tai-hyperframes/models.js (the channel's first 3D video).
// Local frames: forward = −z, right = +x, up = +y.
//   buildLoco()/buildCoach(): origin = front coupler face on the rail-top level, centred on the track; the body extends to +z (rotate to run).
//   buildBike(): origin = ground between the wheels. buildPerson(): skeleton posed in its parent's frame (pose() each frame).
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
// tyre with tread (lathe profile, canvas tread texture)
const treadTex = canvasTex(64, 512, (g, w, h) => {
  g.fillStyle = '#2b2d31'; g.fillRect(0, 0, w, h); g.fillStyle = '#121315';
  for (let y = 0; y < h; y += 16) { g.fillRect(6, y, 14, 9); g.fillRect(44, y + 8, 14, 9); g.fillRect(24, y + 3, 16, 3); }
  g.fillRect(29, 0, 6, h);
}, [1, 1]);
MAT.tyre = M({ color: '#ffffff', map: treadTex, roughness: 0.92, metalness: 0 });
MAT.tyreSide = M({ color: '#26282c', roughness: 0.9 });

// ---------------------------------------------------------------- truck wheels
// lathe profile of a 12R22.5 tyre: r 0.29 (bead) … 0.535 (tread), width 0.30. Axis along x after rotation.
function tyreGeo(R = 0.535, rIn = 0.29, W = 0.3, n = 32) {
  const pts = [], hw = W / 2;
  const prof = [[rIn, -hw * 0.82], [rIn + 0.03, -hw * 0.95], [R - 0.09, -hw], [R - 0.03, -hw * 0.93], [R, -hw * 0.7], [R + 0.004, 0], [R, hw * 0.7], [R - 0.03, hw * 0.93], [R - 0.09, hw], [rIn + 0.03, hw * 0.95], [rIn, hw * 0.82]];
  for (const [r, y] of prof) pts.push(new THREE.Vector2(r, y));
  const g = new THREE.LatheGeometry(pts, n); g.rotateZ(Math.PI / 2); return g;
}
const TYRE_G = tyreGeo(), RIM_DISC = (() => {
  const pts = [[0.0, 0.0], [0.17, 0.0], [0.2, 0.05], [0.285, 0.06], [0.295, 0.075], [0.295, -0.11], [0.285, -0.12]].map(([r, y]) => new THREE.Vector2(r, y));
  const g = new THREE.LatheGeometry(pts, 28); g.rotateZ(Math.PI / 2); return g;
})();
const HUB_G = cyl(0.12, 0.13, 0.12, 20), NUT_G = cyl(0.018, 0.018, 0.04, 6), HOLE_G = cyl(0.035, 0.035, 0.02, 10);
// one wheel (tyre + steel rim with hand holes + hub with 10 nuts); side = +1 if the outer face points to +x
function wheel(side = 1, dual = false) {
  const g = new THREE.Group();
  const t = new THREE.Mesh(TYRE_G, [MAT.tyre]); t.castShadow = t.receiveShadow = true; g.add(t);
  const sideWall = mesh(cyl(0.5, 0.5, 0.28, 32, true), MAT.tyreSide, [0, 0, 0], [0, 0, Math.PI / 2], g); sideWall.scale.set(1, 1, 1); sideWall.visible = false;
  const rim = mesh(RIM_DISC, MAT.rimSteel, [0, 0, 0], [0, 0, 0], g); rim.scale.x = side * (dual ? -1 : 1) * -1;
  const face = side * 0.065;
  mesh(HUB_G, MAT.rimDark, [face, 0, 0], [0, 0, Math.PI / 2], g);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; mesh(NUT_G, MAT.chrome, [face + side * 0.07, Math.cos(a) * 0.1, Math.sin(a) * 0.1], [0, 0, Math.PI / 2], g, false); }
  for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * Math.PI * 2; mesh(HOLE_G, MAT.black, [face - side * 0.005, Math.cos(a) * 0.215, Math.sin(a) * 0.215], [0, 0, Math.PI / 2], g, false); }
  return g;
}
// axle with single (steer) or dual wheels; returns {group, spin: [groups to rotate], steer: [pivot groups]}
function axle(z, track, dual, parent, steer = false) {
  const g = new THREE.Group(); g.position.set(0, 0.535, z); parent.add(g);
  const spin = [], piv = [];
  mesh(cyl(0.07, 0.07, track - 0.3, 12), MAT.chassis, [0, 0, 0], [0, 0, Math.PI / 2], g);
  if (!steer) mesh(new THREE.SphereGeometry(0.2, 14, 10), MAT.chassis, [0, 0, 0], null, g).scale.set(1.1, 0.9, 1.0);   // diff housing
  for (const s of [-1, 1]) {
    const p = new THREE.Group(); p.position.x = s * track / 2; g.add(p); piv.push(p);
    if (dual) { for (const k of [0, 1]) { const w = wheel(s, k === 0); w.position.x = s * (k ? 0.17 : -0.17); p.add(w); spin.push(w); } }
    else { const w = wheel(s); p.add(w); spin.push(w); }
  }
  return { g, spin, piv };
}

// ---------------------------------------------------------------- PERSON (rider / driver)
// Skeleton points given in the parent frame each frame via pose(); limbs are capsules solved by 2-bone IK.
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
export function buildBike(o = {}) {
  const body = M({ color: o.body || '#b8bfc8', roughness: 0.28, metalness: 0.55 }), trim = paint('#1c1e22', 0.5), grey = paint('#9aa1a9', 0.45);
  const root = new THREE.Group();               // world placement
  const g = new THREE.Group(); root.add(g);     // lean / bob
  const WB = 1.23, zf = -WB / 2, zr = WB / 2, R = 0.3;
  // wheels: tyre torus + rim + cast spokes + hub + brake disc
  const mkWheel = (front) => {
    const w = new THREE.Group();
    mesh(new THREE.TorusGeometry(0.245, 0.055, 12, 30), MAT.black, [0, 0, 0], [0, Math.PI / 2, 0], w).scale.set(1, 1, 1.0);
    mesh(new THREE.TorusGeometry(0.2, 0.013, 6, 30), MAT.alu, [0, 0, 0], [0, Math.PI / 2, 0], w);
    mesh(cyl(0.2, 0.2, 0.045, 30, true), MAT.alu, [0, 0, 0], [0, 0, Math.PI / 2], w);
    mesh(cyl(0.05, 0.05, 0.12, 14), MAT.alu, [0, 0, 0], [0, 0, Math.PI / 2], w);
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; const s = mesh(box(0.016, 0.16, 0.024), trim, [0, Math.cos(a) * 0.12, Math.sin(a) * 0.12], [a, 0, 0], w); }
    if (front) mesh(cyl(0.11, 0.11, 0.008, 24), MAT.steel, [-0.06, 0, 0], [0, 0, Math.PI / 2], w);
    else mesh(cyl(0.09, 0.09, 0.05, 20), grey, [-0.04, 0, 0], [0, 0, Math.PI / 2], w);   // drum
    return w;
  };
  const fw = mkWheel(true), rw = mkWheel(false); fw.position.set(0, R, zf); rw.position.set(0, R, zr); g.add(fw, rw);
  // steering: fork + front mudguard + headlight cowl + handlebar + mirrors (a group rotated about the steering axis)
  const steer = new THREE.Group(); steer.position.set(0, 0.95, -0.43); steer.rotation.x = 0; g.add(steer);
  const rake = 26 * DEG;
  const forkTop = [0, 0.0, 0], forkBot = [0, R - 0.95, zf + 0.43];
  for (const s of [-1, 1]) { rod([s * 0.075, 0.02, 0.0], [s * 0.075, forkBot[1] + 0.12, forkBot[2] + 0.06], 0.022, MAT.chrome, steer); rod([s * 0.075, forkBot[1] + 0.12, forkBot[2] + 0.06], [s * 0.075, forkBot[1], forkBot[2]], 0.027, grey, steer); }
  const fg = mesh(cyl(0.34, 0.34, 0.12, 20, true, 0), body, [0, R - 0.95, zf + 0.43], [0, 0, Math.PI / 2], steer);
  fg.geometry = new THREE.CylinderGeometry(0.33, 0.33, 0.12, 20, 1, true, -0.2, 1.9); fg.material = body; fg.material.side = THREE.DoubleSide;
  // headlight cowl (front fairing on the handlebar): rounded shape + lens + speedo
  mesh(roundedBox(0.3, 0.17, 0.22, 0.06), body, [0, 0.1, -0.03], [-0.25, 0, 0], steer);
  mesh(new THREE.SphereGeometry(0.08, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), MAT.lens, [0, 0.1, -0.15], [-Math.PI / 2 - 0.25, 0, 0], steer).scale.set(1.3, 1, 0.7);
  mesh(cyl(0.05, 0.05, 0.02, 16), MAT.glassDark, [0, 0.19, 0.04], [-0.6, 0, 0], steer);
  mesh(cyl(0.017, 0.017, 0.7, 10), MAT.chrome, [0, 0.12, 0.05], [0, 0, Math.PI / 2], steer);
  for (const s of [-1, 1]) {
    mesh(cyl(0.022, 0.022, 0.12, 10), trim, [s * 0.3, 0.12, 0.05], [0, 0, Math.PI / 2], steer);
    rod([s * 0.21, 0.13, 0.05], [s * 0.26, 0.13, -0.05], 0.007, grey, steer);    // brake lever
    rod([s * 0.2, 0.13, 0.04], [s * 0.27, 0.34, 0.04], 0.008, MAT.chrome, steer); // mirror stalk
    const mh = mesh(cyl(0.045, 0.045, 0.02, 18), trim, [s * 0.285, 0.38, 0.045], [Math.PI / 2, 0, 0], steer); mh.scale.set(1.3, 1, 0.9);
    const mg = mesh(cyl(0.04, 0.04, 0.004, 18), MAT.mirror, [s * 0.285, 0.38, 0.06], [Math.PI / 2, 0, 0], steer); mg.scale.set(1.3, 1, 0.9);
    mesh(box(0.05, 0.03, 0.04), MAT.amber, [s * 0.13, 0.06, -0.13], null, steer);   // front indicators
  }
  // leg shield / front body (underbone), underbone frame cover, footboard
  mesh(sideExtrude([[-0.52, 0.93], [-0.38, 0.95], [-0.3, 0.62], [-0.18, 0.4], [0.02, 0.36], [0.05, 0.46], [-0.12, 0.52], [-0.3, 0.86], [-0.42, 0.98]], 0.34, 0.03), body, [0, 0, 0], null, g);
  mesh(sideExtrude([[-0.5, 0.9], [-0.44, 0.92], [-0.36, 0.6], [-0.22, 0.42], [-0.26, 0.4], [-0.42, 0.62]], 0.4, 0.02), trim, [0, 0, 0], null, g);
  // engine: crankcase + cylinder with fins + magneto cover
  mesh(roundedBox(0.24, 0.24, 0.34, 0.05), grey, [0, 0.33, 0.03], null, g);
  const cylG = new THREE.Group(); cylG.position.set(0, 0.36, -0.17); cylG.rotation.x = 1.25; g.add(cylG);
  for (let i = 0; i < 5; i++) mesh(box(0.17, 0.012, 0.15), grey, [0, -0.02 + i * 0.03, 0], null, cylG);
  mesh(box(0.11, 0.15, 0.1), MAT.steel, [0, 0.04, 0], null, cylG);
  mesh(cyl(0.1, 0.1, 0.04, 20), MAT.alu, [-0.13, 0.33, 0.06], [0, 0, Math.PI / 2], g);
  // exhaust: header pipe under the engine to a muffler on the right, heat shield, chrome tip
  const ex = new THREE.CatmullRomCurve3([[0.03, 0.3, -0.24], [0.06, 0.16, -0.2], [0.12, 0.13, 0.0], [0.16, 0.2, 0.22]].map((p) => new THREE.Vector3(...p)));
  mesh(new THREE.TubeGeometry(ex, 16, 0.022, 8), MAT.steel, [0, 0, 0], null, g);
  rod([0.17, 0.21, 0.18], [0.18, 0.34, 0.74], 0.055, MAT.black, g, 16);
  const hs = rod([0.2, 0.23, 0.28], [0.21, 0.33, 0.62], 0.062, MAT.chrome, g, 16); hs.scale.x = 0.6;
  rod([0.18, 0.34, 0.74], [0.185, 0.357, 0.8], 0.032, MAT.chrome, g, 12);
  // swingarm, rear shocks, chain case
  for (const s of [-1, 1]) { rod([s * 0.1, 0.32, 0.12], [s * 0.1, R, zr], 0.022, trim, g); rod([s * 0.115, R + 0.03, zr - 0.04], [s * 0.115, 0.76, zr - 0.2], 0.026, MAT.chrome, g); rod([s * 0.115, 0.52, zr - 0.1], [s * 0.115, 0.7, zr - 0.18], 0.034, MAT.red, g); }
  mesh(roundedBox(0.04, 0.1, 0.6, 0.02), trim, [-0.13, 0.3, 0.34], [0.03, 0, 0], g);
  // rear body: side covers + seat base + rear cowl, seat, tail light, rear mudguard, plate
  mesh(sideExtrude([[-0.12, 0.5], [-0.05, 0.8], [0.84, 0.86], [0.9, 0.74], [0.6, 0.62], [0.3, 0.5]], 0.3, 0.03), body, [0, 0, 0], null, g);
  mesh(sideExtrude([[-0.05, 0.5], [0.05, 0.66], [0.3, 0.62], [0.25, 0.48]], 0.33, 0.02), trim, [0, 0, 0], null, g);
  const seat = mesh(new THREE.CapsuleGeometry(0.12, 0.5, 4, 12), paint('#151618', 0.6), [0, 0.86, 0.34], [Math.PI / 2, 0, 0], g); seat.scale.set(1.15, 1, 0.45);
  mesh(roundedBox(0.2, 0.06, 0.06, 0.02), MAT.red, [0, 0.77, 0.9], [0.4, 0, 0], g);
  for (const s of [-1, 1]) mesh(box(0.05, 0.03, 0.04), MAT.amber, [s * 0.13, 0.74, 0.92], null, g);
  mesh(cyl(0.33, 0.33, 0.1, 16, true), trim, [0, R, zr], [0, 0, Math.PI / 2], g).geometry = new THREE.CylinderGeometry(0.33, 0.33, 0.1, 16, 1, true, 3.6, 1.6);
  mesh(box(0.18, 0.12, 0.01), M({ color: '#eceff2', roughness: 0.5 }), [0, 0.6, 0.98], [0.2, 0, 0], g);
  // footrests (rider), passenger pegs, gear pedal
  mesh(cyl(0.016, 0.016, 0.5, 8), MAT.chrome, [0, 0.3, -0.02], [0, 0, Math.PI / 2], g);
  for (const s of [-1, 1]) mesh(cyl(0.022, 0.022, 0.08, 8), MAT.black, [s * 0.22, 0.3, -0.02], [0, 0, Math.PI / 2], g);
  mesh(cyl(0.012, 0.012, 0.36, 6), MAT.chrome, [0, 0.36, 0.42], [0, 0, Math.PI / 2], g);
  // rider
  const P = buildPerson({ jacket: o.jacket || '#ff7a1a', helmet: o.helmet || '#ff9d2e', pants: o.pants || '#2a3550' }); g.add(P.group); P.group.visible = !o.noRider;
  // side-stand (left, behind the footrest): folded up while riding, swung down when parked
  const stand = rod([-0.14, 0.3, 0.12], [-0.34, 0.02, 0.2], 0.018, MAT.black, g); stand.visible = false;
  const st = { foot: 0 };
  function update(r, t) {
    // r: {x,z,a,y,v,foot,dist,headYaw}
    root.position.set(r.x, r.y || 0, r.z); root.rotation.y = r.a;
    const roll = -(r.dist || 0) / R; fw.rotation.x = roll; rw.rotation.x = roll;
    const f = r.foot || 0;
    g.rotation.z = -0.07 * f + (r.roll || 0);         // leans onto the left foot when stopped / onto the side-stand when parked
    stand.visible = !!r.stand;
    const lean = 0.06 * f;
    const pel = [0, 0.95, 0.19], chest = [0, 1.25 - 0.02 * f, 0.07];
    const sh = [[-0.19, 1.31, 0.06], [0.19, 1.31, 0.06]], hand = [[-0.3, 1.07, -0.38], [0.3, 1.07, -0.38]];
    const hip = [[-0.1, 0.92, 0.17], [0.1, 0.92, 0.17]];
    const footL = [lerp(-0.22, -0.37, f), lerp(0.33, 0.06 + lean, f), lerp(-0.02, -0.1, f)], footR = [0.22, 0.33, -0.02];
    P.pose({ pelvis: pel, chest, head: [0, 1.5, 0.02], sh, hand, hip, foot: [footL, footR], elbowPole: [[-1, -1.2, 0.4], [1, -1.2, 0.4]], kneePole: [0, 0.5, -1], headYaw: r.headYaw || 0, headPitch: r.headPitch || 0 });
  }
  return { group: root, body: g, person: P.group, update, mats: [body, ...P.mats] };
}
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
  for (let i = 0; i < N; i++) { const x = x0 + 0.3 + i * 0.6; if (Math.abs(x) < 4.3) continue; o.position.set(x, -0.05, 0); o.updateMatrix(); sl.setMatrixAt(k++, o.matrix); }
  sl.count = k; sl.receiveShadow = true; sl.castShadow = false; g.add(sl);
  // rails: flat-bottom profile ≈ 43 kg/m (foot 114 mm, height 140 mm, head 70 mm [E]) extruded along X; polished running band on top
  const rp = new THREE.Shape(), P = [[-0.057, 0], [0.057, 0], [0.057, 0.012], [0.012, 0.03], [0.008, 0.095], [0.035, 0.105], [0.035, 0.14], [-0.035, 0.14], [-0.035, 0.105], [-0.008, 0.095], [-0.012, 0.03], [-0.057, 0.012]];
  P.forEach(([a, b], i) => (i ? rp.lineTo(a, b) : rp.moveTo(a, b)));
  const rg = new THREE.ExtrudeGeometry(rp, { depth: len, bevelEnabled: false }), railM = M({ color: '#6e5f53', roughness: 0.55, metalness: 0.55 });
  const headM = M({ color: '#d4d8dc', roughness: 0.22, metalness: 1.0 });
  for (const s of [-1, 1]) {
    mesh(rg, railM, [x0, 0.05, s * 0.53], [0, Math.PI / 2, 0], g);
    mesh(new THREE.BoxGeometry(len, 0.004, 0.05), headM, [0, RY + 0.001, s * 0.53], null, g, false);
  }
  // fastenings: clip + pad each side of each rail on every sleeper within ±150 m; fishplates at rail joints every 12,5 m [E]
  const clipG = new THREE.BoxGeometry(0.1, 0.04, 0.05), clipM = M({ color: '#2b2d31', roughness: 0.6, metalness: 0.5 });
  const NC = Math.floor(300 / 0.6) * 4, clips = new THREE.InstancedMesh(clipG, clipM, NC); k = 0;
  for (let x = -150 + 0.3; x < 150 && k < NC - 4; x += 0.6) { if (Math.abs(x) < 4.3) continue; for (const zc of [-0.53, 0.53]) for (const d of [-0.075, 0.075]) { o.position.set(x, 0.065, zc + d); o.updateMatrix(); clips.setMatrixAt(k++, o.matrix); } }
  clips.count = k; g.add(clips);
  const fishG = new THREE.BoxGeometry(0.6, 0.08, 0.025), fish = new THREE.InstancedMesh(fishG, clipM, 4 * Math.ceil(len / 12.5)); k = 0;
  for (let x = x0; x < -x0; x += 12.5) for (const zc of [-0.53, 0.53]) for (const d of [-0.025, 0.025]) { o.position.set(x, 0.11, zc + d); o.updateMatrix(); fish.setMatrixAt(k++, o.matrix); }
  fish.count = k; g.add(fish);
  return { group: g };
}

// red–white barrier arm texture (diagonal stripes, research §2: red/white reflective, tilted 45–50°)
const armTex = canvasTex(256, 32, (c, w, h) => {
  c.fillStyle = '#f4f4f2'; c.fillRect(0, 0, w, h); c.fillStyle = '#d0201c';
  for (let x = -64; x < w + 64; x += 64) { c.beginPath(); c.moveTo(x, h); c.lineTo(x + 32, h); c.lineTo(x + 64, 0); c.lineTo(x + 32, 0); c.closePath(); c.fill(); }
}, [1, 1]);

// automatic half barrier: housing on the right road edge, arm along local −x (3,9 m), pivot at 1,1 m; setUp(0..1) lifts it (85°)
export function buildBarrier() {
  const g = new THREE.Group(), houseM = paint('#d8d5cc', 0.5), dark = paint('#2c2f35', 0.6);
  mesh(roundedBox(0.7, 0.12, 0.6, 0.03), CONC, [0, RY + 0.06, 0], null, g);              // concrete footing
  mesh(roundedBox(0.46, 1.0, 0.4, 0.05), houseM, [0.05, RY + 0.62, 0], null, g);         // drive housing (motor + gearbox)
  mesh(roundedBox(0.5, 0.06, 0.44, 0.02), dark, [0.05, RY + 1.15, 0], null, g);
  mesh(box(0.005, 0.7, 0.3), dark, [-0.18, RY + 0.62, 0], null, g);                     // door seam
  mesh(cyl(0.09, 0.09, 0.5, 18), MAT.steel, [-0.05, RY + 1.1, 0], [Math.PI / 2, 0, 0], g); // pivot shaft
  const piv = new THREE.Group(); piv.position.set(-0.05, RY + 1.1, 0); g.add(piv);
  const armM = M({ color: '#ffffff', map: armTex, roughness: 0.35, emissive: '#3a0a08', emissiveIntensity: 0.1 });
  armM.map = armTex.clone(); armM.map.needsUpdate = true; armM.map.repeat.set(3.9 / 0.6, 1);
  const arm = mesh(new THREE.BoxGeometry(3.9, 0.11, 0.09), armM, [-1.95 - 0.1, 0, 0.12], null, piv);
  mesh(box(0.7, 0.16, 0.16), dark, [0.35, 0, 0.12], null, piv);                            // counterweight
  mesh(box(0.3, 0.2, 0.04), MAT.steel, [-0.05, 0, 0.06], null, piv);                       // arm clamp
  // three flashing lamps on the arm: tip lamp 0,15 m from the end, then every ≈ 1,3 m (≥ 1,0 m)
  const lampOn = M({ color: '#ff2a1a', roughness: 0.3, emissive: '#ff2010', emissiveIntensity: 0 }), lamps = [];
  for (const d of [0.15, 1.45, 2.75]) {
    const lx = -0.1 - 3.9 + d, L = new THREE.Group(); L.position.set(lx, 0.11, 0.12); piv.add(L);
    mesh(cyl(0.06, 0.06, 0.09, 14), dark, [0, 0.0, 0], [Math.PI / 2, 0, 0], L);
    mesh(cyl(0.05, 0.05, 0.01, 14), lampOn, [0, 0, 0.05], [Math.PI / 2, 0, 0], L, false);
    mesh(cyl(0.05, 0.05, 0.01, 14), paint('#e9d68a', 0.3), [0, 0, -0.05], [Math.PI / 2, 0, 0], L, false);
    lamps.push(L);
  }
  return { group: g, setUp: (u) => { piv.rotation.z = -u * 85 * DEG; }, lampOn, arm };
}

// flashing-light signal: pole, black backboard with two red lamps side by side (alternate), bell on top, yellow fault lamp
export function buildSignal() {
  const g = new THREE.Group(), pole = paint('#9aa0a6', 0.45), dark = paint('#16181b', 0.55);
  mesh(roundedBox(0.6, 0.15, 0.6, 0.03), CONC, [0, RY + 0.07, 0], null, g);
  mesh(cyl(0.075, 0.09, 3.55, 14), pole, [0, RY + 1.85, 0], null, g);
  mesh(roundedBox(0.22, 0.32, 0.14, 0.03), paint('#c9ccd0', 0.5), [0, RY + 1.2, 0.1], null, g);   // terminal box
  const bb = new THREE.Group(); bb.position.set(0, RY + 2.85, 0.1); g.add(bb);
  mesh(roundedBox(1.15, 0.52, 0.05, 0.05), dark, [0, 0, 0], null, bb);
  mesh(roundedBox(1.17, 0.54, 0.03, 0.05), paint('#f2f2f2', 0.5), [0, 0, -0.03], null, bb);       // white edge seen from behind
  const red = [0, 1].map(() => M({ color: '#5a0d0a', roughness: 0.25, emissive: '#ff1a0a', emissiveIntensity: 0 }));
  for (const [i, s] of [[0, -1], [1, 1]]) {
    const L = new THREE.Group(); L.position.set(s * 0.32, 0, 0.03); bb.add(L);
    mesh(cyl(0.17, 0.17, 0.16, 24), dark, [0, 0, 0.06], [Math.PI / 2, 0, 0], L);
    mesh(new THREE.SphereGeometry(0.135, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), red[i], [0, 0, 0.14], [Math.PI / 2, 0, 0], L).scale.set(1, 0.35, 1);
    const hood = mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.28, 20, 1, true, -Math.PI / 2, Math.PI), dark, [0, 0.02, 0.24], [Math.PI / 2, 0, 0], L); hood.material = dark; dark.side = THREE.DoubleSide;
    hood.rotation.set(Math.PI / 2, 0, Math.PI); 
  }
  // bell (gong) on a bracket above the lamps
  mesh(box(0.06, 0.25, 0.06), pole, [0, RY + 3.25, 0.05], null, g);
  mesh(new THREE.SphereGeometry(0.16, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), paint('#7b2a20', 0.35), [0, RY + 3.44, 0.06], null, g);
  mesh(cyl(0.16, 0.16, 0.02, 20), paint('#5a1c15', 0.4), [0, RY + 3.44, 0.06], null, g);
  // yellow fault lamp under the board (off in normal operation)
  mesh(cyl(0.1, 0.1, 0.12, 18), dark, [0, RY + 2.38, 0.14], [Math.PI / 2, 0, 0], g);
  mesh(cyl(0.075, 0.075, 0.01, 18), paint('#6e5a12', 0.3), [0, RY + 2.38, 0.2], [Math.PI / 2, 0, 0], g);
  return { group: g, red };
}

// warning sign 210 "Giao nhau với đường sắt có rào chắn" (yellow triangle, red rim, black gate pictogram), side 0,7 m
function sign210() {
  const g = new THREE.Group();
  const tex = canvasTex(256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const tri = (m) => { c.beginPath(); c.moveTo(w / 2, 14 + m); c.lineTo(w - 10 - m * 1.1, h - 30 - m * 0.55); c.lineTo(10 + m * 1.1, h - 30 - m * 0.55); c.closePath(); };
    c.fillStyle = '#d21f1b'; tri(0); c.fill(); c.fillStyle = '#f7c925'; tri(22); c.fill();
    c.fillStyle = '#111'; c.fillRect(70, 150, 116, 12); c.fillRect(70, 176, 116, 12);
    for (let x = 74; x < 186; x += 22) c.fillRect(x, 132, 10, 66);
  }, [1, 1]);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.8), M({ map: tex, transparent: true, roughness: 0.5, side: THREE.DoubleSide })); m.position.set(0, RY + 2.3, 0.04); g.add(m);
  mesh(cyl(0.035, 0.035, 2.3, 10), paint('#9aa0a6', 0.45), [0, RY + 1.15, 0], null, g);
  return g;
}

// road + crossing panels + markings + world dressing
export function buildCrossingWorld(X) {
  const g = new THREE.Group(), rnd = prng(31), env = [];
  // ground (grass / dry soil)
  const grassT = canvasTex(512, 512, (c, w, h) => {
    c.fillStyle = '#6f7d47'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) { const k = rnd(); c.fillStyle = k < 0.5 ? `rgba(70,${90 + Math.floor(rnd() * 40)},40,0.6)` : k < 0.8 ? `rgba(${120 + Math.floor(rnd() * 30)},${110 + Math.floor(rnd() * 30)},70,0.5)` : 'rgba(110,96,70,0.45)'; c.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 3, 2 + rnd() * 3); }
  }, [90, 90]);
  const grassM = M({ color: '#ffffff', map: grassT, roughness: 0.97 }); env.push(grassM);
  mesh(new THREE.PlaneGeometry(2400, 2400), grassM, [0, -0.12, 0], [-Math.PI / 2, 0, 0], g, false).receiveShadow = true;
  // asphalt road slab (top = rail top), 7 m wide + 1 m gravel shoulders; left out over the crossing panels (|z| < 2,6)
  const asph = canvasTex(512, 512, (c, w, h) => {
    c.fillStyle = '#4b4d51'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) { const k = 50 + Math.floor(rnd() * 55); c.fillStyle = `rgba(${k},${k},${k + 3},0.55)`; c.fillRect(rnd() * w, rnd() * h, 1.6, 1.6); }
    for (let i = 0; i < 30; i++) { c.fillStyle = 'rgba(30,30,32,0.10)'; c.beginPath(); c.ellipse(rnd() * w, rnd() * h, 20 + 60 * rnd(), 8 + 30 * rnd(), rnd() * 3, 0, 7); c.fill(); }
  }, [1, 1]);
  const asM = M({ color: '#ffffff', map: asph, roughness: 0.95 }), shM = M({ color: '#ffffff', map: gravelTex(9, '#8c8577', [1, 1]), roughness: 0.97 });
  env.push(shM);
  const roadPiece = (z0, z1) => {
    const L = z1 - z0, zc = (z0 + z1) / 2;
    const r = mesh(new THREE.BoxGeometry(7.0, 0.31, L), asM, [0, RY - 0.155, zc], null, g, false); r.receiveShadow = true;
    const uvA = r.geometry.attributes.uv, pA = r.geometry.attributes.position; for (let i = 0; i < pA.count; i++) uvA.setXY(i, pA.getX(i) / 8, pA.getZ(i) / 8 + zc / 8);
    for (const s of [-1, 1]) { const sh = mesh(new THREE.BoxGeometry(1.4, 0.27, L), shM, [s * 4.2, RY - 0.165, zc], null, g, false); sh.receiveShadow = true; const u2 = sh.geometry.attributes.uv; for (let i = 0; i < u2.count; i++) u2.setXY(i, u2.getX(i) * 0.4, u2.getY(i) * L / 3); }
  };
  roadPiece(2.6, 320); roadPiece(-320, -2.6);
  // crossing surface: concrete panels 2 m wide across the road and shoulders, between the rails and 2 m outside each rail (TT 25/2018 Art. 10)
  const panelT = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#a8a59d'; c.fillRect(0, 0, w, h); for (let i = 0; i < 1500; i++) { const k = 130 + Math.floor(rnd() * 50); c.fillStyle = `rgba(${k},${k - 2},${k - 6},0.5)`; c.fillRect(rnd() * w, rnd() * h, 2, 2); } c.fillStyle = 'rgba(40,40,40,0.55)'; c.fillRect(0, 0, w, 3); c.fillRect(0, 0, 3, h); }, [1, 1]);
  const panM = M({ color: '#ffffff', map: panelT, roughness: 0.9 });
  for (let x = -4.8; x < 4.8; x += 2.4) for (const [z0, z1] of [[-0.46, 0.46], [0.62, 2.6], [-2.6, -0.62]]) {
    const p = mesh(new THREE.BoxGeometry(2.38, 0.24, z1 - z0), panM, [x + 1.2, RY - 0.12, (z0 + z1) / 2], null, g, false); p.receiveShadow = true;
  }
  // markings: edge lines, centre line (solid yellow near the crossing, dashed white farther), stop lines 3 m before each arm
  const mark = M({ color: '#ecebe4', roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2 }), yel = M({ color: '#e8b923', roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2 });
  const rects = [], yr = [];
  for (const s of [-1, 1]) {
    rects.push([s * 3.35, s * 161, 0.15, 316]);
    yr.push([0, s * (2.6 + 40) , 0.15, 77]);
    for (let d = 80; d < 320; d += 9) rects.push([0, s * (d + 1.5), 0.15, 3]);
  }
  rects.push([1.75, X.stopZ + 0.2, 3.5, 0.4], [-1.75, -X.stopZ - 0.2, 3.5, 0.4]);
  const inst = (list, m) => { const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), m, list.length), o = new THREE.Object3D();
    list.forEach(([x, z, w, d], i) => { o.position.set(x, RY + 0.004, z); o.rotation.set(-Math.PI / 2, 0, 0); o.scale.set(w, d, 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.receiveShadow = true; g.add(im); };
  inst(rects, mark); inst(yr, yel);
  // signs 210 on both approaches, ≈ 55 m before the crossing, right-hand side
  const s1 = sign210(); s1.position.set(4.6, 0, 55); g.add(s1);
  const s2 = sign210(); s2.position.set(-4.6, 0, -55); s2.rotation.y = Math.PI; g.add(s2);
  // equipment cabinet of the automatic crossing (next to the south-east barrier)
  const cab = new THREE.Group(); cab.position.set(6.3, 0, 5.2); g.add(cab);
  mesh(roundedBox(1.0, 0.12, 0.8, 0.03), CONC, [0, RY + 0.06, 0], null, cab);
  mesh(roundedBox(0.85, 1.55, 0.6, 0.03), paint('#c7cbc4', 0.5), [0, RY + 0.9, 0], null, cab);
  mesh(box(0.006, 1.35, 0.01), paint('#555', 0.6), [0, RY + 0.9, 0.305], null, cab);
  mesh(box(0.05, 0.12, 0.03), MAT.chrome, [0.08, RY + 1.0, 0.31], null, cab);
  // buildings: Vietnamese tube houses facing the road, set back ≥ 15 m from the track; scattered houses along the track
  const facade = canvasTex(256, 512, (c, w, h) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
    for (let f = 0; f < 4; f++) { const y = h - (f + 1) * 120; c.fillStyle = 'rgba(30,40,55,0.85)'; c.fillRect(40, y + 22, 176, 70); c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(46, y + 26, 80, 30); c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(20, y + 92, 216, 10); c.fillStyle = 'rgba(0,0,0,0.12)'; for (let x = 24; x < 232; x += 14) c.fillRect(x, y + 74, 4, 20); }
    c.fillStyle = 'rgba(40,40,40,0.8)'; c.fillRect(20, h - 110, 216, 110); c.fillStyle = 'rgba(200,200,200,0.35)'; for (let x = 26; x < 232; x += 8) c.fillRect(x, h - 106, 3, 102);
  }, [1, 1]);
  const pal = ['#e9d8a6', '#cfe3d4', '#f1c6a8', '#d8d2e8', '#f4e2c4', '#bcd6e6', '#e6b8a2', '#f0eee6'];
  const bMats = pal.map((c) => { const m = M({ color: c, map: facade, roughness: 0.85 }); env.push(m); return m; });
  const roofM = M({ color: '#8a5a44', roughness: 0.9 }); env.push(roofM);
  const bGeo = new THREE.BoxGeometry(1, 1, 1);
  const house = (cx, cz, w, d, h, i, rotY = 0) => { const b = new THREE.Mesh(bGeo, [bMats[i % 8], bMats[(i + 3) % 8], roofM, roofM, bMats[(i + 5) % 8], bMats[(i + 1) % 8]]); b.position.set(cx, h / 2 - 0.12, cz); b.scale.set(w, h, d); b.rotation.y = rotY; b.receiveShadow = true; g.add(b); return b; };
  for (const s of [-1, 1]) {
    let z = 16; let i = s > 0 ? 0 : 4;
    while (z < 220) { const w = 4 + Math.floor(rnd() * 3), h = 6 + Math.floor(rnd() * 4) * 3.3; for (const side of [-1, 1]) house(side * (5.6 + 6), s * (z + w / 2), 12, w, h + (side > 0 ? 0 : 3.3 * Math.floor(rnd() * 2)), i++, 0); z += w + (rnd() < 0.2 ? 4 : 0); }
  }
  for (let x = -760; x < 760; x += 18 + rnd() * 40) { if (Math.abs(x) < 24) continue; const side = rnd() < 0.5 ? -1 : 1, d = 16 + rnd() * 30; house(x, side * (d + 5), 6 + rnd() * 5, 10, 4 + Math.floor(rnd() * 3) * 3.3, Math.floor(rnd() * 8)); }
  // trees, bushes along the track, concrete power poles with sagging wires along the east road edge
  const trunkM = M({ color: '#5b4636', roughness: 0.9 }), leafM = M({ color: '#4f7f3a', roughness: 0.85, flatShading: true }), leafM2 = M({ color: '#3f6d31', roughness: 0.85, flatShading: true });
  env.push(leafM, leafM2);
  const tree = (x, z, k = 1) => { const t = new THREE.Group(); t.position.set(x, -0.12, z); g.add(t);
    mesh(cyl(0.12 * k, 0.17 * k, 3.2 * k, 8), trunkM, [0, 1.6 * k, 0], null, t);
    mesh(new THREE.IcosahedronGeometry(1.7 * k, 1), leafM, [0, 3.8 * k, 0], null, t); mesh(new THREE.IcosahedronGeometry(1.2 * k, 1), leafM2, [0.8 * k, 4.6 * k, 0.3 * k], null, t); mesh(new THREE.IcosahedronGeometry(1.1 * k, 1), leafM, [-0.7 * k, 4.4 * k, -0.4 * k], null, t); };
  const bush = (x, z, k) => mesh(new THREE.IcosahedronGeometry(0.8 * k, 1), leafM2, [x, -0.12 + 0.45 * k, z], null, g).scale.set(1.4, 0.7, 1);
  for (let x = -700; x < 700; x += 7 + rnd() * 16) { if (Math.abs(x) < 14) continue; const side = rnd() < 0.5 ? -1 : 1; bush(x, side * (4.6 + rnd() * 3), 0.7 + rnd() * 0.7); if (rnd() < 0.35) { const zz = 9 + rnd() * 6; tree(x + 3, side * (side > 0 && x < 0 ? zz + 9 : zz), 0.8 + rnd() * 0.5); } }
  for (const s of [-1, 1]) for (let z = 18; z < 200; z += 15) tree(s * 5.3, s * (z + 6), 0.8 + 0.25 * rnd());
  const poleM = paint('#b5b2aa', 0.8), wireM = M({ color: '#1b1b1b', roughness: 0.8 }), polePts = [];
  for (let z = -200; z <= 200; z += 32) { if (Math.abs(z) < 12) continue; polePts.push(z); const p = new THREE.Group(); p.position.set(5.0, -0.12, z + 4); g.add(p);
    mesh(cyl(0.11, 0.17, 8.6, 10), poleM, [0, 4.3, 0], null, p); mesh(box(1.5, 0.1, 0.1), poleM, [-0.3, 8.0, 0], null, p); for (const dx of [-0.95, -0.35, 0.3]) mesh(cyl(0.035, 0.05, 0.12, 8), paint('#e9eef2', 0.3), [dx, 8.11, 0], null, p); }
  for (let i = 0; i + 1 < polePts.length; i++) { const z0 = polePts[i] + 4, z1 = polePts[i + 1] + 4; if (z1 - z0 > 40) continue; for (const dx of [-0.95, -0.35, 0.3]) { const pts = []; for (let k2 = 0; k2 <= 12; k2++) { const u = k2 / 12; pts.push(new THREE.Vector3(5.0 + dx, 8.0 - 0.12 + 0.17 - 0.6 * 4 * u * (1 - u), lerp(z0, z1, u))); } mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, 0.012, 4), wireM, [0, 0, 0], null, g, false); } }
  return { group: g, env };
}

// =====================================================================================================================
//  ROLLING STOCK (research §3). Generic Vietnamese metre-gauge diesel locomotive in the shape of a D19E (Co'Co', 16,89 × 2,9 × 3,9 m,
//  cabs at both ends) in the familiar blue / red / white scheme — no number, no name, no logo; coaches ≈ 20,3 m, blue with a cream
//  window band and a red line. Local frame: front coupler face at z = 0, body to +z, rail top y = 0, track centre x = 0.
// =====================================================================================================================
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
function louvreTex() {
  return canvasTex(64, 128, (c, w, h) => { c.fillStyle = '#16365f'; c.fillRect(0, 0, w, h); for (let y = 2; y < h; y += 8) { c.fillStyle = '#0b1d35'; c.fillRect(2, y, w - 4, 4); c.fillStyle = '#3c6297'; c.fillRect(2, y + 4, w - 4, 1); } }, [1, 1]);
}
const LOUV = louvreTex();
const glassCab = M({ color: '#0d151f', roughness: 0.12, metalness: 0.15, envMapIntensity: 0.45, side: THREE.DoubleSide });
const headLens = M({ color: '#fff7e0', roughness: 0.1, emissive: '#fff0c8', emissiveIntensity: 2.2 });

export function buildLoco() {
  const g = new THREE.Group(), L = 16.89, HW = 1.45, YB = 1.25, YT = 3.55;
  const blue = paint(LIV.blue, 0.35), red = paint(LIV.red, 0.35), white = paint(LIV.white, 0.3), orange = paint(LIV.orange, 0.35), dark = paint(LIV.grey, 0.55);
  // underframe deck + fuel tank + air reservoirs
  mesh(box(2.8, 0.2, L - 0.8), dark, [0, 1.15, L / 2], null, g);
  mesh(roundedBox(2.2, 0.62, 2.9, 0.12), dark, [0, 0.76, 8.45], null, g);
  for (const s of [-1, 1]) mesh(cyl(0.16, 0.16, 2.2, 14), paint('#55595f', 0.5), [s * 1.0, 0.86, 8.45], [Math.PI / 2, 0, 0], g);
  // machinery-room body (between the cabs): cross-section with a cambered roof, extruded along z
  const cs = new THREE.Shape(); cs.moveTo(-HW, YB); cs.lineTo(HW, YB); cs.lineTo(HW, YT - 0.12); cs.quadraticCurveTo(HW, YT + 0.16, HW - 0.35, YT + 0.22); cs.lineTo(-HW + 0.35, YT + 0.22); cs.quadraticCurveTo(-HW, YT + 0.16, -HW, YT - 0.12); cs.lineTo(-HW, YB);
  const body = mesh(new THREE.ExtrudeGeometry(cs, { depth: L - 2 * 2.3, bevelEnabled: false, curveSegments: 6 }), blue, [0, 0, 2.3], null, g);
  // side detail: livery stripes, louvre panels, doors, handrails
  for (const s of [-1, 1]) {
    const sx = s * (HW + 0.004);
    mesh(box(0.008, 0.14, L - 1.2), orange, [sx, 1.47, L / 2], null, g, false);
    mesh(box(0.008, 0.13, L - 1.2), white, [sx, 1.61, L / 2], null, g, false);
    for (let i = 0; i < 6; i++) { const zc = 3.4 + i * 1.75; const lv = mesh(new THREE.PlaneGeometry(1.2, 0.95), M({ map: LOUV, roughness: 0.6 }), [sx + s * 0.002, 2.75, zc], [0, s * Math.PI / 2, 0], g, false); }
    for (const zc of [2.9, 14.0]) { mesh(box(0.01, 1.7, 0.02), dark, [sx, 2.4, zc - 0.35], null, g, false); mesh(box(0.01, 1.7, 0.02), dark, [sx, 2.4, zc + 0.35], null, g, false); }
    rod([sx + s * 0.06, 1.75, 1.2], [sx + s * 0.06, 3.2, 1.2], 0.016, MAT.chrome, g); rod([sx + s * 0.06, 1.75, L - 1.2], [sx + s * 0.06, 3.2, L - 1.2], 0.016, MAT.chrome, g);
  }
  // roof: radiator fan grilles, exhaust stacks, horns (on the front cab roof), antenna
  for (const zc of [12.2, 13.5]) { mesh(cyl(0.55, 0.55, 0.06, 28), paint('#2a2d32', 0.6), [0, YT + 0.25, zc], null, g); for (let k = 0; k < 6; k++) mesh(box(1.1, 0.02, 0.03), paint('#585d64', 0.5), [0, YT + 0.29, zc - 0.45 + k * 0.18], null, g, false); }
  for (const zc of [8.6, 9.3]) mesh(cyl(0.12, 0.14, 0.3, 14), paint('#1d1f22', 0.7), [0.3, YT + 0.35, zc], null, g);
  for (const dx of [-0.25, 0.25]) { const h = mesh(cyl(0.05, 0.11, 0.42, 14, true), MAT.chrome, [dx, YT + 0.42, 2.1], [Math.PI / 2, 0, 0], g); }
  rod([0.7, YT + 0.2, 3.0], [0.7, YT + 0.7, 3.0], 0.012, MAT.black, g);
  // two cabs (front at z = 0, rear at z = L): nose with the livery bands, raked windscreens, headlights, buffer beam, coupler, pilot
  const cab = (front) => {
    const c = new THREE.Group(); g.add(c); if (!front) { c.position.z = L; c.rotation.y = Math.PI; }
    const zf = 0.55;
    // lower nose: stacked bands (red / blue / red / blue headlight band / white)
    const bands = [[YB, 1.5, red], [1.5, 1.75, blue], [1.75, 1.98, red], [1.98, 2.48, blue], [2.48, 2.6, white]];
    for (const [y0, y1, m] of bands) mesh(box(2 * HW, y1 - y0, 1.8), m, [0, (y0 + y1) / 2, zf + 0.9], null, c);
    for (const s of [-1, 1]) mesh(box(0.008, 1.0, 1.7), blue, [s * (HW + 0.004), 2.0, zf + 0.95], null, c, false);
    // upper cab: side profile with the raked windscreen, white front, blue sides
    const up = mesh(sideExtrude([[zf + 0.02, 2.6], [zf + 0.38, 3.55], [zf + 0.6, YT + 0.2], [2.35, YT + 0.2], [2.35, 2.6]], 2 * HW, 0.04), white, [0, 0, 0], null, c);
    for (const s of [-1, 1]) {
      mesh(box(0.008, 0.9, 1.25), blue, [s * (HW + 0.002), 3.05, 1.65], null, c, false);
      mesh(new THREE.PlaneGeometry(0.75, 0.6), glassCab, [s * (HW + 0.012), 3.08, 1.55], [0, s * Math.PI / 2, 0], c, false);   // cab side window
      mesh(box(0.01, 1.25, 0.03), dark, [s * (HW + 0.01), 2.15, 2.05], null, c, false);                                   // cab door seam
      rod([s * (HW + 0.05), 1.3, zf + 0.2], [s * (HW + 0.05), 2.4, zf + 0.2], 0.016, MAT.chrome, c);                       // nose handrail
      mesh(box(0.5, 0.04, 0.3), MAT.steel, [s * 1.15, 0.72, zf + 1.6], null, c);                                           // steps
      mesh(box(0.5, 0.04, 0.3), MAT.steel, [s * 1.15, 0.38, zf + 1.6], null, c);
    }
    // windscreens on the slope (two panes, centre pillar), wipers
    const ang = Math.atan2(0.36, 0.95);
    // the raked face runs from (z = zf + 0.02, y 2.6) to (zf + 0.38, 3.55); panes sit 1 cm proud of it, centred at y 3.08
    const zw = (y) => zf + 0.02 + 0.36 * (y - 2.6) / 0.95 - 0.055;   // the extrude bevel (0.04) pushes the real face 4 cm forward
    const frame = M({ color: '#16181b', roughness: 0.5 });
    for (const s of [-1, 1]) {
      const p = mesh(new THREE.PlaneGeometry(1.18, 0.74), glassCab, [s * 0.68, 3.08, zw(3.08)], null, c, false); p.rotation.set(ang, Math.PI, 0);
      // black rubber frame around each pane (4 thin bars on the same slope)
      for (const [dx, dy, w, h] of [[0, 0.39, 1.26, 0.05], [0, -0.39, 1.26, 0.05], [-0.61, 0, 0.05, 0.83], [0.61, 0, 0.05, 0.83]]) {
        const y = 3.08 + dy * Math.cos(ang), f = mesh(box(w, h, 0.03), frame, [s * 0.68 + dx, y, zw(y) - 0.004], null, c, false); f.rotation.set(ang, 0, 0);
      }
      rod([s * 0.68 - 0.35, 2.75, zw(2.75) - 0.03], [s * 0.68 + 0.15, 2.98, zw(2.98) - 0.03], 0.012, MAT.black, c);   // wiper
    }
    { const y = 3.08, f = mesh(box(0.12, 0.83, 0.04), white, [0, y, zw(y) - 0.006], null, c, false); f.rotation.set(ang, 0, 0); }   // centre pillar
    // headlights: two in the blue band, one big + two markers above the windscreen
    for (const s of [-1, 1]) { mesh(new THREE.TorusGeometry(0.12, 0.025, 8, 24), MAT.chrome, [s * 0.82, 2.24, zf - 0.005], null, c); mesh(cyl(0.11, 0.11, 0.03, 22), headLens, [s * 0.82, 2.24, zf - 0.01], [Math.PI / 2, 0, 0], c, false); }
    mesh(cyl(0.2, 0.22, 0.12, 24), dark, [0, YT + 0.07, zf + 0.55], [Math.PI / 2 - 0.15, 0, 0], c);
    mesh(cyl(0.15, 0.15, 0.02, 24), headLens, [0, YT + 0.07, zf + 0.48], [Math.PI / 2 - 0.15, 0, 0], c, false);
    for (const s of [-1, 1]) mesh(cyl(0.06, 0.06, 0.02, 16), M({ color: '#ffd9a0', emissive: '#ffb35a', emissiveIntensity: 1.2 }), [s * 0.45, YT + 0.04, zf + 0.5], [Math.PI / 2 - 0.15, 0, 0], c, false);
    // buffer beam, coupler (automatic knuckle), air hoses, pilot (cow-catcher)
    mesh(box(2.7, 0.55, 0.22), red, [0, 0.98, zf - 0.1], null, c);
    mesh(box(0.34, 0.26, 0.5), paint('#1d1f22', 0.6), [0, 0.86, 0.25], null, c);
    mesh(roundedBox(0.36, 0.3, 0.16, 0.04), paint('#1d1f22', 0.6), [0, 0.86, 0.08], null, c);
    for (const s of [-1, 1]) rod([s * 0.45, 0.85, zf - 0.2], [s * 0.38, 0.45, zf - 0.35], 0.03, paint('#202226', 0.8), c);
    const pil = mesh(box(2.5, 0.5, 0.06), paint('#2a2c30', 0.6), [0, 0.42, zf - 0.08], [0.45, 0, 0], c);
    // driver visible through the front windscreen
    if (front) {
      const d = buildPerson({ jacket: '#2e4a7a', pants: '#23262c', glove: '#d9a07c' }); c.add(d.group);
      d.pose({ pelvis: [0.62, 2.55, 1.55], chest: [0.62, 2.9, 1.5], head: [0.62, 3.15, 1.38], sh: [[0.42, 3.0, 1.5], [0.82, 3.0, 1.5]], hand: [[0.42, 2.75, 1.0], [0.82, 2.75, 1.0]],
        hip: [[0.52, 2.52, 1.5], [0.72, 2.52, 1.5]], foot: [[0.52, 2.0, 0.95], [0.72, 2.0, 0.95]], elbowPole: [[-1, -1, 0.3], [1, -1, 0.3]], kneePole: [0, 1, -0.6] });
      mesh(box(2.7, 0.06, 1.6), paint('#3a3f47', 0.8), [0, 2.4, 1.5], null, c);                 // cab floor
      mesh(roundedBox(2.4, 0.35, 0.4, 0.04), paint('#4a4f57', 0.7), [0, 2.62, 0.85], null, c);     // control desk
    }
  };
  cab(true); cab(false);
  const spin = [...bogie(4.2, [-1.8, 0, 1.8], 0.5, g, true), ...bogie(12.69, [-1.8, 0, 1.8], 0.5, g, true)];
  return { group: g, spin, R: 0.5 };
}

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
