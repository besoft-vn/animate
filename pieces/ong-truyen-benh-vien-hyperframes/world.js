// WebGL world of the film (Three.js r170, SwiftShader-friendly). Everything that moves comes from ot-time.js.
import * as THREE from 'three';
import { MAT, M, Batch, FURN, mesh, box, rbox, cyl, sph, sweep, clearMat, tex, prng, between, buildCarrier, buildVial, buildStation, buildRig, rigPaths, RIG, buildDiverter, buildStaff, makeEnv, gripAt } from './models.js';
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
  const B = new Batch(), A = [-8, -0.9], Bx = [1, 8], zb = -3.3, plaster = M({ color: '#a9bfc8', roughness: 0.92 }), facade = M({ color: '#e9e4da', roughness: 0.9 }), band = MAT.blue;
  for (const [x0, x1] of [A, Bx]) {
    const w = x1 - x0, xc = (x0 + x1) / 2, right = x0 > 0;
    for (let f = 0; f <= 3; f++) { const y = f * H; B.add(box(w + 0.4, 0.28, 3.55), f ? MAT.slab : MAT.slabCut, [xc, y - 0.14, -1.72]); B.add(box(w + 0.4, 0.28, 0.02), MAT.slabCut, [xc, y - 0.14, 0.06]); if (f < 3) B.add(box(w, 0.012, 3.3), MAT.floors[f], [xc, y + 0.006, -1.65]); if (f) { B.add(box(w, 0.02, 3.3), MAT.ceil, [xc, y - 0.291, -1.65]); for (let k = 0; k < 3; k++) B.add(box(1.2, 0.02, 0.3), MAT.lamp, [x0 + w * (k + 0.5) / 3, y - 0.305, -1.15]); } }
    B.add(box(w + 0.4, 0.3, 3.55), MAT.slab, [xc, 16.35, -1.72]); B.add(box(w + 0.6, 0.5, 0.12), facade, [xc, 16.7, -3.45]); for (const s of [-1, 1]) B.add(box(0.12, 0.5, 3.6), facade, [xc + s * (w / 2 + 0.2), 16.7, -1.7]);
    for (let f = 0; f < 3; f++) { B.add(box(w, H - 0.28, 0.1), f === 1 ? M({ color: '#9db9ba', roughness: 0.92 }) : plaster, [xc, f * H + (H - 0.28) / 2, zb - 0.05]); B.add(box(w, 0.12, 0.02), MAT.off, [xc, f * H + 0.07, zb + 0.01]); B.add(box(w, 0.09, 0.02), band, [xc, f * H + 1.02, zb + 0.006]); }
    B.add(box(w, 16.2 - YT, 0.1), M({ color: '#4c5c69', roughness: 0.95 }), [xc, (16.2 + YT) / 2, zb - 0.05]); B.add(box(w, 0.012, 3.3), M({ color: '#5b6871', roughness: 0.85 }), [xc, YT + 0.006, -1.65]);
    const gap = [12.0, 13.3];   // opening of the pipe bridge in the inner side wall
    for (const s of [-1, 1]) { const x = xc + s * (w / 2 + 0.1), inner = (s > 0) !== right; if (!inner) B.add(box(0.2, 16.5, 3.55), facade, [x, 8.25, -1.72]); else { B.add(box(0.2, gap[0], 3.55), facade, [x, gap[0] / 2, -1.72]); B.add(box(0.2, 16.5 - gap[1], 3.55), facade, [x, (16.5 + gap[1]) / 2, -1.72]); B.add(box(0.2, gap[1] - gap[0], 1.75), facade, [x, (gap[0] + gap[1]) / 2, -0.82]); } }
  }
  // pipe bridge
  B.add(box(1.9, 0.1, 1.75), MAT.slab, [0.05, 11.95, -2.55]); B.add(box(1.9, 0.08, 1.75), MAT.slab, [0.05, 13.36, -2.55]); B.add(box(1.9, 1.4, 0.05), M({ color: '#4c5c69', roughness: 0.9 }), [0.05, 12.65, -3.4]); for (const x of [-0.85, 0.05, 0.95]) B.rod([x, 12.0, -3.35], [x, 13.32, -3.35], 0.025, MAT.steel); B.rod([-0.9, 12.55, -1.72], [1.0, 12.55, -1.72], 0.018, MAT.steel);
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
  // dark service wall behind the risers of block B
  { const m = M({ color: '#3d5263', roughness: 0.9 }); for (let f = 0; f < 3; f++) B.add(box(1.75, H - 0.28, 0.03), m, [1.875, f * H + (H - 0.28) / 2, -3.27]); }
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
  // forecourt: car park, hedges, ambulance, lamps, young trees
  B.add(box(200, 0.06, 10.5), M({ color: '#565f66', roughness: 0.95 }), [0, -1.43, 15.4]); B.add(box(200, 0.5, 0.7), MAT.green2, [0, -1.2, 10.05]);
  for (let k = -9; k <= 9; k++) for (const z of [12.7, 18.2]) B.add(box(0.1, 0.02, 4.4), MAT.white, [k * 2.7, -1.39, z]);
  const paint = ['#c9d2d9', '#2f5f94', '#a53a33', '#e9ecee', '#3b444c', '#5e8a6a', '#d0a23a'].map((c) => M({ color: c, roughness: 0.35, metalness: 0.3 })), glassM = M({ color: '#1d2a35', roughness: 0.15 });
  const car = (x, z, m) => { B.add(rbox(1.75, 0.62, 4.1, 0.16), m, [x, -0.9, z]); B.add(rbox(1.5, 0.56, 2.1, 0.2), glassM, [x, -0.42, z - 0.15]); B.add(rbox(1.42, 0.08, 1.6, 0.03), m, [x, -0.14, z - 0.15]); for (const a of [-1, 1]) for (const b of [-1, 1]) B.add(cyl(0.32, 0.32, 0.2, 18), MAT.dark, [x + a * 0.8, -1.08, z + b * 1.3], [0, 0, Math.PI / 2]); for (const a of [-1, 1]) B.add(rbox(0.34, 0.14, 0.04, 0.015), MAT.lamp, [x + a * 0.58, -0.86, z + 2.05]); };
  [-8, -7, -5, -4, -2, 1, 2, 4, 6, 7].forEach((k, i) => car(k * 2.7 + 1.35, 12.7, paint[i % 7])); [-9, -6, -5, -3, -1, 0, 3, 5, 6, 8].forEach((k, i) => car(k * 2.7 + 1.35, 18.2, paint[(i * 3 + 2) % 7]));
  { const x = -5.2, z = 8.6; B.add(rbox(3.4, 1.9, 1.95, 0.08), MAT.white, [x + 0.7, -0.05, z]); B.add(rbox(1.7, 1.35, 1.9, 0.14), MAT.white, [x - 1.75, -0.35, z]); B.add(rbox(0.75, 0.55, 1.93, 0.05), glassM, [x - 1.9, -0.02, z]); B.add(box(5.0, 0.24, 1.97), MAT.blue, [x - 0.05, -0.42, z]); B.add(box(0.8, 0.22, 0.02), MAT.blue, [x + 0.9, 0.36, z + 0.985]); B.add(box(0.22, 0.8, 0.02), MAT.blue, [x + 0.9, 0.36, z + 0.985]); B.add(rbox(0.3, 0.14, 1.2, 0.04), MAT.blue, [x - 1.35, 0.42, z]); for (const dx of [-1.7, 1.5]) for (const s of [-1, 1]) B.add(cyl(0.38, 0.38, 0.24, 20), MAT.dark, [x + dx, -1.05, z + s * 0.9], [Math.PI / 2, 0, 0]); }
  for (const x of [-11, 0, 11]) { B.rod([x, -1.4, 9.9], [x, 2.6, 9.9], 0.06, MAT.mid); B.add(rbox(0.9, 0.1, 0.3, 0.03), MAT.lamp, [x, 2.62, 9.9]); }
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
const N0 = K.NURSE, nurse = mk({ top: '#2f9e97', pants: '#2f9e97', bun: 1, glove: '#7fb4d8', steth: 1, blush: 1, skin: '#e8b48e' }, N0.x, N0.y, N0.z, N0.ry);
const tech = mk({ top: '#4b86c6', pants: '#33475f', coat: 1, glasses: 1, mask: 1, glove: '#7fb4d8', hair: '#26201c' }, K.ST.lab.x + 0.6, 0, K.ST.lab.z + 0.46, -1.25);
const other = {
  lab2: mk({ top: '#4b86c6', pants: '#33475f', coat: 1, hair: '#2a1a12', skin: '#e3b08c', glove: '#7fb4d8' }, K.ST.lab2.x + 0.6, 0, K.ST.lab2.z + 0.46, -1.25),
  er: mk({ top: '#b5453f', pants: '#3a4353', hair: '#17120f', skin: '#d79c74', steth: 1 }, K.ST.er.x + 0.6, 0, K.ST.er.z + 0.46, -1.25), or: mk({ top: '#3f8f6a', pants: '#3f8f6a', capC: '#5fae88', mask: 1, glove: '#e9e4d2' }, K.ST.or.x + 0.6, H, K.ST.or.z + 0.46, -1.25),
  pharm: mk({ top: '#7a8aa0', pants: '#39424f', coat: 1, hair: '#2a1a12', bun: 1, skin: '#e8b796' }, K.ST.pharm.x + 0.6, H, K.ST.pharm.z + 0.46, -1.25), icu: mk({ top: '#5b78b8', pants: '#5b78b8', mask: 1, capC: '#8fa9dc' }, K.ST.icu.x + 0.6, 2 * H, K.ST.icu.z + 0.46, -1.25),
};
const surg = mk({ top: '#3f8f6a', pants: '#3f8f6a', capC: '#5fae88', mask: 1, glove: '#e9e4d2', skin: '#d9a27c' }, -2.75, H, -2.25, 0.1); surg.pose({ lean: 0.28, head: [0.35, 0], hand: [[-0.2, 1.18, 0.42], [0.12, 1.18, 0.42]], dir: [[0.2, -0.4, 1], [-0.2, -0.4, 1]] });
const lt = mk({ top: '#6d7f98', pants: '#39424f', coat: 1, glasses: 1, hair: '#1c1613', bun: 1, glove: '#7fb4d8' }, 2.5, 0, -1.98, 0.1); lt.pose({ lean: 0.2, head: [0.35, 0], hand: [[-0.2, 1.02, 0.34], [0.12, 1.05, 0.36]], dir: [[0.3, -0.3, 1], [-0.2, -0.3, 1]] });
// the nurse's trolley
const TROL = new THREE.Group(); hosp.add(TROL); { const B = new Batch(); B.at(K.CARTP[0], K.CARTP[1] - 0.9, K.CARTP[2]); for (const y of [0.35, 0.89]) B.add(rbox(0.5, 0.02, 0.36, 0.006), MAT.chrome, [0, y, 0]); for (const a of [-1, 1]) for (const b of [-1, 1]) { B.rod([a * 0.23, 0.08, b * 0.16], [a * 0.23, 0.94, b * 0.16], 0.01, MAT.chrome); B.add(cyl(0.04, 0.04, 0.02, 14), MAT.dark, [a * 0.23, 0.04, b * 0.16], [Math.PI / 2, 0, 0]); } B.add(rbox(0.2, 0.05, 0.14, 0.01), MAT.sheet, [0.08, 0.386, 0]); B.build(TROL); }

// =============================== CARRIERS (pool) + glow ===============================
const glowT = tex(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.2, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,255,0.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
const glow = (col) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: col, transparent: true, depthWrite: false, depthTest: false, toneMapped: false })); s.renderOrder = 9; return s; };
const pool = ['blood', 'blood', 'blood', 'med', 'med', 'jar', 'jar'].map((load) => { const c = buildCarrier({ load }); hosp.add(c.group); const g = glow('#ffb300'); hosp.add(g); return { ...c, load, glow: g }; });
const place = (c, p, d) => { c.group.position.set(...p); c.group.quaternion.setFromUnitVectors(UP, V(d)); };
const SGL = {}; for (const k in K.ST) { const s = K.ST[k], g = glow('#ff2a1c'); g.position.set(s.x + 0.29, s.y0 + K.BAY + 0.86, s.z + 0.05); g.scale.setScalar(0.3); g.material.opacity = 0.55; g.visible = false; hosp.add(g); SGL[k] = g; }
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
// straw and paper ball: the same push, blown by mouth (life size, own close shot)
const straw = new THREE.Group(); stu.add(straw); straw.position.set(K.SPX, K.SPY_, 0); const SPL = 0.2, SR_ = 0.0042;   // real drinking straw: 8,4 mm × 200 mm
{ const t = mesh(cyl(SR_, SR_, SPL, 28, true), clearMat('#ffd9d2', 0.2, 0.95), [-SPL / 2, 0, 0], [0, 0, Math.PI / 2], straw, false); t.renderOrder = 4; for (let k = 0; k < 14; k++) mesh(new THREE.TorusGeometry(SR_, 0.0003, 6, 28), MAT.redB, [-SPL + 0.004 + (SPL - 0.026) * k / 13, 0, 0], [0, Math.PI / 2 + 0.5, 0], straw, false); }
const pellet = mesh((() => { const g = new THREE.IcosahedronGeometry(0.0039, 3), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const n = 1 - 0.16 * Math.abs(Math.sin(p.getX(i) * 1900) * Math.cos(p.getY(i) * 1700 + p.getZ(i) * 1500)); p.setXYZ(i, p.getX(i) * n, p.getY(i) * n, p.getZ(i) * n); } g.computeVertexNormals(); return g; })(), M({ color: '#fbfaf5', roughness: 1, flatShading: true }), P0, null, straw);
const kid = buildStaff({ top: '#f0a030', pants: '#33475f', hair: '#1d1512', skin: '#e6b28e', noLips: 1, noEyes: 1 }); kid.group.rotation.y = -Math.PI / 2; straw.add(kid.group); kid.group.position.set(0.086, -1.5405, 0);
const pout = mesh(new THREE.TorusGeometry(0.0058, 0.0034, 24, 48), M({ color: '#c47a70', roughness: 0.6 }), [0.0004, 0, 0], [0, Math.PI / 2, 0], straw, false); pout.scale.set(1.45, 0.92, 1.25);
// close shot: only nose, lips and chin are in the picture → a face drawn from its side profile (mouth = origin) and a smooth shirt; the small staff figure is hidden
kid.group.visible = false; mesh(sph(1, 64, 48), M({ color: '#f0a030', roughness: 0.85 }), [0.108, -0.305, 0], null, straw).scale.set(0.105, 0.2, 0.17);
{ const PR = [[0.012, 0.085], [0.012, 0.062], [0.0125, 0.045], [0.011, 0.03], [0.0085, 0.016], [0.005, 0.0085], [0.001, 0.005], [0.0005, 0], [0.002, -0.0055], [0.0075, -0.0095], [0.0105, -0.0135], [0.0085, -0.0205], [0.0075, -0.027], [0.0095, -0.0345], [0.0165, -0.0405], [0.03, -0.0445], [0.05, -0.047], [0.08, -0.049]];
  const cv = new THREE.CatmullRomCurve3(PR.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal'), n = 160, m = 120, P = [], I = [], bump = (y, k) => { if (y <= k[0][0]) return 0; for (let q = 1; q < k.length; q++) if (y < k[q][0]) { const A = k[Math.max(0, q - 2)], B = k[q - 1], C = k[q], E = k[Math.min(k.length - 1, q + 1)], h = C[0] - B[0], v = (y - B[0]) / h, m1 = q > 1 ? (C[1] - A[1]) / (C[0] - A[0]) * h : 0, m2 = q < k.length - 1 ? (E[1] - B[1]) / (E[0] - B[0]) * h : 0; return Math.max(0, (2 * v ** 3 - 3 * v * v + 1) * B[1] + (v ** 3 - 2 * v * v + v) * m1 + (3 * v * v - 2 * v ** 3) * C[1] + (v ** 3 - v * v) * m2); } return 0; };
  const NO = [[0.0095, 0], [0.0155, 0.0135], [0.021, 0.0175], [0.027, 0.0152], [0.045, 0.0072], [0.06, 0.003], [0.075, 0]], AL = [[0.0095, 0], [0.0165, 0.0065], [0.0225, 0.005], [0.03, 0]];
  for (let a = 0; a <= n; a++) { const c = cv.getPoint(a / n), y = c.y, w = 0.034 + 0.016 * ss(y, -0.045, 0.03); for (let b = 0; b <= m; b++) { const z = w * Math.sin((b / m - 0.5) * Math.PI), sg = 0.0062 + 0.0022 * (1 - ss(y, 0.02, 0.05)); // away from the middle the lip and chin folds melt into one smooth cheek
      const chk = 0.0085 + 0.004 * ss(y, 0.0, 0.04), fx = y > -0.036 && y < 0.02 ? lerp(c.x, chk, ss(Math.abs(z), 0.006, 0.021) * ss(y, -0.036, -0.026) * (1 - ss(y, 0.01, 0.02))) : c.x;
      P.push(fx + 0.075 * (1 - Math.sqrt(Math.max(0, 1 - (z / w) ** 2))) - bump(y, NO) * Math.exp(-((z / sg) ** 2)) - bump(y, AL) * Math.exp(-(((Math.abs(z) - 0.0105) / 0.0042) ** 2)), y, z); } }
  for (let a = 0; a < n; a++) for (let b = 0; b < m; b++) { const q = a * (m + 1) + b; I.push(q, q + 1, q + m + 1, q + 1, q + m + 2, q + m + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); mesh(g, M({ color: '#e6b28e', roughness: 0.6, side: THREE.DoubleSide }), P0, null, straw); }

// two pressure gauges under the tube (left / right of the carrier)
const gauges = [6.42, 8.02].map((x, i) => { const g = new THREE.Group(); g.position.set(x, SY - 0.3, 0.02); stu.add(g); mesh(cyl(0.125, 0.125, 0.05, 48), MAT.steel, P0, [Math.PI / 2, 0, 0], g); const ft = tex(256, 256, (c) => { c.fillStyle = '#f6f8fa'; c.beginPath(); c.arc(128, 128, 128, 0, 7); c.fill(); c.lineWidth = 22; const A = (a, b, col) => { c.strokeStyle = col; c.beginPath(); c.arc(128, 128, 100, a * Math.PI / 180, b * Math.PI / 180); c.stroke(); }; A(150, 245, '#5cb8ff'); A(250, 290, '#c9d3dc'); A(295, 390, '#ff9a3a'); c.strokeStyle = '#33414f'; c.lineWidth = 4; for (let k = 0; k <= 12; k++) { const a = (150 + k * 20) * Math.PI / 180; c.beginPath(); c.moveTo(128 + Math.cos(a) * 72, 128 + Math.sin(a) * 72); c.lineTo(128 + Math.cos(a) * 86, 128 + Math.sin(a) * 86); c.stroke(); } }); mesh(new THREE.CircleGeometry(0.115, 48), new THREE.MeshBasicMaterial({ map: ft, color: '#dfe5ea' }), [0, 0, 0.0262], null, g, false); const nd = new THREE.Group(); nd.position.z = 0.031; g.add(nd); mesh(box(0.009, 0.085, 0.004), MAT.dark, [0, 0.034, 0], null, nd, false); mesh(cyl(0.013, 0.013, 0.01, 20), MAT.dark, P0, [Math.PI / 2, 0, 0], nd, false); mesh(cyl(0.012, 0.012, 0.13, 14), MAT.steel, [0, 0.175, -0.01], null, g); mesh(new THREE.TorusGeometry(0.125, 0.008, 8, 48), MAT.chrome, [0, 0, 0.026], null, g, false); return nd; });
function studioScene(t) {
  const x = K.carX(t), tip = ss(t, K.sIn[0], K.sIn[0] + 0.55), go = ss(t, K.sIn[0] + 0.45, K.sIn[1]), base = [SX.tab, SX.tabY + 0.2, 0], outP = [SX.mouth - 0.26, SY, 0];
  let p, d; if (t < K.sIn[1]) { p = K.mix(K.mix(base, [SX.tab + 0.02, SY + 0.02, 0], ss(t, K.sIn[0] - 0.1, K.sIn[0] + 0.3)), outP, tip); p = K.mix(p, [x, SY, 0], go); const f = tip * Math.PI / 2; d = [Math.sin(f), Math.cos(f), 0]; } else { p = [x, SY, 0]; d = [1, 0, 0]; }
  place(sCar, p, d);
  const l = K.lift(t); sCar.inner.position.y = l; sCar.setLid(1 - ss(t, T.paper + 0.55, T.paper + 0.85) );
  sCar.vials.forEach((v, i) => { const a = i < 2 ? T.hold - 0.5 + i * 0.18 : T.med - 0.35 + (i - 2) * 0.18, u = ss(t, a, a + 0.4); v.position.y = 0.055 + 0.18 * (1 - u); v.visible = t > a - 0.02; const s = clamp((t - a + 0.02) / 0.12); v.scale.setScalar(Math.max(0.01, s)); });
  { const a = T.paper - 0.35, u = ss(t, a, a + 0.4); sCar.paper.position.y = 0.055 + 0.18 * (1 - u); sCar.paper.visible = t > a - 0.02; sCar.paper.scale.setScalar(Math.max(0.01, clamp((t - a + 0.02) / 0.12))); }
  sCar.ringM.emissiveIntensity = 0.05 * ss(t, T.ring - 0.1, T.ring + 0.3) * (1 - ss(t, T.norope - 0.6, T.norope)); sCar.shell.emissiveIntensity = 0.12 + 0.5 * ss(t, T.hard - 0.3, T.hard) * (1 - ss(t, T.foam - 0.3, T.foam)); sCar.foam.material.emissive.set('#9fd0ff'); sCar.foam.material.emissiveIntensity = 0.12 * ss(t, T.foam - 0.2, T.foam + 0.2) * (1 - ss(t, T.hold - 0.2, T.hold + 0.3));
  const pr = K.press(t), fp = K.fPush(t), fs = K.fSuck(t); sRig.set(K.studioValve(t), (t - 24) * 9 * 1.0); sRig.lamp.emissiveIntensity = 1.6 * ss(t, T.fan - 0.2, T.fan + 0.2) * (1 - 0.6 * ss(t, T.back, T.back + 0.5)); const vg = win(t, T.valve - 0.1, T.sucks); sRig.valveGlow = vg;
  // a gauge shows the side it stands on: in front of the carrier until the rear ring has passed it
  [6.42, 8.02].forEach((gx, i) => { const P = lerp(pr.R, pr.L, ss(p[0] - 0.155 - gx, 0, 0.09)); gauges[i].rotation.z = -clamp((P - 1) / 0.75, -1, 1) * 1.7 + 0.02 * Math.sin(t * 13 + i); });
  // air in the big tube
  const A = new Pen(airS), xL = SX.mouth + 0.01, xR = SX.valve - 0.5, cx = p[0], st1 = K.st('why'), tubeAir = ss(t, T.leak - 0.75, T.leak - 0.35), drift = 0.055 * Math.sin(1);
  if (tubeAir > 0.01) { const step = 0.0046, off = cx, wob = (k) => [0.006 * Math.sin(t * 2.1 + k), 0.006 * Math.cos(t * 1.7 + k * 1.3)];
    for (let k = -1000; k < 1000; k++) { const xo = (k + hsh(k + 0.71)) * step, X = off + xo, right = xo > 0; if (Math.abs(xo) < 0.2 + 0.006) continue; const P = right ? pr.R : pr.L, dens = P / 1.75 * (right ? 1 : 1 - 0.4 * pr.pu); if (hsh(k * 1.7 + 3) > dens) continue; const blk = !right ? 0 : 0.6 * win(t, T.leak - 0.5, st1 + 0.6, 0.6), e = Math.abs(xo) - 0.2, X2 = blk ? off + 0.206 + e * (1 - blk * Math.exp(-e / 0.28)) + 0.012 * blk * Math.abs(Math.sin(t * 5 + k * 2.4)) : X; if (X2 < xL || X2 > xR) continue; const [a, b] = inBore(k, 0.066), w = wob(k); A.put([X2, SY + a * 1.05 + w[0] * 0.6, b * 0.9 + w[1]], lerp(0.0036, 0.0068, ss(t, st1, st1 + 1)) * tubeAir, pc(P + 0.35 * blk)); } }
  // air through the blower: seconds of flow × speed
  const flowOn = ss(t, T.fan - 0.3, T.blow); if (flowOn > 0.01) { const suck = t > T.turnv + 0.3, ph = suck ? fs : fp, v = 0.55, segs = suck ? [[RP.suckA, 0.5], [RP.ring, 0.75], [RP.suckB, 1.12]] : [[RP.pushA, 1], [RP.ring, 1.3], [RP.pushB, 1.72]], fade = suck ? ss(t, T.turnv + 0.3, T.sucks) : flowOn * (1 - ss(t, T.valve, T.turnv + 0.2));
    segs.forEach(([q, P], j) => { const n = Math.floor(q.L / 0.016); for (let k = 0; k < n; k++) { if (hsh(k + j * 91) > (0.25 + P / 2) * fade) continue; const s = ((k * q.L / n + ph * v) % q.L + q.L) % q.L, a = K.pathAt(q, s), [u, w] = inBore(k + j * 400, 0.036), nn = [-a.d[1], a.d[0], 0]; A.put([SX.valve + a.p[0] + nn[0] * u, SY + a.p[1] + nn[1] * u, w], 0.0058, pc(P)); } }); }
  // straw
  const close = t >= K.STRAW[0] && t < K.STRAW[1]; straw.visible = close; if (close) { const px = -0.028 - 0.127 * Math.pow(seg(t, T.pellet - 0.5, K.STRAW[1] - 0.05), 1.3); pellet.position.set(px, 0, 0); pellet.rotation.z = -px * 90;
    const a = [K.SPX - 0.075, K.SPY_, 0], q = gripAt(-1, a, [-1, 0, 0], [0.25, 0.5, -0.8], SR_); void q; kid.pose({ head: [0, 0], gaze: [0, -0.5], blink: win(t, 38.2, 38.4, 0.08) });
    for (let k = 0; k < 230; k++) { const xo = 0.0046 + (k + hsh(k)) * 0.0006, X = px + xo; if (X > -0.004) continue; const [u, w] = inBore(k + 50, 0.0031); A.put([K.SPX + X + 0.0004 * Math.sin(t * 9 + k), K.SPY_ + u, w], 0.00055, HI); } }
  A.end();
}


// =============================== HOSPITAL PER FRAME ===============================
function handOn(P, side, w, dirW, palmW, o) { const i = side > 0 ? 1 : 0; o.hand[i] = W2L(P, w); o.dir[i] = D2L(P, dirW); o.palm[i] = D2L(P, palmW); }
const rest = () => ({ hand: [null, null], dir: [null, null], palm: [null, null], curl: [0.4, 0.4], point: [0, 0], grip: [0.061, 0.061], gu: [0, 0], head: [0, 0], lean: 0, twist: 0 });
const mixP = (a, b, u) => [0, 1, 2].map((i) => lerp(a[i], b[i], u)), blink = (t, id) => { const u = ((t + id * 1.37) % 3.9) / 0.2; return u < 1 ? Math.sin(u * Math.PI) : 0; };
// free wrist places at the sides of the body (world), hands
const sideW = (P, s) => { const c = Math.cos(P.g.rotation.y), q = Math.sin(P.g.rotation.y), x = s * 0.25, z = 0.09; return [P.g.position.x + x * c + z * q, P.g.position.y + 0.88, P.g.position.z - x * q + z * c]; };
function hand(P, o, side, w0, d0, n0, list) {   // list: [{u, w, d, n, r, point, curl}] blended one after the other
  const i = side > 0 ? 1 : 0; let w = w0, d = d0, n = n0, gu = 0, pt = 0, curl = 0.42; for (const q of list) { if (q.u <= 0) continue; w = mixP(w, q.w, q.u); d = K.nrm(mixP(d, q.d, q.u)); n = K.nrm(mixP(n, q.n, q.u)); if (q.r) { o.grip[i] = q.r; gu = lerp(gu, 1, q.u); } else gu *= 1 - q.u; if (q.point) pt = q.u > 0.35 ? 1 : pt; else if (q.u > 0.5) pt = 0; }
  handOn(P, side, w, d, n, o); o.gu[i] = pt ? 0 : gu; o.point[i] = pt; o.curl[i] = curl;
}
const grab = (side, C, r, u, d, A = [0, 1, 0]) => { const g = gripAt(side, C, A, d, r); return { u, w: g.w, d: g.d, n: g.n, r }; };
const pressAt = (k, u, tap, up = 0) => { const s = K.ST[k], D = K.nrm([-0.66, 0.02, -0.75]), key = [s.x + 0.29, s.y0 + K.BAY - 0.2 + 0.7 + up, s.z + 0.092]; return { u, w: [key[0] - D[0] * (0.166 + tap), key[1] - 0.005 - D[1] * 0.166, key[2] - D[2] * (0.166 + tap)], d: D, n: [-0.5, -0.75, 0.42], point: 1 }; };
// a person standing at station k: loads, presses the key, waits, takes a landed carrier out — all from the schedule
const ID = { er: 0, or: 1, pharm: 2, icu: 3, lab: 4, lab2: 5, ward: 6 }, keyGlow = {}; let keyNum = 0;
function workPose(P, k, t) {
  const s = K.ST[k], o = rest(), br = 0.006 * Math.sin(t * 1.7 + ID[k]), bay = [s.x, s.y0 + K.BAY, s.z]; let g = 0, C = bay, pr = 0, t0 = 0, lk = 0; keyGlow[k] = 0;
  for (const r of K.TRIPS) { if (r.id === 'hook') continue;
    if (r.from === k && r.put) { const u = ss(t, r.hold - 1, r.hold - 0.5) * (1 - ss(t, r.put + 0.02, r.put + 0.3)); if (u > g) { g = u; C = K.handAt(r, t) || bay; } }
    if (r.from === k && r.id !== 'hero' && (r.put || r.urgent)) { const a = r.t0 - 0.42, u = ss(t, a - 0.4, a - 0.06) * (1 - ss(t, a + 0.36, a + 0.8)); if (u > pr) { pr = u; t0 = a; } }
    if (r.to === k && K.ST[r.to] && r.id !== 'hook' && !r.id.startsWith('e')) { const tk = r.id === 'hero' ? 0.85 : K.TAKE[0], u = ss(t, r.t3 + tk - 0.5, r.t3 + tk - 0.04) * (1 - ss(t, r.t3 + 2.05, r.t3 + 2.5)); if (u > g) { g = u; C = K.handAt(r, t) || bay; } lk = Math.max(lk, win(t, r.t3 - 1.6, r.t3 + 0.6, 0.4)); } }
  const tap = 0.016 * (t > t0 && t < t0 + 0.3 ? 1 - Math.sin((t - t0) / 0.3 * Math.PI) : 1); if (pr > 0 && t > t0 + 0.08 && t < t0 + 0.6) keyGlow[k] = 1;
  const w1 = sideW(P, 1), w2 = sideW(P, -1); w1[1] += br; w2[1] += br;
  hand(P, o, 1, w1, [-0.2, -1, 0.05], [-0.35, 0, -1], [grab(1, K.add(C, [0, -0.055, 0]), 0.061, g, [-1, 0.1, -0.1])]);
  hand(P, o, -1, w2, [-0.2, -1, -0.05], [-0.35, 0, 1], [grab(-1, K.add(C, [0, 0.05, 0]), 0.061, g * (1 - pr), [-1, 0.12, 0.1]), pressAt(k, pr, tap)]);
  const near = clamp((C[2] - s.z) / 0.42); o.head = [lerp(0.06, 0.24, g) + br, lerp(0.16, 0.3, g * near) - 0.42 * pr - 0.28 * g * (1 - near) - 0.25 * lk]; o.lean = 0.02 + 0.17 * g * (1 - near) + 0.05 * pr; o.twist = -0.12 * g * (1 - near) - 0.1 * pr + br; o.gaze = [0.25 * (g - pr), -0.7 * g]; o.blink = blink(t, ID[k]); P.pose(o);
}
function nursePose(t) {
  const early = t < S[2]; TROL.visible = early; nurse.g.position.set(early ? N0.x : K.ST.ward.x + 0.6, N0.y, early ? N0.z : K.ST.ward.z + 0.46); nurse.g.rotation.y = early ? N0.ry : -1.25; if (!early) return workPose(nurse, 'ward', t);
  const o = rest(), th = K.TH2, st = K.ST.ward, br = 0.006 * Math.sin(t * 1.9), v = K.vialAt(t), b = K.boxAt(t);
  // left hand (toward the camera): the vial between thumb and fingers, then the carrier; right hand steadies the carrier, then presses the key
  const gv = 1 - ss(t, T.vial2 + 0.38, T.vial2 + 0.55), gb = ss(t, th.grab - 0.28, th.grab) * (1 - ss(t, th.in + 0.02, th.in + 0.3)), g2 = ss(t, 8.7, 9.2) * (1 - ss(t, th.in - 0.12, th.in + 0.02)), pr = ss(t, th.press[0] - 0.3, th.press[0] - 0.02) * (1 - ss(t, th.press[1], th.press[1] + 0.4)), bump = (c) => ss(t, c - 0.09, c - 0.01) * (1 - ss(t, c + 0.05, c + 0.12)), tap = 0.02 * (1 - Math.max(bump(th.press[0]), bump(th.key2))), keyUp = 0.081 * (1 - ss(t, th.press[0] + 0.07, th.key2 - 0.05));   // number key first, then the green send bar
  const w1 = sideW(nurse, 1), w2 = sideW(nurse, -1);
  hand(nurse, o, 1, w1, [-0.2, -1, 0.05], [-0.35, 0, -1], [grab(1, [v[0], v[1] - 0.012, v[2]], 0.0075, gv, [-0.42, 0.42, 0.8]), grab(1, K.add(b, [0, -0.05, 0]), 0.061, gb, [-1, 0.05, -0.1])]);
  hand(nurse, o, -1, w2, [-0.2, -1, -0.05], [-0.35, 0, 1], [grab(-1, K.add(b, [0, 0.04, 0]), 0.061, g2, [-1, 0.05, 0.1]), pressAt('ward', pr, tap, keyUp)]);
  const look = t < 8 ? [0.17 - 0.1 * ss(t, 2.0, 3.0), 0.2 + 0.2 * ss(t, 2.4, 3.2)] : [0.36 - 0.28 * ss(t, 10.3, 10.7), 0.15 - 0.55 * ss(t, 10.1, 10.6)]; o.head = [look[0] + br, look[1]]; o.gaze = [0.2, -0.75 * (1 - pr)]; o.blink = blink(t + 1.6, 6);
  o.lean = 0.05 + 0.13 * ss(t, 9.95, 10.35) * (1 - 0.5 * ss(t, 11.4, 11.8)); o.twist = -0.3 * ss(t, 9.95, 10.35) + br; if (t > T.fly2 - 0.2) o.head = [-0.25 * ss(t, T.fly2 - 0.2, T.fly2 + 0.3) + 0.05, -0.3]; keyGlow.ward = t > th.key2 - 0.01 ? 1 : 0; keyNum = win(t, th.press[0] - 0.02, th.press[0] + 0.34, 0.06); nurse.pose(o);
}
const GRN_ = new THREE.Color('#14ff78');
let drawTrail = () => {};
const ringSpin = { 1: 0, 2: 0, 3: 0 };
function hospScene(t, C) {
  const rowF = C.rows ? 1 : 0, cs = K.carriers(t), far = clamp((K.len(K.sub(C.pos, C.tgt)) - 6) / 30), hookEarly = t < S[2] && t < K.TH2.in;
  // ---- first scene: carrier on the trolley, vial in the hand
  let used = new Set(); const show = (c, p, d, o = {}) => { const m = pool.find((q) => q.load === (o.load || 'blood') && !used.has(q)); if (!m) return; used.add(m); m.cid = o.id; m.group.visible = true; m.group.scale.setScalar(o.sc ?? 1); place(m, p, d); m.setLid(o.lid || 0); m.vials.forEach((v, i) => { v.visible = !(o.hide && i === 0); v.position.y = 0.055; }); const col = o.col || '#ffc629'; m.capM.color.set(col); m.capM.emissive.set(col); m.capM.emissiveIntensity = 0.3 * rowF + (o.urgent ? 0.25 : 0); m.ringM.emissive.set(col); m.ringM.emissiveIntensity = 0; m.glow.material.color.set(col); const gs = Math.max((o.glow ?? 1) * far, o.moving ? 0.42 * rowF : 0); m.glow.visible = gs > 0.01; m.glow.position.set(...p); m.glow.scale.setScalar((rowF ? 0.62 : 1.15) * (o.pulse || 1)); m.glow.material.opacity = 0.95 * gs * (o.sc ?? 1); };
  if (t < S[2]) { const v = K.vialAt(t); if (t < K.TH2.in) show(null, K.boxAt(t), [0, 1, 0], { lid: 1 - ss(t, ...K.TH2.lid), hide: t < T.vial2 + 0.4, glow: 0 }); handVial.visible = t < T.vial2 + 0.4; handVial.position.set(...v); }
  else handVial.visible = false;
  for (const c of cs) { if (c.id === 'hook' && t < K.TH2.in) continue; show(c, c.p, c.d, { id: c.id, urgent: c.urgent, col: c.col, load: c.load, moving: c.moving, sc: Math.max(0.01, c.show ?? 1), pulse: c.moving ? 1 : 1 + 0.12 * Math.sin(t * 5) }); }
  for (const m of pool) if (!used.has(m)) { m.group.visible = false; m.glow.visible = false; }
  for (const s of SEN) { let hit = 0; for (const c of cs) if (c.line === s.q.line && c.moving) hit = Math.max(hit, 1 - ss(K.len(K.sub(c.p, s.q.p)), 0.4, 2.2)); s.hit = hit; }
  // ---- trail beads
  drawTrail = (own) => { const Tr = new Pen(trail); if (far > 0.05 || rowF) { for (const c of cs) { if (own && c.id !== own) continue; if (!c.moving || Math.abs(c.v) < 0.2) continue; const col = c.col || '#ffc629', nT = 26, ln = clamp(Math.abs(c.v) * 0.16, 0, 1.5); for (let k = 1; k <= nT; k++) { const s = c.s - c.dir * ln * k / nT; if (s < 0.3 || s > c.path.L) continue; Tr.put(K.pathAt(c.path, s).p, (rowF ? 0.05 : 0.15 * far) * (1 - k / (nT + 2)), col); } }
    if (t < 8) { const u = seg(t, T.other1 - 0.5, T.floors1 + 0.6), out = 1 - ss(t, 6.6, 7.3); if (u > 0 && out > 0) { const LA = K.FP.ward.sIn, LB = K.FP.lab.sIn, Lt = LA + LB, e = u * Lt; for (let s = 0.5; s < e; s += 0.17) { const p = s < LA ? K.pathAt(K.FP.ward, s).p : K.pathAt(K.FP.lab, Lt - s).p; Tr.put(p, 0.1 * out, '#ffc21f'); } } } }
  const sgw = win(t, T.sens - 0.3, S[K.IX.end], 0.5) * ss(far, 0.4, 0.8); if (sgw > 0.01) for (const s of SEN) Tr.put(s.q.p, (0.13 + 0.12 * (s.hit || 0)) * sgw, s.hit > 0.15 ? '#3dff8f' : '#ffffff');
  Tr.end(); }; drawTrail();
  // ---- lines: diverters, blowers, tube brightness
  for (const l of [1, 2, 3]) { DV[l].set(K.divAngle(l, t)); const m = K.mode(l, t); RG[l].set(K.valveAng(l, t), t * 5.2); const z = far * ss(t, T.lines - 0.3, T.lines + 0.4), fan = win(t, T.fans - 0.2, T.fans + 1.6, 0.4); RG[l].lamp.emissiveIntensity = 0.25 + Math.abs(m) * 0.9 + fan * 2.4; tubeM[l].userData.u.a0.value = 0.16 + 0.42 * far + 0.1 * rowF; tubeM[l].emissiveIntensity = 0.18 + 0.35 * far + 0.35 * z + 0.25 * rowF; FAT[l].visible = far > 0.32; FAT[l].material.opacity = 0.85 * ss(far, 0.32, 0.8); FANG[l].visible = fan * far > 0.01; FANG[l].material.opacity = 0.85 * fan * far; { const w = fan * rowF; if (w > 0.01) { FANG[l].visible = true; FANG[l].material.opacity = 0.1 * w; } FANG[l].scale.setScalar(rowF ? 1.1 : 2.4); } DV[l].sm.emissiveIntensity = 0.12 + (l === 1 ? 0.3 * win(t, T.curved - 0.2, 64.3, 0.4) : 0);
    if (l === 1) { const w = win(t, 59.7, 64.6, 0.4), nw = ss(t, T.swing - 0.3, T.swing + 0.1); for (const k in K.PORT) { const m = DV[1].ports[k], a = k === 'lf' ? w * (1 - nw) : k === 'ub' ? w * nw : 0; m.color.set(a > 0.02 ? (k === 'ub' ? '#3dff8f' : '#dfe6ea') : '#dfe6ea'); m.emissive.set(k === 'ub' ? '#23e87c' : '#ffffff'); m.emissiveIntensity = 0.08 + a * (k === 'ub' ? 1.1 : 0.7); } } }
  // ---- stations: doors open while loading/unloading, light
  nursePose(t); workPose(tech, 'lab', t); for (const k in other) workPose(other[k], k, t);
  for (const k in STN) { let open = k === 'ward' && t < S[2] ? 1 - ss(t, ...K.TH2.door) : 0; for (const r of K.TRIPS) { if (r.id === 'hook') continue; if (r.from === k && r.put) open = Math.max(open, ss(t, r.hold - 1, r.hold - 0.6) * (1 - ss(t, r.put + 0.02, r.put + 0.24))); if (r.to === k) { const tk = r.id === 'hero' ? 0.85 : K.TAKE[0]; open = Math.max(open, ss(t, r.t3 + tk - 0.34, r.t3 + tk - 0.02) * (1 - ss(t, r.t3 + 1.6, r.t3 + 1.9))); } }
    const q = STN[k]; q.setDoor(open); const near = cs.some((c) => !c.hand && K.len(K.sub(c.p, [K.ST[k].x, K.ST[k].y0 + K.BAY, K.ST[k].z])) < 1.2), sg_ = K.signal(k, t); q.led.emissiveIntensity = near ? 2.2 : 0.7; q.led.emissive.set(sg_ < 0 ? '#ff2418' : sg_ > 0 ? '#2ee67a' : COL[K.ST[k].line]); q.sig.color.set(sg_ < 0 ? '#ff5a4a' : sg_ > 0 ? '#7dffb0' : '#dfe6ea'); q.sig.emissive.set(sg_ < 0 ? '#ff1a10' : '#19e86c'); q.sig.emissiveIntensity = sg_ ? 1.7 : 0.05; q.keyM.emissiveIntensity = keyGlow[k] ? 1.9 : 0.35; q.numM.emissiveIntensity = k === 'ward' && t < S[2] ? 1.6 * keyNum : 0;
    SGL[k].visible = !!sg_ && far < 0.1; SGL[k].material.color.set(sg_ < 0 ? '#ff2a1c' : '#2ee67a'); }
  const sg = ss(t, T.sens - 0.3, T.sens + 0.3) * (1 - ss(t, S[K.IX.end] - 0.6, S[K.IX.end])); for (const s of SEN) { let hit = 0; for (const c of cs) if (c.line === s.q.line && c.moving) { const d = K.len(K.sub(c.p, s.q.p)); hit = Math.max(hit, 1 - ss(d, 0.25, 1.1)); } const lit = clamp(hit * 1.6); s.m.emissive.set(COL[s.q.line]).lerp(GRN_, lit); s.m.color.set('#e8edf0').lerp(GRN_, lit * 0.8); s.m.emissiveIntensity = 0.12 + 0.15 * sg + 1.1 * lit; s.g.scale.setScalar(1 + (0.9 * sg + 1.3 * hit * sg) * far); }
  // ---- air near the hero carrier, visible reversal at the diverter
  const A = new Pen(airB); const h = cs.find((c) => c.id === 'hero'); if (h && t > T.leave - 1.0 && t < T.land + 1.2) { const on = ss(t, T.leave - 1.0, T.leave - 0.2) * (1 - ss(t, T.land + 0.5, T.land + 1.2)), m = K.mode(1, t), q = t < 63.2 ? K.FP.ward : K.FP.lab, hs = t >= 63.2 && t < K.tPush ? q.sPark : h.s, swg = t > T.swing - 0.15 && t < 63.68, sq = ss(t, T.weak, T.squeeze) * (h.dir < 0 ? 1 : 0), suck = h.dir > 0, slip = suck ? K.hA(t) * 0.16 : -K.hB(t) * 0.16;
    for (let k = -230; k < 230; k++) { let o = (k + hsh(k + 0.3)) * 0.0135; const wide = 3.1; o = ((o + slip + wide) % (2 * wide) + 2 * wide) % (2 * wide) - wide; let P = suck ? (o > 0 ? 1 + 0.72 * m : 1) : (o > 0 ? 1 + 0.75 * m : 1); if (!suck && o < 0) { o = -0.2 - (-o - 0.2) * (1 - 0.55 * sq * Math.exp(-(-o) / 1.1)); P = 1 + 0.62 * sq * Math.exp((o + 0.2) / 0.5); } if (Math.abs(o) < 0.206) continue; const s = hs + o; if (swg && s > q.sIn - 0.05 && s < q.sOut + 0.05) continue; if (s < 0.1 || s > q.L - 0.05) continue; if (hsh(k * 1.3 + 7) > (0.3 + P * 0.4) * on * (1 - ss(Math.abs(o), 2.4, 3.1))) continue; const a = K.pathAt(q, s), nn = K.nrm([-a.d[1] + 1e-4, a.d[0], 0]), bb = [a.d[1] * nn[2] - a.d[2] * nn[1], a.d[2] * nn[0] - a.d[0] * nn[2], a.d[0] * nn[1] - a.d[1] * nn[0]], [u, w] = inBore(k, 0.066); A.put([a.p[0] + nn[0] * u + bb[0] * w, a.p[1] + nn[1] * u + bb[1] * w, a.p[2] + nn[2] * u + bb[2] * w], 0.0062, pc(P)); }
    // bypass pipe between trunk and valve: the stream turns round
    const bp = K.LINES[1].bp, fl = suck ? K.hA(Math.min(t, 59.9)) + 0.0 : -K.hB(t); const f2 = t < 59.9 ? fl * 0.5 : t < 63.0 ? K.hA(59.9) * 0.5 : K.hA(59.9) * 0.5 - (t - 63.0) * 0.8; if (Math.abs(t - 62) < 5) for (let k = 0; k < 130; k++) { const s = ((k * bp.L / 130 + f2) % bp.L + bp.L) % bp.L, a = K.pathAt(bp, s), [u, w] = inBore(k + 900, 0.032); if (hsh(k) > 0.35 + 0.6 * Math.abs(m)) continue; A.put([a.p[0] - a.d[1] * u, a.p[1] + a.d[0] * u, a.p[2] + w], 0.0056, pc(1 + 0.72 * m)); } }
  A.end();
  for (const p of PLATES) { const a = ss(far, 0.3, 0.6); p.visible = a > 0.01; p.material[4].opacity = a; }
  sky.position.set(C.pos[0], 0, C.pos[2]);
}

// =============================== FRAME ===============================
function GLR(t) {
  const C = K.cam(t); stu.visible = C.studio; hosp.visible = !C.studio;
  if (C.studio) studioScene(t); else hospScene(t, C);
  scene.background = new THREE.Color(C.studio ? '#1b2838' : '#dfe8ef'); scene.environmentIntensity = C.studio ? 0.5 : 0.55; sun.intensity = C.studio ? 1.9 : 2.0; R.setScissorTest(true);
  for (const Q of K.views(t)) {
    if (Q.id) { drawTrail(Q.id); for (const m of pool) if (m.group.visible) m.glow.visible = m.cid === Q.id && m.glow.material.opacity > 0.01; }   // a row shows the glow and trail of its own carrier only
    const [x, y, w, h] = Q.rect, d = K.len(K.sub(Q.pos, Q.tgt)); cam.fov = Q.fov; cam.position.set(...Q.pos); cam.up.set(0, 1, 0); cam.lookAt(...Q.tgt); cam.near = clamp(d * 0.05, 0.03, 1); cam.far = C.studio ? 60 : 420; cam.aspect = w / Q.hv; cam.setViewOffset(w, Q.hv, 0, -Q.vy, w, h); cam.updateProjectionMatrix();
    const r = clamp(d * (C.straw ? 0.5 : 0.75), C.straw ? 0.3 : 2.2, 17), k = 2 * r / 2048 * 8, q = (v) => Math.round(v / k) * k, c = [q(Q.tgt[0]), q(Q.tgt[1]), q(Q.tgt[2])], dir = C.studio ? [-0.35, 0.8, 0.75] : [0.22, 0.5, 1], L = K.nrm(dir); sun.position.set(c[0] + L[0] * 40, c[1] + L[1] * 40, c[2] + L[2] * 40); sun.target.position.set(...c); const sc = sun.shadow.camera; sc.left = -r; sc.right = r; sc.top = r; sc.bottom = -r; sc.near = 5; sc.far = 80; sc.updateProjectionMatrix(); sun.shadow.normalBias = 0.004 * r;
    R.setViewport(x, 1920 - y - h, w, h); R.setScissor(x, 1920 - y - h, w, h); R.shadowMap.needsUpdate = true; R.render(scene, cam);
  }
}
window.GLR = GLR; GLR(window.__clock ? window.__clock.t : 0); window.__ready = true;
