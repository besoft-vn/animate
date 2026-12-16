// Shared clock for "Thang máy đứt cáp không rơi: bạn thử từng cách" — picture + sound. Pure functions of t (s), no randomness.
// Narration is LOCKED (voice.json → tm-lines.js, speech 0,80–163,44 s): 26 lines, one scene per line. Each scene starts 0,15 s before
// its line's t0 (the end card starts exactly on the reveal line). Key words (wd()) trigger the visual events. Video tail ≈ 5 s.
// World (side cut-away of the shaft), 1 px ≈ 1 cm: landings at y 620 / 920 / 1220, pit floor y 1400, roof slab y 240.
// Car "floor" F = y of the car platform. Speeds shown in m/s; on screen the motion is slowed (80 px per "m").
(function (G) {
  const LINES = G.TML;
  const DUR = 168.6;
  const NS = LINES.length;
  const IDX = {}; LINES.forEach((l, i) => (IDX[l[0]] = i));
  const S = LINES.map((l, i) => (i === 0 ? 0 : l[0] === 'reveal' ? l[1] : +(l[1] - 0.15).toFixed(3))); S.push(DUR);
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const lerp = (a, b, u) => a + (b - a) * u;
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };
  const sid = (t) => LINES[scene(t) - 1][0];
  const L0 = (id) => LINES[IDX[id]][1], L1 = (id) => LINES[IDX[id]][2], SS = (id) => S[IDX[id]], SE = (id) => S[IDX[id] + 1];
  function wd(id, w, k = 0) { const ws = LINES[IDX[id]][3]; let n = 0; for (const [x, t] of ws) if (x === w && n++ === k) return t; throw new Error('word ' + w + ' in ' + id); }

  // ---------------- event times ----------------
  const T = {
    buong: wd('pulley', 'buồng'), day: wd('pulley', 'dây'), rong: wd('pulley', 'ròng'),
    keo: wd('heavy', 'kéo'), nang: wd('heavy', 'nặng'), nguoi: wd('heavy', 'người'),
    dong: wd('motor', 'động'), mkeo: wd('motor', 'kéo'), gong: wd('motor', 'gồng'), ton: wd('motor', 'tốn'),
    khoi: wd('counter', 'khối'), cKeo: wd('counter', 'kéo'), bap: wd('counter', 'bập'),
    bNua: wd('balance', 'nửa'), bNen: wd('balance', 'nên'), chenh: wd('balance', 'chênh'),
    mon: wd('onerope', 'mòn'), dut: wd('onerope', 'đứt'), roi: wd('onerope', 'rơi'),
    nhieu: wd('ropes', 'nhiều'), bon: wd('ropes', 'bốn'), song: wd('ropes', 'song'),
    muoi: wd('strong', 'mười'), sDut: wd('strong', 'đứt'), giu: wd('strong', 'giữ'),
    tuot: wd('whatif', 'tuột'), may: wd('whatif', 'máy'), hong: wd('whatif', 'hỏng'), sao: wd('whatif', 'sao'),
    fKeo: wd('fall', 'kéo'), moi: wd('fall', 'mỗi'), fNhanh: wd('fall', 'nhanh'),
    canh: wd('need', 'canh'), nNhanh: wd('need', 'nhanh'),
    vong: wd('loop', 'vòng'), noi: wd('loop', 'nối'), lNhanh: wd('loop', 'nhanh'), bay: wd('loop', 'bấy'),
    wQuay: wd('wheel', 'quay'), banh: wd('wheel', 'bánh'), hai: wd('wheel', 'hai'), lo: wd('wheel', 'lò'),
    fQuay: wd('fly', 'quay'), vang: wd('fly', 'văng'), xa: wd('fly', 'xa'), giong: wd('fly', 'giống'), dang: wd('fly', 'dang'),
    quaMuc: wd('cut', 'quá'), cham: wd('cut', 'chạm'), congtac: wd('cut', 'công'), ngat: wd('cut', 'ngắt'), dung: wd('cut', 'dừng'),
    lao: wd('grab', 'lao'), muoiLam: wd('grab', 'mười'), kep: wd('grab', 'kẹp'), bop: wd('grab', 'bóp'),
    dungYen: wd('tug', 'đứng'), tRoi: wd('tug', 'rơi'), giat: wd('tug', 'giật'), tayDon: wd('tug', 'tay'),
    ray: wd('rails', 'ray'), truot: wd('rails', 'trượt'), tau: wd('rails', 'tàu'),
    wKeo: wd('wedges', 'kéo'), nem: wd('wedges', 'nêm'), troi: wd('wedges', 'trồi'), wKep: wd('wedges', 'kẹp'), ma: wd('wedges', 'má'), bopW: wd('wedges', 'bóp'),
    gKep: wd('gentle', 'kẹp'), rup: wd('gentle', 'rụp'), dau: wd('gentle', 'đau'), siet: wd('gentle', 'siết'), em: wd('gentle', 'êm'),
    sHai: wd('stop', 'hai'), sTruot: wd('stop', 'trượt'), ngan: wd('stop', 'ngắn'), sDung: wd('stop', 'đứng'), chan: wd('stop', 'chân'),
    day2: wd('buffer', 'đáy'), dat: wd('buffer', 'đặt'), lo2: wd('buffer', 'lò'), ong: wd('buffer', 'ống'), doo: wd('buffer', 'đỡ'),
    khoa: wd('door', 'khoá'), chi: wd('door', 'chỉ'), dong2: wd('door', 'đóng'), khoa2: wd('door', 'khoá', 1),
    cay: wd('stuck', 'cạy'), bam: wd('stuck', 'bấm'), chuong: wd('stuck', 'chuông'), binh: wd('stuck', 'bình'),
    cap: wd('together', 'cáp'), tBanh: wd('together', 'bánh'), tNem: wd('together', 'nêm'), tDut: wd('together', 'đứt'), khong: wd('together', 'không'),
    reveal: L0('reveal'), name: wd('reveal', 'bộ'), phanh: wd('reveal', 'phanh'),
  };

  // view of each scene: 'side' = the shaft cut-away; 'panel' = a flat explanatory card over the dimmed shaft
  const PANEL = { gentle: 1, door: 1, stuck: 1 };
  const view = (id) => (PANEL[id] ? 'panel' : 'side');

  // ---------------- car platform height F (world y) ----------------
  const BUF_TOP = 1310, UNDER = 56;
  const FALL_D = 430, NEED_D = 540;
  // "need": the car runs down at the speed the gauge shows; needX = travelled fraction (0 … 1) = ∫v dt / ∫v dt over the scene
  const vNeed = (t) => V_N0 * sm(seg(t, SS('need') + 0.3, T.canh)) + 0.35 * sm(seg(t, T.nNhanh - 0.2, T.nNhanh + 0.5));
  const V_N0 = 1.75, NN = 400, NX = new Float64Array(NN + 1);
  { const a = SS('need'), b = SE('need'), h = (b - a) / NN; for (let i = 1; i <= NN; i++) NX[i] = NX[i - 1] + vNeed(a + (i - 0.5) * h) * h; for (let i = 1; i <= NN; i++) NX[i] /= NX[NN]; }
  function needX(t) { const a = SS('need'), b = SE('need'), f = clamp((t - a) / (b - a)) * NN, i = Math.min(NN - 1, Math.floor(f)); return lerp(NX[i], NX[i + 1], f - i); }              // oil-buffer top; the lever under the platform reaches 56 px below it
  function carRaw(id, t) {
    switch (id) {
      case 'pulley': return 1220;
      case 'heavy': return 1220 - 16 * sm(seg(t, T.keo, T.keo + 3.6)) + 2.2 * Math.sin(t * 37) * seg(t, T.keo, T.keo + 0.3) * (1 - seg(t, SE('heavy') - 0.6, SE('heavy')));
      case 'motor': return lerp(1204, 920, sm(seg(t, T.mkeo, T.ton + 0.7)));
      case 'counter': return 920;
      case 'balance': return lerp(920, 620, sm(seg(t, T.bNen - 0.2, T.chenh + 0.8)));
      case 'onerope': { const d = t - T.roi; return d < 0 ? 620 : Math.min(1300, 620 + 520 * d * d); }
      case 'ropes': case 'whatif': return 620;
      case 'strong': return 620 + 3 * Math.exp(-Math.max(0, t - T.sDut) * 6) * (t > T.sDut ? 1 : 0);
      case 'fall': { const u = seg(t, T.fKeo - 0.3, SE('fall') - 0.05); return 620 + FALL_D * u * u; }   // ends mid-shaft (F ≈ 1050), never near the pit
      case 'need': return 620 + NEED_D * needX(t);                                                      // a normal run that speeds up, in step with the gauge
      case 'loop': return lerp(620 + NEED_D, 620, sm(seg(t, SS('loop') + 0.2, SE('loop') - 0.1)));
      case 'wheel': return lerp(620, 1100, seg(t, SS('wheel'), SE('wheel')));            // runs down at ≈ 1 m/s, out of the close-up view
      case 'fly': case 'cut': case 'grab': return 1100;
      case 'tug': return lerp(700, 800, seg(t, SS('tug'), SE('tug')));
      case 'rails': return lerp(800, 640, sm(seg(t, SS('rails') + 0.4, SE('rails') - 0.2)));
      case 'wedges': { const u = seg(t, SS('wedges'), T.wKep + 0.35); return 640 + 46 * (1 - (1 - u) * (1 - u)); }
      case 'gentle': return 686;
      case 'stop': { const u = seg(t, T.sTruot - 0.3, T.sDung); return 640 + 56 * (1 - (1 - u) * (1 - u)); }
      case 'buffer': { const a = BUF_TOP - UNDER; return t < T.lo2 ? lerp(1120, a, Math.pow(seg(t, SS('buffer') + 0.3, T.lo2), 1.3)) : a + 26 * (1 - Math.pow(1 - seg(t, T.lo2, T.doo + 0.6), 2)); }
      case 'door': return lerp(920, 860, sm(seg(t, T.khoa2 + 0.35, SE('door') + 1.5)));
      case 'stuck': return 860;
      case 'together': return 920 + 14 * sm(seg(t, T.tDut + 0.05, T.tDut + 0.4));
      case 'reveal': return 920 - 70 * seg(t, T.reveal + 0.6, DUR);
      default: return 920;
    }
  }
  // car opacity (fades in at the start; the snapped car in "onerope" fades out mid-shaft)
  function carA(t) {
    const id = sid(t);
    if (id === 'pulley') return lerp(0.45, 1, sm(seg(t, T.buong - 0.3, T.buong + 0.3)));
    if (id === 'onerope') return 1 - sm(seg(t, T.roi + 0.75, T.roi + 1.05));
    if (id === 'ropes') return sm(seg(t, SS('ropes'), SS('ropes') + 0.5));
    return 1;
  }
  // continuity: blend from the previous scene's end position over the first 0,6 s (unless the car was invisible)
  const NOBLEND = { ropes: 1, need: 1, tug: 1, buffer: 1, together: 1 };
  function carF(t) {
    const sc = scene(t), id = LINES[sc - 1][0], f = carRaw(id, t);
    if (sc > 1 && !NOBLEND[id] && t < S[sc - 1] + 0.6) { const pid = LINES[sc - 2][0], q = carRaw(pid, S[sc - 1] - 1e-3); return lerp(q, f, sm(seg(t, S[sc - 1], S[sc - 1] + 0.6))); }
    return f;
  }
  const carV = (t) => (carF(t + 0.01) - carF(t - 0.01)) / 0.02;   // px/s, + = down

  // ---------------- governor ----------------
  // gv: speed the governor "sees" in the close-up scenes (m/s; the reference lift runs ≈ 1,75 m/s)
  const V_N = 1.75, V_SW = 1.95, V_TRIP = 2.01;
  function gv(t) {
    const id = sid(t);
    if (id === 'wheel') return lerp(0.6, 1.0, sm(seg(t, SS('wheel'), T.wQuay + 0.4)));
    if (id === 'fly') return lerp(1.0, 1.82, sm(seg(t, T.fQuay - 0.2, T.xa + 0.3)));
    if (id === 'cut') return lerp(1.82, 1.965, sm(seg(t, T.quaMuc - 0.6, T.cham)));
    if (id === 'grab') return lerp(1.965, 2.06, sm(seg(t, T.lao - 0.2, T.muoiLam + 0.6))) + 0.04 * seg(t, T.kep, SE('grab'));
    return Math.abs(carV(t)) / 80;
  }
  const CLOSE = { wheel: 1, fly: 1, cut: 1, grab: 1 };
  // the clamp on the governor rope: closed from the click in "grab" through the stop; again after the snap in "together"
  function clampU(t) {
    const id = sid(t);
    if (id === 'grab') return Math.pow(seg(t, T.kep - 0.1, T.kep + 0.02), 2);
    if (id === 'tug' || id === 'wedges' || id === 'stop') return 1;
    if (id === 'together') return seg(t, T.tDut + 0.02, T.tDut + 0.1);
    return 0;
  }
  // rope speed (px/s): moves with the car unless clamped; in the close-ups it follows gv
  function govV(t) {
    if (clampU(t) > 0.5) return 0;
    const id = sid(t);
    if (CLOSE[id]) return 80 * gv(t);
    if (id === 'loop' || id === 'rails' || id === 'door' || id === 'buffer' || id === 'reveal' || id === 'together') return carV(t);
    return 0;
  }
  // flyweights: 0 = resting on the stops, 1 = fully out (≈ 115 %). Switch contact at V_SW, clamp trip at V_TRIP.
  const flyOf = (v) => clamp(Math.pow(v / 2.06, 2));
  function flyE(t) { if (clampU(t) > 0.5) return flyOf(V_TRIP); return flyOf(CLOSE[sid(t)] ? gv(t) : Math.abs(govV(t)) / 80); }
  // electric safety circuit opened by the switch (motor power off): from the touch in "cut" through "tug"
  function powerOff(t) {
    const id = sid(t);
    if (id === 'cut') return seg(t, T.ngat - 0.1, T.ngat + 0.1);
    if (id === 'grab' || id === 'tug') return 1;
    return 0;
  }
  // safety-gear lever (0 rest … 1 yanked) and wedges (0 down … 1 gripping the rail)
  function leverU(t) {
    const id = sid(t);
    if (id === 'tug') return sm(seg(t, T.giat - 0.15, T.giat + 0.35));
    if (id === 'wedges') return sm(seg(t, T.wKeo - 0.2, T.wKeo + 0.4));
    if (id === 'stop') return 1;
    if (id === 'together') return sm(seg(t, T.tDut + 0.05, T.tDut + 0.25));
    return 0;
  }
  function wedgeU(t) {
    const id = sid(t);
    if (id === 'wedges') return sm(seg(t, T.troi - 0.1, T.wKep + 0.05));
    if (id === 'stop') return lerp(0.75, 1, seg(t, T.sTruot - 0.3, T.sDung));
    if (id === 'together') return sm(seg(t, T.tDut + 0.15, T.tDut + 0.4));
    return 0;
  }
  // speed bar (m/s) shown in some scenes
  function speedBar(t) {
    const id = sid(t);
    if (id === 'fall') return 3.4 * seg(t, T.fKeo - 0.3, SE('fall') - 0.05);
    if (id === 'need') return vNeed(t);
    if (CLOSE[id]) return gv(t);
    if (id === 'tug') return 2.1;
    if (id === 'stop') return 2.1 * (1 - seg(t, T.sTruot - 0.3, T.sDung));
    return 0;
  }

  // ---------------- integrate the governor rope position and the motor sheave angle ----------------
  const DT = 1 / 120, NSTEP = Math.ceil(DUR / DT) + 2;
  const GS = new Float64Array(NSTEP), SH = new Float64Array(NSTEP);
  {
    let gs = 0, sh = 0, prevF = carF(0);
    for (let k = 0; k < NSTEP; k++) {
      const t = k * DT, f = carF(t);
      gs += govV(t) * DT;
      const id = sid(t);
      if (id !== 'onerope' || t < T.dut) if (id !== 'fall' && id !== 'whatif') sh += (prevF - f) / 95 * (id === 'ropes' || id === 'tug' || CLOSE[id] ? 0 : 1);
      GS[k] = gs; SH[k] = sh; prevF = f;
    }
  }
  const tab = (A, t) => { const f = clamp(t / DT, 0, NSTEP - 1.001), i = Math.floor(f); return lerp(A[i], A[i + 1], f - i); };
  const govS = (t) => tab(GS, t), sheaveAng = (t) => tab(SH, t);

  // ---------------- sound events [time, kind, value] ----------------
  const EVENTS = [
    [T.buong, 'part', 0], [T.rong, 'part', 1], [T.keo + 0.1, 'creak', 0], [T.nang + 0.6, 'creak', 1], [T.nguoi, 'hero', 0],
    [T.dong, 'part', 2], [T.khoi, 'part', 3], [T.khoi + 0.9, 'thud', 0], [T.bap, 'idea', 0], [T.bNua, 'hero', 1],
    [T.mon, 'creak', 2], [T.mon + 0.25, 'creak', 3], [T.dut, 'snap', 0], [T.roi, 'whoosh', 1.1],
    [T.nhieu, 'part', 4], [T.bon, 'hero', 2], [T.muoi, 'hero', 3], [T.sDut, 'snap', 1], [T.giu, 'ok', 0],
    [T.tuot, 'slip', 0], [T.hong, 'buzz', 0], [T.fKeo - 0.3, 'whoosh', 6.4],
    [T.canh, 'part', 5], [T.nNhanh, 'warn', 0], [T.vong, 'part', 6], [T.banh, 'part', 7], [T.hai, 'part', 8],
    [T.giong, 'idea', 1], [T.cham, 'switch', 0], [T.ngat, 'powerdown', 0], [T.muoiLam, 'hero', 4], [T.kep, 'clack', 0],
    [T.giat, 'clank', 0], [T.ray, 'part', 9], [T.troi, 'part', 10], [T.wKep, 'screech', 0.7], [T.ma, 'idea', 2],
    [T.rup, 'crash', 0], [T.siet, 'screech', 1.0], [T.em, 'ok', 1], [T.sTruot, 'screech', 1.0], [T.ngan, 'hero', 5], [T.sDung, 'ok', 2],
    [T.lo2, 'oil', 0], [T.khoa, 'lock', 0], [T.chi, 'buzz', 1], [T.khoa2, 'lock', 1], [T.khoa2 + 0.3, 'ok', 3],
    [T.cay, 'x', 0], [T.chuong, 'ding', 0], [T.chuong + 0.45, 'ding', 1], [T.chuong + 0.9, 'ding', 2],
    [T.cap, 'part', 4], [T.tBanh, 'part', 7], [T.tNem, 'part', 10], [T.tDut, 'snap', 2], [T.tDut + 0.25, 'clack', 1], [T.khong, 'ok', 4],
    [T.reveal, 'reveal0', 0], [T.name, 'reveal', 0],
  ];
  // "every second" ticks while the car falls
  for (let k = 0; T.moi + k * 0.75 < SE('fall') - 0.3; k++) EVENTS.push([T.moi + k * 0.75, 'tick', k]);

  G.TM = { DUR, S, NS, LINES, T, scene, sid, wd, L0, L1, SS, SE, view, carF, carA, carV, gv, govV, govS, sheaveAng, flyE, flyOf, clampU, powerOff, leverU, wedgeU,
    speedBar, CLOSE, V_N, V_SW, V_TRIP, BUF_TOP, UNDER, EVENTS, clamp, seg, sm, lerp };
})(typeof window !== 'undefined' ? window : globalThis);
