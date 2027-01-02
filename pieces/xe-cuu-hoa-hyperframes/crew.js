// Two firefighters on one hose line, the nozzle they hold, the driver at the switch. Local frame of the pair: they look towards −z; the group is turned to face the fire.
import * as THREE from 'three';
import { buildHuman, HOLLOW, HOLLOWH } from './human.js';
import { M, mesh, rod, cyl, box, roundedBox } from './models-base.js';
import { outline } from './pump.js';
const K = window.CH, { V, lerp, sm, TAU } = K, HP = Math.PI / 2;
const GEAR = { gear: true, top: '#b98a45', pants: '#a87b3b', helmet: '#c9281f', sleeve: 'long', glove: '#2b2d31', shoe: '#17181a' };
// wrist for a hand closed round a bar through C: fingers f, palm n
const wrist = (C, f, n, H = HOLLOW) => V.sub(V.sub(C, V.mul(f, H.z)), V.mul(n, H.y));
export function buildNozzle() {
  const g = new THREE.Group(), blk = M({ color: '#1d1f23', roughness: 0.55 }), al = M({ color: '#b9c0c7', roughness: 0.3, metalness: 0.8 }), red = M({ color: '#c8201c', roughness: 0.4 }), yel = M({ color: '#f2c21c', roughness: 0.4 });      // along −z, hose end at z = 0, mouth at z = −0.37
  mesh(cyl(0.046, 0.046, 0.06, 28), al, [0, 0, -0.015], [HP, 0, 0], g); for (const a of [0, HP, Math.PI, -HP]) mesh(box(0.02, 0.016, 0.05), al, [Math.cos(a) * 0.048, Math.sin(a) * 0.048, -0.015], [0, 0, a], g); mesh(cyl(0.032, 0.036, 0.16, 28), blk, [0, 0, -0.12], [HP, 0, 0], g); mesh(cyl(0.040, 0.034, 0.05, 28), al, [0, 0, -0.205], [HP, 0, 0], g);
  mesh(cyl(0.0172, 0.0172, 0.190, 18), blk, [0, -0.123, -0.083], [-0.10, 0, 0], g); mesh(roundedBox(0.036, 0.03, 0.05, 0.01), blk, [0, -0.032, -0.088], null, g);
  const bail = new THREE.Group(); bail.position.set(0, 0, -0.13); g.add(bail); for (const s of [-1, 1]) mesh(box(0.010, 0.085, 0.018), yel, [s * 0.046, 0.045, 0.01], [0.3, 0, 0], bail); mesh(cyl(0.009, 0.009, 0.10, 12), yel, [0, 0.085, 0.022], [0, 0, HP], bail);
  const head = new THREE.Group(); head.position.z = -0.29; g.add(head); mesh(cyl(0.049, 0.042, 0.13, 32), red, [0, 0, 0], [HP, 0, 0], head); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; mesh(box(0.009, 0.009, 0.10), blk, [Math.cos(a) * 0.047, Math.sin(a) * 0.047, 0], [0, 0, a], head); } mesh(new THREE.TorusGeometry(0.044, 0.008, 10, 32), blk, [0, 0, -0.068], null, head); mesh(cyl(0.016, 0.016, 0.03, 18), al, [0, 0, -0.058], [HP, 0, 0], head); { const a = -0.42; mesh(box(0.010, 0.022, 0.050), M({ color: '#ffffff', roughness: 0.4, emissive: '#ffffff', emissiveIntensity: 0.25 }), [Math.cos(a) * 0.052, Math.sin(a) * 0.052, -0.046], [0, 0, a], head).name = 'mark'; }      // white mark on the near side of the ring: it climbs while the head turns
  return { g, head, bail, mouth: 0.37, glow: outline(g, '#ffc933', 0.0045) };
}
export function buildPair(opt = {}) {
  const root = new THREE.Group(); root.rotation.y = Math.PI; const A = buildHuman({ ...GEAR }), B = buildHuman({ ...GEAR, helmet: '#e0b21c' }), nz = buildNozzle(); root.add(A.group, B.group, nz.g); const X = opt.mirror ? -K.NZ.x : K.NZ.x, xl = -X;      // hose line in the turned frame: x = −world x
  const body = (H, x, z, back, hands, yaw) => { const f = [[x - 0.13, 0.072, z - 0.33], [x + 0.10, 0.072, z + 0.36]]; H.pose({ pelvis: [x, 0.93, z + 0.03 + back], head: [x - 0.0, 1.64, z - 0.23 + back * 1.5], sh: [[x - 0.195, 1.405, z - 0.185 + back * 1.35], [x + 0.185, 1.40, z - 0.07 + back * 1.35]], hip: [[x - 0.095, 0.90, z + 0.0 + back], [x + 0.095, 0.90, z + 0.06 + back]], foot: f, hands, headYaw: yaw, headPitch: -0.02, kneePole: [-0.08, 0.35, -1], elbowPole: [[-0.75, -0.9, 0.2], [2, -1.5, -0.4]], slump: -0.03 }); H.feet = f; };
  // the line lies to the right of both bodies: hand C = point on the hose axis
  function pose(t, o = {}) {
    const k = o.load ?? 1, back = 0.055 * (o.kick || 0), L = (wz) => { const s = nearest(wz); return [xl, s[1], -s[2]]; }, za = -K.MEN[0].z, zb = -K.MEN[1].z, nzP = [xl, K.NZ.y, -12.18 + back], el = o.el ?? 0.10; void k;
    nz.g.position.set(...nzP); nz.g.rotation.x = el;
    const grip = (dz, dy) => [nzP[0], nzP[1] + dy * Math.cos(el) - dz * Math.sin(-el) * -1, nzP[2] + dz * Math.cos(el) + dy * Math.sin(el)]; const pg = grip(-0.0855, -0.158), tw = o.twist || 0;
    const fwd = [0, Math.sin(el), -Math.cos(el)], nl = [-1, 0, 0], hr = { p: wrist(pg, fwd, nl), f: fwd, n: nl, pose: 'grip' };      // right hand on the pistol grip
    const hd = V.add(nzP, [0, 0.29 * Math.sin(el), -0.29 * Math.cos(el)]), a = lerp(-0.30, 0.55, tw), U = [0, Math.cos(el), Math.sin(el)], fL = V.add([Math.cos(a), 0, 0], V.mul(U, Math.sin(a))), nL = V.add([Math.sin(a), 0, 0], V.mul(U, -Math.cos(a))); const hl = { p: V.add(wrist(hd, fL, nL, HOLLOWH), V.mul(nL, -0.006)), f: fL, n: nL, pose: 'hose' };      // left hand over the turning head
    body(A, xl - 0.245, za, back, [hl, hr], -0.05); nz.head.rotation.z = tw * 0.85;      /* same sense and angle as the hand on it */
    const h1 = L(K.MEN[1].z + 0.37), h2 = L(K.MEN[1].z + 0.05), up = V.nrm([0.9, 0.44, 0]), un = V.nrm([0.44, -0.9, 0]); void up; void un; const fa = V.nrm([1, -0.25, 0]), na = V.nrm([-0.25, -1, 0]), fb = V.nrm([-1, 0.10, 0]), nb = V.nrm([0.10, 1, 0]);
    body(B, xl - 0.27, zb, back * 0.8, [{ p: wrist(h1, fa, na, HOLLOWH), f: fa, n: na, pose: 'hose' }, { p: V.add(wrist(h2, V.nrm([-1, -0.15, 0]), V.nrm([-0.15, 1, 0]), HOLLOWH), [0.005, -0.007, 0]), f: V.nrm([-1, -0.15, 0]), n: V.nrm([-0.15, 1, 0]), pose: 'hose' }], 0.02);
  }
  const P = K.HOSE.A.p, nearest = (z) => { for (let i = P.length - 1; i > 0; i--) if (P[i - 1][2] <= z) { const u = (z - P[i - 1][2]) / (P[i][2] - P[i - 1][2] || 1); return V.mix(P[i - 1], P[i], u); } return P[0]; };
  return { root, A, B, nz, pose, mouth: (el, back = 0) => [X, K.NZ.y + Math.sin(el) * 0.375, 12.18 - back + Math.cos(el) * 0.375] };
}
// opens the hydrant: stands behind it, both hands on the spanner that turns the top nut
export function buildHydrantMan() {
  const H = buildHuman({ ...GEAR, helmet: '#e0b21c' }); H.group.rotation.y = Math.PI; H.group.position.set(-3.05, 0.12, 5.5 - 0.62);
  // local frame: the man looks towards −z; the nut is at z −0.62, the spanner lies towards him
  const ax = V.nrm([0, 0.04, 0.46]), up = V.cross(ax, [1, 0, 0]), g = (q, s) => { const C = [0, 0.945 + 0.04 * q / 0.46, -0.62 + q], f = V.nrm(V.add([-s, 0, 0], V.mul(up, -0.25))), n = V.nrm(V.add([0.25 * s, 0, 0], V.mul(up, -1))); return { p: wrist(C, f, n), f, n, pose: 'grip' }; };
  H.pose({ pelvis: [0, 0.91, 0.16], head: [0, 1.60, -0.10], sh: [[-0.19, 1.375, -0.02], [0.19, 1.375, -0.02]], hip: [[-0.095, 0.88, 0.15], [0.095, 0.88, 0.18]], foot: [[-0.15, 0.072, -0.02], [0.16, 0.072, 0.30]], hands: [g(0.28, -1), g(0.38, 1)], headYaw: 0, headPitch: -0.45, kneePole: [0, 0.35, -1], elbowPole: [[-0.9, -0.5, 0.3], [0.9, -0.5, 0.3]] }); H.feet = [[0, 0.072, 0], [0, 0.072, 0]];
  return { H };
}
// on the bank: lets the guide line of the suction hose run out through both hands, faces the water (+z)
export function buildLineMan() {
  const H = buildHuman({ ...GEAR, helmet: '#e0b21c', scba: false, mask: false }), O = [0.62, 0, 4.72]; H.group.rotation.y = Math.PI; H.group.position.set(...O); const loc = (p) => [O[0] - p[0], p[1] - O[1], O[2] - p[2]], wld = loc;
  return { H, pose(tie) { const C1 = [-0.02, 1.02, -0.36], d = V.nrm(V.sub(loc(tie), C1)), ax = V.mul(d, -1), C2 = V.add(C1, V.mul(ax, 0.20)), up = V.nrm(V.cross(ax, [1, 0, 0])), g = (C, s) => { const sd = V.nrm(V.cross(up, ax)), sg = sd[0] > 0 ? 1 : -1, side = V.mul(sd, sg), f = V.nrm(V.add(V.mul(side, -s), V.mul(up, -0.25))), n = V.nrm(V.add(V.mul(side, 0.25 * s), V.mul(up, -1))); return { p: wrist(C, f, n), f, n, pose: 'grip' }; };
    H.pose({ pelvis: [0, 0.92, 0.14], head: [0, 1.62, -0.07], sh: [[-0.19, 1.395, 0.0], [0.19, 1.395, 0.0]], hip: [[-0.095, 0.89, 0.13], [0.095, 0.89, 0.16]], foot: [[-0.16, 0.072, -0.12], [0.16, 0.072, 0.26]], hands: [g(C1, -1), g(C2, 1)], headYaw: 0.15, headPitch: -0.35, kneePole: [0, 0.35, -1], elbowPole: [[-1.5, 0.2, 0.2], [0.9, -0.5, 0.3]] }); return [wld(C1), wld(C2)]; } };
}
export function buildDriver() {      // sits behind the wheel; the right hand goes to the switch
  const H = buildHuman({ ...GEAR, top: '#2f4a6d', pants: '#26344a', gear: false, helmet: null, hair: 'short', sleeve: 'long', glove: null });
  const rim = (deg) => { const a = deg * Math.PI / 180, ey = [0, Math.cos(1), -Math.sin(1)], nz = [0, Math.sin(1), Math.cos(1)], f = V.add([Math.cos(a), 0, 0], V.mul(ey, Math.sin(a))), C = V.add([-0.62, 1.93, -3.38], V.mul(f, 0.21)), n = V.mul(nz, -1); return { p: wrist(C, f, n), f, n, pose: 'grip' }; };      // hand closed round the rim of the wheel
  return { H, pose(u, look, both) { const sw = [-0.26 + 0.039, 1.925, -3.495], f = V.nrm([0.12, -0.42, -1]), n = V.nrm(V.sub([0, -1, 0], V.mul(f, V.dot([0, -1, 0], f)))); const tip = V.add(V.add(sw, V.mul([0, 0.68, 0.73], 0.030 + 0.07 * (1 - u))), V.mul([-0.25, 0.02, 0.12], 1 - sm(u / 0.85)));      /* waits beside the wheel, comes across, then presses */ const p = V.add([0.050, 0, 0], V.sub(V.sub(tip, V.mul(f, 0.166)), V.mul(n, 0.012))); H.pose({ ...(both ? { pelvis: [-0.62, 1.80, -2.90], head: [-0.62, 2.46, -3.03], sh: [[-0.80, 2.21, -2.99], [-0.44, 2.21, -3.00]] } : { pelvis: [-0.62, 1.80, -2.84], head: [-0.62, 2.50, -2.90], sh: [[-0.80, 2.23, -2.96], [-0.44, 2.26, -2.86]] }), hip: [[-0.72, 1.78, -2.90], [-0.52, 1.78, -2.90]], foot: [[-0.74, 1.60, -3.52], [-0.50, 1.60, -3.52]], hands: [rim(140), both ? rim(40) : { p, f, n, pose: 'point' }], headYaw: -0.25 * (look || 0), headPitch: -0.28 * (look || 0), kneePole: [0, 1, -0.2] }); } };
}
