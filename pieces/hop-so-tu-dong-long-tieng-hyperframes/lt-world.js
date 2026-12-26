// =============================== WEBGL WORLD (Three.js r170, SwiftShader-friendly) ===============================
// Narrated "thử lắp từng món" film. One studio stage (engine stub ← → driven wheel) on which the real parts of the 6-speed
// Lepelletier transmission arrive one by one on the narration's words and stay; props for the comparisons (fans, plain gears,
// clamp); the car outside for the hook, the jolt and the reveal. Times: at-time.js (window.AT), all from lt-lines.js.
import * as THREE from 'three';
import { buildCar, makeEnv } from './car.js';
import { buildGearbox, buildEngine, buildCabin, buildRoad, GBM, CLIP, capShader } from './at-models.js';
import { buildWheel, buildRods, buildFan, buildStreaks, buildClash, buildSparks, buildGrab, arrowArc } from './lt-models.js';
const K = window.AT, T = K.T, S = K.S, IX = K.IX;
const clamp = K.clamp, sm = K.sm, seg = K.seg, lerp = K.lerp;
const canvas = document.getElementById('gl');
const R = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(1080, 1920, false); R.autoClear = false; R.localClippingEnabled = true;
R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.1; R.outputColorSpace = THREE.SRGBColorSpace;
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.shadowMap.autoUpdate = false;
const scene = new THREE.Scene();
const env = makeEnv(R); scene.environment = env; scene.environmentIntensity = 0.9;
const outdoor = new THREE.Group(), studio = new THREE.Group(), cabinG = new THREE.Group(); scene.add(outdoor, studio, cabinG);
// ---------- outdoor: sky, sun, road, car
{
  const g = new THREE.SphereGeometry(1500, 32, 16), col = [], top = new THREE.Color('#7fa7d4'), hor = new THREE.Color('#e1e8ee'), pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) { const y = Math.max(0, pos.getY(i) / 1500), c = hor.clone().lerp(top, Math.pow(y, 0.5)); col.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const sky = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false })); sky.renderOrder = -10; outdoor.add(sky);
}
outdoor.add(new THREE.HemisphereLight('#dfe9f5', '#5f574e', 1.05));
const sun = new THREE.DirectionalLight('#fff3e2', 2.5); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 120 }); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
outdoor.add(sun, sun.target);
const SUNDIR = new THREE.Vector3(-0.3, 1, 0.55).normalize();
const road = buildRoad(); outdoor.add(road);
const car = buildCar({ color: '#c8102e' }); outdoor.add(car.group);
// ---------- cabin (hook): footwell with the two pedals
const cab = buildCabin(); cabinG.add(cab.group);
{ const l1 = new THREE.DirectionalLight('#fff2e0', 1.6); l1.position.set(-0.6, 2, 1.2); cabinG.add(l1); cabinG.add(new THREE.HemisphereLight('#c8d4e4', '#3a3530', 1.3));
  const fw = new THREE.PointLight('#fff4e8', 7.0, 2.5, 1.2); fw.position.set(-0.3, 0.75, -0.35); cabinG.add(fw);
  const dl = new THREE.DirectionalLight('#e8f0ff', 1.4); dl.position.set(-0.2, 1.6, 0.6); dl.target.position.set(-0.3, 0.3, -0.8); cabinG.add(dl); cabinG.add(dl.target);
  cabinG.add(new THREE.Mesh(new THREE.SphereGeometry(20, 16, 8), new THREE.MeshBasicMaterial({ color: '#141820', side: THREE.BackSide }))); }
if (cab.drawGate) cab.drawGate(3);
// ---------- studio: dark gradient backdrop, key / rim / fill
{
  const g = new THREE.SphereGeometry(40, 32, 16), col = [], top = new THREE.Color('#1b2740'), bot = new THREE.Color('#070a10'), pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) { const y = pos.getY(i) / 40, c = bot.clone().lerp(top, clamp(0.5 + 0.6 * y)); col.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const bg = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, depthWrite: false })); bg.renderOrder = -10; studio.add(bg);
  const s1 = new THREE.DirectionalLight('#fff4e6', 2.2); s1.position.set(-1, 2, 2.5); studio.add(s1);
  const s2 = new THREE.DirectionalLight('#9fc6ff', 1.2); s2.position.set(2, 0.5, -2); studio.add(s2);
  studio.add(new THREE.HemisphereLight('#c8d8ec', '#2a2d33', 0.9));
}
const stage = new THREE.Group(); studio.add(stage);
// engine stub (block, head, sump, pulley) ending short of the flexplate; crank stub turns with the engine
const engine = buildEngine(); engine.scale.setScalar(0.65); const ENG0 = new THREE.Vector3(-0.08, 0, 0); engine.position.copy(ENG0); stage.add(engine);
const crank = new THREE.Group(); stage.add(crank);
{ const m = new THREE.MeshStandardMaterial({ color: '#8d959d', roughness: 0.3, metalness: 0.9 });
  const c = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.05, 32), m); c.rotation.z = Math.PI / 2; c.position.x = -0.085; crank.add(c);
  const f = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.012, 40), m); f.rotation.z = Math.PI / 2; f.position.x = -0.066; crank.add(f);
  const mk = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.008, 0.012), new THREE.MeshStandardMaterial({ color: '#ff9a3c', emissive: '#ff8a2a', emissiveIntensity: 0.5 })); mk.position.set(-0.085, 0.032, 0); crank.add(mk); }
const wheel = buildWheel(); stage.add(wheel.group); wheel.group.scale.setScalar(1.45); wheel.group.position.x = 1.0 * (1 - 1.45);   // road wheel r ≈ 0,29 m about its hub (x = 1,0)
const rods = buildRods(); stage.add(rods.full, rods.tur);
// gearbox (all parts; each arrives on its word)
const GBX = buildGearbox(K); const gb = GBX.root, PT = GBX.parts, RT = GBX.R, PP = GBX.P; stage.add(gb);
// hold scene: count-able marks on the ring (yellow) and on the carrier (green)
{ const ym = new THREE.MeshStandardMaterial({ color: '#ffd25c', emissive: '#ffc020', emissiveIntensity: 0.9 }), gmM = new THREE.MeshStandardMaterial({ color: '#6ee08a', emissive: '#3ee070', emissiveIntensity: 0.9 });
  const ymc = ym.clone(); ymc.clippingPlanes = CLIP; /* clipped with the ring: never floats in the cut (S4) */ const a = new THREE.Mesh(new THREE.BoxGeometry(0.003, 0.009, 0.01), ymc); a.position.set(0.2105, 0.0625, 0); PP.ps1Ring.add(a); PP.markR = a;
  const p1 = K.GB.ps1, b = new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.004, 20), gmM); b.rotation.z = Math.PI / 2; b.position.set(p1.x + p1.w + 0.0075, p1.rc, 0); PP.ps1Carrier.add(b); PP.markC = b; }
// stop / weak: one bold mark on each wheel inside the cut window (turbine white = still when braked, impeller yellow = keeps passing)
const MARKS = (() => { const mk = (col, x, mem, R = 0.125) => { const g = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.03, 0.02), new THREE.MeshBasicMaterial({ color: col, toneMapped: false, clippingPlanes: CLIP, clipIntersection: true })   /* cut with its wheel (REVIEW2 M-A) */);
    const th = -0.1 * Math.PI - 0.09 - K.ang(mem, T.still6 + 0.2); g.position.set(x, R * Math.cos(th), R * Math.sin(th)); g.rotation.x = th; return g; };   // on the upper cut face of the section
  const a = mk('#ffffff', 0.046, 'T'), b = mk('#ffe14a', 0.1, 'E', 0.1); /* on the orange shell, not on the cover face */ PP.turbine.add(a); PP.impeller.add(b); return [a, b]; })();
// props
const fan1 = buildFan(1, '#e8ecef'), fan2 = buildFan(1, '#dfe6d8'); fan1.group.position.set(-0.32, 0, 0); fan2.group.position.set(0.32, 0, 0); fan2.group.rotation.y = Math.PI;
const streaks = buildStreaks(); const fansG = new THREE.Group(); fansG.add(fan1.group, fan2.group, streaks.group); studio.add(fansG);
const clash = buildClash(); clash.A.position.set(-0.06, 0, 0); clash.B.position.set(0.06, 0, 0); const TEETH = [[0.32, 0.55, 0.42, 9], [-0.12, 0.7, 0.36, -7]].map(([vx, vy, vz, w]) => { const o = new THREE.Mesh(new THREE.BoxGeometry(0.0055, 0.024, 0.0075), clash.mats[1]); clash.group.add(o); o.visible = false; return { o, v: [vx, vy, vz], w }; }); const sparks = buildSparks(); const clashG = new THREE.Group(); clashG.add(clash.group, sparks.group); studio.add(clashG);
const grab = buildGrab(); studio.add(grab.group);
const arrImp = arrowArc(0.104, 0.158, 0.35, 1.35, '#ff9a3c'), arrBack = arrowArc(0.066, 0.052, 1.35, 0.35, '#ff4a3a'), arrFix = arrowArc(0.066, 0.052, 0.35, 1.35, '#6ee08a');
stage.add(arrImp.group, arrBack.group, arrFix.group);
arrFix.mat.depthTest = false; arrFix.mat.depthWrite = false; arrFix.mat.color.set('#0b7a2a'); arrFix.mat.emissive.set('#12d24c'); arrFix.mat.emissiveIntensity = 1.0; arrFix.mat.toneMapped = false; arrFix.group.traverse((o) => { o.renderOrder = 20; });   // REVIEW3 M1: the right-way arrow is drawn over the solid stator

// ---------- arrivals. Each item: objects, time, how (fly along +x from the open side / fade in place / rise from below), own materials
const SH = { T: [], S2: [], CR: [], S3: [] }; PT.shaft.children.forEach((c, i) => { SH[['T', 'S2', 'CR', 'S3'][i]] = [c]; });
const HA = PP.pk.A, pumpRest = PT.pump.children.filter((c) => c !== PP.s1Sleeve);
const ITEMS = [];
function item(objs, t0, how = 'fade', d = 0, until = Infinity, layout = []) { const it = { objs: objs.filter(Boolean), t0, how, d, until, layout: new Set(layout), mats: [], base: [] }; ITEMS.push(it); return it; }
item([rods.full], T.shaft3 - 0.1, 'drop', 0.12, K.en('direct'));
item([PP.cover], T.orange5 - 0.45, 'fly', 0.32);
const IT_IMP = item([PP.impeller], T.orange5 - 0.45, 'fade');
const IT_TUR = item([PP.turbine], T.blue5 - 0.3, 'fade');
item([rods.tur], T.wheel5 - 0.02, 'fade', 0, S[IX.planet]);   // turbine shaft only after the wheel has seated (REVIEW2 S-E)
const IT_STA = item([PP.stator], T.stat8 - 0.2, 'fade');
IT_IMP.noFlash = IT_TUR.noFlash = IT_STA.noFlash = true;   // their colour must read while presented
item([PP.statorFix, PP.statorTube], T.stat8 + 0.5, 'fade');
item([PP.lockup], T.disc9 - 0.15, 'fade');
item([PP.ps1Sun, PP.s1Sleeve], T.sun11 - 0.35, 'fly', 0.26);
item([PP.ps1Carrier, ...PP.pin1], T.pl11 - 0.35, 'fly', 0.26, Infinity, PP.pin1);
item([PP.ps1RingG], T.ring11 - 0.35, 'fly', 0.26);
{ // clutch A: plates one by one (half to the hub = frictions, half to the drum = steels), then drum, hub, piston
  const its = HA.items, t0 = T.plates14 - 0.2, t1 = T.drum14 - 0.2;
  its.forEach((p, k) => item([p.o], lerp(t0, t1, k / Math.max(1, its.length - 1)), 'fly', 0.1, Infinity, [p.o]));
  item([HA.drum, HA.snap, ...PT.clA.children.filter((c) => c !== HA.drum.parent && c !== HA.hub.parent)], T.drum14 - 0.2, 'fly', 0.12);
  item([HA.hub, ...SH.S2], T.hub14 - 0.2, 'fly', 0.14);
  item([HA.piston, HA.spr], T.piston14 - 0.45, 'fly', 0.06, Infinity, [HA.piston]);
}
item([PT.brD, ...SH.CR], T.brakeIn15 - 0.1, 'fly', 0.16);
item([PT.housing], T.brakeIn15 + 0.2, 'fade');
item([PP.ravCarrier, ...PP.pinL, ...PP.pinSh], T.rav16 - 0.35, 'fly', 0.16, Infinity, [...PP.pinL, ...PP.pinSh]);
item([PP.ravS3, PP.ravS2], T.suns16 - 0.2, 'fade');
item([PP.ravRing, PT.out], T.ring16 - 0.3, 'fly', 0.13);
item([PT.clB, PT.clE, ...SH.S3], T.cl17 - 0.2, 'fade');
item([PT.brC], T.br17 - 0.2, 'fade');
item([PT.valve], T.valve18 - 0.3, 'rise', 0.2);
PT.housing.traverse((o) => { if (o.isMesh) o.renderOrder = 5; });   /* REVIEW2: fixed draw order for the translucent case (precaution; no visible change) */
item(pumpRest, T.valve18 - 0.3, 'fade');   // the pump fades in place round the shaft; only the valve body and sump rise (M11)
// own materials per item (cloned; clip planes, section caps and tags kept) so each can fade and flash alone
const ITEMM = [];
ITEMS.forEach((it, idx) => {
  const done = new Map();
  for (const o of it.objs) {
    it.base.push(o.position.clone());
    o.traverse((m) => {
      if (!m.isMesh) return;
      if (!done.has(m.material)) {
        const s0 = m.material, c = s0.clone();
        c.userData = { ...s0.userData, e0: s0.emissive ? s0.emissive.clone() : null, ei0: s0.emissiveIntensity, c0: undefined, item: idx, src: s0 };
        if (s0.clippingPlanes) c.clippingPlanes = s0.clippingPlanes;
        if (s0.userData && s0.userData.clip) capShader(c, s0.userData.kind);
        if (GBM.includes(s0)) GBM.push(c); else { c.userData.o0 = s0.opacity; c.userData.t0 = s0.transparent; ITEMM.push(c); }
        done.set(s0, c); it.mats.push(c);
      }
      m.material = done.get(m.material);
    });
  }
});
// handles to materials that the frame code tints must point at the per-item clones the meshes actually use
{ const find = (m0) => { let r = m0; for (const it of ITEMS) for (const o of it.objs) o.traverse((m) => { if (m.isMesh && m.material.userData && m.material.userData.src === m0) r = m.material; }); return r; };
  PP.statorMat = find(PP.statorMat); PP.lockMat = find(PP.lockMat); PP.valve.sol = PP.valve.sol.map(find); PP.valve.chM = find(PP.valve.chM);
  for (const f of PP.valve.flows) { Object.defineProperty(f, 'mt', { get() { return f.fm.material; } }); Object.defineProperty(f, 'sh', { get() { return f.shm.material; } }); } }   // always the material the mesh really uses
const PKPART = { clA: 'A', clB: 'B', brC: 'C', brD: 'D', clE: 'E' }, PKM = { A: [], B: [], C: [], D: [], E: [] }, TMP = new THREE.Color();
for (const m of GBM) { const e = PKPART[m.userData.part]; if (e && m.userData.e0) PKM[e].push(m); }
// arrival factor (0 = absent … 1 = seated) and the new-part flash
function arrive(it, t) { if (t >= it.until) return 0; const dur = it.how === 'fade' ? 0.6 : 0.9; return sm(seg(t, it.t0, it.t0 + dur)); }
const flashOf = (it, t) => (it.noFlash || t < it.t0 || t >= it.until ? 0 : Math.exp(-Math.max(0, t - it.t0 - 0.5) / 0.7) * sm(seg(t, it.t0, it.t0 + 0.3)));

// ---------- camera
const camC = new THREE.PerspectiveCamera();
function mkCam(c) { camC.fov = c.fov; camC.aspect = 1080 / 1920; camC.near = c.near || 0.01; camC.far = 3000; camC.position.set(...c.pos); camC.up.set(...c.up); camC.lookAt(...c.tgt); camC.updateProjectionMatrix(); camC.updateMatrixWorld(); return camC; }

const GLOW = { ORG: new THREE.Color('#ff8a2a'), RED: new THREE.Color('#ff3a2a'), GRN: new THREE.Color('#3ee070'), CYAN: new THREE.Color('#38d8ff'), BLU: new THREE.Color('#2c7fff'), FL: new THREE.Color('#fff0c0') };
const STRONG = new Set(['shift', 'brain', 'run']);
function glows(t, id, st) {
  const G = {};
  if (['oil', 'stop', 'weak', 'stator', 'lock'].includes(id)) { G.E = [GLOW.ORG, 0.22]; G.T = [GLOW.BLU, 0.22]; }
  if (id === 'two') { const cl = sm(seg(t, T.clutch15 - 0.2, T.clutch15 + 0.3)) * (1 - sm(seg(t, T.brakeIn15 - 0.3, T.brakeIn15))), bk = sm(seg(t, T.brakeIn15, T.brakeIn15 + 0.5));
    G.C1 = [GLOW.CYAN, 0.38 * cl]; G.S2 = [GLOW.ORG, 0.38 * cl]; G.CR = [GLOW.ORG, 0.38 * bk]; }   // the two sides of the clutch; the braked member (M9)
  if (id === 'hold') { G.S1 = [GLOW.RED, 0.4 * sm(seg(t, T.hold12 - 0.2, T.hold12 + 0.5))]; G.T = [GLOW.ORG, 0.34 * sm(seg(t, T.ring12 - 0.2, T.ring12 + 0.5))]; G.C1 = [GLOW.GRN, 0.34 * sm(seg(t, T.carr12 - 0.2, T.carr12 + 0.5))]; }
  if (id === 'plates') { G.C1 = [GLOW.ORG, 0.16]; G.S2 = [GLOW.GRN, 0.22 * sm(seg(t, T.press14, T.smooth14))]; }
  if (STRONG.has(id) || (id === 'five' && t > T.two17)) {
    const ap = st.ap, k = 1;
    G.T = [GLOW.ORG, 0.34 * k]; G.C1 = [GLOW.ORG, 0.34 * Math.max(ap.A, ap.B) * k];
    if (ap.A > 0.01) G.S2 = [GLOW.ORG, 0.34 * ap.A * k];
    if (ap.B > 0.01) G.S3 = [GLOW.ORG, 0.34 * ap.B * k];
    if (ap.C > 0.01) G.S3 = [GLOW.RED, 0.36 * ap.C * k];
    G.CR = ap.D > 0.01 ? [GLOW.RED, 0.32 * ap.D * k] : [GLOW.ORG, 0.34 * ap.E * k];
    G.PIN = [GLOW.ORG, 0.3 * k]; G.R = [GLOW.GRN, 0.45 * k]; G.S1 = [GLOW.RED, 0.3 * k];
  }
  return G;
}
// part visibility (gearbox parts) per scene
function looks(t, id) {
  const i = K.scene(t), ge = (x) => i >= IX[x], L = {};
  for (const k of K.ALL) L[k] = 0;
  L.conv = id === 'planet' || id === 'hold' || id === 'plates' ? 0.22 : 1;   // flexplate always; its sub-parts gate themselves; ghosted behind the gear close-ups
  L.ps1 = ge('planet') ? 1 : 0; L.shaft = ge('planet') ? 1 : 0; L.pump = ge('planet') ? 1 : 0;
  L.clA = ge('plates') ? 1 : 0; L.brD = ge('two') ? 1 : 0; L.housing = ge('two') ? (id === 'run' ? lerp(0.45, 1, sm(seg(t, T.case19 - 0.3, T.case19 + 0.8))) : 0.45) : 0;
  L.rav = ge('double') ? 1 : 0; L.out = ge('double') ? 1 : 0; L.clB = ge('five') ? 1 : 0; L.clE = ge('five') ? 1 : 0; L.brC = ge('five') ? 1 : 0; L.valve = ge('brain') ? 1 : 0;
  return L;
}
const frac = (x) => x - Math.floor(x);
const PSG = -1;  // car pitch: local −z is the nose, so negative pitch puts the nose down
const XAX = new THREE.Vector3(1, 0, 0), TV = new THREE.Vector3(), TV2 = new THREE.Vector3(), QP = new THREE.Quaternion(), QI = new THREE.Quaternion(), QS = new THREE.Quaternion();
const STAGE_OFF = new Set(['hook1', 'fans', 'need', 'grab', 'reveal']);
function pose(t) {
  const i = K.scene(t), id = K.IDS[i], C = K.cams(t), st = K.state(t), a = K.gearAngles(t);
  const out = K.outside(t), inCab = K.cabin(t);
  outdoor.visible = out && !inCab; cabinG.visible = inCab; studio.visible = !out && !inCab;
  stage.visible = studio.visible && !STAGE_OFF.has(id);
  fansG.visible = studio.visible && id === 'fans'; clashG.visible = studio.visible && id === 'need' && t > T.pairs10 - 0.5; grab.group.visible = studio.visible && id === 'grab';
  // ---- car outside
  if (outdoor.visible) {
    const cx = K.carX(t), v = K.carV(t); let pitch = 0;
    let lurch = 0; if (id === 'grab') { const u = t - T.jolt13; pitch = u > 0 ? PSG * 0.12 * Math.exp(-u * 3.4) * Math.sin(u * 10.5) : 0; lurch = u > 0 ? -0.1 * Math.exp(-u * 4) * Math.sin(u * 10.5) : 0; }   // jolt on “giật”: nose-dive, forward lurch, two decaying bounces (M8)
    if (id === 'hook1') pitch = -0.012 * sm(seg(t, 0.2, 1.4)) * (1 - sm(seg(t, 4, 6)));
    const LN = K.launch(t); if (LN) pitch = -0.011 * LN.a * sm(seg(t, (id === 'weak' ? T.lw1 : T.lw2) + 0.2, (id === 'weak' ? T.lw1 : T.lw2) + 0.6));   // squat under the pull
    car.update({ x: cx + lurch, y: 0, z: K.ROADZ, a: -Math.PI / 2, dist: K.carDist(t), v: LN ? LN.v : v, pitch: id === 'grab' ? 0 : pitch, bodyPitch: id === 'grab' ? pitch : 0 }, t);   // REVIEW2 S-D: the jolt pitches the body only
    for (const m of road.userData.trees) m.visible = !((id === 'reveal' || id === 'grab' || id === 'hook1' || id === 'weak' || id === 'stator') && m.position.z < 0 && Math.abs(m.position.x - cx) < 60) && !((id === 'weak' || id === 'stator') && m.position.z > K.ROADZ && m.position.z < K.ROADZ + 18 && Math.abs(m.position.x - cx) < 25);   // no trees behind the title; none between the camera and the launching car
    sun.target.position.set(cx, 0, K.ROADZ); sun.position.set(cx + SUNDIR.x * 40, SUNDIR.y * 40, K.ROADZ + SUNDIR.z * 40); sun.target.updateMatrixWorld();
    R.shadowMap.needsUpdate = true;
  }
  // ---- cabin: gas pressed, brake idle; both pads glow once when "two pedals" is said
  if (inCab) { const gp = sm(seg(t, T.hookCab + 0.2, T.hookCab + 0.8)); cab.gas.rotation.x = -0.55 + 0.16 * gp; const pg = 0.75 * sm(seg(t, T.two1 - 0.1, T.two1 + 0.2)) * (1 - sm(seg(t, T.two1 + 1.3, T.two1 + 1.8))); cab.gasPad.material.emissiveIntensity = pg; cab.brakePad.material.emissiveIntensity = pg; }
  // ---- props
  if (fansG.visible) {
    fan1.rotor.rotation.x = K.ang('F1', t); fan2.rotor.rotation.x = -K.ang('F2', t);
    if (fan1.button) { fan1.button.emissiveIntensity = 0.9 * sm(seg(t, T.on4 - 0.1, T.on4 + 0.2)); }
    const w = sm(seg(t, T.on4 + 0.2, T.wind4 + 0.3)); streaks.mat.opacity = 0.75 * w;
    for (const s of streaks.items) { const u = frac(s.ph + t * 0.85), sw = s.a + u * 2.2 + t * 0.6, rr = s.r * (1 + 0.15 * u); s.o.position.set(-0.26 + 0.52 * u, 0.36 + rr * Math.cos(sw), rr * Math.sin(sw)); s.o.scale.set(0.6 + 0.8 * Math.sin(Math.PI * u), 1, 1); s.o.visible = u > 0.04 && u < 0.96; }
  }
  if (clashG.visible) {
    const hit = t >= T.clash10, lo = sm(seg(t, T.swap10 - 0.1, T.clash10));
    clash.A.rotation.y = K.ang('G1', t); clash.B.rotation.y = -K.ang('G2', t) + 0.13;
    const jolt = hit ? 0.006 * Math.exp(-(t - T.clash10) * 7) * Math.sin((t - T.clash10) * 90) : 0;
    const uh = Math.max(0, t - T.clash10), kick = hit ? 1 - Math.exp(-uh * 16) : 0;   // stop at first contact, kick apart, throw two teeth (S2)
    clash.B.position.set(0.06 + jolt + 0.016 * kick, lerp(0.09, 0.03, lo) + 0.026 * kick * (1 + 0.25 * Math.exp(-uh * 5) * Math.sin(uh * 30)), jolt * 0.5);
    for (const q of TEETH) { q.o.visible = hit && uh < 1.3; if (!q.o.visible) continue; q.o.position.set(-0.012 + q.v[0] * uh, 0.03 + q.v[1] * uh - 1.6 * uh * uh, q.v[2] * uh); q.o.rotation.set(q.w * uh, 0.7 * q.w * uh, 0.4 * q.w * uh); }
    const fl = hit ? Math.exp(-(t - T.clash10) * 2.2) : 0; for (const m of clash.mats) { m.emissive.set('#ff4a10'); m.emissiveIntensity = 0.8 * fl; }
    sparks.mat.opacity = hit ? clamp(1.2 - (t - T.clash10) * 0.9) : 0;
    for (const s of sparks.items) { const u = t - T.clash10 - s.d; s.o.visible = hit && u > 0 && u < s.life; if (!s.o.visible) continue; s.o.position.set(-0.012 + s.v[0] * u, 0.02 + s.v[1] * u - 1.6 * u * u, s.v[2] * u); s.o.lookAt(-0.012 + s.v[0] * (u + 0.02), 0.02 + s.v[1] * (u + 0.02) - 1.6 * (u + 0.02) ** 2, s.v[2] * (u + 0.02)); s.o.rotateY(Math.PI / 2); }
  }
  if (grab.group.visible) {
    grab.rot.rotation.x = K.ang('DR', t); const c = sm(seg(t, T.clamp13 - 0.12, T.clamp13)); grab.clamp.position.y = 0.07 * (1 - c) + (t > T.clamp13 ? 0.003 * Math.exp(-(t - T.clamp13) * 8) * Math.sin((t - T.clamp13) * 80) : 0);
    grab.cm.emissiveIntensity = 0.7 * Math.exp(-Math.max(0, t - T.clamp13) * 3) * (t >= T.clamp13 - 0.05 ? 1 : 0);
  }
  if (!stage.visible) return mkCam(C);
  // ---- engine + crank + wheel
  const sh = st.shake, j = (f, p) => Math.sin(t * f + p);
  engine.position.set(ENG0.x + 0.0012 * sh * j(97, 0), ENG0.y + 0.0025 * sh * j(83, 1.3), ENG0.z + 0.0015 * sh * j(71, 2.1));
  { const q = st.shud || 0; engine.position.y += 0.014 * q * j(38, 0.4); engine.position.z += 0.01 * q * j(31, 1.1); engine.rotation.set(0.09 * q * j(29, 0.2), 0, 0.05 * q * j(43, 2.0)); crank.rotation.z = 0; }
  crank.rotation.x = K.ang('E', t);
  wheel.rot.rotation.x = K.ang('Wh', t); wheel.set(st.brake); wheel.calM.emissiveIntensity = 0.6 * st.brake;
  rods.full.rotation.x = K.ang('RD', t); rods.tur.rotation.x = a.T;
  // ---- gearbox: part looks, items, glows
  const L = looks(t, id);
  for (const k in PT) PT[k].visible = L[k] > 0.01;
  const IF = ITEMS.map((it) => arrive(it, t)), FL = ITEMS.map((it) => flashOf(it, t));
  ITEMS.forEach((it, k) => { for (const o of it.objs) o.visible = IF[k] > 0.005; });
  const G = glows(t, id, st), strong = STRONG.has(id) || (id === 'five' && t > T.two17);
  for (const m of GBM) {
    const ud = m.userData, pa = L[ud.part] ?? 1; if (pa < 0.01) continue;
    const ia = ud.item !== undefined ? clamp(IF[ud.item] * 1.6) : 1;
    const al = (ud.o0 ?? 1) * pa * ia, tr = al < 0.985 * (ud.o0 ?? 1) || ud.t0 || pa < 0.985 || ia < 0.985;
    if (m.transparent !== tr) { m.transparent = tr; m.needsUpdate = true; } m.opacity = al; m.depthWrite = !tr || (pa > 0.7 && ia > 0.7 && !ud.t0);
    if (ud.e0) {
      let g = G[ud.mem], gk = true;
      if (strong) { if (ud.mem === 'CR' && ud.kind === 'gear') g = G.PIN; gk = !PKPART[ud.part] && (ud.kind === 'gear' || ud.part === 'shaft' || ud.part === 'out' || (ud.mem === 'CR' && ud.part === 'rav')); }
      if (['oil', 'stop', 'weak', 'stator', 'lock'].includes(id)) gk = ud.part === 'conv' && ud.kind === 'blade';
      if (g && gk && g[1] > 0.005) { m.emissive.copy(g[0]); m.emissiveIntensity = g[1]; } else { m.emissive.copy(ud.e0); m.emissiveIntensity = ud.ei0; }
      const f = ud.item !== undefined ? FL[ud.item] : 0; if (f > 0.02 && 0.55 * f > m.emissiveIntensity) { m.emissive.copy(GLOW.FL); m.emissiveIntensity = 0.55 * f; }
    }
    // the input disc behind the front set see-through in its close-ups, so the sun, three planets and ring read
    if ((id === 'plates' || id === 'two') && ud.part === 'ps1') { if (!m.transparent) { m.transparent = true; m.needsUpdate = true; } m.opacity = Math.min(m.opacity, 0.12); m.depthWrite = false; }   // planets dimmed behind the packs (S7)
    if ((id === 'planet' || id === 'hold') && ud.part === 'ps1' && ud.mem === 'T' && ud.kind !== 'gear') { if (!m.transparent) { m.transparent = true; m.needsUpdate = true; } m.opacity = Math.min(m.opacity, 0.18); m.depthWrite = false; }
    // the Ravigneaux carrier plates see-through while its two suns and the ring arrive, so they read
    if (id === 'double' && ud.part === 'rav' && ud.mem === 'CR' && ud.kind !== 'gear' && !ud.pin) { if (!m.transparent) { m.transparent = true; m.needsUpdate = true; } m.opacity = Math.min(m.opacity, 0.45); m.depthWrite = false; }
  }
  for (const m of ITEMM) { const k = m.userData.item, ia = clamp(IF[k] * 1.6), tr = ia < 0.985 || m.userData.t0; if (m.transparent !== tr) { m.transparent = tr; m.needsUpdate = true; } m.opacity = (m.userData.o0 ?? 1) * ia; if (m.emissive) { if (!m.userData.e1) m.userData.e1 = [m.emissive.clone(), m.emissiveIntensity]; const f = FL[k]; if (f > 0.02) { m.emissive.copy(GLOW.FL); m.emissiveIntensity = Math.max(m.userData.e1[1], 0.5 * f); } else { m.emissive.copy(m.userData.e1[0]); m.emissiveIntensity = m.userData.e1[1]; } } }
  // ---- member rotations
  const ang = { E: a.E, T: a.T, ST: a.ST, C1: a.C1, CR: a.CR, S3: a.S3, S2: a.S2, R: a.R, S1: 0 };
  for (const k in RT) for (const g of RT[k]) g.rotation.x = ang[k] ?? 0;
  if (id === 'plates') for (const g of RT.S2) g.rotation.x = K.ang('S2', t);
  PP.ps1Ring.rotation.x = a.R1 - a.T;
  PP.ps1Rear.visible = !(id === 'planet' || id === 'hold'); PP.ps1Front.visible = true;   // far plate kept as the carrier outline (S4)
  PP.markR.visible = false; PP.markC.visible = id === 'hold';   // ring mark removed (REVIEW2 S-F)
  { const bk = id === 'two' ? sm(seg(t, T.brakeIn15, T.brakeIn15 + 0.5)) : 0; const cm = PP.pk.D.case.material; cm.emissive.set('#ff3a2a'); cm.emissiveIntensity = 0.32 * bk; }   // the case section lit while braking (M9)
  MARKS[0].visible = id === 'stop' || id === 'weak'; MARKS[1].visible = false;   // REVIEW2 M-A: the impeller mark could only sit loose on the cover's cut face; the turning orange vanes show the motion
  const p1 = K.GB.ps1, rv = K.GB.rav;
  PP.pin1.forEach((g, k) => { const phi = a.C1 + k * 2 * Math.PI / 3; g.position.set(0, p1.rc * Math.cos(phi), p1.rc * Math.sin(phi)); g.rotation.x = a.P1[k]; });
  PP.pinL.forEach((g, k) => { const phi = a.CR + k * 2 * Math.PI / 3; g.position.set(0, rv.rcL * Math.cos(phi), rv.rcL * Math.sin(phi)); g.rotation.x = a.L[k]; });
  PP.pinSh.forEach((g, k) => { const phi = a.CR + k * 2 * Math.PI / 3 + rv.dSh; g.position.set(0, rv.rcSh * Math.cos(phi), rv.rcSh * Math.sin(phi)); g.rotation.x = a.SH[k]; });
  { const phi = Math.PI, fI = K.phase(a.E, 11, phi), geo = phi - (fI + 0.5) * 2 * Math.PI / 13, integ = K.ang('PO', t), p = 2 * Math.PI / 13; let d = (geo - integ) / p; d -= Math.round(d); PP.pumpOuter.rotation.x = integ + d * p; }
  PP.lockPiston.position.x = -0.0016 * st.lock; PP.lined.position.x = -0.0009 * st.lock;
  PP.lockMat.emissive.set('#38d8ff'); PP.lockMat.emissiveIntensity = Math.max(0.6 * st.lock, PP.lockMat.emissiveIntensity);
  { const hk = ['oil', 'stop', 'weak', 'stator', 'lock'].includes(id) ? st.held : 0, f = FL[4]; PP.statorMat.color.set('#c7ccd2').lerp(TMP.set('#ff3a2a'), 0.85 * hk); PP.statorMat.emissive.set(f > 0.3 ? '#fff0c0' : '#ff3a2a'); PP.statorMat.emissiveIntensity = Math.max(0.35 * hk, 0.55 * f); const ps = K.present('sta', t); if (ps && ps.k < 1) { PP.statorMat.color.set('#ff5a3a'); PP.statorMat.emissive.set('#ff3a2a'); PP.statorMat.emissiveIntensity = Math.max(PP.statorMat.emissiveIntensity, 0.55 * (1 - ps.k)); } }
  // ---- clutch / brake packs: piston takes up clearance, then plates close against the pressure plate
  const x8 = id === 'plates' || id === 'two';
  for (const H of PP.plates) {
    const e = Object.keys(PP.pk).find((k) => PP.pk[k] === H), ap = st.ap[e] ?? 0;
    const N = H.items.length, Ttot = H.items.reduce((s2, it) => s2 + it.th, 0), xr = H.side ? H.plo : H.phi, face0 = H.px + H.d * 0.004;
    const F = Math.max(0, Math.abs(xr - face0) - Ttot), g = (x8 ? 0.0012 : 0.75 * F / N) * (1 - sm(clamp((ap - 0.3) / 0.7))), pg = (x8 ? 0.0024 : 0.25 * F) * (1 - sm(clamp(ap / 0.35)));
    let u = 0;
    for (let q = 0; q < N; q++) { const it = H.items[q], lowOff = it.k === 'f' ? 0.0006 : 0; const xl = H.side ? xr + u : xr - u - it.th; it.o.position.x = xl + lowOff; u += it.th + (q < N - 1 ? g : 0); }
    H.piston.position.x = (H.side ? xr + u + pg : xr - u - pg) - H.d * 0.004;
    if (H === PP.pk.A) { TV.set(H.d * 0.002, 0, 0); H.piston.localToWorld(TV); gb.worldToLocal(TV); window.__ancA = TV.x; }   // piston label follows the piston (S7)
    const brk = e === 'C' || e === 'D', pc = brk ? '#ff3a2a' : '#38d8ff', tint = brk ? '#ff8a7a' : '#8fe8ff';
    const on = strong ? sm(clamp((ap - 0.3) / 0.4, 0, 1)) : sm(clamp((ap - 0.3) / 0.7)), dim = id === 'shift' ? lerp(0.3, 1, on) : 1;
    for (const mt of PKM[e]) {
      const ud = mt.userData, pl = ud.kind === 'friction' || ud.kind === 'plate', isP = ud.kind === 'cast' && ud.mem === H.memO;
      if (!ud.c0) ud.c0 = mt.color.clone();
      if (strong) { const k11 = id === 'shift' ? 1 : 0.5, gl = pl || isP || ud.kind === 'dark' ? 1 : 0; mt.color.copy(ud.c0).lerp(TMP.set(tint), gl * on * (pl ? 0.85 : 0.5) * k11); mt.emissive.set(pc); mt.emissiveIntensity = gl * on * (pl ? 1.3 : 0.6) * k11; }
      else if (id === 'two') { const gl = pl || isP ? 1 : 0, k2 = e === 'A' ? 0.6 + 0.4 * Math.exp(-Math.max(0, t - T.brakeIn15) * 1.2) * sm(seg(t, T.clutch15 - 0.4, T.clutch15 + 0.2)) : 0.6; mt.color.copy(ud.c0).lerp(TMP.set(tint), gl * on * (pl ? 0.8 : 0.45) * k2); mt.emissive.set(pc); mt.emissiveIntensity = gl * on * (pl ? 1.2 : 0.7) * k2; }
      else if (x8) { mt.color.copy(ud.c0); if (pl) { mt.emissive.set(pc); mt.emissiveIntensity = (ud.kind === 'friction' ? 0.25 : 0.35) * on; } if (isP) { mt.emissive.set(pc); mt.emissiveIntensity = 0.7 * sm(clamp(ap / 0.35)); } }
      else { mt.color.copy(ud.c0); }
      if (id === 'two' && e === 'A' && !pl) { const cl = sm(seg(t, T.clutch15 - 0.2, T.clutch15 + 0.3)) * (1 - 0.6 * sm(seg(t, T.brakeIn15 - 0.3, T.brakeIn15))); if (ud.mem === 'C1' || ud.mem === 'S2') { mt.emissive.copy(ud.mem === 'C1' ? GLOW.CYAN : GLOW.ORG); mt.emissiveIntensity = Math.max(mt.emissiveIntensity, 0.45 * cl); } }   // the clutch's two sides (M9)
      const f = ud.item !== undefined ? FL[ud.item] : 0; if (f > 0.02 && 0.55 * f > mt.emissiveIntensity) { mt.emissive.copy(GLOW.FL); mt.emissiveIntensity = 0.55 * f; }
      if (id === 'shift') { const tr = dim < 0.985 || ud.t0; if (mt.transparent !== tr) { mt.transparent = tr; mt.needsUpdate = true; } mt.opacity = dim * (ud.o0 ?? 1) * (ud.item !== undefined ? clamp(IF[ud.item] * 1.6) : 1); mt.depthWrite = dim >= 0.985 && !ud.t0; }
    }
  }
  // ---- arrivals: offsets along the axis (fly), from above (drop) or from below (rise), after the per-frame layout
  ITEMS.forEach((it, k) => {
    const off = (1 - IF[k]) * it.d;
    it.objs.forEach((o, q) => {
      if (it.how === 'fade' || !o.visible) { if (!it.layout.has(o)) o.position.copy(it.base[q]); return; }
      if (it.layout.has(o)) { if (it.how === 'fly') o.position.x += off; return; }
      o.position.copy(it.base[q]);
      if (it.how === 'fly') o.position.x += off; else if (it.how === 'drop') o.position.y += off; else if (it.how === 'rise') o.position.y -= off;
    });
  });
  // ---- present-then-seat for impeller, turbine, stator (REVIEW1 M6): pose from K.present, own clip planes off while floating
  for (const [nm, it, g, an] of [['imp', IT_IMP, PP.impeller, a.E], ['tur', IT_TUR, PP.turbine, a.T], ['sta', IT_STA, PP.stator, a.ST]]) {
    const pr = K.present(nm, t), floating = !!pr && (pr.k < 0.999 || (nm === 'sta' && t < T.lw2));   // the stator stays whole while the voice explains it; it is cut only after the cut to the car
    // after seating, the cut opens over 0,4 s with planes of the part's own (wedge angle 0 → full), never in one frame (REVIEW2 M-C)
    const sw = pr && !floating ? sm(seg(t, pr.t1 + 0.55, pr.t1 + 0.95)) : 1, own = sw < 0.999;
    if (own) { const cu = K.cut(t), bh = cu.b * sw / 2, a1 = cu.c - bh, b1 = cu.c + bh; it.CL = it.CL || [new THREE.Plane(), new THREE.Plane()];
      it.CL[0].set(TV.set(0, Math.sin(a1), -Math.cos(a1)), 0).applyMatrix4(gb.matrixWorld); it.CL[1].set(TV.set(0, -Math.sin(b1), Math.cos(b1)), 0).applyMatrix4(gb.matrixWorld); }
    for (const m of it.mats) { const want = floating || !(m.userData.src && m.userData.src.clippingPlanes) ? null : own ? it.CL : CLIP; if (m.clippingPlanes !== want) { m.clippingPlanes = want; m.needsUpdate = true; }
      if (m.userData.side0 === undefined) m.userData.side0 = m.side; const sd = floating || id === 'oil' ? THREE.FrontSide : m.userData.side0; /* no section caps in the oil scene; they come on under the dip into 'stop' (REVIEW2 M-C) */ if (m.side !== sd) { m.side = sd; m.needsUpdate = true; } }   // no hatched section caps while whole
    if (nm === 'sta') for (const m of it.mats) { if (!m.color) continue; if (!m.userData.cS) m.userData.cS = m.color.clone(); const hot = pr ? 1 - sm(seg(t, T.lw2 - 0.3, T.lw2)) : 0;   // red from arrival until the cut to the car, no grey frame at the seat (REVIEW2 M-C)
      m.color.copy(m.userData.cS).lerp(TMP.set('#ff5a3a'), 0.9 * clamp(hot)); if (hot > 0.01 && m.emissive) { m.emissive.set('#ff3a2a'); m.emissiveIntensity = Math.max(m.emissiveIntensity, 0.5 * clamp(hot)); } }   // the stator ring in a strong colour while it is shown and seated (M6)
    if (!pr) { g.position.set(0, 0, 0); g.quaternion.setFromAxisAngle(XAX, an); continue; }
    QP.setFromUnitVectors(TV.set(pr.a, 0, 0), TV2.set(...pr.n)); QP.slerp(QI, pr.k); QS.setFromAxisAngle(XAX, an); g.quaternion.copy(QP).multiply(QS);
    TV.set(PP.cv.xc, 0, 0).applyQuaternion(g.quaternion); g.position.set(pr.c[0] - TV.x, pr.c[1] - TV.y, pr.c[2] - TV.z);
  }
  // ---- oil in the converter: ribbons circulating round the torus core (out through the impeller, back through the turbine and stator),
  // drawn on the two section faces; one closed loop each so the circulation reads as a single continuous flow
  { const convOn = ['oil', 'stop', 'weak', 'stator', 'lock', 'run'].includes(id) && t > T.blue5 + 0.2;
    const fo = (convOn ? st.oil * (id === 'oil' ? sm(seg(t, T.blue5 + 0.2, T.splash5 + 1.4)) : 1) : 0) * (id === 'stator' ? 1 - 0.85 * sm(seg(t, T.stat8 - 0.5, T.stat8 - 0.1)) * (1 - sm(seg(t, T.stat8 + 1.5, T.stat8 + 2.0))) : 1) * (id === 'stop' || id === 'weak' ? 0.55 : 1), CF = PP.convFlow;
    CF.g.visible = fo > 0.02; CF.mat.opacity = 0.9 * fo;
    if (CF.g.visible) {
      const slip = Math.max(1e-4, st.E - st.T), Dimp = Math.min(0.22, 0.18 * st.E / (1.5 * slip)), Dtur = Math.min(0.22, 0.18 * st.T / (1.5 * slip));
      const reg = (psi) => { let q = ((psi % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI); q = q > Math.PI * 1.5 ? q - 2 * Math.PI : q; return q < Math.PI / 2 ? Dimp : q < Math.PI * 1.35 ? Dtur : 0; };
      const psiH = K.ang('FL', t), thH = K.ang('E', t) * 0.42 + K.ang('T', t) * 0.40, pos = CF.geo.attributes.position.array, NP = CF.NP, LEN = 1.9 * Math.PI, dps = LEN / NP;
      const cvp = PP.cv, cuF = K.cut(t), BW = 0.24, AB = [cuF.c - cuF.b / 2 + 0.03, cuF.c + cuF.b / 2 - 0.03 - BW];
      const PHI = new Float64Array(NP + 1);
      for (let k = 0; k < CF.NS; k++) {
        const v = 0.3 + 0.4 * frac(k * 0.382 + 0.1), ps0 = psiH + k * 2.39996, th0 = thH + k * 2 * Math.PI / CF.NS;
        let th = th0;
        for (let q = 0; q <= NP; q++) { const psi = ps0 - q * dps; if (q > 0) th -= reg(psi + dps / 2) * dps; PHI[q] = ((th - AB[k & 1]) % BW + BW) % BW; }
        for (let q = 0; q <= NP; q++) {
          const psi = ps0 - q * dps, ph = PHI[q];
          const jump = (q > 0 && Math.abs(ph - PHI[q - 1]) > BW / 2) || (q < NP && Math.abs(PHI[q + 1] - ph) > BW / 2);
          const edge = sm(clamp(Math.min(ph, BW - ph) / 0.05, 0, 1));
          const aa = cvp.axc + (cvp.ax - cvp.axc) * v, bb = cvp.arc + (cvp.ar - cvp.arc) * v, cps = Math.cos(psi), sps = Math.sin(psi);
          const x = cvp.xc + aa * cps, r = cvp.rc + bb * sps, w = jump ? 0 : 0.0012 * (1 - 0.55 * q / NP) * edge;
          const thv = AB[k & 1] + ph, cs = Math.cos(thv), sn = Math.sin(thv), o = (k * (NP + 1) + q) * 6;
          pos[o] = x - cps * w; pos[o + 1] = (r - sps * w) * cs; pos[o + 2] = (r - sps * w) * sn;
          pos[o + 3] = x + cps * w; pos[o + 4] = (r + sps * w) * cs; pos[o + 5] = (r + sps * w) * sn;
        }
      }
      CF.geo.attributes.position.needsUpdate = true;
    }
  }
  // ---- oil direction arrows (weak: returning oil hits the impeller head-on; stator: bent to the impeller's direction)
  { const wk = id === 'weak' ? sm(seg(t, T.back7 - 0.4, T.back7 + 0.2)) : id === 'stator' ? 1 - sm(seg(t, T.bend8 - 0.3, T.bend8)) : 0;
    const im = id === 'weak' ? sm(seg(t, S[i] + 0.2, S[i] + 0.8)) * (1 - sm(seg(t, T.back7 - 0.7, T.back7 - 0.4))) : 0;   // one arrow at a time (S1)
    const fx = id === 'stator' ? sm(seg(t, T.bend8, T.bend8 + 0.4)) * (1 - sm(seg(t, T.lw2 - 0.3, T.lw2))) : 0;
    const hideS = id === 'stator' ? 1 - sm(seg(t, T.stat8 - 0.5, T.stat8 - 0.2)) * (1 - sm(seg(t, T.stat8 + 1.4, T.stat8 + 1.7))) : 1;   // arrows off while the stator ring is shown (M6)
    arrImp.mat.opacity = im * hideS; arrBack.mat.opacity = wk * hideS; arrFix.mat.opacity = fx * hideS; arrImp.group.visible = im * hideS > 0.01; arrBack.group.visible = wk * hideS > 0.01; arrFix.group.visible = fx * hideS > 0.01;
    for (const A of [arrImp, arrBack, arrFix]) { if (!A.mat.transparent) { A.mat.transparent = true; A.mat.needsUpdate = true; } } }
  // ---- valve body: pump → valve, one solenoid opens, oil to the matching pack
  if (id === 'brain') {
    const fp = sm(seg(t, T.oil18 - 0.2, T.oil18 + 0.6)), ff = sm(seg(t, T.dau18 - 0.1, T.dau18 + 0.25));   // oil runs from the opened valve to pack E on “dầu chạy” (M10)
    PP.valve.flows[0].mt.opacity = 0.9 * fp; PP.valve.flows[0].tx.offset.x = -t * 1.6; PP.valve.flows[0].sh.opacity = 0.35 * fp;
    PP.valve.flows[1].mt.opacity = ff; PP.valve.flows[1].tx.offset.x = -t * 2.6; PP.valve.flows[1].sh.opacity = 0.7 * ff; PP.valve.flows[1].sh.material && 0;
    PP.valve.chM.emissiveIntensity = 0.9 * fp;
    PP.valve.flows[0].shm.visible = fp < 0.5; PP.valve.flows[1].shm.visible = ff < 0.5;   // the (opaque) pipe gives way to the moving oil
    PP.valve.sol.forEach((m, q) => { m.emissiveIntensity = q === 3 ? 1.4 * sm(seg(t, T.van18 - 0.12, T.van18 + 0.1)) : 0; });   // one valve lights on “van” (M10)
  } else { for (const f of PP.valve.flows) { f.mt.opacity = 0; f.sh.opacity = 0; f.shm.visible = true; } PP.valve.chM.emissiveIntensity = 0; for (const m of PP.valve.sol) m.emissiveIntensity = 0; }
  // ---- cut-away wedge: two planes through the axis
  const cu = K.cut(t), aa = cu.c - cu.b / 2, bb = cu.c + cu.b / 2;
  gb.updateMatrixWorld(true);
  CLIP[0].set(new THREE.Vector3(0, Math.sin(aa), -Math.cos(aa)), 0).applyMatrix4(gb.matrixWorld);
  CLIP[1].set(new THREE.Vector3(0, -Math.sin(bb), Math.cos(bb)), 0).applyMatrix4(gb.matrixWorld);
  return mkCam(C);
}
// ---------- motion blur: N sub-frames over a half-frame shutter. Each sub-frame is rendered to the canvas exactly like a plain frame
// (same tone mapping, colour space, cap colours and blending), copied into a texture, and the copies are averaged; so a blurred
// frame has the same colours as an unblurred one.
const FBT = new THREE.FramebufferTexture(1080, 1920), ACC = new THREE.WebGLRenderTarget(1080, 1920, { type: THREE.HalfFloatType });
const qCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), qScene = new THREE.Scene(), qGeo = new THREE.PlaneGeometry(2, 2);
const qVS = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const qAcc = new THREE.ShaderMaterial({ uniforms: { map: { value: FBT }, op: { value: 1 } }, vertexShader: qVS, fragmentShader: 'uniform sampler2D map; uniform float op; varying vec2 vUv; void main() { gl_FragColor = vec4(texture2D(map, vUv).rgb, op); }', transparent: true, depthTest: false, depthWrite: false });
const qOut = new THREE.ShaderMaterial({ uniforms: { map: { value: ACC.texture } }, vertexShader: qVS, fragmentShader: 'uniform sampler2D map; varying vec2 vUv; void main() { gl_FragColor = vec4(texture2D(map, vUv).rgb, 1.0); }', depthTest: false, depthWrite: false });
const qMesh = new THREE.Mesh(qGeo, qAcc); qMesh.frustumCulled = false; qScene.add(qMesh);
const V0 = new THREE.Vector2(0, 0);
function nSamples(t) {
  if (K.outside(t) || K.cabin(t)) return 1;
  const a = K.gearAngles(t), b = K.gearAngles(t + 1 / 30); let sw = 0;
  for (const k of ['E', 'T', 'C1', 'CR', 'S2', 'S3', 'R']) sw = Math.max(sw, Math.abs(b[k] - a[k]));
  for (const k of ['F1', 'F2', 'G1', 'DR', 'Wh', 'RD']) sw = Math.max(sw, Math.abs(K.ang(k, t + 1 / 30) - K.ang(k, t)));
  // pinion phases from gearAngles are wrapped to one turn: take the per-frame change modulo 2π (a real sweep is far below 180° a frame)
  const wd = (d) => Math.abs(d - 2 * Math.PI * Math.round(d / (2 * Math.PI)));
  for (let k = 0; k < 3; k++) sw = Math.max(sw, wd(b.L[k] - a.L[k] - (b.CR - a.CR)), wd(b.SH[k] - a.SH[k] - (b.CR - a.CR)), wd(b.P1[k] - a.P1[k] - (b.C1 - a.C1)));
  const deg = sw * 180 / Math.PI;
  return window.__forceN || (deg < 24 ? 1 : deg < 60 ? 4 : 8);
}
function plain(cam) { R.setRenderTarget(null); R.setClearColor('#0d121c', 1); R.clear(true, true, true); R.render(scene, cam); }
function GLR(t) {
  R.setScissorTest(false); R.setViewport(0, 0, 1080, 1920);
  const N = nSamples(t);
  if (N === 1) { plain(pose(t)); return; }
  const SHT = 0.5 / 30;
  for (let q = 0; q < N; q++) {
    plain(pose(t - SHT / 2 + SHT * (q + 0.5) / N));
    R.copyFramebufferToTexture(FBT, V0);
    R.setRenderTarget(ACC); if (q === 0) { R.setClearColor('#000000', 1); R.clear(true, true, true); }
    qMesh.material = qAcc; qAcc.uniforms.op.value = 1 / (q + 1); R.render(qScene, qCam);
  }
  pose(t);
  R.setRenderTarget(null); R.clear(true, true, true); qMesh.material = qOut; R.render(qScene, qCam);
}
window.GLR = GLR;
GLR(window.__clock ? window.__clock.t : 0);
