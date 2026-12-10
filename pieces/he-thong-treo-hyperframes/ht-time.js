// Shared clock for "Các hệ thống treo phổ biến" (picture + sound). Everything is a pure function of t (s).
// Numbers from research.md:
//   Vios 1.5G (VN): MacPherson trước / dầm xoắn sau, lốp 185/60R15 (Ø 603 mm), chiều dài cơ sở 2 550 mm [V Toyota VN]
//   Ranger/Hilux: tay đòn kép trước / nhíp lá sau [V search-reported]; vết bánh sau ≈1 550 mm [E] → bump 80 mm tilts the axle ≈3° [C]
//   quarter car (front Vios): sprung ≈300 kg, unsprung ≈37 kg, k ≈20 N/mm (f ≈1,3 Hz), tyre ≈200 N/mm, ζ ≈0,3 [C/E]
//   pothole 40 cm at 30 km/h → 0,05 s [C]; spring only ζ ≈0,02 (keeps bouncing) vs damper ζ = 0,3 (one rebound) [C]
// Scenes (s): 1 hook 0–8 (real speed, then slowed ×10) · 2 spring + damper 8–16 · 3 catalogue (4 types) 16–22,5
//   4 rigid axle + leaf 22,5–30,5 (1/4) · 5 torsion beam 30,5–38 (2/4) · 6 MacPherson 38–46 (3/4) · 7 double wishbone 46–55 (4/4)
//   8 answer: Vios over two ổ gà 55–57,6, then the catalogue again as the recap (each type with its car) 57,6–62
(function (G) {
  const S = [0, 8, 16, 22.5, 30.5, 38, 46, 55, 62];
  const DUR = S[8], NS = 8;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };
  const V = 8333;                    // 30 km/h in mm/s
  const T = {
    // 1: wide shot at real speed, front wheel reaches the pothole at τ 1,3 s; zoom + rewind 2,6–3,4; replay ×10 from τ 1,18
    hit: 1.3, w1b: 2.6, z1b: 3.4, tau0: 1.18, slow: 10,
    // 2: spring only (push 9,1–9,5 ≈ half a period, release 9,5) · damper slides in 12,4–12,9 · push 13,3–13,7, release 13,7
    pA: 9.1, pA1: 9.5, rA: 9.5, dIn: 12.4, dIn1: 12.9, pB: 13.3, pB1: 13.7, rB: 13.7,
    // 3: catalogue: the four types appear one by one (0,9 s apart), then each icon bumps once more in turn
    cat: [16.05, 16.95, 17.85, 18.75], cyc3: 19.8,
    // 4: side view of the leaf spring (axle bobs 22,75–23,35), side view out / rear view in 23,55–23,95; bump under the left wheel ×3
    lf3: [22.75, 23.35], turn3: [23.55, 23.95],
    b3: [[24.4, 25.1, 25.5, 26.2], [26.6, 27.3, 27.7, 28.4], [28.8, 29.5, 29.9, 30.5]],   // short holds: the frame never stands still > 1,5 s
    // 5: twist beam: left wheel rises, then the right one
    b4: [[31.9, 33.0, 33.45, 34.4, 'L'], [34.8, 35.9, 36.35, 37.3, 'R']],
    // 6: strut takes a bump, then steering
    bump5: [39.0, 40.4], st5: 41.0,
    // 7: cornering roll with the double wishbone alone, then two more rolls with a MacPherson ghost in the SAME roll (comparison from 49,4)
    r6a: [46.8, 47.8, 48.6, 49.4], cmp6: [49.4, 49.9], r6b: [49.8, 50.7, 51.5, 52.3], r6c: [52.5, 53.4, 54.2, 54.95],
    // 8: Vios over two ổ gà 55–57,6; recap card from 57,6 (rows 0,25 s apart), held to the end
    rec8: 57.6, rows8: [57.75, 58.0, 58.25, 58.5],
  };
  const D3 = 80, D4 = 80, ROLL = 4;   // bump heights (mm), body roll (deg)
  const SPEED = ['tốc độ thật', 'tốc độ thật', '', 'làm chậm ×5', 'làm chậm ×5', 'tốc độ thật', 'tốc độ thật', 'tốc độ thật'];

  // ---------------- quarter-car simulation (deterministic, Euler 20 µs) ----------------
  const R_V = 301.5;
  // rigid-wheel envelope of the road, tabulated every 5 mm over the stretch the car covers
  function envelope(road, R, xa, xb) {
    const n = Math.ceil((xb - xa) / 5) + 1, E = new Float32Array(n);
    for (let i = 0; i < n; i++) { const x = xa + i * 5; let m = -1e9; for (let u = -R; u <= R; u += 5) { const h = road(x + u) + Math.sqrt(R * R - u * u) - R; if (h > m) m = h; } E[i] = m; }
    return (x) => { const f = clamp((x - xa) / 5, 0, n - 1.001), i = Math.floor(f), w = f - i; return E[i] * (1 - w) + E[i + 1] * w; };
  }
  function simulate(p, road, tMax) {
    const eff = envelope(road, p.R, p.x0 - 10, p.x0 + V * tMax + 10), dt = 5e-5, n = Math.round(tMax / 1e-3) + 1, zu = new Float32Array(n), zs = new Float32Array(n);
    let a = 0, b = 0, va = 0, vb = 0;                // a = body (sprung), b = wheel (unsprung), mm
    const st = (p.ms + p.mu) * 9.81, steps = Math.round(1e-3 / dt);
    for (let i = 0; i < n; i++) {
      zs[i] = a; zu[i] = b;
      for (let j = 0; j < steps; j++) {
        const tt = (i * steps + j) * dt, zr = eff(p.x0 + V * tt);
        const fs = p.ks * (b - a) + p.cs * (vb - va); let ft = p.kt * (zr - b); if (ft < -st) ft = -st;
        va += fs / p.ms * 1000 * dt; vb += (ft - fs) / p.mu * 1000 * dt; a += va * dt; b += vb * dt;
      }
    }
    return { zu, zs, at: (arr, tt) => { const f = clamp(tt, 0, tMax - 0.002) / 1e-3, i = Math.floor(f), w = f - i; return arr[i] * (1 - w) + arr[i + 1] * w; } };
  }
  const POT_L = 400, POT_D = 60;
  const pothole = (x0) => (x) => (x > x0 && x < x0 + POT_L ? -POT_D : 0);
  // scene 1: front wheel world x = V·τ; pothole leading edge reached by the wheel centre at τ = T.hit
  const XP = V * T.hit, WB = 2550;
  const VF = { ms: 300, mu: 37, ks: 20, cs: 1.47, kt: 200, R: R_V };
  const VR = { ms: 185, mu: 30, ks: 14, cs: 0.97, kt: 200, R: R_V };
  const s1f = simulate({ ...VF, x0: 0 }, pothole(XP), 3.2);
  const s1r = simulate({ ...VR, x0: -WB }, pothole(XP), 3.2);
  // scene 8: the Vios over two big ổ gà (80 cm × 12 cm, drawn clearly) from 55,0 s
  const P7L = 800, P7D = 120, H7V = [0.6, 1.6];
  const holes7 = (hs) => (x) => { for (const h of hs) if (x > V * h && x < V * h + P7L) return -P7D; return 0; };
  const s7 = { vf: simulate({ ...VF, x0: 0 }, holes7(H7V), 7.2), vr: simulate({ ...VR, x0: -WB }, holes7(H7V), 7.2) };

  // scene 1 real time τ(t)
  function tau1(t) {
    if (t < T.w1b) return t;
    if (t < T.z1b) { const u = sm(seg(t, T.w1b, T.z1b)); return T.w1b + (T.tau0 - T.w1b) * u; }
    return T.tau0 + (t - T.z1b) / T.slow;
  }
  const car1 = (t) => { const tu = tau1(t); return { tau: tu, x: V * tu, zuf: s1f.at(s1f.zu, tu), zsf: s1f.at(s1f.zs, tu), zur: s1r.at(s1r.zu, tu), zsr: s1r.at(s1r.zs, tu) }; };
  const car7 = (t) => {
    const tt = Math.max(0, t - S[7]);
    const f = s7.vf, r = s7.vr;
    return { x: V * tt, zuf: f.at(f.zu, tt), zsf: f.at(f.zs, tt), zur: r.at(r.zu, tt), zsr: r.at(r.zs, tt) };
  };

  // ---------------- scene 2: body height of one corner (mm, + up) ----------------
  const W2 = 2 * Math.PI * 1.3;
  const free = (tau, z) => { const wd = W2 * Math.sqrt(1 - z * z); return Math.exp(-z * W2 * tau) * (Math.cos(wd * tau) + z / Math.sqrt(1 - z * z) * Math.sin(wd * tau)); };
  const PUSH = 60;
  function body2(t) {
    if (t < T.dIn) { if (t < T.rA) return -PUSH * sm(seg(t, T.pA, T.pA1)); return -PUSH * free(t - T.rA, 0.02); }
    if (t < T.pB) return -PUSH * free(t - T.rA, 0.02) * (1 - sm(seg(t, T.dIn - 0.3, T.dIn + 0.2)));
    if (t < T.rB) return -PUSH * sm(seg(t, T.pB, T.pB1));
    return -PUSH * free(t - T.rB, 0.3);
  }
  const vel2 = (t) => (body2(t + 0.005) - body2(t - 0.005)) / 0.01;
  const damper2 = (t) => (t < T.dIn ? 0 : sm(seg(t, T.dIn, T.dIn1)));
  const push2 = (t) => Math.max(sm(seg(t, T.pA - 0.25, T.pA)) * (1 - seg(t, T.rA, T.rA + 0.12)), sm(seg(t, T.pB - 0.25, T.pB)) * (1 - seg(t, T.rB, T.rB + 0.12)));
  // oil heat: grows with the energy the damper took (0..1)
  const heat2 = (t) => (t < T.rB ? 0 : 0.45 * sm(seg(t, T.rB, T.rB + 1.6)) * (1 - 0.25 * seg(t, T.rB + 1.6, S[2])));

  // ---------------- scene 3: bump under the left rear wheel (mm) ----------------
  function bump3(t) { for (const [a, b, c, d] of T.b3) if (t >= a && t <= d) return D3 * (t < b ? sm(seg(t, a, b)) : t < c ? 1 : 1 - sm(seg(t, c, d))); return 0; }
  const TRACK3 = 1560;
  const tilt3 = (t) => Math.atan2(bump3(t), TRACK3);   // rad, axle (and both wheels) tilt

  // ---------------- scene 4: twist beam, wheel rise (mm) left / right ----------------
  function rise4(t) {
    let L = 0, R = 0;
    for (const [a, b, c, d, side] of T.b4) if (t >= a && t <= d) { const v = D4 * (t < b ? sm(seg(t, a, b)) : t < c ? 1 : 1 - sm(seg(t, c, d))); if (side === 'L') L = v; else R = v; }
    return { L, R };
  }
  const ARM4 = 470;   // trailing arm: body bush → hub (mm); 80 mm rise → asin(80/470) ≈ 10° twist [C]

  // ---------------- scene 5: strut bump (mm) and steering (deg) ----------------
  const bump5 = (t) => 40 * Math.sin(Math.PI * seg(t, T.bump5[0], T.bump5[1])) ** 2;
  function steer5(t) {
    const a = T.st5;
    if (t < a) return 0;
    if (t < a + 1.2) return 25 * sm(seg(t, a, a + 1.2));
    if (t < a + 1.5) return 25;
    if (t < a + 3.3) return 25 - 50 * sm(seg(t, a + 1.5, a + 3.3));
    if (t < a + 3.6) return -25;
    return -25 + 25 * sm(seg(t, a + 3.6, a + 4.6));
  }

  // ---------------- scene 6: body roll (deg) and which linkage is shown (0 MacPherson → 1 double wishbone) ----------------
  function roll6(t) {
    const r = (A) => (t < A[0] || t > A[3] ? 0 : t < A[1] ? sm(seg(t, A[0], A[1])) : t < A[2] ? 1 : 1 - sm(seg(t, A[2], A[3])));
    return ROLL * Math.max(r(T.r6a), r(T.r6b), r(T.r6c));
  }
  const cmp6 = (t) => sm(seg(t, T.cmp6[0], T.cmp6[1]));   // 0 = double wishbone alone, 1 = with the MacPherson ghost

  // sound events
  const EVENTS = [];
  for (const tt of [T.hit, T.hit + WB / V]) EVENTS.push([tt, 'hitR']);        // real-speed hits (front, rear)
  EVENTS.push([T.z1b + (T.hit - T.tau0) * T.slow, 'hitS']);                    // slowed hit (front)
  EVENTS.push([T.rA, 'release'], [T.dIn1, 'dock'], [T.rB, 'release']);
  for (const [a, b] of T.b3) EVENTS.push([b, 'clunk']);
  for (const [a, b] of T.b4) EVENTS.push([b, 'twist']);
  G.HT = { DUR, S, NS, T, V, XP, WB, POT_L, POT_D, P7L, P7D, H7V, D3, D4, ROLL, TRACK3, ARM4, PUSH, SPEED, EVENTS,
    scene, tau1, car1, car7, body2, vel2, damper2, push2, heat2, free, bump3, tilt3, rise4, bump5, steer5, roll6, cmp6 };
})(typeof window !== 'undefined' ? window : globalThis);
