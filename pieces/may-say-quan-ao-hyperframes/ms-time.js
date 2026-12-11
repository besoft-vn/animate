// Shared clock for "Máy sấy quần áo: thông hơi · ngưng tụ · bơm nhiệt" (picture + sound). Pure functions of t (s), no randomness.
// Reference: máy 8 kg (research.md). Drum Ø ≈ 560 mm (R 0,28 m) [C on E], ≈ 50 vòng/phút = 5,24 rad/s [V, secondary].
//   Water in the load: 8 kg × 60 % = 4,8 L [C]. Condenser: 81 % → ≈ 3,9 L into the tank [V/C].
//   Energy per load (EU fiches, 8 kg): 4,81 / 4,81 / 1,93 kWh [V]; cost at bậc 3 (2.894 đ/kWh, chưa VAT): ≈ 13.900 / 13.900 / 5.600 đ [C].
// (8: bars complete 58,7 s, held to 61,4 s; end card 62,2–68 s)
// Scenes (s): 1 "Nước đi đâu?" 0–7 · 2 drum, reverses 7–15 · 3 catalogue 15–21,5 · 4 THÔNG HƠI 21,5–30 · 5 NGƯNG TỤ 30–38,5
//   6 BƠM NHIỆT: evaporator 38,5–47 · 7 BƠM NHIỆT: compressor + condenser 47–55,5 · 8 bars (hold ≈ 2,6 s) + end card 55,5–66,5
// Clothes in the drum: a small deterministic physics simulation (1/240 s step), drum angle integrated from ω(t). Items ride
//   with the lifters, leave the wall at their own release angle, fly ballistically (g = 9,81) and land: the landing times are the
//   soft "thump" events of the sound track.
(function (G) {
  const S = [0, 7, 15, 21.5, 30, 38.5, 47, 55.5, 68];
  const DUR = S[8], NS = 8;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const lerp = (a, b, u) => a + (b - a) * u;
  const TAU = Math.PI * 2;
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };

  const T = {
    // 1 water in the clothes
    drop1: [0.25, 1.15], lb1: 1.6, fill1: [1.7, 5.2], hero1: 5.0,
    // 2 drum
    spin2: [7.0, 7.6], stop2: [10.6, 11.1], rev2: [11.4, 11.9], lb2a: 8.0, lb2b: 9.0, lb2c: 9.8, hero2: 8.6, air2: 8.8,
    // 3 catalogue
    cardA: 15.6, cardB: 16.9, cardC: 18.2, all3: 19.4,
    // 4 vented
    air4: 22.0, heat4: 22.5, lb4a: 23.2, hose4: 24.0, lb4b: 24.6, hero4: 25.8,
    // 5 condenser
    close5: [30.0, 30.7], hx5: 31.0, lb5a: 31.6, cool5: 32.0, drip5: 32.6, lb5b: 34.0, hero5: 35.2,
    // 6 heat pump: evaporator
    evap6: 39.0, lb6a: 39.6, drip6: 40.3, lb6b: 41.2, hero6: 42.0, ac6: [43.0, 45.6],
    // 7 heat pump: compressor + condenser
    comp7: 47.5, lb7a: 47.9, cond7: 48.5, lb7b: 49.0, ref7: 48.0, hot7: 49.2, hero7: 50.6, ghost7: 51.6,
    // 8 bars + end card
    bars8: [55.8, 57.0], num8: 56.9, cost8: 57.5, hold8: [58.7, 61.4], card8: 62.2,
  };
  const speedLabel = (t) => {
    const sc = scene(t);
    if (sc === 1) return 'minh hoạ';
    if (sc === 2) return 'tốc độ thật';
    if (sc === 3 || sc === 8) return 'sơ đồ';
    if (sc === 4 || sc === 5) return 'gió chậm lại ×4';
    return 'chậm lại';
  };

  // ---------------- drum angular speed (rad/s, + = counter-clockwise on screen) ----------------
  const W0 = 50 / 60 * TAU;   // 50 vòng/phút
  function omega(t) {
    if (t < T.spin2[0]) return 0;
    if (t < T.stop2[0]) return -W0 * sm(seg(t, T.spin2[0], T.spin2[1]));
    if (t < T.rev2[0]) return -W0 * (1 - sm(seg(t, T.stop2[0], T.stop2[1])));
    return W0 * sm(seg(t, T.rev2[0], T.rev2[1]));
  }

  // ---------------- clothes simulation (metres, y up, origin = drum centre) ----------------
  const R = 0.28, GRAV = 9.81, DT = 1 / 240, T0 = S[1] - 0.05, T1 = S[7];
  const NIT = 7;
  const ITEMS = [];
  for (let i = 0; i < NIT; i++) {
    const h = (k) => { const x = Math.sin((i + 1) * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
    ITEMS.push({ r: 0.05 + 0.025 * h(1), rel: 1.45 + 0.95 * h(2), b0: -0.7 + 1.4 * (i + 0.5) / NIT, st: 0.01 + 0.035 * h(3), spin: (h(4) - 0.5) * 9, kind: i });
  }
  const NSTEP = Math.ceil((T1 - T0) / DT) + 2;
  const PX = ITEMS.map(() => new Float32Array(NSTEP)), PY = ITEMS.map(() => new Float32Array(NSTEP)), PA = ITEMS.map(() => new Float32Array(NSTEP));
  const DRUM = new Float64Array(NSTEP);
  const LAND = [];   // [t, impact speed m/s]
  {
    const st = ITEMS.map((it) => ({ ride: true, a: -Math.PI / 2 + it.b0, x: 0, y: 0, vx: 0, vy: 0, rot: it.kind }));
    let dang = 0;
    for (let k = 0; k < NSTEP; k++) {
      const t = T0 + k * DT, w = omega(t);
      dang += w * DT; DRUM[k] = dang;
      ITEMS.forEach((it, i) => {
        const s = st[i], rr = R - it.r - it.st;
        if (s.ride) {
          s.a += w * DT;
          let b = Math.atan2(Math.sin(s.a + Math.PI / 2), Math.cos(s.a + Math.PI / 2));   // angle from the bottom, signed
          if (Math.abs(w) < 2) { b *= Math.exp(-5 * DT); s.a = b - Math.PI / 2; }           // drum slow: the clothes slide back down
          if (Math.abs(w) >= 2 && b * Math.sign(w) > it.rel) {
            s.ride = false; s.x = rr * Math.cos(s.a); s.y = rr * Math.sin(s.a);
            s.vx = -w * rr * Math.sin(s.a); s.vy = w * rr * Math.cos(s.a);
          }
          s.x = rr * Math.cos(s.a); s.y = rr * Math.sin(s.a);
          s.rot += w * DT;
        } else {
          s.vy -= GRAV * DT; s.x += s.vx * DT; s.y += s.vy * DT; s.rot += it.spin * DT;
          const d = Math.hypot(s.x, s.y);
          if (d >= rr && s.x * s.vx + s.y * s.vy > 0) {
            LAND.push([t, Math.hypot(s.vx, s.vy)]);
            s.ride = true; s.a = Math.atan2(s.y, s.x); s.x = rr * Math.cos(s.a); s.y = rr * Math.sin(s.a);
          }
        }
        PX[i][k] = s.x; PY[i][k] = s.y; PA[i][k] = s.rot;
      });
    }
  }
  const tabIdx = (t) => { const f = clamp((t - T0) / DT, 0, NSTEP - 1.001), i = Math.floor(f); return [i, f - i]; };
  const drumAng = (t) => { if (t < T0) return 0; const [i, u] = tabIdx(t); return lerp(DRUM[i], DRUM[i + 1], u); };
  // item positions (m, y up) at time t
  const clothes = (t) => { const [i, u] = tabIdx(t); return ITEMS.map((it, k) => ({ x: lerp(PX[k][i], PX[k][i + 1], u), y: lerp(PY[k][i], PY[k][i + 1], u), a: lerp(PA[k][i], PA[k][i + 1], u), r: it.r, kind: it.kind })); };

  // ---------------- water drops (shared by picture and sound): [spawn time, fall time, x-slot] ----------------
  const DROPS = [];
  { let k = 0; for (let t = T.drip5; t < S[5] - 0.3; t += 0.42) DROPS.push([t, 0.32, k++ % 3, 5]); }
  { let k = 0; for (let t = T.drip6; t < S[6] - 0.3; t += 0.36) DROPS.push([t, 0.30, k++ % 4, 6]); }
  { let k = 0; for (let t = S[6] + 0.2; t < S[7] - 0.3; t += 0.5) DROPS.push([t, 0.30, k++ % 4, 7]); }
  // scene 1: droplets fly from the clothes into the ghost jug (one every 0,14 s while it fills)
  const SPLASH1 = []; for (let t = T.fill1[0]; t < T.fill1[1]; t += 0.14) SPLASH1.push(t);
  const jug1 = (t) => 4.8 * sm(seg(t, T.fill1[0] + 0.3, T.fill1[1] + 0.3));          // litres in the jug
  const tank5 = (t) => 3.9 * seg(t, T.drip5 + 0.3, S[5] - 0.2);                        // litres in the tank (≈ 81 % of 4,8 L) — compressed in time

  // ---------------- energy per load (scene 8) ----------------
  const KWH = [4.81, 4.81, 1.93], COST = ['≈ 14.000 đ/mẻ', '≈ 14.000 đ/mẻ', '≈ 5.600 đ/mẻ'], KWHS = ['4,8', '4,8', '≈ 1,9'];

  // ---------------- sound events [time, kind, value] ----------------
  const EVENTS = [];
  for (const t of [T.hero1, T.hero2, T.hero4, T.hero5, T.hero6, T.hero7, T.num8, T.card8 + 0.5]) EVENTS.push([t, 'hero', 0]);
  for (const [t, v] of [[T.cardA, 0], [T.cardB, 1], [T.cardC, 2]]) EVENTS.push([t, 'card', v]);
  for (const t of [T.lb1, T.lb2a, T.lb2b, T.lb2c, T.lb4a, T.lb4b, T.lb5a, T.lb5b, T.lb6a, T.lb6b, T.lb7a, T.lb7b]) EVENTS.push([t, 'label', 0]);
  EVENTS.push([T.drop1[0] + 0.55, 'plop', 0], [T.drop1[0] + 0.75, 'plop', 1]);
  EVENTS.push([T.air4, 'fan', 0], [T.heat4, 'heat', 0], [T.close5[0], 'fan', 1], [T.hx5, 'click', 0], [T.evap6, 'click', 1]);
  EVENTS.push([T.comp7, 'compOn', 0], [T.cond7, 'click', 2], [T.ghost7, 'ghost', 0]);
  for (let i = 0; i < 3; i++) EVENTS.push([T.bars8[0] + i * 0.25, 'bar', i]);
  for (const d of DROPS) EVENTS.push([d[0] + d[1], 'drip', d[3]]);
  SPLASH1.forEach((t, i) => EVENTS.push([t + 0.42, 'fill', i / SPLASH1.length]));

  G.MS = { DUR, S, NS, T, speedLabel, W0, omega, R, ITEMS, clothes, drumAng, LAND, DROPS, SPLASH1, jug1, tank5, KWH, KWHS, COST, EVENTS, scene, clamp, seg, sm, lerp };
})(typeof window !== 'undefined' ? window : globalThis);
