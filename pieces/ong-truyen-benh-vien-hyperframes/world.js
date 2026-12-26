// WebGL world of the film (Three.js r170, SwiftShader-friendly). Everything that moves comes from ot-time.js.
import * as THREE from 'three';
import { MAT, M, Batch, FURN, mesh, box, rbox, cyl, sph, sweep, clearMat, tex, prng, between, buildCarrier, buildVial, buildStation, buildRig, rigPaths, RIG, buildDiverter, buildStaff, makeEnv } from './models.js';
const K = window.OT, T = K.T, S = K.S, { clamp, sm, seg, lerp, ss } = K, H = K.H, YT = K.YT, ZC = K.ZC;
const canvas = document.getElementById('gl'), R = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(1080, 1920, false); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.outputColorSpace = THREE.SRGBColorSpace;
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.shadowMap.autoUpdate = false;
const scene = new THREE.Scene(); scene.environment = makeEnv(R); scene.environmentIntensity = 0.55;
const cam = new THREE.PerspectiveCamera(30, 1080 / 1920, 0.05, 400);
scene.add(new THREE.HemisphereLight('#eaf3fb', '#b4b8b9', 1.0));
const sun = new THREE.DirectionalLight('#fff4e4', 2.1); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02; scene.add(sun, sun.target);
const V = (a) => new THREE.Vector3(...a), UP = new THREE.Vector3(0, 1, 0), P0 = [0, 0, 0];
const hosp = new THREE.Group(), stu = new THREE.Group(); scene.add(hosp, stu);
const COL = { 1: K.LINES[1].col, 2: K.LINES[2].col, 3: K.LINES[3].col };

// =============================== HOSPITAL ===============================
const PLATES = [];
{
  const B = new Batch(), A = [-8, -0.9], Bx = [1, 8], zb = -3.3, plaster = M({ color: '#dfe5e8', roughness: 0.92 }), facade = M({ color: '#e9e4da', roughness: 0.9 }), band = MAT.blue;
  for (const [x0, x1] of [A, Bx]) {
    const w = x1 - x0, xc = (x0 + x1) / 2, right = x0 > 0;
    for (let f = 0; f <= 3; f++) { const y = f * H; B.add(box(w + 0.4, 0.28, 3.55), f ? MAT.slab : MAT.slabCut, [xc, y - 0.14, -1.72]); B.add(box(w + 0.4, 0.28, 0.02), MAT.slabCut, [xc, y - 0.14, 0.06]); if (f < 3) B.add(box(w, 0.012, 3.3), MAT.floors[f], [xc, y + 0.006, -1.65]); if (f) { B.add(box(w, 0.02, 3.3), MAT.ceil, [xc, y - 0.291, -1.65]); for (let k = 0; k < 3; k++) B.add(box(1.2, 0.02, 0.3), MAT.lamp, [x0 + w * (k + 0.5) / 3, y - 0.305, -1.15]); } }
    B.add(box(w + 0.4, 0.3, 3.55), MAT.slab, [xc, 16.35, -1.72]); B.add(box(w + 0.6, 0.5, 0.12), facade, [xc, 16.7, -3.45]); for (const s of [-1, 1]) B.add(box(0.12, 0.5, 3.6), facade, [xc + s * (w / 2 + 0.2), 16.7, -1.7]);
    for (let f = 0; f < 3; f++) { B.add(box(w, H - 0.28, 0.1), f === 1 ? MAT.wall2 : plaster, [xc, f * H + (H - 0.28) / 2, zb - 0.05]); B.add(box(w, 0.12, 0.02), MAT.off, [xc, f * H + 0.07, zb + 0.01]); B.add(box(w, 0.09, 0.02), band, [xc, f * H + 1.02, zb + 0.006]); }
    B.add(box(w, 16.2 - YT, 0.1), M({ color: '#aab4bc', roughness: 0.95 }), [xc, (16.2 + YT) / 2, zb - 0.05]); B.add(box(w, 0.012, 3.3), M({ color: '#8d979d', roughness: 0.85 }), [xc, YT + 0.006, -1.65]);
    const gap = [12.0, 13.3];   // opening of the pipe bridge in the inner side wall
    for (const s of [-1, 1]) { const x = xc + s * (w / 2 + 0.1), inner = (s > 0) !== right; if (!inner) B.add(box(0.2, 16.5, 3.55), facade, [x, 8.25, -1.72]); else { B.add(box(0.2, gap[0], 3.55), facade, [x, gap[0] / 2, -1.72]); B.add(box(0.2, 16.5 - gap[1], 3.55), facade, [x, (16.5 + gap[1]) / 2, -1.72]); B.add(box(0.2, gap[1] - gap[0], 1.75), facade, [x, (gap[0] + gap[1]) / 2, -0.82]); } }
  }
  // pipe bridge
  B.add(box(1.9, 0.1, 1.75), MAT.slab, [0.05, 11.95, -2.55]); B.add(box(1.9, 0.08, 1.75), MAT.slab, [0.05, 13.36, -2.55]); B.add(box(1.9, 1.4, 0.05), M({ color: '#8c9dab', roughness: 0.9 }), [0.05, 12.65, -3.4]); for (const x of [-0.85, 0.05, 0.95]) B.rod([x, 12.0, -3.35], [x, 13.32, -3.35], 0.025, MAT.steel); B.rod([-0.9, 12.55, -1.72], [1.0, 12.55, -1.72], 0.018, MAT.steel);
  for (let k = 0; k < 9; k++) B.rod([-0.85 + k * 0.225, 12.0, -1.72], [-0.85 + k * 0.225, 12.55, -1.72], 0.008, MAT.steel);
  // roof furniture
  for (const [x, w] of [[-6.6, 1.4], [6.3, 1.6]]) { B.add(rbox(w, 0.9, 1.4, 0.04), MAT.off, [x, 16.98, -2]); for (let k = 0; k < 6; k++) B.add(box(w - 0.2, 0.05, 0.02), MAT.grey, [x, 16.7 + k * 0.11, -1.29]); }
  // ---- rooms
  const F = FURN;
  B.at(0, 2 * H, 0); F.bed(B, -4.35, -1.75); F.patient(B, -4.35, -1.75); F.iv(B, -5.45, -2.4); F.monitor(B, -5.05, 1.75, -3.2); F.window(B, -4.1, 1.85, -3.3, 1.3, 1.3); F.curtain(B, -3.05, -2.5, -0.9); F.cart(B, -1.6, -1.4);
  B.at(0, H, 0); F.opTable(B, -3.1, -1.6); F.opLamp(B, -3.1, -1.6, 3.3); F.shelf(B, -7.2, -3.1, 1.2, 5, 4); F.cart(B, -6.6, -1.5); F.monitor(B, -4.35, 1.8, -3.2); F.iv(B, -4.35, -1.75); F.cart(B, -1.65, -1.2);
  B.at(0, 0, 0); F.bed(B, -3.15, -1.65, MAT.wall2); F.patient(B, -3.15, -1.65, MAT.trunk); F.curtain(B, -1.75, -2.45, -0.9); F.iv(B, -4.3, -1.2); F.counter(B, -7.0, -2.95, 1.5, 0.55, 0.9, MAT.white, 3); F.computer(B, -7.1, 0.9, -3.05); F.monitor(B, -3.7, 1.8, -3.2); F.door(B, -7.0 + 9, 99); 
  B.at(0, 2 * H, 0); F.bed(B, 3.3, -1.75, MAT.wall2); F.patient(B, 3.3, -1.75, MAT.trunk); F.iv(B, 3.95, -2.5); F.monitor(B, 2.85, 1.85, -3.2); F.monitor(B, 3.45, 1.85, -3.2); F.curtain(B, 5.75, -2.5, -0.9); F.cart(B, 6.9, -1.4); F.window(B, 6.5, 1.85, -3.3, 1.2, 1.3);
  B.at(0, H, 0); F.shelf(B, 3.35, -3.1, 1.4, 5, 11); F.shelf(B, 6.15, -3.1, 1.3, 5, 23); F.shelf(B, 7.35, -3.1, 1.0, 5, 31); F.counter(B, 6.75, -1.35, 1.9, 0.55, 1.0, MAT.teal, 4); F.computer(B, 6.5, 1.0, -1.45); F.counter(B, 3.3, -1.3, 1.5, 0.55, 0.95, MAT.white, 3);
  B.at(0, 0, 0); F.counter(B, 2.75, -1.35, 1.5, 0.6, 0.9, MAT.white, 3); F.microscope(B, 2.45, 0.92, -1.35); F.centrifuge(B, 3.15, 0.92, -1.4); F.analyzer(B, 7.15, -2.85); F.stool(B, 2.4, -0.7); F.counter(B, 1.6, -3.02, 0.01, 0.01, 0.1, MAT.white, 1);
  B.at(0, 0, 0);
  // ---- technical floor: ducts, switch cabinets
  for (const [x0, x1, y, z] of [[-7.7, -1.2, 15.5, -2.3]]) { B.add(rbox(x1 - x0, 0.5, 0.6, 0.02), MAT.steel, [(x0 + x1) / 2, y, z]); for (let k = 0; k < 7; k++) B.add(box(0.04, 0.54, 0.64), MAT.grey, [x0 + 0.4 + k * 0.95, y, z]); }
  for (const x of [-3.4, -2.75]) { B.add(rbox(0.6, 1.9, 0.45, 0.02), MAT.off, [x, YT + 0.97, -1.0 - 2.0]); B.add(box(0.03, 0.2, 0.02), MAT.dark, [x + 0.22, YT + 1.05, -2.765]); for (let k = 0; k < 3; k++) B.add(cyl(0.022, 0.022, 0.012, 12), [MAT.redB, MAT.yellow, MAT.green][k], [x - 0.12 + k * 0.1, YT + 1.6, -2.77], [Math.PI / 2, 0, 0]); }
  // cable tray, conduits and junction boxes on the technical wall
  for (const [x0, x1, y] of [[-7.8, -3.9, 11.55], [1.3, 7.8, 11.35]]) { for (const dy of [-0.09, 0.09]) B.add(box(x1 - x0, 0.02, 0.1), MAT.steel, [(x0 + x1) / 2, y + dy, -3.24]); for (let k = 0; k * 0.3 < x1 - x0; k++) B.add(box(0.015, 0.18, 0.02), MAT.steel, [x0 + k * 0.3, y, -3.28]); for (const [dy, m] of [[-0.05, MAT.dark], [-0.015, MAT.blue], [0.02, MAT.orange], [0.05, MAT.dark]]) B.add(box(x1 - x0, 0.022, 0.025), m, [(x0 + x1) / 2, y + dy, -3.22]); }
  for (const x of [-5.75, -4.15, 3.2, 6.9]) { B.rod([x, 11.6, -3.26], [x, 12.0, -3.26], 0.014, MAT.grey); B.add(rbox(0.2, 0.16, 0.08, 0.01), MAT.off, [x, 12.05, -3.25]); }
  // steel platform of line 3
  B.add(box(4.3, 0.1, 2.2), MAT.mid, [3.1, 13.37, -2.2]); for (const x of [1.1, 5.1]) B.rod([x, YT, -1.2], [x, 13.32, -1.2], 0.05, MAT.mid); for (let k = 0; k < 6; k++) B.rod([1.05 + k * 0.82, 13.42, -1.13], [1.05 + k * 0.82, 14.2, -1.13], 0.014, MAT.yellow); for (const y of [13.85, 14.2]) B.rod([1.05, y, -1.13], [5.15, y, -1.13], 0.016, MAT.yellow);
  for (const l of [1, 2]) { const L = K.LINES[l]; B.add(box(1.7, 0.1, 1.2), MAT.slabCut, [L.x - L.e * 2.2, YT + 0.0 - 0.02, ZC + 0.3]); }
  // ---- grounds
  B.add(box(200, 0.4, 60), M({ color: '#86a07f', roughness: 1 }), [0, -0.5, -29.9]); B.add(box(200, 0.4, 60), M({ color: '#7e9a78', roughness: 1 }), [0, -1.65, 30.3]); B.add(box(200, 0.06, 6.0), M({ color: '#6d767d', roughness: 0.95 }), [0, -1.44, 6.5]); B.add(box(200, 0.08, 1.6), M({ color: '#c9cbc6', roughness: 0.95 }), [0, -1.43, 2.6]); for (let k = -16; k < 17; k++) B.add(box(1.4, 0.02, 0.14), MAT.white, [k * 3, -1.4, 6.5]); B.add(box(200, 1.2, 0.2), M({ color: '#d8d3c8', roughness: 0.95 }), [0, -0.86, 0.06]); B.add(box(17.2, 1.16, 0.06), M({ color: '#1f5f94', roughness: 0.6 }), [0, -0.88, 0.19]);
  for (const [x, z, h, s] of [[-10.6, -2, 6.2, 1], [-13.2, -4, 7.5, 2], [10.4, -2.2, 5.8, 3], [12.9, -4.5, 7.8, 4], [0.05, -5.5, 5.2, 5], [16, -5, 7, 6], [-16.5, -6, 7, 7]]) { B.at(0, -0.3, 0); F.tree(B, x, z, h, s); } B.at(0, 0, 0);
  const rnd = prng(9); const far = M({ color: '#b9c6d3', roughness: 1 }); for (let k = 0; k < 22; k++) { const w = 3 + rnd() * 4, h = 7 + rnd() * 17; B.add(box(w, h, 3), far, [-48 + k * 4.6, h / 2 - 1, -40 - rnd() * 8]); }
  B.build(hosp);
  // plates of the departments on the floor edge + sign on the roof
  const plate = (str, x, y, col) => { const w = str.length * 0.45 + 0.5, t = tex(1024, Math.round(1024 * 0.8 / w), (g, W, Hh) => { g.fillStyle = col; g.fillRect(0, 0, W, Hh); g.fillStyle = '#ffffff'; g.font = `800 ${Math.round(Hh * 0.74)}px "DejaVu Sans", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, W / 2, Hh * 0.54, W * 0.94); }); PLATES.push(mesh(box(w, 0.8, 0.05), [MAT.dark, MAT.dark, MAT.dark, MAT.dark, (() => { const m = new THREE.MeshBasicMaterial({ map: t, toneMapped: false, transparent: true }); return m; })(), MAT.dark], [x + w / 2, y, 0.11], null, hosp, false)); };
  PLATES.at0 = 0;
  plate('KHOA NỘI', -7.95, 2 * H - 0.02, '#1f5f94'); plate('PHÒNG MỔ', -7.95, H - 0.02, '#1f5f94'); plate('CẤP CỨU', -7.95, 0.24, '#b3322c'); plate('HỒI SỨC', 1.05, 2 * H - 0.02, '#1f5f94'); plate('NHÀ THUỐC', 1.05, H - 0.02, '#1f7a5a'); plate('XÉT NGHIỆM', 1.05, 0.24, '#1f5f94');
  const sg = tex(2048, 256, (g, W, Hh) => { g.clearRect(0, 0, W, Hh); g.fillStyle = '#ffffff'; g.font = '900 220px "DejaVu Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BỆNH VIỆN', W / 2 + 60, 142); }); mesh(new THREE.PlaneGeometry(7.2, 0.9), new THREE.MeshBasicMaterial({ map: sg, transparent: true, toneMapped: false }), [0, -0.88, 0.235], null, hosp, false);
}
const sky = (() => { const g = new THREE.SphereGeometry(180, 32, 16), c = [], a = new THREE.Color('#7fb0dc'), h = new THREE.Color('#e4ecf2'), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const q = h.clone().lerp(a, Math.pow(Math.max(0, p.getY(i) / 180), 0.55)); c.push(q.r, q.g, q.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); return mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, depthWrite: false }), P0, null, hosp, false); })(); sky.receiveShadow = false;

// ---- tubes of the network, one clear material per line
const FAT = {}, tubeM = {}, mergeG = (gs) => { let n = 0; const P = [], N = [], I = []; for (const g of gs) { P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); for (const i of g.index.array) I.push(i + n); n += g.attributes.position.count; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); return g; };
{
  const B = new Batch(), eul = (d) => { const e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, V(d))); return [e.x, e.y, e.z]; };
  for (const l of [1, 2, 3]) {
    const L = K.LINES[l], m = clearMat(L.col, 0.2, 0.95), gs = []; tubeM[l] = m; const cm = M({ color: L.col, roughness: 0.4, metalness: 0.2, side: THREE.DoubleSide });
    for (const k in K.FP) { const p = K.FP[k]; if (p.line !== l) continue; const st = K.ST[k], s0 = st ? 0.24 + 0.32 : 0.3; gs.push(sweep(K, p, s0 + (st ? 0.14 : 0), p.sIn - 0.06, K.TUBE.ro, 22));
      for (const g of p.segs) { if (g.s + g.L < 0.8 || g.s > p.sIn - 0.05) continue; const e = Math.min(g.s + g.L, p.sIn - 0.03); if (g.k === 'a') { for (const s of [g.s, e]) { const q = K.pathAt(p, s); if (s > 0.8) B.add(cyl(0.089, 0.089, 0.09, 24, true), cm, q.p, eul(q.d)); } } else for (let s = Math.max(g.s, 0.8) + 1.3; s < e - 0.5; s += 1.5) { const q = K.pathAt(p, s); B.add(cyl(0.088, 0.088, 0.06, 24, true), cm, q.p, eul(q.d)); if (Math.abs(q.d[1]) < 0.1) { const yc = Math.ceil((q.p[1] + 0.1) / H) * H - 0.28, top = q.p[1] < YT ? yc : Math.min(q.p[1] + 0.5, 16.2); B.rod([q.p[0], q.p[1] + 0.085, q.p[2]], [q.p[0], top, q.p[2]], 0.008, MAT.steel); } else B.add(box(0.04, 0.03, Math.max(0.05, q.p[2] + 3.3 - 0.08)), MAT.steel, [q.p[0], q.p[1], (q.p[2] - 0.08 - 3.3) / 2]); } }
      for (let f = 1; f <= 3; f++) for (let s = 0.8; s < p.sIn - 0.2; s += 0.05) { const a = K.pathAt(p, s), b = K.pathAt(p, s + 0.05); if ((a.p[1] - f * H + 0.14) * (b.p[1] - f * H + 0.14) <= 0) for (const y of [f * H + 0.015, f * H - 0.29]) B.add(cyl(0.125, 0.125, 0.03, 28), MAT.steel, [a.p[0], y, a.p[2]]); } }
    const any = Object.values(K.FP).find((p) => p.line === l); gs.push(sweep(K, any, any.sOut + 0.02, any.L, K.TUBE.ro, 22));
    B.add(cyl(0.09, 0.09, 0.05, 24), MAT.steel, [L.x - L.e * L.end, L.y, ZC], [0, 0, Math.PI / 2]); B.add(cyl(0.092, 0.092, 0.12, 24, true), cm, [L.x - L.e * L.tee, L.y, ZC], [0, 0, Math.PI / 2]);
    // bypass pipe: trunk tee → valve
    const vx = L.x - L.e * L.vx, bp = K.mkPath([[L.x - L.e * L.tee, L.y - 0.07, ZC], [L.x - L.e * L.tee, L.vy, ZC], [vx + L.e * 0.1, L.vy, ZC]], 0.18); L.bp = bp; const bm = mesh(sweep(K, bp, 0, bp.L, 0.045, 18), clearMat('#dbe8f0', 0.22, 0.9), P0, null, hosp, false); bm.renderOrder = 2;
    const tm = mesh(mergeG(gs), m, P0, null, hosp, false); tm.renderOrder = 4; tm.frustumCulled = false;
    // the same lines drawn stronger for the wide shots (fades in with the distance)
    const fg = []; for (const k in K.FP) if (K.FP[k].line === l) fg.push(sweep(K, K.FP[k], K.ST[k] ? 0.7 : 0.3, K.FP[k].sIn, 0.1, 10)); fg.push(sweep(K, any, any.sOut, any.L, 0.1, 10)); const fm = mesh(mergeG(fg), new THREE.MeshBasicMaterial({ color: { 1: '#1f9df0', 2: '#9a63f5', 3: '#25b863' }[l], transparent: true, opacity: 0, toneMapped: false }), P0, null, hosp, false); fm.receiveShadow = false; fm.renderOrder = 3; FAT[l] = fm;
  }
  // blanked ports of line 3 and unused ports
  for (const l of [1, 2, 3]) for (const k in K.PORT) if (!Object.values(K.FP).some((p) => p.line === l && p.port === k)) { const L = K.LINES[l]; B.add(cyl(0.095, 0.095, 0.03, 24), MAT.redB, [L.x + L.e * (K.SLEN + 0.075), L.y + K.PORT[k][0], ZC + K.PORT[k][1]], [0, 0, Math.PI / 2]); }
  // transfer unit in the bridge: open frame with two rings
  const q = K.pathAt(K.FP.link1, 0.3).p; for (const x of [-0.36, 0.36]) { const g = new THREE.RingGeometry(0.095, 0.2, 32); B.add(new THREE.LatheGeometry([[0.09, -0.02], [0.2, -0.02], [0.2, 0.02], [0.09, 0.02], [0.09, -0.02]].map((v) => new THREE.Vector2(...v)), 36), MAT.steel, [q[0] + x, q[1], q[2]], [0, 0, Math.PI / 2]); }
  for (const [y, z] of [[0.17, 0.12], [0.17, -0.12], [-0.17, 0.12], [-0.17, -0.12]]) B.rod([q[0] - 0.36, q[1] + y, q[2] + z], [q[0] + 0.36, q[1] + y, q[2] + z], 0.014, MAT.yellow); B.add(rbox(0.5, 0.3, 0.24, 0.02), MAT.off, [q[0], q[1] - 0.38, q[2]]); for (const x of [-0.2, 0.2]) B.rod([q[0] + x, 12.0, q[2]], [q[0] + x, q[1] - 0.2, q[2]], 0.02, MAT.steel);
  B.build(hosp);
}
// ---- diverters, blowers, stations, sensors
const DV = {}, RG = {}, SQ = 0.8;
for (const l of [1, 2, 3]) { const L = K.LINES[l], d = buildDiverter(K); d.group.position.set(L.x, L.y, ZC); d.group.scale.x = L.e; hosp.add(d.group); DV[l] = d; const r = buildRig(K, { col: L.col, noTube: true }); r.group.position.set(L.x - L.e * L.vx, L.vy, ZC); r.group.scale.set(-L.e * SQ, SQ, SQ); hosp.add(r.group); RG[l] = r; }
const STN = {}; for (const k in K.ST) { const s = K.ST[k], st = buildStation({ back: s.z + 3.3, bayY: K.BAY }); st.group.position.set(s.x, s.y0, s.z); hosp.add(st.group); STN[k] = st; st.led.emissive.set(COL[s.line]); }
const SEN = K.SENS.map((q) => { const m = M({ color: '#e8edf0', roughness: 0.4, emissive: COL[q.line], emissiveIntensity: 0.1 }), g = mesh(new THREE.TorusGeometry(0.108, 0.02, 10, 32), m, q.p, null, hosp, false); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), V(q.d)); return { m, g, q }; });

// ---- staff
const W2L = (P, w) => { const g = P.g, dx = w[0] - g.position.x, dz = w[2] - g.position.z, c = Math.cos(g.rotation.y), s = Math.sin(g.rotation.y); return [dx * c - dz * s, w[1] - g.position.y, dx * s + dz * c]; };
const D2L = (P, d) => { const c = Math.cos(P.g.rotation.y), s = Math.sin(P.g.rotation.y); return [d[0] * c - d[2] * s, d[1], d[0] * s + d[2] * c]; };
const mk = (o, x, y, z, ry) => { const s = buildStaff(o); s.group.position.set(x, y, z); s.group.rotation.y = ry; hosp.add(s.group); return { ...s, g: s.group }; };
const N0 = K.NURSE, nurse = mk({ top: '#2f9e97', pants: '#2f9e97', bun: 1, glove: '#7fb4d8', steth: 1 }, N0.x, N0.y, N0.z, N0.ry);
const tech = mk({ top: '#4b86c6', pants: '#33475f', coat: 1, glasses: 1, mask: 1, glove: '#7fb4d8', hair: '#26201c' }, K.ST.lab.x + 0.74, 0, K.ST.lab.z + 0.34, -1.3);
const other = {
  er: mk({ top: '#b5453f', pants: '#3a4353', hair: '#17120f', skin: '#d79c74' }, K.ST.er.x + 0.72, 0, K.ST.er.z + 0.4, -1.3), or: mk({ top: '#3f8f6a', pants: '#3f8f6a', capC: '#5fae88', mask: 1, glove: '#e9e4d2' }, K.ST.or.x + 0.72, H, K.ST.or.z + 0.45, -1.3),
  pharm: mk({ top: '#7a8aa0', pants: '#39424f', coat: 1, hair: '#2a1a12', bun: 1, skin: '#e8b796' }, K.ST.pharm.x + 0.74, H, K.ST.pharm.z + 0.4, -1.3), icu: mk({ top: '#5b78b8', pants: '#5b78b8', mask: 1, capC: '#8fa9dc' }, K.ST.icu.x + 0.68, 2 * H, K.ST.icu.z + 0.4, -1.3),
};
const surg = mk({ top: '#3f8f6a', pants: '#3f8f6a', capC: '#5fae88', mask: 1, glove: '#e9e4d2', skin: '#d9a27c' }, -2.75, H, -2.25, 0.1); surg.pose({ lean: 0.28, head: [0.35, 0], hand: [[-0.2, 1.18, 0.42], [0.12, 1.18, 0.42]], dir: [[0.2, -0.4, 1], [-0.2, -0.4, 1]] });
const lt = mk({ top: '#6d7f98', pants: '#39424f', coat: 1, glasses: 1, hair: '#1c1613', bun: 1, glove: '#7fb4d8' }, 2.5, 0, -1.98, 0.1); lt.pose({ lean: 0.2, head: [0.35, 0], hand: [[-0.2, 1.02, 0.34], [0.12, 1.05, 0.36]], dir: [[0.3, -0.3, 1], [-0.2, -0.3, 1]] });
// the nurse's trolley
{ const B = new Batch(); B.at(K.CARTP[0], K.CARTP[1] - 0.9, K.CARTP[2]); for (const y of [0.35, 0.89]) B.add(rbox(0.5, 0.02, 0.36, 0.006), MAT.chrome, [0, y, 0]); for (const a of [-1, 1]) for (const b of [-1, 1]) { B.rod([a * 0.23, 0.08, b * 0.16], [a * 0.23, 0.94, b * 0.16], 0.01, MAT.chrome); B.add(cyl(0.04, 0.04, 0.02, 14), MAT.dark, [a * 0.23, 0.04, b * 0.16], [Math.PI / 2, 0, 0]); } B.add(rbox(0.2, 0.05, 0.14, 0.01), MAT.sheet, [0.08, 0.386, 0]); B.build(hosp); }

// =============================== CARRIERS (pool) + glow ===============================
const glowT = tex(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.2, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,255,0.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
const glow = (col) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: col, transparent: true, depthWrite: false, depthTest: false, toneMapped: false })); s.renderOrder = 9; return s; };
const pool = [...Array(7)].map(() => { const c = buildCarrier(); hosp.add(c.group); const g = glow('#ffb300'); hosp.add(g); return { ...c, glow: g }; });
const place = (c, p, d) => { c.group.position.set(...p); c.group.quaternion.setFromUnitVectors(UP, V(d)); };
const FANG = {}; for (const l of [1, 2, 3]) { const L = K.LINES[l], g = glow(L.col); g.position.set(L.x - L.e * (L.vx + 0.1), L.vy - 0.6, ZC + 0.3); g.scale.setScalar(2.4); hosp.add(g); FANG[l] = g; }
const handVial = buildVial('#c8323c'); hosp.add(handVial);
// trail: small glowing beads left in the tube behind a running carrier (wide shots) + highlighted route in the first scene
const dotM = new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false, transparent: true, depthTest: false, opacity: 0.9 });
const inst = (n, r, parent, m) => { const i = new THREE.InstancedMesh(sph(r, 10, 8), m, n); i.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3); i.frustumCulled = false; parent.add(i); i.renderOrder = 5; return i; };
const trail = inst(420, 1, hosp, dotM), airB = inst(900, 1, hosp, new THREE.MeshBasicMaterial({ toneMapped: false })), airS = inst(3000, 1, stu, new THREE.MeshBasicMaterial({ toneMapped: false }));
airB.renderOrder = 1; airS.renderOrder = 1;
const mx = new THREE.Matrix4(), cc = new THREE.Color();
class Pen { constructor(i) { this.i = i; this.n = 0; } put(p, r, c) { if (this.n >= this.i.count0) return; mx.makeScale(r, r, r).setPosition(p[0], p[1], p[2]); this.i.setMatrixAt(this.n, mx); this.i.setColorAt(this.n, cc.set(c)); this.n++; } end() { this.i.count = this.n; this.i.instanceMatrix.needsUpdate = true; this.i.instanceColor.needsUpdate = true; } }
for (const i of [trail, airB, airS]) i.count0 = i.count;
const hsh = (k) => { const x = Math.sin(k * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const HI = '#ff9a3a', LO = '#5cb8ff', AT = '#dfe9f2', pc = (p) => (p > 1 ? '#' + new THREE.Color(AT).lerp(new THREE.Color(HI), clamp((p - 1) / 0.6)).getHexString() : '#' + new THREE.Color(AT).lerp(new THREE.Color(LO), clamp((1 - p) / 0.55)).getHexString());
// particle k of an air column: polar place in the bore
const inBore = (k, r) => { const a = hsh(k) * Math.PI * 2, q = Math.sqrt(hsh(k + 0.37)) * r; return [Math.cos(a) * q, Math.sin(a) * q]; };

const win = (t, a, b, d = 0.3) => ss(t, a, a + d) * (1 - ss(t, b - d, b));
// =============================== STUDIO ===============================
const SX = K.SX, SY = K.SY;
{
  const B = new Batch(); const wall = M({ color: '#24364c', roughness: 1 }), fl = M({ color: '#1c2a3c', roughness: 0.9 });
  B.add(box(40, 16, 0.2), wall, [6, 0, -3]); B.add(box(40, 0.2, 14), fl, [6, -1.35, 3.5]);
  for (let k = -3; k < 12; k++) B.add(box(0.03, 16, 0.03), M({ color: '#2e435c', roughness: 1 }), [k * 1.3, 0, -2.88]);
  // round pedestal of the open carrier
  B.add(cyl(0.34, 0.34, 0.05, 56), MAT.white, [SX.tab, SX.tabY - 0.025, 0]); B.add(cyl(0.05, 0.05, 1.3, 24), MAT.steel, [SX.tab, -0.6, 0]); B.add(cyl(0.25, 0.28, 0.04, 40), MAT.steel, [SX.tab, -1.23, 0]);
  // back half of the tube (cut away in front), cut edges, clamps
  const x0 = SX.mouth, x1 = SX.valve - 0.52, half = new THREE.CylinderGeometry(0.08, 0.08, x1 - x0, 40, 1, true, Math.PI / 2, Math.PI), inM = M({ color: '#35506e', roughness: 0.7, side: THREE.DoubleSide }); half.rotateZ(Math.PI / 2); half.rotateX(0);
  const hm = mesh(half, inM, [(x0 + x1) / 2, SY, 0], null, stu); hm.castShadow = false; stu.userData.half = hm;
  for (const s of [-1, 1]) B.add(box(x1 - x0, 0.0035, 0.004), MAT.chrome, [(x0 + x1) / 2, SY + s * 0.0785, 0]);
  B.add(cyl(0.05, 0.08, 0.1, 36, true), MAT.steel, [SX.valve - 0.47, SY, 0], [0, 0, -Math.PI / 2]);
  for (let x = x0 + 0.8; x < x1; x += 1.35) { B.add(rbox(0.05, 0.05, 0.2, 0.01), MAT.steel, [x, SY - 0.075, -0.16]); B.rod([x, SY - 0.1, -0.2], [x, -1.25, -0.2], 0.02, MAT.steel); }
  B.add(rbox(0.7, 0.55, 0.5, 0.02), MAT.motor, [SX.valve + 0.12, -0.962, -0.1]);
  B.build(stu);
}
const sTubeF = mesh((() => { const g = new THREE.CylinderGeometry(0.08, 0.08, SX.valve - 0.52 - SX.mouth, 40, 1, true, -Math.PI / 2, Math.PI); g.rotateZ(Math.PI / 2); return g; })(), clearMat('#cfe6f5', 0.03, 0.6), [(SX.mouth + SX.valve - 0.52) / 2, SY, 0], null, stu, false); sTubeF.renderOrder = 4;
const sCar = buildCarrier(); stu.add(sCar.group);
const sRig = buildRig(K, { clear: true, tubeEnd: -0.44, col: '#ffb13d' }); sRig.group.position.set(SX.valve, SY, 0); stu.add(sRig.group); const RP = rigPaths(K, -0.44);
// straw and paper ball: the same push, blown by mouth
const straw = new THREE.Group(); stu.add(straw); const SPY = -0.42, SPL = 1.15;
{ const t = mesh(cyl(0.045, 0.045, SPL, 32, true), clearMat('#ffd9d2', 0.16, 0.9), [-SPL / 2, 0, 0], [0, 0, Math.PI / 2], straw, false); t.renderOrder = 4; for (let k = 0; k < 12; k++) { const r = mesh(new THREE.TorusGeometry(0.0455, 0.0035, 6, 32), MAT.redB, [-SPL / 2 - SPL * (k / 11 - 0.5), 0, 0], [0, Math.PI / 2 + 0.35, 0], straw, false); } }
const pellet = mesh((() => { const g = new THREE.IcosahedronGeometry(0.041, 3), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const n = 1 - 0.14 * Math.abs(Math.sin(p.getX(i) * 190) * Math.cos(p.getY(i) * 170 + p.getZ(i) * 150)); p.setXYZ(i, p.getX(i) * n, p.getY(i) * n, p.getZ(i) * n); } g.computeVertexNormals(); return g; })(), M({ color: '#fbfaf5', roughness: 1, flatShading: true }), P0, null, straw);
const kid = buildStaff({ top: '#f0a030', pants: '#33475f', hair: '#1d1512', skin: '#e6b28e' }); const KS = 2.3; kid.group.scale.setScalar(KS); kid.group.rotation.y = -Math.PI / 2; straw.add(kid.group); kid.group.position.set(0.118 * KS, -1.525 * KS, 0); kid.pose({});

// two pressure gauges under the tube (left / right of the carrier)
const gauges = [6.42, 8.02].map((x, i) => { const g = new THREE.Group(); g.position.set(x, SY - 0.3, 0.02); stu.add(g); mesh(cyl(0.125, 0.125, 0.05, 48), MAT.steel, P0, [Math.PI / 2, 0, 0], g); const ft = tex(256, 256, (c) => { c.fillStyle = '#f6f8fa'; c.beginPath(); c.arc(128, 128, 128, 0, 7); c.fill(); c.lineWidth = 22; const A = (a, b, col) => { c.strokeStyle = col; c.beginPath(); c.arc(128, 128, 100, a * Math.PI / 180, b * Math.PI / 180); c.stroke(); }; A(150, 245, '#5cb8ff'); A(250, 290, '#c9d3dc'); A(295, 390, '#ff9a3a'); c.strokeStyle = '#33414f'; c.lineWidth = 4; for (let k = 0; k <= 12; k++) { const a = (150 + k * 20) * Math.PI / 180; c.beginPath(); c.moveTo(128 + Math.cos(a) * 72, 128 + Math.sin(a) * 72); c.lineTo(128 + Math.cos(a) * 86, 128 + Math.sin(a) * 86); c.stroke(); } }); mesh(new THREE.CircleGeometry(0.115, 48), new THREE.MeshBasicMaterial({ map: ft, color: '#dfe5ea' }), [0, 0, 0.0262], null, g, false); const nd = new THREE.Group(); nd.position.z = 0.031; g.add(nd); mesh(box(0.009, 0.085, 0.004), MAT.dark, [0, 0.034, 0], null, nd, false); mesh(cyl(0.013, 0.013, 0.01, 20), MAT.dark, P0, [Math.PI / 2, 0, 0], nd, false); mesh(cyl(0.012, 0.012, 0.13, 14), MAT.steel, [0, 0.175, -0.01], null, g); mesh(new THREE.TorusGeometry(0.125, 0.008, 8, 48), MAT.chrome, [0, 0, 0.026], null, g, false); return nd; });
function studioScene(t) {
  const x = K.carX(t), tip = ss(t, K.sIn[0], K.sIn[0] + 0.55), go = ss(t, K.sIn[0] + 0.45, K.sIn[1]), base = [SX.tab, SX.tabY + 0.2, 0], outP = [SX.mouth - 0.26, SY, 0];
  let p, d; if (t < K.sIn[1]) { p = K.mix(K.mix(base, [SX.tab + 0.02, SY + 0.02, 0], ss(t, K.sIn[0] - 0.1, K.sIn[0] + 0.3)), outP, tip); p = K.mix(p, [x, SY, 0], go); const f = tip * Math.PI / 2; d = [Math.sin(f), Math.cos(f), 0]; } else { p = [x, SY, 0]; d = [1, 0, 0]; }
  place(sCar, p, d);
  const l = K.lift(t); sCar.inner.position.y = l; sCar.setLid(1 - ss(t, T.paper + 0.55, T.paper + 0.85) );
  sCar.vials.forEach((v, i) => { const a = i < 2 ? T.hold - 0.5 + i * 0.18 : T.med - 0.35 + (i - 2) * 0.18, u = ss(t, a, a + 0.4); v.position.y = 0.055 + 0.18 * (1 - u); v.visible = t > a - 0.02; const s = clamp((t - a + 0.02) / 0.12); v.scale.setScalar(Math.max(0.01, s)); });
  { const a = T.paper - 0.35, u = ss(t, a, a + 0.4); sCar.paper.position.y = 0.055 + 0.18 * (1 - u); sCar.paper.visible = t > a - 0.02; sCar.paper.scale.setScalar(Math.max(0.01, clamp((t - a + 0.02) / 0.12))); }
  sCar.ringM.emissiveIntensity = 0.16 * ss(t, T.ring - 0.1, T.ring + 0.3) * (1 - ss(t, T.norope - 0.6, T.norope)); sCar.shell.emissiveIntensity = 0.12 + 0.5 * ss(t, T.hard - 0.3, T.hard) * (1 - ss(t, T.foam - 0.3, T.foam)); sCar.foam.material.emissive.set('#9fd0ff'); sCar.foam.material.emissiveIntensity = 0.12 * ss(t, T.foam - 0.2, T.foam + 0.2) * (1 - ss(t, T.hold - 0.2, T.hold + 0.3));
  const pr = K.press(t), fp = K.fPush(t), fs = K.fSuck(t); sRig.set(K.studioValve(t), (t - 24) * 9 * 1.0); sRig.lamp.emissiveIntensity = 1.6 * ss(t, T.fan - 0.2, T.fan + 0.2) * (1 - 0.6 * ss(t, T.back, T.back + 0.5)); const vg = win(t, T.valve - 0.1, T.sucks); sRig.valveGlow = vg;
  [pr.L, pr.R].forEach((P, i) => { gauges[i].rotation.z = -clamp((P - 1) / 0.75, -1, 1) * 1.7 + 0.02 * Math.sin(t * 13 + i); });
  // air in the big tube
  const A = new Pen(airS), xL = SX.mouth + 0.01, xR = SX.valve - 0.5, cx = p[0], tubeAir = ss(t, T.leak - 0.6, T.leak + 0.4), drift = 0.055 * Math.sin(1);
  if (tubeAir > 0.01) { const step = 0.0072, off = cx, wob = (k) => [0.006 * Math.sin(t * 2.1 + k), 0.006 * Math.cos(t * 1.7 + k * 1.3)];
    for (let k = -620; k < 620; k++) { const xo = (k + hsh(k + 0.71)) * step, X = off + xo, right = xo > 0; if (Math.abs(xo) < 0.2 + 0.006 || X < xL || X > xR) continue; const P = right ? pr.R : pr.L, dens = P / 1.75 * tubeAir; if (hsh(k * 1.7 + 3) > dens) continue; const [a, b] = inBore(k, 0.066), w = wob(k); A.put([X, SY + a + w[0], b * 0.8 + w[1]], 0.0068, pc(P)); } }
  // air through the blower: seconds of flow × speed
  const flowOn = ss(t, T.fan - 0.3, T.blow); if (flowOn > 0.01) { const suck = t > T.turnv + 0.3, ph = suck ? fs : fp, v = 0.55, segs = suck ? [[RP.suckA, 0.5], [RP.ring, 0.75], [RP.suckB, 1.12]] : [[RP.pushA, 1], [RP.ring, 1.3], [RP.pushB, 1.72]], fade = suck ? ss(t, T.turnv + 0.3, T.sucks) : flowOn * (1 - ss(t, T.valve, T.turnv + 0.2));
    segs.forEach(([q, P], j) => { const n = Math.floor(q.L / 0.016); for (let k = 0; k < n; k++) { if (hsh(k + j * 91) > (0.25 + P / 2) * fade) continue; const s = ((k * q.L / n + ph * v) % q.L + q.L) % q.L, a = K.pathAt(q, s), [u, w] = inBore(k + j * 400, 0.036), nn = [-a.d[1], a.d[0], 0]; A.put([SX.valve + a.p[0] + nn[0] * u, SY + a.p[1] + nn[1] * u, w], 0.0058, pc(P)); } }); }
  // straw
  const sv = ss(t, T.go + 0.1, T.straw + 0.35) * (1 - ss(t, T.valve - 0.35, T.valve + 0.1)); straw.visible = sv > 0.001; if (straw.visible) { straw.position.set(7.95, SPY - 1.5 * (1 - sv), 0.25); const px = -0.12 - 0.92 * seg(t, T.pellet - 0.45, T.valve - 0.4); pellet.position.set(px, 0, 0); pellet.rotation.z = -px * 9; kid.pose({ head: [0, 0] });
    for (let k = 0; k < 170; k++) { const xo = 0.045 + (k + hsh(k)) * 0.0066, X = px + xo; if (X > -0.01) continue; if (hsh(k + 0.2) > 0.8) continue; const [a, b] = inBore(k + 50, 0.034); A.put([7.95 + X, SPY - 1.5 * (1 - sv) + a, 0.25 + b], 0.0052, HI); } }
  A.end();
}


// =============================== HOSPITAL PER FRAME ===============================
function handOn(P, side, w, dirW, palmW, o) { const i = side > 0 ? 1 : 0; o.hand[i] = W2L(P, w); o.dir[i] = D2L(P, dirW); o.palm[i] = D2L(P, palmW); }
const rest = () => ({ hand: [null, null], dir: [null, null], palm: [null, null], curl: [0.4, 0.4], point: [0, 0], head: [0, 0], lean: 0, twist: 0 });
const mixP = (a, b, u) => [0, 1, 2].map((i) => lerp(a[i], b[i], u));
function nursePose(t) {
  const o = rest(), th = K.TH2, st = K.ST.ward, br = 0.006 * Math.sin(t * 1.9), rHand = [N0.x - 0.02, N0.y + 0.95, N0.z - 0.3], lHand = [N0.x - 0.12, N0.y + 0.98, N0.z + 0.27];
  // her left hand (toward the camera) holds the vial, then the carrier; the right hand steadies the carrier, then presses the key
  const v = K.vialAt(t), b = K.boxAt(t), gv = 1 - ss(t, T.vial2 + 0.4, T.vial2 + 0.7), gb = ss(t, th.grab - 0.35, th.grab) * (1 - ss(t, th.in + 0.02, th.in + 0.35));
  let L = mixP(lHand, [v[0] + 0.105, v[1] + 0.05, v[2] + 0.02], gv); L = mixP(L, [b[0] + 0.16, b[1] - 0.02, b[2] + 0.115], gb);
  const R1 = mixP(rHand, [b[0] + 0.19, b[1] + 0.03, b[2] - 0.075], ss(t, 8.7, 9.3) * (1 - ss(t, th.in - 0.28, th.in - 0.05))); const key = [st.x + 0.29, st.y0 + K.BAY - 0.2 + 0.78, st.z + 0.095];
  const pr = ss(t, th.press[0] - 0.4, th.press[0] - 0.08) * (1 - ss(t, th.press[1], th.press[1] + 0.4)), tap = 0.02 * Math.max(0, Math.sin((t - th.press[0]) * 19)) * (t > th.press[0] && t < th.press[1] ? 1 : 0);
  const R2 = mixP(R1, [key[0] + 0.13, key[1] - 0.02, key[2] + 0.11 + tap], pr);
  handOn(nurse, 1, L, mixP([-0.95, -0.1, -0.25], [-1, 0.05, -0.35], gb), mixP([0.1, -0.15, -1], [-0.2, 0, -1], gb), o); handOn(nurse, -1, R2, mixP([-1, 0, 0.1], [-0.74, 0.12, -0.66], pr), mixP([0.0, 0, 1], [-0.3, -1, 0], pr), o);
  if (gv < 0.02 && gb < 0.02) { o.dir[1] = null; o.palm[1] = null; } if (t < 8.6) { o.dir[0] = null; o.palm[0] = null; }
  o.curl = [0.35, lerp(0.4, 0.85, Math.max(gv, 0))]; if (gb > 0.5) o.curl = [0.3, 0.35]; o.point = [pr > 0.3 ? 1 : 0, 0];
  const look = t < 8 ? [0.12, 0.05 + 0.25 * ss(t, 2.4, 3.2)] : [0.42 - 0.35 * ss(t, 10.9, 11.3), 0.15 - 0.5 * ss(t, 10.2, 10.7)]; o.head = [look[0] + br, look[1]]; o.lean = 0.05 + 0.13 * ss(t, 10.1, 10.5) * (1 - 0.5 * ss(t, 11.6, 12)); o.twist = -0.3 * ss(t, 10.1, 10.5) + br;
  if (t > T.fly2 - 0.2 && t < S[2]) o.head = [-0.25 * ss(t, T.fly2 - 0.2, T.fly2 + 0.3) + 0.05, -0.3];
  nurse.pose(o);
}
function techPose(t, c) {
  const o = rest(), P = tech, s = K.ST.lab, u = ss(t, T.land + 0.95, T.land + 1.4), br = 0.005 * Math.sin(t * 1.7);
  const b = c || [s.x, K.BAY, s.z]; const l = [P.g.position.x - 0.16, 1.0, P.g.position.z + 0.26], r = [P.g.position.x - 0.08, 0.98, P.g.position.z - 0.24], on = u * (c ? 1 : 1 - ss(t, 76.4, 77));
  handOn(P, 1, mixP(l, [b[0] + 0.165, b[1] - 0.05, b[2] + 0.12], on), mixP([-0.7, -0.7, 0.2], [-1, 0.05, -0.3], on), mixP([0, -0.3, -1], [-0.2, 0, -1], on), o); handOn(P, -1, mixP(r, [b[0] + 0.19, b[1] + 0.06, b[2] - 0.03], on), mixP([-0.7, -0.7, 0], [-1, 0.05, 0.1], on), [0, 0, 1], o);
  o.curl = [0.35, 0.35]; o.head = [0.3 + br, -0.25 + 0.3 * u]; o.lean = 0.04 + 0.1 * u; P.pose(o);
}
function otherPose(k, t) { const P = other[k], s = K.ST[k], o = rest(), ev = { er: [T.er, T.two, 107], or: [T.or, T.two, 112], pharm: [T.ph, 112.6], icu: [93.3, 104] }[k], id = { er: 0, or: 1, pharm: 2, icu: 3 }[k]; let u = 0; for (const e of ev) u = Math.max(u, win(t, e - 0.3, e + 1.1, 0.4)); const b = [s.x, s.y0 + K.BAY, s.z], br = 0.02 * Math.sin(t * 1.5 + id * 2);
  handOn(P, 1, mixP([P.g.position.x - 0.18, s.y0 + 1.0 + br, P.g.position.z + 0.25], [b[0] + 0.17, b[1], b[2] + 0.13], u), [-1, -0.25 + 0.25 * u, -0.2], [-0.1, 0, -1], o); handOn(P, -1, mixP([P.g.position.x - 0.12, s.y0 + 0.96 - br, P.g.position.z - 0.2], [b[0] + 0.2, b[1] + 0.04, b[2] - 0.0], u), [-1, -0.25 + 0.25 * u, 0.1], [0, 0, 1], o); o.head = [0.2 - 0.1 * u, 0.1 * Math.sin(t * 0.6 + id)]; o.lean = 0.06 * u; P.pose(o); }

const ringSpin = { 1: 0, 2: 0, 3: 0 };
function hospScene(t, C) {
  const cs = K.carriers(t), far = clamp((K.len(K.sub(C.pos, C.tgt)) - 6) / 30), hookEarly = t < S[2] && t < K.TH2.in;
  // ---- first scene: carrier on the trolley, vial in the hand
  let n = 0; const show = (c, p, d, o = {}) => { const m = pool[n++]; m.group.visible = true; m.group.scale.setScalar(o.sc ?? 1); place(m, p, d); m.setLid(o.lid || 0); m.vials.forEach((v, i) => { v.visible = !(o.hide && i === 0); v.position.y = 0.055; }); m.capM.color.set(o.urgent ? '#e03a30' : '#f2b632'); m.glow.material.color.set(o.urgent ? '#ff2f1c' : '#ffb300'); const gs = (o.glow ?? 1) * far; m.glow.visible = gs > 0.01; m.glow.position.set(...p); m.glow.scale.setScalar(1.15 * (o.pulse || 1)); m.glow.material.opacity = 0.95 * gs * (o.sc ?? 1); m.rings.forEach((r) => {}); };
  let labBox = null;
  if (t < S[2]) { const put = ss(t, T.vial2 + 0.38, T.vial2 + 0.42), v = K.vialAt(t); if (t < K.TH2.in) show(null, K.boxAt(t), [0, 1, 0], { lid: 1 - ss(t, ...K.TH2.lid), hide: t < T.vial2 + 0.4, glow: 0 }); handVial.visible = t < T.vial2 + 0.4; handVial.position.set(...v); }
  else handVial.visible = false;
  for (const c of cs) { if (c.id === 'hook' && t < K.TH2.in) continue; let p = c.p, d = c.d; if (c.id === 'hero' && t > T.land + 1.35) { const u = ss(t, T.land + 1.4, T.land + 2.1), b = [K.ST.lab.x, K.BAY, K.ST.lab.z]; p = K.mix(K.mix(b, K.add(b, [0.0, 0.05, 0.3]), ss(t, T.land + 1.4, T.land + 1.8)), [K.ST.lab.x + 0.16, K.BAY + 0.12, K.ST.lab.z + 0.5], ss(t, T.land + 1.7, T.land + 2.5)); labBox = p; }
    show(c, p, d, { urgent: c.urgent, sc: Math.max(0.01, c.show ?? 1), pulse: c.moving ? 1 : 1 + 0.12 * Math.sin(t * 5) }); }
  for (; n < pool.length; n++) { pool[n].group.visible = false; pool[n].glow.visible = false; }
  for (const s of SEN) { let hit = 0; for (const c of cs) if (c.line === s.q.line && c.moving) hit = Math.max(hit, 1 - ss(K.len(K.sub(c.p, s.q.p)), 0.4, 2.2)); s.hit = hit; }
  // ---- trail beads
  const Tr = new Pen(trail); if (far > 0.05) { for (const c of cs) { if (!c.moving || Math.abs(c.v) < 0.2) continue; const col = c.urgent ? '#ff4a30' : '#ffc02a', nT = 26, ln = clamp(Math.abs(c.v) * 0.16, 0, 1.5); for (let k = 1; k <= nT; k++) { const s = c.s - c.dir * ln * k / nT; if (s < 0.3 || s > c.path.L) continue; Tr.put(K.pathAt(c.path, s).p, 0.15 * (1 - k / (nT + 2)) * far, col); } }
    if (t < 8) { const u = seg(t, T.other1 - 0.5, T.floors1 + 0.6), out = 1 - ss(t, 6.6, 7.3); if (u > 0 && out > 0) { const LA = K.FP.ward.sIn, LB = K.FP.lab.sIn, Lt = LA + LB, e = u * Lt; for (let s = 0.5; s < e; s += 0.17) { const p = s < LA ? K.pathAt(K.FP.ward, s).p : K.pathAt(K.FP.lab, Lt - s).p; Tr.put(p, 0.1 * out, '#ffc21f'); } } } }
  const sgw = win(t, T.sens - 0.3, S[K.IX.end] + 0.6, 0.5) * ss(far, 0.4, 0.8); if (sgw > 0.01) for (const s of SEN) Tr.put(s.q.p, (0.13 + 0.12 * (s.hit || 0)) * sgw, s.hit > 0.15 ? '#3dff8f' : '#ffffff');
  Tr.end();
  // ---- lines: diverters, blowers, tube brightness
  for (const l of [1, 2, 3]) { DV[l].set(K.divAngle(l, t)); const m = K.mode(l, t); RG[l].set(K.valveAng(l, t), t * 9); const z = far * ss(t, T.lines - 0.3, T.lines + 0.4), fan = win(t, T.fans - 0.2, T.fans + 1.6, 0.4); RG[l].lamp.emissiveIntensity = 0.25 + Math.abs(m) * 0.9 + fan * 2.4; tubeM[l].userData.u.a0.value = 0.13 + 0.42 * far; tubeM[l].emissiveIntensity = 0.15 + 0.35 * far + 0.35 * z; FAT[l].visible = far > 0.32; FAT[l].material.opacity = 0.85 * ss(far, 0.32, 0.8); FANG[l].visible = fan * far > 0.01; FANG[l].material.opacity = 0.85 * fan * far; DV[l].sm.emissiveIntensity = l === 1 ? 0.15 + 0.7 * win(t, T.curved - 0.2, 64.3, 0.4) : 0.15; }
  // ---- stations: doors open while loading/unloading, light
  for (const k in STN) { let open = 0; if (k === 'ward') { open = t < S[2] ? 1 - ss(t, ...K.TH2.door) : 0; } if (k === 'lab') open = ss(t, T.land + 0.7, T.land + 1.15) * (1 - ss(t, 77.5, 78)); STN[k].setDoor(open); const near = cs.some((c) => K.len(K.sub(c.p, [K.ST[k].x, K.ST[k].y0 + K.BAY, K.ST[k].z])) < 1.2); STN[k].led.emissiveIntensity = near ? 2.2 : 0.7; STN[k].keyM.emissiveIntensity = k === 'ward' && t > K.TH2.press[0] && t < S[2] ? 1.6 : 0.4; }
  const sg = ss(t, T.sens - 0.3, T.sens + 0.3) * (1 - ss(t, S[K.IX.end], S[K.IX.end] + 1)); for (const s of SEN) { let hit = 0; for (const c of cs) if (c.line === s.q.line && c.moving) { const d = K.len(K.sub(c.p, s.q.p)); hit = Math.max(hit, 1 - ss(d, 0.25, 1.1)); } s.m.emissiveIntensity = 0.15 + 0.7 * sg + 3 * hit; s.g.scale.setScalar(1 + (0.9 * sg + 1.3 * hit * sg) * far); }
  // ---- air near the hero carrier, visible reversal at the diverter
  const A = new Pen(airB); const h = cs.find((c) => c.id === 'hero'); if (h && t > T.leave - 1.0 && t < T.land + 1.2) { const on = ss(t, T.leave - 1.0, T.leave - 0.2) * (1 - ss(t, T.land + 0.5, T.land + 1.2)), m = K.mode(1, t), q = t < 63.2 ? K.FP.ward : K.FP.lab, hs = t >= 63.2 && t < K.tPush ? q.sPark : h.s, swg = t > T.swing - 0.15 && t < 63.68, sq = ss(t, T.weak, T.squeeze) * (h.dir < 0 ? 1 : 0), suck = h.dir > 0, slip = suck ? K.hA(t) * 0.16 : -K.hB(t) * 0.16;
    for (let k = -230; k < 230; k++) { let o = (k + hsh(k + 0.3)) * 0.0135; const wide = 3.1; o = ((o + slip + wide) % (2 * wide) + 2 * wide) % (2 * wide) - wide; let P = suck ? (o > 0 ? 1 + 0.72 * m : 1) : (o > 0 ? 1 + 0.75 * m : 1); if (!suck && o < 0) { o = -0.2 - (-o - 0.2) * (1 - 0.55 * sq * Math.exp(-(-o) / 1.1)); P = 1 + 0.62 * sq * Math.exp((o + 0.2) / 0.5); } if (Math.abs(o) < 0.206) continue; const s = hs + o; if (swg && s > q.sIn - 0.05 && s < q.sOut + 0.05) continue; if (s < 0.1 || s > q.L - 0.05) continue; if (hsh(k * 1.3 + 7) > (0.3 + P * 0.4) * on * (1 - ss(Math.abs(o), 2.4, 3.1))) continue; const a = K.pathAt(q, s), nn = K.nrm([-a.d[1] + 1e-4, a.d[0], 0]), bb = [a.d[1] * nn[2] - a.d[2] * nn[1], a.d[2] * nn[0] - a.d[0] * nn[2], a.d[0] * nn[1] - a.d[1] * nn[0]], [u, w] = inBore(k, 0.066); A.put([a.p[0] + nn[0] * u + bb[0] * w, a.p[1] + nn[1] * u + bb[1] * w, a.p[2] + nn[2] * u + bb[2] * w], 0.0062, pc(P)); }
    // bypass pipe between trunk and valve: the stream turns round
    const bp = K.LINES[1].bp, fl = suck ? K.hA(Math.min(t, 59.9)) + 0.0 : -K.hB(t); const f2 = t < 59.9 ? fl * 0.5 : t < 63.0 ? K.hA(59.9) * 0.5 : K.hA(59.9) * 0.5 - (t - 63.0) * 0.8; if (Math.abs(t - 62) < 5) for (let k = 0; k < 130; k++) { const s = ((k * bp.L / 130 + f2) % bp.L + bp.L) % bp.L, a = K.pathAt(bp, s), [u, w] = inBore(k + 900, 0.032); if (hsh(k) > 0.35 + 0.6 * Math.abs(m)) continue; A.put([a.p[0] - a.d[1] * u, a.p[1] + a.d[0] * u, a.p[2] + w], 0.0056, pc(1 + 0.72 * m)); } }
  A.end();
  nursePose(t); techPose(t, labBox); for (const k in other) otherPose(k, t);
  for (const p of PLATES) { const a = ss(far, 0.3, 0.6); p.visible = a > 0.01; p.material[4].opacity = a; }
  sky.position.set(C.pos[0], 0, C.pos[2]);
}

// =============================== FRAME ===============================
function GLR(t) {
  const C = K.cam(t); stu.visible = C.studio; hosp.visible = !C.studio;
  if (C.studio) studioScene(t); else hospScene(t, C);
  cam.fov = C.fov; cam.position.set(...C.pos); cam.up.set(0, 1, 0); cam.lookAt(...C.tgt); const d = K.len(K.sub(C.pos, C.tgt)); cam.near = clamp(d * 0.05, 0.03, 1); cam.far = C.studio ? 60 : 420; cam.setViewOffset(1080, 1920, 0, -K.VY, 1080, 1920); cam.updateProjectionMatrix();
  scene.background = new THREE.Color(C.studio ? '#1b2838' : '#dfe8ef');
  const r = clamp(d * 0.75, 2.2, 17), k = 2 * r / 2048 * 8, q = (v) => Math.round(v / k) * k, c = [q(C.tgt[0]), q(C.tgt[1]), q(C.tgt[2])], dir = C.studio ? [-0.35, 0.8, 0.75] : [0.22, 0.5, 1], L = K.nrm(dir); sun.intensity = C.studio ? 1.9 : 2.0; sun.position.set(c[0] + L[0] * 40, c[1] + L[1] * 40, c[2] + L[2] * 40); sun.target.position.set(...c); const sc = sun.shadow.camera; sc.left = -r; sc.right = r; sc.top = r; sc.bottom = -r; sc.near = 5; sc.far = 80; sc.updateProjectionMatrix(); sun.shadow.normalBias = 0.004 * r;
  scene.environmentIntensity = C.studio ? 0.5 : 0.55; R.shadowMap.needsUpdate = true; R.render(scene, cam);
}
window.GLR = GLR; GLR(window.__clock ? window.__clock.t : 0); window.__ready = true;
