// Detailed two-spool turbofan built from pl-geo.js (flow path + velocity-triangle blades). Three.js primitives only, deterministic.
// Parts can be shown / faded / lit separately (setLook). Rotating groups: rot.LP (fan, booster rotor, LP turbine, inner shaft), rot.HP.
import * as THREE from 'three';
const G = window.GEO, TAU = Math.PI * 2;
export function prng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function canvasTex(w, h, draw, rep = [1, 1]) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t; }

// ---------------- geometry helpers. All in the engine frame: point = (x, r cosφ, r sinφ)
const P3 = (x, r, a) => [x, r * Math.cos(a), r * Math.sin(a)];
// body of revolution of an open or closed profile [[x, r], …] over φ0…φ1; creases where the profile turns by more than 35°
export function sweep(prof, a0 = 0, a1 = TAU, n = 72, closed = false, uvx = 1) {
  const pts = closed ? [...prof, prof[0]] : prof, m = pts.length - 1, nor = [];
  for (let i = 0; i < m; i++) { const dx = pts[i + 1][0] - pts[i][0], dr = pts[i + 1][1] - pts[i][1], L = Math.hypot(dx, dr) || 1; nor.push([-dr / L, dx / L]); }
  const at = (i, e) => { const j = e ? i + 1 : i - 1, k = closed ? (j + m) % m : j; const A = nor[i], B = nor[k]; if (!B || A[0] * B[0] + A[1] * B[1] < 0.82) return A; const v = [A[0] + B[0], A[1] + B[1]], L = Math.hypot(...v); return [v[0] / L, v[1] / L]; };
  const pos = [], nrm = [], uv = [], idx = []; let q = 0; const na = Math.max(2, Math.ceil(n * Math.abs(a1 - a0) / TAU));
  for (let i = 0; i < m; i++) { const nA = at(i, 0), nB = at(i, 1);
    for (let j = 0; j <= na; j++) { const a = a0 + (a1 - a0) * j / na, c = Math.cos(a), s = Math.sin(a);
      for (const [p, nn] of [[pts[i], nA], [pts[i + 1], nB]]) { pos.push(p[0], p[1] * c, p[1] * s); nrm.push(nn[0], nn[1] * c, nn[1] * s); uv.push(p[0] * uvx, a / TAU); } }
    for (let j = 0; j < na; j++) { const k = q + 2 * j; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
    q += 2 * (na + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g;
}
// flat cut face of a closed profile at angle a (facing the open sector: dir = ±1)
function capGeo(prof, a, dir) {
  const s = new THREE.Shape(); prof.forEach((p, i) => (i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1])));
  const g = new THREE.ShapeGeometry(s), q = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
  for (let i = 0; i < q.count; i++) { const x = q.getX(i), r = q.getY(i); uv.setXY(i, x * 22, r * 22); q.setXYZ(i, x, r * Math.cos(a), r * Math.sin(a)); n.setXYZ(i, 0, -Math.sin(a) * dir, Math.cos(a) * dir); }
  return g;
}
// thick wall between two radius functions (inner, outer) from x0 to x1 → closed profile, clockwise so the normals point outward
export function wall(fi, fo, x0, x1, n = 24) { const p = []; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; p.push([x, fo(x)]); } for (let i = n; i >= 0; i--) { const x = x0 + (x1 - x0) * i / n; p.push([x, fi(x)]); } return p; }
const line = (f, x0, x1, n = 24) => { const p = []; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; p.push([x, f(x)]); } return p; };
const tintC = new THREE.Color();
export function bladeGeo(R) { const b = G.blade(R), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3)); g.setIndex(b.idx); g.computeVertexNormals(); return g; }

export const CUT_A = [-0.12, 2.55];     // studio cutaway: open sector (φ from top toward the viewer's side, rad)
export const CUT_B = [-0.60, 0.60];     // "canyon" for the flight through the engine: open sector around the top

export function buildEngine() {
  const root = new THREE.Group(), parts = {}, rot = { LP: new THREE.Group(), HP: new THREE.Group() }; root.add(rot.LP, rot.HP);
  const part = (id) => (parts[id] ??= { groups: [], mats: [] });
  const mats = {};
  function mat(id, name, o) { const key = id + ':' + name; if (mats[key]) return mats[key]; const m = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, ...o }); m.userData = { o0: o.opacity ?? 1, e0: m.emissive.clone(), i0: m.emissiveIntensity, base: m.color.clone() }; part(id).mats.push(m); return (mats[key] = m); }
  const grp = {};                          // [part, parent] → group
  function group(id, parent = root, tag = '') { const k = id + tag; if (grp[k]) return grp[k]; const g = new THREE.Group(); parent.add(g); part(id).groups.push(g); g.userData.tag = tag; return (grp[k] = g); }
  function add(g, geo, m, shadow = true) { const o = new THREE.Mesh(geo, m); o.castShadow = shadow; o.receiveShadow = true; g.add(o); return o; }

  // ---- looks: brushed metals; LP spool cool steel-blue, HP spool warm bronze; static parts grey
  const hatch = canvasTex(64, 64, (g) => { g.fillStyle = '#e9e2d2'; g.fillRect(0, 0, 64, 64); g.strokeStyle = '#a89c84'; g.lineWidth = 5; for (let i = -64; i < 128; i += 32) { g.beginPath(); g.moveTo(i, 64); g.lineTo(i + 64, 0); g.stroke(); } });
  const M = {
    white: { color: '#e6eaee', roughness: 0.38, metalness: 0.05 }, liner: { color: '#8f99a4', roughness: 0.7, metalness: 0.25 }, lip: { color: '#dfe4e9', roughness: 0.16, metalness: 1 },
    cut: { color: '#ffffff', map: hatch, roughness: 0.85, metalness: 0 }, stat: { color: '#7f8a96', roughness: 0.42, metalness: 0.75 }, statD: { color: '#5b6570', roughness: 0.5, metalness: 0.7 },
    lp: { color: '#a9c3dc', roughness: 0.3, metalness: 0.85 }, lpD: { color: '#6f8ba6', roughness: 0.42, metalness: 0.8 }, hp: { color: '#d9b27e', roughness: 0.32, metalness: 0.85 }, hpD: { color: '#9a7a52', roughness: 0.45, metalness: 0.8 },
    ti: { color: '#b9c6d3', roughness: 0.27, metalness: 0.88 }, hot: { color: '#8b7566', roughness: 0.55, metalness: 0.6 }, spin: { color: '#2b3038', roughness: 0.35, metalness: 0.4 }, dark: { color: '#2c333c', roughness: 0.6, metalness: 0.5 },
  };
  const mk = (id, name) => mat(id, name, { ...M[name] });
  // a static shell in three versions: full ring, studio cut (A), canyon cut (B); each a separate group so only one is shown
  function shell(id, prof, name, fullB = false, n = 96) {
    const m = mk(id, name), c = mk(id, 'cut');
    add(group(id, root, '.full'), sweep(prof, 0, TAU, n, true), m);
    if (fullB) add(group(id, root, '.B'), sweep(prof, 0, TAU, n, true), m);
    for (const [tag, S] of fullB ? [['.A', CUT_A]] : [['.A', CUT_A], ['.B', CUT_B]]) { const g = group(id, root, tag); add(g, sweep(prof, S[1], S[0] + TAU, n, true), m); add(g, capGeo(prof, S[1], -1), c, false); add(g, capGeo(prof, S[0], 1), c, false); }
  }
  // blade rows: instanced; stators also in three versions (vanes inside the open sector left out)
  const rows = {};
  function buildRow(R, name, lod) {
    const geo = bladeGeo(R), n = R.n, m4 = new THREE.Matrix4(), dφ = TAU / n;
    const make = (g, list, m) => { const im = new THREE.InstancedMesh(geo, m, list.length); list.forEach((a, i) => im.setMatrixAt(i, m4.makeRotationX(a))); im.castShadow = R.id === 'fan' || R.kind === 'S'; im.receiveShadow = true; im.frustumCulled = false; g.add(im); return im; };
    const all = Array.from({ length: n }, (_, k) => k * dφ), xm = (G.sample(R.x0, 0.5) + G.sample(R.x1, 0.5)) / 2;
    if (R.kind === 'S') { const m = mk(R.part, name); make(group(R.part, root, '.full'), all, m);
      const outside = (S, a) => { const pad = 0.6 * dφ, q = (a - S[0] + 4 * TAU) % TAU; return q > S[1] - S[0] + pad && q < TAU - pad; };
      for (const [tag, S] of [['.A', CUT_A], ['.B', CUT_B]]) make(group(R.part, root, tag), R.part === 'hpc' && tag === '.B' ? all : all.filter((a) => outside(S, a)), m);   // flight: the compressor's standing vanes are kept inside the opened casing, so standing and turning rows are seen alternating
      rows[R.id] = { R, m }; return; }
    // rotor: own material (fades into a blurred disc when it turns fast)
    const m = mat(R.part, 'row' + R.id, { ...M[name] }), md = mat(R.part, 'disc' + R.id, { ...M[name], color: new THREE.Color(M[name].color).multiplyScalar(0.62), transparent: true, opacity: 0.5, depthWrite: false, metalness: 0.55, roughness: 0.45, map: discTex }), g = group(R.part, rot[R.sp]);
    const im = make(g, all, m);
    const h = (x) => R.hub(x), t = (x) => R.tip(x), xs = [0.3, 0.7].map((u) => [G.sample(R.x0, 0) + (G.sample(R.x1, 0) - G.sample(R.x0, 0)) * u, G.sample(R.x0, 1) + (G.sample(R.x1, 1) - G.sample(R.x0, 1)) * u]);
    const discs = xs.map(([xh, xt]) => { const d = add(g, sweep(Array.from({ length: 7 }, (_, i) => { const u = i / 6, x = xh + (xt - xh) * u; return [x, h(xm) + (t(xm) - h(xm)) * u]; }), 0, TAU, 72), md, false); d.receiveShadow = false; d.renderOrder = 2; d.visible = false; return d; });
    rows[R.id] = { R, m, md, im, discs };
  }
  // faint streaks in the blurred discs (they turn slowly in the true direction, only so that the eye sees which way it turns)
  const discTex = canvasTex(1024, 4, (g, w, h) => { const r = prng(5); const v = new Float32Array(w); for (let k = 1; k < 26; k++) { const a = (r() - 0.5) / Math.sqrt(k), p = r() * 6.28; for (let i = 0; i < w; i++) v[i] += a * Math.sin(k * i / w * TAU + p); } for (let i = 0; i < w; i++) { const c = Math.max(70, Math.min(255, 180 + 95 * v[i])); g.fillStyle = `rgb(${c},${c},${c})`; g.fillRect(i, 0, 1, h); } });
  discTex.center.set(0, 0); { const i = discTex; i.rotation = Math.PI / 2; }

  const lim = (f, d) => (x) => f(x) + d;
  // ================= nacelle: polished lip, outer cowl, acoustic liner, fan case, duct (all one hollow wall)
  { const p = []; const N = 60; const xs = (i) => { const u = i / N; return G.LIP + (G.NACEND - G.LIP) * u * u * (1.6 - 0.6 * u); };
    const lipN = 14; const outer = [], inner = []; for (let i = 0; i <= N; i++) { outer.push([xs(i), G.nacOut(xs(i))]); inner.push([xs(i), G.nacIn(xs(i))]); }
    const lipP = [...inner.slice(1, lipN).reverse(), ...outer.slice(0, lipN)], bodyP = [...outer.slice(lipN - 1), ...inner.slice(lipN - 1).reverse()];
    // lip skin (open profile) + body (closed)
    const mL = mk('nac', 'lip'), mW = mk('nac', 'white'), mI = mk('nac', 'liner'), mc = mk('nac', 'cut');
    const outP = outer.slice(lipN - 1), inP = inner.slice(lipN - 1).reverse(), closed = [...outer, ...inner.slice(1).reverse()];
    const put = (g, a0, a1) => { add(g, sweep(lipP, a0, a1, 110), mL); add(g, sweep(outP, a0, a1, 110), mW); add(g, sweep(inP, a0, a1, 110), mI); };
    put(group('nac', root, '.full'), 0, TAU); put(group('nac', root, '.B'), 0, TAU);
    const gA = group('nac', root, '.A'); put(gA, CUT_A[1], CUT_A[0] + TAU); add(gA, capGeo(closed, CUT_A[1], -1), mc, false); add(gA, capGeo(closed, CUT_A[0], 1), mc, false);
    // panel seams on the outside
    const seam = mk('nac', 'dark'); for (const x of [-0.28, 0.62]) for (const [tag, a0, a1] of [['.full', 0, TAU], ['.B', 0, TAU], ['.A', CUT_A[1], CUT_A[0] + TAU]]) add(group('nac', root, tag), sweep([[x - 0.004, G.nacOut(x - 0.004) + 0.0015], [x + 0.004, G.nacOut(x + 0.004) + 0.0015]], a0, a1, 110), seam, false);
  }
  // ================= fan + spinner (LP)
  const fg = group('fan', rot.LP);
  { const prof = line(G.rIn, -0.55, 0.0, 26); prof[0][1] = 0.0005;
    const spiral = canvasTex(1024, 512, (g, w, h) => { g.fillStyle = '#23272e'; g.fillRect(0, 0, w, h); g.strokeStyle = '#eef1f4'; g.lineWidth = 26; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= 60; i++) { const u = i / 60, x = (0.10 + 0.5 * u) * w, y = (0.08 + 0.62 * u) * h; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); });
    const sm = mat('fan', 'spin', { color: '#ffffff', map: spiral, roughness: 0.32, metalness: 0.2 }), g = sweep(prof, 0, TAU, 72), uv = g.attributes.uv, pos = g.attributes.position; for (let i = 0; i < uv.count; i++) uv.setX(i, (pos.getX(i) + 0.55) / 0.55);
    const o = add(fg, g, sm); o.userData.spinner = true;
    // the same cone with the spiral averaged round the circumference (used when it turns fast)
    const avg = canvasTex(256, 4, (c, w, h) => { for (let i = 0; i < w; i++) { const u = i / w, on = u > 0.09 && u < 0.61 ? 0.16 : 0; const v = Math.round(36 + 200 * on); c.fillStyle = `rgb(${v},${v + 3},${v + 8})`; c.fillRect(i, 0, 1, h); } });
    const sm2 = mat('fan', 'spinB', { color: '#ffffff', map: avg, roughness: 0.32, metalness: 0.2 }), o2 = add(fg, g, sm2); o2.visible = false; rows.spin = { a: o, b: o2 };
    add(fg, sweep(line(lim(G.rIn, 0), 0.0, 0.252, 10), 0, TAU, 72), mk('fan', 'lpD'));       // platforms between the blades
    add(fg, sweep([[0.03, 0.25], [0.03, 0.13], [0.15, 0.13], [0.15, 0.25]], 0, TAU, 48, true), mk('fan', 'lpD')); }
  // ================= static shells
  const door = { g: null };
  const wallT = (x) => G.rOut(x) + 0.010;
  { // splitter + core cowl (the inner wall of the bypass duct)
    const nose = [[0.243, 0.4885]], pr = [...nose, ...line(G.cowl, 0.262, 3.1, 48), ...line((x) => Math.max(G.rOut(x) + 0.004, G.cowl(x) - 0.012), 0.262, 3.1, 48).reverse()];
    shell('cowl', pr, 'white');
    // scene 9 (.D): front ring and far half fixed; the near half (x from 0.80) is a door hinged along the top, like the cowl doors of a real engine
    { const gD = group('cowl', root, '.D'), XD = 0.80, inD = (x) => Math.max(G.rOut(x) + 0.004, G.cowl(x) - 0.012), sec = (a, b, n) => [...line(G.cowl, a, b, n), ...line(inD, a, b, n).reverse()], m = mk('cowl', 'white');
      add(gD, sweep([...nose, ...sec(0.262, XD, 12)], 0, TAU, 96), m); add(gD, sweep(sec(XD, 3.1, 40), Math.PI, TAU, 64, true), m);
      const dg = new THREE.Group(); dg.position.y = 0.61; gD.add(dg); const d = add(dg, sweep(sec(XD + 0.002, 3.1, 40), 0.004, Math.PI, 64, true), m); d.position.y = -0.61; door.g = dg; }
    // flight version (.B): the core cowl is a closed tunnel from x = 0.62 on (dark ribbed inside, white outside); only its front end is open
    const gB = group('cowl', root, '.B'); while (gB.children.length) gB.remove(gB.children[0]);
    const inn = (x) => Math.max(G.rOut(x) + 0.004, G.cowl(x) - 0.012), X0 = 0.62, mD = mk('cowl', 'statD');
    add(gB, sweep(pr.filter((q) => q[0] <= X0 + 0.03), CUT_B[1], CUT_B[0] + TAU, 96, true), mk('cowl', 'white'));
    add(gB, sweep(line(G.cowl, X0, 3.1, 48), 0, TAU, 96), mk('cowl', 'white')); add(gB, sweep(line(inn, X0, 3.1, 48).reverse(), 0, TAU, 96), mD, false); add(gB, sweep([[X0, inn(X0)], [X0 - 0.004, G.cowl(X0) - 0.006], [X0, G.cowl(X0)]], 0, TAU, 96), mk('cowl', 'lip'), false);
    for (let x = 0.72; x < 2.4; x += 0.12) add(gB, sweep([[x - 0.006, inn(x) - 0.0005], [x - 0.006, inn(x) - 0.007], [x + 0.006, inn(x) - 0.007], [x + 0.006, inn(x) - 0.0005]], 0, TAU, 96), mk('cowl', 'stat'), false);
    for (let k = 0; k < 24; k++) { const a = k * TAU / 24; add(gB, sweep(line((x) => inn(x) - 0.004, X0 + 0.02, 2.44, 24), a - 0.008, a + 0.008, 720), mk('cowl', 'stat'), false); }
    add(gB, sweep([[2.445, G.rOut(2.445) - 0.001], [2.445, inn(2.445) + 0.004]], 0, TAU, 96), mD, false); }
  shell('ogv', [[0.63, 0.5305], [0.79, 0.539], [0.79, 0.520], [0.63, 0.512]], 'statD');
  shell('boost', wall(G.rOut, (x) => G.rOut(x) + 0.008, 0.262, 0.612, 16), 'stat');
  shell('frame', wall(G.rOut, (x) => G.rOut(x) + 0.012, 0.614, 0.906, 14), 'statD');
  shell('frame', wall((x) => G.rIn(x) - 0.014, G.rIn, 0.614, 0.896, 14), 'statD');
  shell('hpc', wall(G.rOut, (x) => G.rOut(x) + 0.010 + 0.008 * (Math.abs((x * 24) % 1 - 0.5) < 0.12 ? 1 : 0), 0.908, 1.470, 110), 'stat');
  // ================= rows
  const rowMat = { fan: 'ti', ogv: 'stat', boost: 'stat', boostR: 'lp', hpc: 'stat', hpcR: 'hp', hpt: 'hot', hptR: 'hp', lpt: 'stat', lptR: 'lp' };
  for (const R of G.ROWS) buildRow(R, rowMat[R.part]);
  // 12 struts through the gooseneck, 16 struts in the turbine rear frame (streamlined, straight)
  const strut = (id, x0, x1, n, off) => { const R = { n, x0: [x0], x1: [x1], Vx: 1, vt1: 0, vt2: 0, th: [0.16, 0.16], hub: (x) => G.rIn(x) - 0.002, tip: (x) => G.rOut(x) + 0.002, nr: 3, nc: 8, kind: 'S', part: id, id: id + 'st' }; buildRow(R, 'statD'); };
  strut('frame', 0.69, 0.81, 12); strut('trf', 2.31, 2.42, 16);
  // ================= rotors: drums, disks
  const bg = group('boostR', rot.LP); add(bg, sweep(wall((x) => G.rIn(x) - 0.012, (x) => G.rIn(x) - 0.001, 0.256, 0.604, 18), 0, TAU, 72, true), mk('boostR', 'lpD'));
  const hg = group('hpcR', rot.HP); add(hg, sweep(wall((x) => G.rIn(x) - 0.010, (x) => G.rIn(x) - 0.001, 0.962, 1.462, 26), 0, TAU, 72, true), mk('hpcR', 'hpD'));
  add(hg, sweep([[0.965, 0.212], [0.972, 0.17], [1.02, 0.10], [1.02, 0.08]], 0, TAU, 60), mk('hpcR', 'hpD'));
  const dg = group('discs', rot.HP), disc = (g, m, x, w, r1, rb) => add(g, sweep([[x - w / 2, r1], [x + w / 2, r1], [x + w * 0.18, r1 - 0.02], [x + w * 0.18, rb + 0.05], [x + w * 0.7, rb + 0.015], [x + w * 0.7, rb], [x - w * 0.7, rb], [x - w * 0.7, rb + 0.015], [x - w * 0.18, rb + 0.05], [x - w * 0.18, r1 - 0.02]], 0, TAU, 60, true), m);
  G.HC.forEach((x, i) => disc(dg, mk('discs', 'hpD'), x, G.HW[i] * 0.8, G.rIn(x) - 0.010, 0.105));
  const tg = group('hptR', rot.HP); disc(tg, mk('hptR', 'hpD'), 1.837, 0.034, G.rIn(1.837) - 0.001, 0.09);
  const lg = group('lptR', rot.LP); [2.016, 2.09, 2.167, 2.249].forEach((x) => disc(lg, mk('lptR', 'lpD'), x, 0.026, G.rIn(x) - 0.001, 0.235));
  add(lg, sweep(line((x) => G.rIn(x) - 0.010, 2.0, 2.262, 12), 0, TAU, 72), mk('lptR', 'lpD'));
  // ================= shafts: the long inner LP shaft (fan ↔ LP turbine) inside the short outer HP shaft (HP turbine ↔ HP compressor)
  const ls = group('shaftL', rot.LP); add(ls, sweep([[0.09, 0.0], [0.09, 0.13], [0.20, 0.115], [0.34, 0.075], [0.45, 0.062], [2.20, 0.062], [2.34, 0.062], [2.34, 0.0]], 0, TAU, 40), mk('shaftL', 'lp'));
  add(ls, sweep([[0.20, 0.115], [0.34, 0.33], [0.36, 0.33], [0.23, 0.10]], 0, TAU, 60, true), mk('shaftL', 'lpD'));               // cone to the booster drum
  add(ls, sweep([[2.10, 0.066], [2.165, 0.235], [2.18, 0.235], [2.14, 0.066]], 0, TAU, 60, true), mk('shaftL', 'lp'));              // cone to the LP turbine disks
  const hs = group('shaftH', rot.HP); add(hs, sweep([[0.95, 0.078], [1.09, 0.078], [1.16, 0.19], [1.17, 0.205], [1.18, 0.19], [1.12, 0.074], [0.95, 0.074]], 0, TAU, 60, true), mk('shaftH', 'hp'));
  add(hs, sweep([[1.44, 0.206], [1.50, 0.165], [1.74, 0.165], [1.815, 0.19], [1.815, 0.18], [1.74, 0.155], [1.49, 0.155], [1.43, 0.198]], 0, TAU, 60, true), mk('shaftH', 'hp'));
  // painted stripes so that the smooth shafts are seen to turn
  { const st = mk('shaftL', 'dark'); for (let k = 0; k < 3; k++) add(ls, sweep([[0.47, 0.0628], [2.08, 0.0628]], k * TAU / 3, k * TAU / 3 + 0.35, 72), st, false);
    const s2 = mk('shaftH', 'dark'); for (let k = 0; k < 6; k++) add(hs, sweep([[1.51, 0.1658], [1.735, 0.1658]], k * TAU / 6, k * TAU / 6 + 0.16, 72), s2, false); }
  // ================= combustor: outer case, inner case, liners with holes, dome, 20 fuel nozzles, 2 igniters
  { const lo = (x) => G.rOut(x), li = (x) => G.rIn(x), X0 = 1.555, X1 = 1.762;
    shell('ccase', wall((x) => 0.262 + 0.148 * Math.sin(Math.PI / 2 * G.clamp((x - 1.47) / 0.17)), (x) => 0.272 + 0.148 * Math.sin(Math.PI / 2 * G.clamp((x - 1.47) / 0.17)), 1.472, 1.80, 26), 'stat');
    shell('ccase', wall((x) => 0.206 - 0.022 * Math.sin(Math.PI * G.clamp((x - 1.47) / 0.3)), (x) => 0.214 - 0.022 * Math.sin(Math.PI * G.clamp((x - 1.47) / 0.3)), 1.472, 1.78, 16), 'stat', true);
    const holes = canvasTex(1024, 4096, (g, W, H) => { const w = 256, h = 1024; g.scale(4, 4); g.fillStyle = '#c0a088'; g.fillRect(0, 0, w, h); g.fillStyle = '#1b130e'; for (const [u, n, r] of [[0.28, 40, 8], [0.62, 40, 10]]) for (let k = 0; k < n; k++) { g.beginPath(); g.arc(u * w, (k + 0.5) / n * h, r, 0, 7); g.fill(); } for (const u of [0.1, 0.18, 0.4, 0.5, 0.74, 0.84, 0.93]) for (let k = 0; k < 160; k++) { g.beginPath(); g.arc(u * w, (k + 0.5) / 160 * h, 1.7, 0, 7); g.fill(); } });
    const o = { color: '#ffffff', map: holes, roughness: 0.6, metalness: 0.4 };
    for (const [f, d] of [[lo, 0.004], [li, -0.004]]) { const p = line((x) => f(x) + (d > 0 ? 0 : 0), X0, X1, 16), pr = d > 0 ? wall(f, (x) => f(x) + 0.004, X0, X1, 16) : wall((x) => f(x) - 0.004, f, X0, X1, 16), m = mat('comb', 'liner', o), c = mk('comb', 'cut');
      const fix = (g) => { const uv = g.attributes.uv, q = g.attributes.position; for (let i = 0; i < uv.count; i++) uv.setX(i, (q.getX(i) - X0) / (X1 - X0)); return g; };
      add(group('comb', root, '.full'), fix(sweep(pr, 0, TAU, 96, true)), m);
      if (d < 0) add(group('comb', root, '.B'), fix(sweep(pr, 0, TAU, 96, true)), m);      // inner liner: whole ring in the flight (the camera is above it)
      for (const [tag, S] of d < 0 ? [['.A', CUT_A]] : [['.A', CUT_A], ['.B', CUT_B]]) { const g = group('comb', root, tag); add(g, fix(sweep(pr, S[1], S[0] + TAU, 96, true)), m); add(g, capGeo(pr, S[1], -1), c, false); add(g, capGeo(pr, S[0], 1), c, false); } }
    // dome (front wall)
    const rb = G.rIn(X0) - 0.003, rt = G.rOut(X0) + 0.003, dome = [[X0 - 0.012, rb + 0.012], [X0 - 0.02, (rb + rt) / 2], [X0 - 0.012, rt - 0.012], [X0, rt], [X0 + 0.004, rt - 0.004], [X0 - 0.006, (rb + rt) / 2], [X0 + 0.004, rb + 0.004], [X0, rb]];
    shell('comb', dome, 'hot');
    // nozzles: swirl cup + stem through the outer case
    const cup = new THREE.CylinderGeometry(0.021, 0.016, 0.02, 14, 1, true); cup.rotateZ(Math.PI / 2); const tip = new THREE.CylinderGeometry(0.007, 0.010, 0.03, 10); tip.rotateZ(-Math.PI / 2);
    const rN = (rb + rt) / 2, gm = mk('fuel', 'cup'), stemM = mat('fuel', 'stem', { color: '#c9a24a', roughness: 0.35, metalness: 0.85 });
    Object.assign(gm, { roughness: 0.4, metalness: 0.8 }); gm.color.set('#b9bfc6'); gm.userData.base = gm.color.clone();
    const curveS = new THREE.CatmullRomCurve3([new THREE.Vector3(1.548, rN, 0), new THREE.Vector3(1.522, rN + 0.004, 0), new THREE.Vector3(1.512, rN + 0.03, 0), new THREE.Vector3(1.525, 0.385, 0), new THREE.Vector3(1.53, 0.452, 0)]), stem = new THREE.TubeGeometry(curveS, 18, 0.0068, 8), flange = new THREE.CylinderGeometry(0.02, 0.02, 0.012, 14); flange.translate(1.528, 0.405, 0);
    const N20 = Array.from({ length: 20 }, (_, k) => (k + 0.5) * TAU / 20), m4 = new THREE.Matrix4(), T = new THREE.Matrix4().makeTranslation(X0 - 0.004, rN, 0);
    const ins = (g, geo, m, list, pre) => { const im = new THREE.InstancedMesh(geo, m, list.length); list.forEach((a, i) => { m4.makeRotationX(a); if (pre) m4.multiply(pre); im.setMatrixAt(i, m4); }); im.frustumCulled = false; g.add(im); };
    const inB = (S, a) => { const q = (a - S[0] + 4 * TAU) % TAU; return q < S[1] - S[0]; };
    for (const [tag, list] of [['.full', N20], ['.A', N20.filter((a) => !inB([CUT_A[0] - 0.0, CUT_A[1] + 0.05], a))], ['.B', N20.filter((a) => !inB([CUT_B[0] - 0.05, CUT_B[1] + 0.05], a))]]) { const g = group('fuel', root, tag); ins(g, cup, gm, list, T); ins(g, tip, gm, list, T); ins(g, stem, stemM, list); ins(g, flange, stemM, list); }
    // fuel manifold ring outside the case
    add(group('fuel', root, '.full'), new THREE.TorusGeometry(0.452, 0.007, 8, 90).rotateY(Math.PI / 2).translate(1.53, 0, 0), stemM); { const a = TAU - (CUT_A[1] - CUT_A[0]); add(group('fuel', root, '.A'), new THREE.TorusGeometry(0.452, 0.007, 8, 70, a).rotateY(Math.PI / 2).rotateX(CUT_A[1] + Math.PI / 2).translate(1.53, 0, 0), stemM); }
    const ig = new THREE.CylinderGeometry(0.009, 0.007, 0.13, 10); ig.translate(1.60, 0.405, 0); for (const tag of ['.full', '.A', '.B']) ins(group('comb', root, tag), ig, mk('comb', 'statD'), tag === '.A' ? [-Math.PI * 2 / 3] : [Math.PI * 2 / 3, -Math.PI * 2 / 3]);   // .A: the near one sits in the open sector, cut away with its case
  }
  // ================= turbine cases, inner platforms, rear frame, nozzle, plug
  shell('tcase', wall(G.rOut, (x) => G.rOut(x) + 0.014, 1.764, 1.868, 8), 'stat');
  shell('tcase', wall(G.rOut, (x) => G.rOut(x) + 0.012, 1.870, 2.300, 26), 'stat');
  shell('lpt', wall((x) => G.rIn(x) - 0.01, G.rIn, 1.862, 1.994, 6), 'statD');
  shell('trf', wall(G.rOut, (x) => G.rOut(x) + 0.010, 2.302, 2.44, 8), 'statD');
  shell('trf', wall((x) => G.rIn(x) - 0.012, G.rIn, 2.274, 2.44, 8), 'statD');
  shell('noz', wall(G.rOut, (x) => G.rOut(x) + 0.004, 2.442, 3.1, 20), 'hot', true);
  add(group('noz'), sweep([...line(G.rIn, 2.442, 3.5, 26)], 0, TAU, 72), mk('noz', 'hot'));

  // ---- switches
  const TAGS = ['.full', '.A', '.B', '.D'];
  function setCut(tag) { for (const id in parts) for (const g of parts[id].groups) if (TAGS.includes(g.userData.tag)) g.userData.on = g.userData.tag === tag; }
  const emis = new THREE.Color();
  // shadow of a part that is fading in: a 4 × 4 dither in the shadow map, so that the shadow grows with the part instead of switching on in one frame
  const fadeShadow = (u) => { const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); m.onBeforeCompile = (s) => { s.uniforms.uFade = u; s.fragmentShader = 'uniform float uFade;\n' + s.fragmentShader.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
    { vec2 p = mod(floor(gl_FragCoord.xy), 4.0), a = mod(p, 2.0), b = floor(p / 2.0); float h = (mod(2.0 * a.x + 3.0 * a.y, 4.0) * 4.0 + mod(2.0 * b.x + 3.0 * b.y, 4.0) + 0.5) / 16.0; if (h > uFade) discard; }`); }; return m; };
  function softShadow(p, a) { const on = a < 0.985; if (on) { p.uF ??= { value: 1 }; p.sM ??= fadeShadow(p.uF); p.uF.value = a; } if (!!p.sOn === on) return; p.sOn = on; for (const g of p.groups) g.traverse((m) => { if (m.isMesh) m.customDepthMaterial = on ? p.sM : undefined; }); }
  function setLook(id, L) {
    const p = parts[id]; if (!p) return; const a = L.vis === false ? 0 : (L.a ?? 1), on = a > 0.012;
    for (const g of p.groups) g.visible = on && g.userData.on !== false;
    softShadow(p, on && L.dw ? a : 1); if (!on) return;
    if (id === 'cowl' && door.g) door.g.rotation.x = -(L.door || 0);
    for (const m of p.mats) { const o = m.userData.o0 * a, tr = m.userData.o0 < 1 || a < 0.985; m.opacity = o; if (m.transparent !== tr) { m.transparent = tr; m.needsUpdate = true; } m.depthWrite = m.userData.o0 >= 1 && (a > 0.6 || L.dw === true);
      if (L.glow) { m.emissive.copy(emis.set(L.col || '#ffffff')); m.emissiveIntensity = L.glow; } else { m.emissive.copy(m.userData.e0); m.emissiveIntensity = m.userData.i0; }
      m.color.copy(m.userData.base).multiplyScalar(L.dim ?? 1); if (L.tint) m.color.lerp(tintC.set(L.tint), L.k); }
  }
  // rows at a given shown speed: pitches passed per frame p → solid blades fade into the blurred disc
  function setSpin(th1, th2, rps1, streak) {
    rot.LP.rotation.x = -th1; rot.HP.rotation.x = -th2;                            // clockwise seen from behind
    for (const id in rows) { const q = rows[id]; if (!q.im) continue; const rps = q.R.sp === 'LP' ? rps1 : rps1 * G.RATIO, p = rps * q.R.n / 30, k = G.clamp((p - 0.41) / 0.09), s = k * k * (3 - 2 * k), al = q.m.opacity;
      q.im.visible = s < 0.99; const tr = al < 0.985 || s > 0.005; if (q.m.transparent !== tr) { q.m.transparent = tr; q.m.needsUpdate = true; } q.m.opacity = al * (1 - s); if (s > 0.6) q.m.depthWrite = false;
      q.md.opacity = (id === 'fan' ? 0.50 : 0.66) * al * s; q.md.transparent = true; q.md.depthWrite = false; for (const d of q.discs) { d.visible = s > 0.01; d.rotation.x = (q.R.sp === 'LP' ? th1 : th2) - streak * (q.R.sp === 'LP' ? 1 : 1.5); } }
    const b = rps1 > 6; rows.spin.a.visible = !b; rows.spin.b.visible = b;
  }
  // hollow HP turbine blades for the look inside (flight, 'cánh được làm rỗng'): tips cut open, thin wall, two ribs, blue cooling passage
  { const R = G.ROWS.find((r) => r.id === 'tr1'), b = G.blade(R), M = b.M, nc = R.nc, nr = R.nr, WALL = 0.0011, V = (i, j) => { const k = 3 * (i * M + (j + M) % M); return new THREE.Vector3(b.pos[k], b.pos[k + 1], b.pos[k + 2]); };
    const inn = (i, j) => { const p = V(i, j), q = V(i, M - j), m = p.clone().add(q).multiplyScalar(0.5), d = p.sub(m), h = d.length(); return m.add(d.multiplyScalar(h > WALL * 1.15 ? 1 - WALL / h : 0.05)); };      // j and M − j face each other across the blade
    const j0 = 3, j1 = 10, loop = [...Array.from({ length: j1 - j0 + 1 }, (_, k) => j0 + k), ...Array.from({ length: j1 - j0 + 1 }, (_, k) => M - j1 + k)];
    const outer = new THREE.BufferGeometry(); outer.setAttribute('position', new THREE.Float32BufferAttribute(b.pos.slice(0, 3 * (nr + 1) * M), 3)); outer.setIndex(b.idx.filter((_, q) => q < nr * M * 6)); outer.computeVertexNormals();
    const pos = [], tri = (...v) => v.forEach((q) => pos.push(q.x, q.y, q.z)), IN = (i, j) => { const u = Math.max(j0, Math.min(j1, j > nc ? M - j : j)); return inn(i, j > nc ? M - u : u); };
    for (let j = 0; j < M; j++) { const a = V(nr, j), c = V(nr, j + 1), d = IN(nr, j), e = IN(nr, (j + 1) % M); tri(a, d, c, c, d, e); }                                              // rim between skin and cavity
    for (const jr of [5, 8]) { const a = inn(nr, jr), c = inn(nr, M - jr), d = inn(nr, jr + 0), dx = V(nr, jr + 1).add(V(nr, M - jr - 1)).multiplyScalar(0.5).sub(V(nr, jr).add(V(nr, M - jr)).multiplyScalar(0.5)).normalize().multiplyScalar(0.0010); tri(a, c, d.clone().add(dx), d.clone().add(dx), c, c.clone().add(dx)); }
    const rim = new THREE.BufferGeometry(); rim.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); rim.computeVertexNormals();
    const cp = [], cc = [], put = (q, i) => { cp.push(q.x, q.y, q.z); const k = 0.35 + 0.65 * i / nr; cc.push(0.10 * k, 0.45 * k, 1.0 * k); };
    for (let i = 0; i < nr; i++) for (let k = 0; k < loop.length; k++) { const a = loop[k], c = loop[(k + 1) % loop.length]; for (const [ii, j] of [[i, a], [i + 1, a], [i, c], [i, c], [i + 1, a], [i + 1, c]]) put(inn(ii, j), ii); }
    for (const jr of [5, 8]) for (let i = 0; i < nr; i++) for (const [ii, j] of [[i, jr], [i + 1, jr], [i, M - jr], [i, M - jr], [i + 1, jr], [i + 1, M - jr]]) put(inn(ii, j), ii);
    const cav = new THREE.BufferGeometry(); cav.setAttribute('position', new THREE.Float32BufferAttribute(cp, 3)); cav.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3));
    const g = new THREE.Group(); parts.hptR.groups[0].add(g); g.visible = false; const all = Array.from({ length: R.n }, (_, k) => k * TAU / R.n), m4 = new THREE.Matrix4();
    for (const [geo, m] of [[outer, rows.tr1.m], [rim, new THREE.MeshStandardMaterial({ color: '#f0c8a0', roughness: 0.6, metalness: 0.2, side: THREE.DoubleSide, emissive: '#ffb070', emissiveIntensity: 0.25 })], [cav, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, toneMapped: false })]]) { const im = new THREE.InstancedMesh(geo, m, R.n); all.forEach((a, i) => im.setMatrixAt(i, m4.makeRotationX(a))); im.frustumCulled = false; g.add(im); }
    // centres of the three passages at the tip and near the root, blade frame: start and end of the cooling-air streaks
    rows.hollow = { g, n: R.n, ch: [4, 6.5, 9].map((j) => [0, nr].map((i) => { const c = (q) => V(i, q).add(V(i, M - q)).multiplyScalar(0.5), f = Math.floor(j), w = j - f; const p = c(f).lerp(c(Math.ceil(j)), w); return [p.x, Math.hypot(p.y, p.z), Math.atan2(p.z, p.y)]; })) };
  }
  function setHollow(on) { rows.hollow.g.visible = on; if (on) rows.tr1.im.visible = false; }
  setCut('.full');
  return { setHollow, root, parts, rot, rows, setLook, setCut, setSpin };
}
