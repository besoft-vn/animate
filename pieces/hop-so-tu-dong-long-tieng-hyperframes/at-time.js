// Shared clock for the narrated "thử lắp từng món" film about the automatic gearbox (picture + overlay + sound + checks).
// Pure functions of t (s). Every scene and every part arrival is driven by the narration's word times (lt-lines.js → window.LTL).
// Gearbox frame G (metres): axis = +x (engine side x < 0 → output x ≈ 0,73 → driven wheel x ≈ 1,0), y up, z toward the viewer.
// θ = atan2(z, y); rotation.x = α adds α to θ. Layout: 6-speed Lepelletier (one simple planetary + one Ravigneaux set,
// 3 clutches A B E + 2 brakes C D), tooth counts of the 6HP26 family (research.md §2). Front set shown with 3 planets (narration
// "ba bánh nhỏ"; assembly (37 + 71)/3 = 36 is an integer) — the production set has 4 (TECHSPEC A2), see research.md.
(function (G) {
  const LT = G.LTL, NL = LT.length;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const lerp = (a, b, u) => a + (b - a) * u;
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const IDS = LT.map((l) => l[0]), IX = {}; IDS.forEach((id, i) => (IX[id] = i));
  // word time: n-th occurrence of `word` in line `id` (throws if absent so a script change cannot slip through)
  function W(id, word, n = 1) { const l = LT[IX[id]]; let c = 0; for (const [w, t] of l[3]) if (w === word && ++c === n) return t; throw new Error('word ' + id + ' ' + word + ' ' + n); }
  const lastW = (i) => LT[i][3][LT[i][3].length - 1][1];
  // scene i starts 0,25 s before its line (never before the previous line has finished)
  const S = [0]; for (let i = 1; i < NL; i++) S.push(+Math.max(Math.min(LT[i][1], LT[i][3][0][1]) - 0.25, LT[i - 1][2] - 0.04).toFixed(3));
  S[IX.fans] = 19.7;
  S[IX.lock] = 54.5;                     // hold “≈ 2×” ≥ 1,5 s from “mạnh” (M7)
  // hold “tắt máy” ≥ 0,8 s after “tắt” before the fans (REVIEW1 M4)
  const DUR = 165.5; S.push(DUR);
  const NS = NL;
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i; return 0; };
  const sid = (t) => IDS[scene(t)];
  const st = (id) => S[IX[id]], en = (id) => S[IX[id] + 1];
  const STUDIO = (id) => !['hook1', 'reveal'].includes(id) && id !== 'grabcar';

  // ---------------- events, all from the words
  const T = {
    pedals1: W('hook1', 'dưới'), two1: W('hook1', 'hai'), noShift1: W('hook1', 'không'),
    stage2: W('hook2', 'mình'), title2: W('hook2', 'thử'),
    shaft3: W('direct', 'trục'), run3: W('direct', 'chạy'), brake3: W('direct', 'phanh'), stop3: W('direct', 'lại'), strain3: W('direct', 'ghì'), dead3: W('direct', 'đứng'), stall3: W('direct', 'tắt'),
    fans4: W('fans', 'quạt'), on4: W('fans', 'bật'), wind4: W('fans', 'gió'), turn4: W('fans', 'quay'), touch4: W('fans', 'chạm'),
    oil5: W('oil', 'dầu', 1), eng5: W('oil', 'quay'), orange5: W('oil', 'cánh', 1), splash5: W('oil', 'văng'), blue5: W('oil', 'cánh', 2), wheel5: W('oil', 'kéo'),
    brake6: W('stop', 'phanh'), still6: W('stop', 'yên'), idle6: W('stop', 'nổ'),
    back7: W('weak', 'dội'), against7: W('weak', 'cản'), weak7: W('weak', 'yếu'),
    stat8: W('stator', 'vòng'), strong8: W('stator', 'mạnh'), bend8: W('stator', 'bẻ'), right8: W('stator', 'đúng'), launch8: W('stator', 'lúc'), x2_8: W('stator', 'gần'),
    cruise9: W('lock', 'đều'), slip9: W('lock', 'trượt'), disc9: W('lock', 'đĩa'), press9: W('lock', 'ép'), one9: W('lock', 'liền'),
    hill10: W('need', 'leo'), fast10: W('need', 'chạy'), pairs10: W('need', 'cặp'), swap10: W('need', 'đổi'), clash10: W('need', 'va'),
    sun11: W('planet', 'một', 1), pl11: W('planet', 'ba'), round11: W('planet', 'chạy'), ring11: W('planet', 'vành'), mesh11: W('planet', 'luôn'),
    hold12: W('hold', 'giữ', 2), ring12: W('hold', 'vành'), carr12: W('hold', 'khung'), slow12: W('hold', 'chậm'), ratio12: W('hold', 'khoảng'),
    spin13: W('grab', 'vù', 1), clamp13: W('grab', 'kẹp'), jerk13: W('grab', 'xe'),
    plates14: W('plates', 'xếp'), platesEnd14: W('plates', 'nhau', 1), drum14: W('plates', 'một', 1), hub14: W('plates', 'một', 2), oil14: W('plates', 'dầu'), piston14: W('plates', 'đẩy'), press14: W('plates', 'ép'), smooth14: W('plates', 'êm'),
    clutch15: W('two', 'ly'), brakeIn15: W('two', 'còn'), hold15: W('two', 'đứng'), brake15: W('two', 'phanh'),
    rav16: W('double', 'kép'), suns16: W('double', 'hai'), ring16: W('double', 'vành'),
    cl17: W('five', 'ly'), br17: W('five', 'phanh'), two17: W('five', 'hai', 2),
    g1A: W('shift', 'a'), g1D: W('shift', 'd', 1), g2off: W('shift', 'nhả'), g2C: W('shift', 'c'), g3: W('shift', 'cứ'), g4: W('shift', 'đổi'), g5: W('shift', 'cho'), g6: W('shift', 'sáu'),
    rOff: W('shift', 'còn'), rB: W('shift', 'b'), rD: W('shift', 'd', 3), rev: W('shift', 'lùi'),
    valve18: W('brain', 'gắn'), oil18: W('brain', 'dầu'), speed18: W('brain', 'tốc'), pedal18: W('brain', 'ga'), open18: W('brain', 'mở'), flow18: W('brain', 'chạy'), pack18: W('brain', 'chồng', 2),
    case19: W('run', 'vỏ'), gas19: W('run', 'ga'), eng19: W('run', 'động'), oil19: W('run', 'dầu', 1), gears19: W('run', 'bánh', 1), wheel19: W('run', 'bánh', 3), up19: W('run', 'các'), six19: W('run', 'sáu'),
    name20: W('reveal', 'hộp'), card20: W('reveal', 'hộp') - 0.3,
  };
  // weak launch vs ≈ 2× (M7): the same fixed framing of the car twice, from standstill: creeping, then pulling away twice as hard
  T.need0 = S[IX.need]; T.so1 = W('shift', 'số'); T.van18 = W('brain', 'van'); T.dau18 = W('brain', 'dầu', 2); T.dung18 = W('brain', 'đúng', 2);
  T.lw1 = W('weak', 'nên') + 0.25; T.lw2 = W('stator', 'nhờ') + 0.48;
  T.grabCar = T.jerk13 - 0.45; T.jolt13 = T.jerk13 + 0.35;            // cut to the car for the jolt
  T.hookCab = T.pedals1 - 0.3;            // hook: cut into the footwell
  T.hookOut = T.noShift1 + 0.2;           // hook: back outside, gear number climbing

  // ---------------- gear set (ZF 6HP26 tooth counts, Wikipedia "Lepelletier gear mechanism") and module (minh hoạ)
  const Z = { S1: 37, R1: 71, P1: 17, S2: 31, S3: 38, R: 85, L: 23, SH: 19 };
  const KF = Z.R1 / (Z.R1 + Z.S1);                 // front carrier speed / input speed (sun S1 held): 71/108
  const AW = Z.R / Z.S2, BW = Z.R / Z.S3;          // Willis: S2 − C = AW (R − C); S3 − C = −BW (R − C)
  // modules: Ravigneaux m = 2,1 mm (minh hoạ scale), front set m1 = 1,7 mm so the set fits inside the A drum (TECHSPEC A2)
  const m = 0.0021, m1 = 0.0017;
  // axial layout after the real 6HP (TECHSPEC A0): converter → pump (+ fixed S1 sleeve) → turret: front set inside the A drum, A pack,
  // E pack → B with brake C radially outside it → centre support → brake D → Ravigneaux → output. Pack lengths from plate counts.
  const dSh = Math.acos((30.75 ** 2 + 25 ** 2 - 21.25 ** 2) / (2 * 30.75 * 25));        // short-pinion offset from the long pinion ≈ 43,3°
  const GB = {
    m, m1,
    ps1: { x: 0.180, w: 0.022, N: 3, m: m1, rS: Z.S1 * m1 / 2, rR: Z.R1 * m1 / 2, rP: Z.P1 * m1 / 2, rc: (Z.S1 + Z.P1) * m1 / 2, xref: 0.191 },
    rav: { x0: 0.426, xS3: [0.426, 0.448], xL: [0.426, 0.484], xSH: [0.456, 0.484], xS2: [0.456, 0.484], xR: [0.454, 0.486], xref: 0.455, N: 3,
      rS3: Z.S3 * m / 2, rS2: Z.S2 * m / 2, rR: Z.R * m / 2, rL: Z.L * m / 2, xsL: 0.25, rSh: Z.SH * m / 2,
      rcL: 30.75 * m, rcSh: 25 * m, dLS: 21.25 * m, dSh },
    conv: { x0: 0.0, x1: 0.11, R: 0.15 },
    cv: { xc: 0.066, rc: 0.100, ax: 0.036, ar: 0.046, axc: 0.0137, arc: 0.0175 },
    flex: { x: -0.014, R: 0.172 },
    pump: { x0: 0.12, x1: 0.16 },
    clA: { x0: 0.212, x1: 0.250, r0: 0.0645, r1: 0.0855, nf: 5, side: 0 },
    clE: { x0: 0.259, x1: 0.307, r0: 0.0645, r1: 0.0855, nf: 7, side: 0 },
    clB: { x0: 0.316, x1: 0.354, r0: 0.060, r1: 0.0795, nf: 5, side: 1 },
    brC: { x0: 0.316, x1: 0.354, r0: 0.1035, r1: 0.1275, nf: 5, side: 1 },
    brD: { x0: 0.375, x1: 0.418, r0: 0.1035, r1: 0.1275, nf: 6, side: 0 },
    cs: { x0: 0.3585, x1: 0.373 },
    out: { x0: 0.49, x1: 0.73 },
  };

  // ---------------- kinematics. Members: E (engine/impeller), T (turbine = input = ring R1), ST (stator), PO (pump outer gear),
  // C1 (front carrier), S2 (small sun), S3 (large sun), CR (Ravigneaux carrier), R (ring = output). S1 is held.
  // speeds per unit input for each gear, solved from the two applied elements (ZF letters): A: S2 = C1 · B: S3 = C1 · E: CR = input ·
  // C: S3 = 0 · D: CR = 0.
  const GEARS = { 1: 'AD', 2: 'AC', 3: 'AB', 4: 'AE', 5: 'BE', 6: 'CE', R: 'BD' };
  function solveGear(code) {
    // unknowns C (= CR), R; S2 = C + AW (R − C); S3 = C − BW (R − C). Each element → a·C + b·R = c
    const rows = [];
    for (const e of code) {
      if (e === 'A') rows.push([1 - AW, AW, KF]);          // S2 = KF
      if (e === 'B') rows.push([1 + BW, -BW, KF]);         // S3 = KF
      if (e === 'C') rows.push([1 + BW, -BW, 0]);          // S3 = 0
      if (e === 'D') rows.push([1, 0, 0]);                 // C = 0
      if (e === 'E') rows.push([1, 0, 1]);                 // C = 1
    }
    const [a1, b1, c1] = rows[0], [a2, b2, c2] = rows[1], det = a1 * b2 - a2 * b1;
    const C = (c1 * b2 - c2 * b1) / det, R = (a1 * c2 - a2 * c1) / det;
    return { T: 1, C1: KF, S2: C + AW * (R - C), S3: C - BW * (R - C), CR: C, R };
  }
  const GS = {}; for (const g in GEARS) GS[g] = solveGear(GEARS[g]);
  const RATIO = {}; for (const g in GS) RATIO[g] = 1 / GS[g].R;      // 4.171 2.340 1.521 1.143 0.867 0.691 −3.403
  const MEM = ['T', 'C1', 'S2', 'S3', 'CR', 'R'];
  const mixGear = (g1, g2, w) => { const o = {}; for (const k of MEM) o[k] = lerp(GS[g1][k], GS[g2][k], w); return o; };
  // apply level 0..1 of each element in a gear blend
  const applyOf = (g1, g2, w) => { const o = {}; for (const e of 'ABCDE') o[e] = (GEARS[g1].includes(e) ? 1 - w : 0) + (GEARS[g2].includes(e) ? w : 0); return o; };


  // ---------------- car: launch in the hook (gear number climbing by itself), steady in the jolt shot, cruise at the end.
  // Final drive ≈ 3,15, tyre radius ≈ 0,33 m, upshift at ≈ 1.800 vòng/phút (minh hoạ, [E])
  const FD = 3.15, RTY = 0.33, ACC = 3.9, UP = 1800, GO = -0.4;   // ACC ≈ 3,9 m/s² (minh hoạ) so the counter reaches 6 while the line says “sáu số”
  const vShift = [1, 2, 3, 4, 5].map((g) => UP / (60 * RATIO[g] * FD) * 2 * Math.PI * RTY);
  const tShift = vShift.map((v) => GO + v / ACC);
  const SHD = 0.4;
  function drive(t) {
    const u = Math.max(0, t - GO), v = ACC * u;
    let g = 1, w = 0; for (let i = 0; i < 5; i++) { if (t >= tShift[i] + SHD) g = i + 2; else if (t >= tShift[i]) { g = i + 1; w = sm((t - tShift[i]) / SHD); break; } }
    const rat = w > 0 ? lerp(RATIO[g], RATIO[g + 1], w) : RATIO[g], rpm = Math.max(900, v / (2 * Math.PI * RTY) * 60 * FD * rat);
    return { v, g: w > 0.5 ? g + 1 : g, rpm, kmh: v * 3.6 };
  }
  const LX0 = 200, LA = 0.7;
  const launchK = (t) => { const id = sid(t); return id === 'weak' && t >= T.lw1 ? [T.lw1, LA] : id === 'stator' && t >= T.lw2 ? [T.lw2, 2 * LA] : null; };
  const launch = (t) => { const L = launchK(t); if (!L) return null; const u = Math.max(0, t - L[0] - 0.25); return { x: LX0 + 0.5 * L[1] * u * u, d: 0.5 * L[1] * u * u, v: L[1] * u, a: L[1] }; };
  const carV = (t) => { const id = sid(t); if (id === 'hook1' || id === 'hook2') return drive(Math.min(t, T.hookOut + 2)).v; if (id === 'grab') return 9; if (id === 'reveal') return 15; return 0; };

  // ---------------- shift scene / run scene gear schedule: [time, gear] keyframes, blended over SH s
  const SH = 0.25;
  const SHIFT = [[0, '1'], [T.g2off, '2', T.g2C + 0.15 - T.g2off], [T.g3, '3'], [T.g4, '4'], [T.g5, '5'], [T.g6, '6'], [T.rOff, 'R', T.rD - T.rOff]];
  const RUNG = [[0, '1']]; for (let k = 0; k < 5; k++) RUNG.push([T.up19 + 0.05 + k * (T.six19 - T.up19 - 0.05) / 5, String(k + 2)]);
  function gearAt(list, t) {
    let g = list[0][1], g2 = g, w = 0;
    for (let i = 1; i < list.length; i++) { const [t0, gg, d = SH] = list[i]; if (t >= t0 + d) { g = gg; g2 = gg; w = 0; } else if (t >= t0) { g2 = gg; w = sm((t - t0) / d); break; } else break; }
    return [g, g2, w];
  }
  // which packs are applied: the shift table, plus the word-timed apply of A and D for 1st, and D release before C for 2nd
  function packsShift(t) {
    const [g, g2, w] = gearAt(SHIFT, t), ap = applyOf(g, g2, w);
    if (t < T.g2off) { ap.A = sm(seg(t, T.g1A - 0.1, T.g1A + 0.3)); ap.D = sm(seg(t, T.g1D - 0.1, T.g1D + 0.3)); ap.C = 0; }
    else if (t < T.g2C + 0.15) { ap.A = 1; ap.D = 1 - sm(seg(t, T.g2off, T.g2off + 0.3)); ap.C = sm(seg(t, T.g2C - 0.1, T.g2C + 0.25)); }
    if (t >= T.rOff) { const k = sm(seg(t, T.rOff, T.rOff + 0.3)); ap.C = 1 - k; ap.E = 1 - k; ap.A = 0; ap.B = sm(seg(t, T.rB - 0.1, T.rB + 0.25)); ap.D = sm(seg(t, T.rD - 0.1, T.rD + 0.25)); }
    return ap;
  }

  // ---------------- member speeds (rev/s, picture clock — slowed so teeth read; the pill says so)
  // keys: E engine/impeller/cover, T turbine/input, ST stator, PO pump outer gear, C1 front carrier, S2 S3 suns, CR Rav carrier, R ring/output,
  // FL oil circulation phase rate, Wh driven wheel, RD plain demo shaft, F1 F2 fans, G1 G2 clash gears, DR grab drum
  const Z0 = () => ({ E: 0, T: 0, ST: 0, C1: 0, S2: 0, S3: 0, CR: 0, R: 0, Wh: 0, RD: 0, F1: 0, F2: 0, G1: 0, G2: 0, DR: 0 });
  function state(t) {
    const id = sid(t), o = Z0();
    let oil = 0, lock = 0, brake = 0, ap = { A: 0, B: 0, C: 0, D: 0, E: 0 }, gear = null, shake = 0, shud = 0;
    const setGear = (g, g2, w, Tin) => { const m = mixGear(g, g2, w); for (const k of MEM) o[k] = m[k] * Tin; gear = [g, g2, w]; };
    switch (id) {
      case 'direct': {
        // brake from “phanh”, everything at rest by “đứng”; the engine labours from “bị”, shudders hard from “ghì” and dies by “đứng”
        const run = sm(seg(t, T.run3 - 0.2, T.run3 + 0.7)), b = sm(seg(t, T.brake3 + 0.1, T.dead3));
        o.RD = 0.9 * run * (1 - b); o.E = o.RD; o.Wh = o.RD; brake = sm(seg(t, T.brake3 - 0.1, T.brake3 + 0.15));
        shake = run * (1 - b) * 0.25;
        shud = sm(seg(t, T.strain3 - 0.25, T.strain3)) * Math.exp(-Math.max(0, t - T.strain3) * 2.2) * (t < T.stall3 + 0.6 ? 1 : 0);
        break; }
      case 'fans': o.F1 = 1.5 * sm(seg(t, T.on4, T.on4 + 0.9)); o.F2 = 1.05 * sm(seg(t, T.turn4 - 0.6, T.turn4 + 1.4)); break;
      case 'oil': { o.E = 0.5 * sm(seg(t, T.eng5 - 0.3, T.eng5 + 0.6)); oil = sm(seg(t, T.oil5 - 0.2, T.oil5 + 0.4)); o.T = 0.32 * sm(seg(t, T.blue5 - 0.3, T.blue5 + 1.3)); o.Wh = o.T; shake = 0.15; break; }
      case 'stop': { const b = sm(seg(t, T.brake6, T.still6)); brake = sm(seg(t, T.brake6 - 0.1, T.brake6 + 0.2)); o.E = 0.5; o.T = 0.32 * (1 - b); o.Wh = o.T; oil = 1; shake = 0.15; break; }
      case 'weak': { brake = 1 - sm(seg(t, S[IX.weak], S[IX.weak] + 0.5)); o.E = 0.5; o.T = 0.08 * sm(seg(t, T.weak7 - 1.2, T.weak7)); o.Wh = o.T; oil = 1; shake = 0.15; break; }
      case 'stator': { o.E = 0.5; o.T = lerp(0.08, 0.26, sm(seg(t, T.launch8 - 0.3, T.x2_8))); o.Wh = o.T; oil = 1; shake = 0.15; break; }
      case 'lock': { o.E = 0.5; o.T = lerp(0.26, 0.45, sm(seg(t, S[IX.lock], T.cruise9 + 0.4))); lock = sm(seg(t, T.press9, T.press9 + 0.5)); o.T = lerp(o.T, o.E, sm(seg(t, T.press9 + 0.2, T.one9))); o.Wh = o.T; oil = 1 - 0.85 * lock; shake = 0.12; break; }
      case 'need': { const sl = sm(seg(t, T.swap10, T.clash10)), hit = t >= T.clash10; o.G1 = hit ? 0.0 : 1.1; o.G2 = hit ? 0.0 : 0.35; break; }
      case 'planet': { o.T = 0.16 * sm(seg(t, T.mesh11 - 0.6, T.mesh11 + 0.4)); o.C1 = KF * o.T; break; }
      case 'hold': { o.T = 0.16; o.C1 = KF * o.T; break; }
      case 'grab': o.DR = t < T.clamp13 ? 1.6 : 1.6 * Math.max(0, 1 - (t - T.clamp13) / 0.06); break;
      case 'plates': { o.C1 = 0.28; const k = sm(seg(t, T.press14 + 0.15, T.smooth14 - 0.3)); o.S2 = o.C1 * k; ap.A = seg(t, T.piston14, T.press14 + 1.2); break; }
      case 'two': { o.C1 = 0.28; o.S2 = 0.28; ap.A = 1; const k = sm(seg(t, T.hold15 - 0.6, T.hold15 + 0.5)); o.CR = 0.2 * (1 - k); ap.D = seg(t, T.hold15 - 0.9, T.hold15 + 0.5); break; }
      case 'double': setGear('3', '3', 0, 0.12 * sm(seg(t, T.ring16 + 0.4, T.ring16 + 1.2))); break;
      case 'five': { setGear('1', '1', 0, 0.12); ap = { A: 0, B: 0, C: 0, D: 0, E: 0 }; const f = sm(seg(t, T.two17 - 0.2, T.two17 + 0.3)); ap.A = f; ap.D = f; o.E = o.T * 1.1; oil = 1; break; }
      case 'shift': { const [g, g2, w] = gearAt(SHIFT, t); setGear(g, g2, w, 0.2); ap = packsShift(t); o.E = o.T * 1.1; oil = 1; o.Wh = o.R; break; }
      case 'brain': { const w = sm(seg(t, T.dung18 - 0.1, T.dung18 + 0.35)); setGear('3', '4', w, 0.16); ap = { A: 1, B: 1 - w, C: 0, D: 0, E: w }; /* 3rd (A+B), then B → E for 4th on “đúng chồng” (S11) */ o.E = o.T * 1.1; oil = 1; o.Wh = o.R; break; }
      case 'run': { const go = sm(seg(t, T.gas19 - 0.2, T.gas19 + 0.8)), [g, g2, w] = gearAt(RUNG, t); setGear(g, g2, w, 0.3 * go); ap = applyOf(g, g2, w); o.E = 0.3 * go * 1.15 + 0.06; oil = 1; o.Wh = o.R; shake = 0.12; break; }
      default: break;
    }
    if (gear && !['five', 'shift', 'brain', 'run'].includes(id)) ap = applyOf(gear[0], gear[1], gear[2]);
    if (id === 'double') ap = { A: 0, B: 0, C: 0, D: 0, E: 0 };
    // stator one-way clutch (TECHSPEC B5): held while converting (ν < 0,85), overruns at the coupling point
    const nu = o.E > 1e-6 ? o.T / o.E : 0, free = sm(clamp((nu - 0.85) / 0.08));
    o.ST = o.T * free;
    return { ...o, PO: o.E * 11 / 13, FL: 1.5 * Math.max(0, o.E - o.T) * oil + 0.02 * oil, oil, lock, brake, ap, gear, shake, shud, nu, held: 1 - free };
  }
  // integrated angles (rad) per member at 1 kHz (monotone by construction)
  const HZ = 1000, NT = Math.ceil(DUR * HZ) + 2, KEYS = ['E', 'T', 'ST', 'PO', 'C1', 'S2', 'S3', 'CR', 'R', 'FL', 'Wh', 'RD', 'F1', 'F2', 'G1', 'G2', 'DR'], ANG = {};
  for (const k of KEYS) ANG[k] = new Float64Array(NT);
  const DIST = new Float64Array(NT);
  for (let i = 1; i < NT; i++) { const t = (i - 0.5) / HZ, s = state(t); for (const k of KEYS) ANG[k][i] = ANG[k][i - 1] + 2 * Math.PI * s[k] / HZ; DIST[i] = DIST[i - 1] + carV(t) / HZ; }
  const look = (A, t) => { const f = clamp(t, 0, DUR) * HZ, i = Math.floor(f), w = f - i; return A[Math.min(i, NT - 1)] * (1 - w) + A[Math.min(i + 1, NT - 1)] * w; };
  const ang = (k, t) => look(ANG[k], t), dist = (t) => look(DIST, t);
  // tooth phase: gear with Z teeth turned α: phase at direction φ (0 = tooth centre); meshing partners derived from it so teeth always mesh
  const TP = 2 * Math.PI;
  const fr = (x) => x - Math.floor(x);
  const phase = (alpha, Zn, phi) => fr((phi - alpha) * Zn / TP);
  function gearAngles(t) {
    const a = {}; for (const k of KEYS) a[k] = ang(k, t);
    const o = { E: a.E, T: a.T, ST: a.ST, PO: a.PO, C1: a.C1, CR: a.CR };
    // front set: ring = input (T), carrier C1; sun S1 fixed (angle 0). pinion k at φ = C1 + k·π/2 meshes with S1 (external)
    o.S1 = 0; o.P1 = [];
    for (let k = 0; k < 3; k++) { const phi = a.C1 + k * TP / 3, fS = phase(0, Z.S1, phi); o.P1.push(phi + Math.PI - (0.5 - fS) * TP / Z.P1); }
    // ring/sun derived from the mesh are only defined modulo one tooth pitch: keep the integrated angle, corrected by < ½ pitch
    const snap = (geo, integ, Zn) => { const p = TP / Zn; let d = (geo - integ) / p; d -= Math.round(d); return integ + d * p; };
    { const phi = a.C1, fP = phase(o.P1[0], Z.P1, phi); o.R1 = snap(phi - (fP + 0.5) * TP / Z.R1, a.T, Z.R1); }
    // Ravigneaux: large sun S3 integrated; long pinions mesh S3; ring from long pinion 0; short pinions from long; small sun from short 0
    o.S3 = a.S3; o.L = []; o.SH = [];
    const rv = GB.rav;
    for (let k = 0; k < 3; k++) {
      const phi = a.CR + k * TP / 3, fS = phase(o.S3, Z.S3, phi), aL = phi + Math.PI - (0.5 - fS) * TP / Z.L; o.L.push(aL);
      // short pinion centre: at radius rcSh, angle phi + dSh; direction from long-pinion centre to short-pinion centre
      const cl = [rv.rcL * Math.cos(phi), rv.rcL * Math.sin(phi)], cs = [rv.rcSh * Math.cos(phi + rv.dSh), rv.rcSh * Math.sin(phi + rv.dSh)];
      const dLS = Math.atan2(cs[1] - cl[1], cs[0] - cl[0]), fL = phase(aL, Z.L, dLS); o.SH.push(dLS + Math.PI - (0.5 - fL) * TP / Z.SH);
    }
    { const phi = a.CR, fP = phase(o.L[0], Z.L, phi); o.R = snap(phi - (fP + 0.5) * TP / Z.R, a.R, Z.R); }
    { const ps = a.CR + rv.dSh, fSh = phase(o.SH[0], Z.SH, ps + Math.PI); o.S2 = snap(ps - (0.5 - fSh) * TP / Z.S2, a.S2, Z.S2); }
    return o;
  }


  // ---------------- cameras. {pos, tgt, up, fov, vp}. Studio scenes in the gearbox frame G (= world). Car scenes on the road (world).
  const FULL = [0, 0, 1080, 1920];
  const V3 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
  const C = (pos, tgt, fov = 40, up = [0, 1, 0]) => ({ pos, tgt, up, fov, vp: FULL });
  const mixC = (a, b, u) => C(V3(a.pos, b.pos, u), V3(a.tgt, b.tgt, u), lerp(a.fov, b.fov, u), norm(V3(a.up, b.up, u)));
  const ROADZ = 1.75, carX = (t) => { const L = launch(t); return L ? L.x : -12 + dist(t); }, carDist = (t) => { const L = launch(t); return L ? L.d : dist(t); };
  // whole stage, axis vertical on screen (engine on top, wheel at the bottom), seen a little from the engine side
  const VUP = [-1, 0, 0];
  const ovr = (xc, d, el = 0.1, yo = 0.3, fov = 30) => { const k = 0.0025 * d, k2 = 0.035 * d; return C([xc - d * Math.sin(el) - 0.8 * k - 0.6 * k2, d * yo - 0.6 * k + 0.8 * k2, d * Math.cos(el)], [xc - 0.8 * k - 0.6 * k2, -0.02 - 0.6 * k + 0.8 * k2, 0], fov, [-0.8, -0.6, 0]); };
  // whole stage, v2 (REVIEW1 S15): yaw el round y, the axis rolled r rad off screen-vertical, then the picture shifted by (ox, oy) metres
  // at the aim point (+ox = stage moves right, +oy = stage moves down) so the engine clears the title and the wheel sits inside the frame
  const stg = (xc, d, el, r = 0.5, ox = 0, oy = 0, fov = 30) => {
    const pos = [xc - d * Math.sin(el), d * 0.3, d * Math.cos(el)], tg0 = [xc, 0, 0], f = norm(sub(tg0, pos)), up0 = [-Math.cos(r), -Math.sin(r), 0];
    const rt = norm(cross(f, up0)), uu = cross(rt, f), sh = [-ox * rt[0] + oy * uu[0], -ox * rt[1] + oy * uu[1], -ox * rt[2] + oy * uu[2]];
    return C([pos[0] + sh[0], pos[1] + sh[1], pos[2] + sh[2]], [tg0[0] + sh[0], tg0[1] + sh[1], tg0[2] + sh[2]], fov, up0); };
  // orbit about a gearbox-frame point: phi from +x, th round the axis; lift moves the aim so the part sits lower (titles on top)
  const orb = (o, d0, phi, th, fov = 38, lift0 = 0) => { const p = phi * Math.PI / 180, q = th * Math.PI / 180, d = d0 * 1.13, lift = lift0 - 0.04 * d0;
    return C([o[0] + d * Math.cos(p), o[1] + d * Math.sin(p) * Math.cos(q), o[2] + d * Math.sin(p) * Math.sin(q)], [o[0], o[1] + lift, o[2]], fov); };
  // square-on view of a half section (cut c = 58°, b = π): profile at θ = 148° drawn upward
  // section views look at the lower radial half (−32°) with it turned up, so the engine end (small x) is on the left of the screen (S6)
  const sect = (x, rT, d, sw = 0, fov = 34) => { const q = -32 * Math.PI / 180, cq = 58 * Math.PI / 180, tg = [x, rT * Math.cos(q), rT * Math.sin(q)];
    return C([tg[0] + d * Math.sin(sw), tg[1] + d * Math.cos(sw) * Math.cos(cq), tg[2] + d * Math.cos(sw) * Math.sin(cq)], tg, fov, [0, Math.cos(q), Math.sin(q)]); };
  // the run: keyframes [t, pos, tgt, fov] on a Hermite spline (Catmull-Rom tangents, zero velocity at the ends) — one move, no cut
  const RK = [
    [S[IX.run], [0.30, 0.62, 1.45], [0.32, -0.02, 0.0], 34],
    [T.case19 + 0.5, [0.24, 0.55, 1.25], [0.30, -0.02, 0.0], 34],
    [T.eng19, [-0.13, 0.355, 0.76], [0.06, 0.0, 0.0], 35.6],   // REVIEW2 S-H: the 149,3 s framing; the camera no longer swings in closer to the engine
    [T.oil19 + 0.15, [-0.06, 0.33, 0.68], [0.10, 0.0, 0.0], 36],
    [T.gears19 + 0.2, [0.10, 0.30, 0.56], [0.24, 0.0, 0.0], 36],
    [T.gears19 + 0.75, [0.30, 0.30, 0.56], [0.44, 0.0, 0.0], 36],
    [T.wheel19, [0.52, 0.42, 0.98], [0.86, 0.0, 0.0], 36],
    [T.up19 + 0.2, [0.55, 0.72, 1.65], [0.45, -0.02, 0.0], 34],
    [S[IX.run + 1], [0.55, 0.80, 1.85], [0.45, -0.02, 0.0], 34],
  ];
  function hermite(K, t, k) {
    let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++;
    const tt = clamp(t, K[0][0], K[K.length - 1][0]), P = (j) => K[Math.max(0, Math.min(K.length - 1, j))], a = P(i), b = P(i + 1), h = b[0] - a[0], u = (tt - a[0]) / h;
    const isN = typeof a[k] === 'number';
    const mm = (j) => { if (j <= 0 || j >= K.length - 1) return isN ? 0 : [0, 0, 0]; const p = P(j - 1), q = P(j + 1), dt = q[0] - p[0]; return isN ? (q[k] - p[k]) / dt : q[k].map((v, c) => (v - p[k][c]) / dt); };
    const h00 = 2 * u ** 3 - 3 * u * u + 1, h10 = u ** 3 - 2 * u * u + u, h01 = -2 * u ** 3 + 3 * u * u, h11 = u ** 3 - u * u, ma = mm(i), mb = mm(i + 1);
    if (isN) return h00 * a[k] + h10 * h * ma + h01 * b[k] + h11 * h * mb;
    return a[k].map((v, c) => h00 * v + h10 * h * ma[c] + h01 * b[k][c] + h11 * h * mb[c]);
  }
  const outside = (t) => { const id = sid(t); return id === 'hook1' || id === 'reveal' || (id === 'grab' && t >= T.grabCar) || !!launchK(t); };
  const cabin = (t) => sid(t) === 'hook1' && t >= T.hookCab && t < T.hookOut;
  const convClose = (u) => orb([0.06, 0, 0], lerp(1.0, 0.95, u), 62, 50, 38, 0.07);
  function cams(t) {
    const i = scene(t), id = IDS[i], u = seg(t, S[i], S[i + 1]), e = sm(u);
    switch (id) {
      case 'hook1': {
        if (cabin(t)) { const k = seg(t, T.hookCab, T.hookOut); return C([-0.31, 0.78 - 0.03 * k, 0.12 - 0.05 * k], [-0.31, 0.28, -0.72], 46); }
        const cx = carX(t); if (t < T.hookCab) return C([cx + 12.5 - 1.5 * u, 2.3, ROADZ + 7.5], [cx + 0.3, 0.45, ROADZ], 34);
        return C([cx - 10, 1.8, ROADZ + 9.5 + 0.8 * seg(t, T.hookOut, S[1])], [cx + 0.2, 0.45, ROADZ], 30); }
      case 'hook2': { const v = 0.5 * u + 0.5 * e; return stg(0.33, lerp(6.0, 5.5, v), lerp(-1.15, -0.5, v), 0.35, 0, lerp(0.2, 0.05, v)); }   // REVIEW2 S-I: closer, lower in frame, wheel never edge-on   // wide sweep + dolly: stillcheck
      case 'direct': { const v = u; return stg(0.33, lerp(5.8, 4.8, v), lerp(0.4, 1.25, v), 0.35, 0, 0.13); }
      case 'fans': return C([lerp(0.75, -0.2, e), 0.8, lerp(3.45, 3.15, e)], [0, 0.18, 0], 36);
      case 'oil': return mixC(orb([0.06, 0, 0], lerp(1.05, 0.95, e), lerp(48, 64, e), 50, 38, 0.07), stg(0.33, 5.2, 0.6, 0.35, 0, 0.2), sm(seg(t, T.wheel5 - 0.5, S[i + 1] - 0.05)));
      case 'stop': { const wide = stg(0.33, lerp(5.3, 5.0, seg(t, S[i], T.brake6 + 0.4)), lerp(0.6, 0.66, seg(t, S[i], T.brake6 + 0.4)), 0.35, 0, 0.2), k2 = seg(t, T.brake6 + 0.45, S[i + 1]), close = orb([0.06, 0, 0], lerp(0.98, 0.92, k2), lerp(56, 70, k2), lerp(46, 56, k2), 38, 0.07); return mixC(wide, close, sm(seg(t, T.brake6 + 0.1, T.brake6 + 0.45))); }   // brake seen, then push in by “cánh xanh” (M5)
      case 'weak': if (launchK(t)) { const fx = LX0 + 0.9 * launch(t).d; return C([fx + 13.0, 2.2, ROADZ + 16.5], [fx + 1.1, 1.05, ROADZ], 30); } return convClose(e);
      case 'stator': if (launchK(t)) { const fx = LX0 + 0.9 * launch(t).d; return C([fx + 13.0, 2.2, ROADZ + 16.5], [fx + 1.1, 1.05, ROADZ], 30); } return orb([0.06, 0, 0], lerp(1.0, 0.95, e), 62, 50, 38, 0.07);
      case 'lock': return orb([0.03, 0, 0], lerp(0.92, 0.86, e), 80, 50, 38, 0.035);
      case 'need': return C([lerp(0.22, -0.16, e), 0.55, lerp(1.3, 1.12, e)], [0, 0.11, 0], 32);
      case 'planet': return orb([0.191, 0, 0], lerp(0.5, 0.45, e), 50, 40, 34, 0.03);
      case 'hold': return orb([0.191, 0, 0], lerp(0.45, 0.42, e), 50, 40, 34, 0.03);
      case 'grab': { if (t >= T.grabCar) { const cx = carX(t); return C([cx + 11.5, 1.6, ROADZ + 12.8], [cx + 0.3, 0.55, ROADZ], 30); } return C([0.0, 0.56, lerp(1.85, 1.75, seg(t, S[i], T.grabCar))], [0, 0.138, 0], 32); }   // wider on the car (M8); the clamp ram is short so it clears the title (S16)
      case 'plates': return sect(0.232, 0.062, lerp(0.41, 0.385, e));
      case 'two': { const zc = sm(seg(t, T.clutch15 - 0.9, T.clutch15 - 0.1)) * (1 - sm(seg(t, T.brakeIn15 - 0.3, T.brakeIn15 + 0.9))); return sect(lerp(0.235, 0.315, sm(seg(t, T.brakeIn15 - 0.3, T.brakeIn15 + 0.9))) + 0.012 * zc, 0.075, lerp(0.97, 0.9, e) - 0.28 * zc); }
      case 'double': return orb([0.40, 0, 0], lerp(0.95, 0.9, e), 58, 52, 36, 0.05);
      case 'five': return orb([0.30, 0, 0], lerp(1.38, 1.3, e), 82, 52, 36, 0.06);
      case 'shift': { const d = lerp(6.55, 6.15, e), a = lerp(-0.2, 0.2, u); return C([0.30, -0.13 + d * Math.sin(a), d * Math.cos(a)], [0.30, -0.13, 0], 12.5, [-1, 0, 0]); }
      case 'brain': return orb([0.35, -0.12, 0], lerp(1.4, 1.3, e), 104, 118, 38, 0.06);
      case 'run': return C(hermite(RK, t, 1), hermite(RK, t, 2), hermite(RK, t, 3));
      case 'reveal': { const cx = carX(t); return C([cx + 13 - 1.5 * u, 1.5, ROADZ + 10.5 - 0.4 * u], [cx + 0.3, 0.1, ROADZ], 32); }
    }
    return ovr(0.4, 4.4);
  }
  // ---- “present, then seat” (REVIEW1 M6): impeller, turbine and stator first float whole in front of the converter, turned so the
  // camera looks into the blades (impeller bowl opens to −x, turbine and stator viewed along +x), then fly into the seat.
  // Returns k (0 = presented … 1 = seated), centre c (where the converter pivot (xc, 0, 0) is put), axis a (local axis that faces the camera)
  // and n (unit direction to the camera); null before the part arrives.
  const PRES = { imp: [T.orange5 - 0.45, T.splash5 - 0.6, -1], tur: [T.blue5 - 0.3, T.wheel5 - 0.55, 1], sta: [T.stat8 - 0.2, T.stat8 + 0.95, 1] };
  function present(name, t) {
    const P = PRES[name]; if (!P || t < P[0] - 0.05) return null;
    const k = sm(seg(t, P[1], P[1] + 0.55)), c = cams(t), piv = [GB.cv.xc, 0, 0], f = norm(sub(c.tgt, c.pos)), rt = norm(cross(f, c.up)), up = cross(rt, f);
    const toCam = sub(c.pos, piv), dCam = Math.hypot(...toCam), n = norm(toCam), w = name === 'sta' ? 0.22 : 0.13;
    const cp = [piv[0] + toCam[0] * w - up[0] * 0.035 * dCam, piv[1] + toCam[1] * w - up[1] * 0.035 * dCam, piv[2] + toCam[2] * w - up[2] * 0.035 * dCam];
    return { k, c: V3(cp, piv, k), a: P[2], n, t1: P[1] };
  }
  function project(c, p) {
    const f = norm(sub(c.tgt, c.pos)), r = norm(cross(f, c.up)), u = cross(r, f), d = sub(p, c.pos);
    const xc = dot(d, r), yc = dot(d, u), zc = dot(d, f), k = (c.vp[3] / 2) / Math.tan(c.fov * Math.PI / 360);
    return [c.vp[0] + c.vp[2] / 2 + xc / zc * k, c.vp[1] + c.vp[3] / 2 - yc / zc * k, zc];
  }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(a) { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  // cut-away wedge (removed part of every outer shell): centre angle c (θ = atan2(z, y)), opening β (≤ π)
  function cut(t) {
    const id = sid(t);
    if (id === 'shift') return { c: Math.PI / 2, b: Math.PI };
    if (id === 'brain') return { c: Math.PI * 0.75, b: Math.PI * 0.75 };
    if (id === 'plates' || id === 'two') return { c: 58 * Math.PI / 180, b: Math.PI };
    if (id === 'planet' || id === 'hold') return { c: Math.PI * 0.3, b: Math.PI * 0.3 };
    if (['hook1', 'hook2', 'direct', 'fans', 'need', 'grab', 'reveal'].includes(id)) return { c: 0, b: 0 };
    if (['oil', 'stop', 'weak', 'stator', 'lock'].includes(id)) return { c: Math.PI * 0.3, b: Math.PI * 0.8 };
    return { c: Math.PI * 0.3, b: Math.PI * 0.62 };
  }
  const ALL = ['conv', 'pump', 'ps1', 'clA', 'clB', 'brC', 'brD', 'rav', 'clE', 'out', 'housing', 'valve', 'shaft'];
  G.AT = { S, NS, DUR, T, W, IDS, IX, Z, KF, GB, GEARS, GS, RATIO, scene, sid, st, en, STUDIO, clamp, lerp, seg, sm, state, ang, dist, gearAngles, phase, cams, project, cut, present, PRES,
    SQ: -32 * Math.PI / 180, drive, tShift, carV, carX, carDist, launch, launchK, ROADZ, ALL, mixGear, applyOf, outside, cabin, SHIFT, RUNG, gearAt, packsShift, RK, LT };
})(typeof window !== 'undefined' ? window : globalThis);
