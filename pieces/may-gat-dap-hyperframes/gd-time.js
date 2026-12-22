// Shared clock for "Máy gặt đập liên hợp" (picture + overlay + sound). Pure functions of t (s), no randomness.
// Needs gd-lines.js (voice timing) loaded first. World (Three.js, metres): Y up, ground y = 0; the machine drives towards −Z.
// Paddy field x < 3,3; dike (bờ) x 3,3–5,4; canal x > 5,4. Full sacks are dropped on the stubble right of the machine. Harvest lanes run along z, 2 m apart:
//   lane k centre x = 1,94 − 2k (lane 0 hugs the dike). "n lanes done" = everything right of 2,94 − 2n is stubble + straw rows.
// Machine local frame: forward −z, right +x; origin on the ground between the tracks (research §1: 4,8 × 2,25 × 2,8 m).
(function (G) {
  const LN = {}; for (const [id, t0, t1, w] of G.GDL) LN[id] = { t0, t1, w };
  const W = (id, word, k = 0) => { let n = 0; for (const [ww, tt] of LN[id].w) if (ww === word && n++ === k) return tt; throw new Error('word ' + id + '/' + word); };
  const VOICE_END = LN.reveal.t1, DUR = 189;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const lerp = (a, b, u) => a + (b - a) * u;
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const V3 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];

  // ---------------- scenes (cut just before each voice line) ----------------
  // scene cuts: 0,16 s before each voice line (hook1 is split: machine charge → hand-cutting farm at 2,45 s); end card after the last line
  const L0 = (id) => LN[id].t0 - 0.16;
  const SCN = [
    ['charge', 0], ['farm', 2.45], ['pour', L0('hook2')], ['try', L0('try')], ['hand', L0('hand')], ['blade', L0('blade')], ['scissor', L0('scissor')], ['fall', L0('fall')], ['reel', L0('reel')],
    ['pile', L0('pile')], ['auger', L0('auger')], ['flail', L0('flail')], ['drum', L0('drum')], ['knock', L0('knock')], ['axial', L0('axial')], ['mix', L0('mix')], ['sieve', L0('sieve')], ['fan', L0('fan')],
    ['return', L0('return')], ['lift', L0('lift')], ['unload', L0('unload')], ['sink', L0('sink')], ['track', L0('track')], ['engine', L0('engine')], ['belts', L0('belts')], ['safe', L0('safe')],
    ['real', L0('real')], ['reveal', L0('reveal')], ['card', LN.reveal.t1 + 0.33],
  ];
  const NS = SCN.length, S = SCN.map((s) => s[1]).concat([DUR]), IDS = SCN.map((s) => s[0]);
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i; return 0; };
  const sid = (t) => IDS[scene(t)];
  const st = (id) => S[IDS.indexOf(id)], en = (id) => S[IDS.indexOf(id) + 1];

  // ---------------- beats (from the word timings) ----------------
  const T = {
    hero1: W('hook1', 'bốn'), day1: W('hook1', 'ngày'), hero2: W('hook2', 'mười'), clean2: W('hook2', 'sạch'),
    kid: W('try', 'mình'), bundle: W('hand', 'bó'), vast: W('hand', 'mênh'),
    blade: W('blade', 'lưỡi'), bladeGo: W('blade', 'chạy'), push: W('blade', 'đẩy'), torn: W('blade', 'rách'),
    sec: W('scissor', 'lưỡi'), guard: W('scissor', 'ngón'), clamp: W('scissor', 'kẹp'), cut: W('scissor', 'đứt'),
    mess: W('fall', 'ngã'), out: W('fall', 'ngoài'),
    reel: W('reel', 'guồng'), faster: W('reel', 'nhanh'), push2: W('reel', 'đè'),
    m2: W('pile', 'hai'), aug: W('auger', 'ống'), center: W('auger', 'giữa'), feed: W('auger', 'băng'), belly: W('auger', 'bụng'),
    flail: W('flail', 'đập'), slow: W('flail', 'chậm'),
    drum: W('drum', 'trống'), spikes: W('drum', 'răng'), r560: W('drum', 'năm'), r9: W('drum', 'chín'),
    hit: W('knock', 'đánh'), grains: W('knock', 'hạt'), grate: W('knock', 'lưới'),
    along: W('axial', 'dọc'), many: W('axial', 'nhiều'), straw: W('axial', 'rơm'),
    mix: W('mix', 'lọt'), full: W('mix', 'chắc'), bits: W('mix', 'rơm'), empty: W('mix', 'lép'),
    sieve: W('sieve', 'sàng'), through: W('sieve', 'lọt'), crawl: W('sieve', 'bò'),
    fan: W('fan', 'quạt'), wind: W('fan', 'gió'), light: W('fan', 'nhẹ'), heavy: W('fan', 'nặng'),
    ret: W('return', 'ống'), back: W('return', 'ngược'),
    lift: W('lift', 'ống'), tank: W('lift', 'phễu'),
    two: W('unload', 'hai'), sackW: W('unload', 'bao'), man: W('unload', 'người'), fullB: W('unload', 'đầy'), flip: W('unload', 'gạt'), tie: W('unload', 'buộc'), drop: W('unload', 'thả'),
    heavyM: W('sink', 'nặng'), sinkW: W('sink', 'bánh'), sinkD: W('sink', 'lún'),
    tracks: W('track', 'xích'), wide: W('track', 'rộng'), long: W('track', 'dài'), even: W('track', 'trải'), light2: W('track', 'nhẹ'),
    eng: W('engine', 'động'), hp: W('engine', 'bảy'),
    belts: W('belts', 'dây'), bKnife: W('belts', 'dao'), bReel: W('belts', 'guồng'), bDrum: W('belts', 'trống'), bSieve: W('belts', 'sàng'), bFan: W('belts', 'quạt'), bAug: W('belts', 'ống'), pump: W('belts', 'bơm'), bTrack: W('belts', 'xích'),
    clog: W('safe', 'nghẹt'), off: W('safe', 'tắt'), key: W('safe', 'rút'), stop: W('safe', 'dừng'), reach: W('safe', 'thò'),
    real: W('real', 'chạy'), people2: W('real', 'hai'), p34: W('real', 'ba'),
    name: W('reveal', 'máy'), cardT: st('card'),
  };

  // ---------------- machine layout (local, metres) — research §1 dimensions, layout [E] ----------------
  const MC = {
    track: { x: 0.625, w: 0.5, circles: [[-1.02, 0.42, 0.265], [-0.8, 0.17, 0.105], [0.72, 0.17, 0.105], [0.98, 0.32, 0.245]],
      wheels: [[-1.02, 0.42, 0.24, 10], [0.98, 0.32, 0.22, 0], [-0.45, 0.17, 0.08, 0], [-0.1, 0.17, 0.08, 0], [0.25, 0.17, 0.08, 0], [0.6, 0.17, 0.08, 0], [0.0, 0.535, 0.055, 0]], lugN: 54, contact: [-0.8, 0.72] },
    body: { x0: -1.12, x1: 0.18, z0: -0.5, z1: 1.85, y0: 0.72, y1: 2.12 },
    // grain hopper (phễu ≈ 300 kg [V SK-70P]) behind the operator; bagging platform (sàn đóng bao) at the right rear; 2 outlets with sacks
    tank: { x0: 0.34, x1: 1.1, z0: -0.12, z1: 0.62, y0: 1.86, y1: 2.5 },
    bag: { floor: 0.84, x0: 0.26, x1: 1.24, z0: 0.62, z1: 1.9, sx: 0.98, sz: [0.86, 1.31], spY: 1.66, mouth: 1.6, R: 0.21, Rm: 0.16, box: { x0: 0.86, x1: 1.1, z0: 0.5, z1: 1.46, y0: 1.7, y1: 1.86 }, wk: [0.42, 1.08], land: 1.32 },
    eng: { x0: 0.28, x1: 1.12, z0: -1.3, z1: -0.25, y0: 0.7, y1: 1.3 },
    cab: { x0: 0.28, x1: 1.12, z0: -1.45, z1: -0.22, y0: 1.33, y1: 2.62, seat: [0.7, 1.62, -0.62] },
    feed: { x: -0.3, w: 0.66, h: 0.38, z0: -1.55, y0: 0.22, z1: -0.42, y1: 1.2 },
    head: { x0: -1.12, x1: 1.0, zk: -2.3, yk: 0.17, zb: -1.55, yb: 0.24, pitch: 0.0762 },
    reel: { x0: -1.05, x1: 0.93, y: 1.02, z: -2.18, r: 0.45, nBat: 5 },
    aug: { y: 0.47, z: -1.86, r0: 0.1, r1: 0.21, p: 0.42 },
    drum: { x: -0.47, y: 1.46, z0: -0.42, z1: 1.23, r: 0.31, rc: 0.2, rg: 0.345 },
    sieve: { x0: -0.89, x1: -0.05, z0: -0.18, z1: 1.2, y: 0.98 },
    fan: { x0: -0.89, x1: -0.05, y: 0.9, z: -0.4, r: 0.15, rh: 0.19 },
    lift: { x0: -0.89, x1: 0.235, y0: 0.8, y1: 2.48, z: 0.3, r: 0.055 },
    ret: { x0: -1.02, x1: -0.05, y0: 0.8, z0: 1.06, y1: 1.62, z1: -0.33, r: 0.045 },
    engine: { x: 0.68, y: 0.93, z: -0.78, L: 0.62 },
    hyd: { pump: [-1.32, 0.5, -1.18] },
    belt: { x: -1.24, J: { y: 0.82, z: -0.8 },
      pulleys: [{ id: 'J', z: -0.8, y: 0.82, r: 0.13 }, { id: 'D', z: -0.3, y: 1.62, r: 0.17 }, { id: 'F', z: -0.4, y: 0.9, r: 0.07, dx: 0.04 }, { id: 'S', z: 0.75, y: 1.08, r: 0.09 },
        { id: 'A', z: 0.3, y: 0.8, r: 0.07, dx: 0.04 }, { id: 'R', z: 1.06, y: 0.8, r: 0.07, dx: 0.04 }, { id: 'H', z: -0.62, y: 1.4, r: 0.1, dx: -0.04 },
        { id: 'RL', z: -2.18, y: 1.02, r: 0.12, dx: -0.04 }, { id: 'AG', z: -1.86, y: 0.47, r: 0.1, dx: -0.04 }, { id: 'K', z: -2.12, y: 0.27, r: 0.07, dx: -0.08 }],
      belts: [['J', 'H', 'knife'], ['H', 'AG', 'knife'], ['AG', 'K', 'knife'], ['H', 'RL', 'reel'], ['J', 'D', 'drum'], ['J', 'S', 'sieve'], ['J', 'F', 'fan'], ['J', 'A', 'aug'], ['A', 'R', 'aug']] },
  };
  const LANE = (k) => 1.94 - 2 * k;
  const WORLD = { dikeX0: 3.3, dikeX1: 5.4, dikeH: 0.45, canalW: 14, waterY: -0.42 };
  const POUR = { x: LANE(3), z0: -9.0, v: 0.55 }, UNLD = { x: LANE(3), z0: 4.0, v: 0.45 };
  const KID = [-8.7, -6.0], TUB = [-8.05, -6.75], FARM = [-21.5, -29.4];
  const BLADE = { x: -16.0, z0: -20.2, v: 0.33 };
  const BUILD = { x: LANE(7), z0: -8.0, v: 0.25, t0: st('scissor') };
  const IN = { x: LANE(4), z: -6.0 };
  const REAL = { x: LANE(3), z0: 16, v: 1.23 };

  // ---------------- machine pose ----------------
  // mode: 'none' | 'full' | 'ghost' (build-up: shell drawn as bóng mờ) | 'cut' (cutaway: shell ghost, internals lit)
  function mach(t) {
    const id = sid(t);
    if (id === 'charge') return { x: LANE(2), z: 6.5 - 1.23 * t, y: 0, mode: 'full' };
    if (id === 'pour') return { x: POUR.x, z: POUR.z0 - POUR.v * (t - st('pour')), y: 0, mode: 'full' };
    if (id === 'unload') return { x: UNLD.x, z: UNLD.z0 - UNLD.v * (t - st('unload')), y: 0, mode: 'full' };
    if (id === 'try') return { x: LANE(5), z: -1.5, y: 0, mode: 'ghost' };
    if (['scissor', 'fall', 'reel', 'pile', 'auger'].includes(id)) return { x: BUILD.x, z: BUILD.z0 - BUILD.v * (t - BUILD.t0), y: 0, mode: 'ghost' };
    if (['drum', 'knock', 'axial', 'mix', 'sieve', 'fan', 'return', 'lift'].includes(id)) return { x: IN.x, z: IN.z, y: 0, mode: 'cut' };
    if (id === 'sink') return { x: IN.x, z: IN.z, y: -0.5 * sm(seg(t, T.sinkW - 0.3, T.sinkD + 0.6)), mode: 'full', wheels: true };
    if (id === 'track') return { x: IN.x, z: IN.z - 0.3 * Math.max(0, t - st('track')), y: 0, mode: 'full' };
    if (['engine', 'belts', 'safe'].includes(id)) return { x: IN.x, z: IN.z - 0.3 * (st('engine') - st('track')), y: 0, mode: id === 'safe' ? 'full' : 'cut' };
    if (['real', 'reveal', 'card'].includes(id)) return { x: REAL.x, z: REAL.z0 - REAL.v * (t - st('real')), y: 0, mode: 'full' };
    return { x: 0, z: 0, y: 0, mode: 'none' };
  }
  const ML = (m, p) => [m.x + p[0], m.y + p[1], m.z + p[2]];
  const cutterZ = (m) => m.z + MC.head.zk;

  // ---------------- mechanism speeds: slowed ("chậm lại") vs real ("tốc độ thật"); phases integrated over t ----------------
  // real: drum 560 vòng/phút [V]; reel tip ≈ 1,5 × ground speed [V REEL]; knife ≈ 4,5 Hz, sieve ≈ 5 Hz, fan ≈ 15 vòng/s, augers [E]
  const REALS = new Set(['charge', 'pour', 'unload', 'real', 'reveal', 'card', 'sink', 'safe']);
  function realMix(t) {
    const id = sid(t);
    if (id === 'drum') return sm(seg(t, T.r560 - 0.4, T.r560 + 0.6)) * (1 - sm(seg(t, en('drum') - 0.7, en('drum') - 0.05)));
    if (id === 'track' || id === 'engine') return 0;
    return REALS.has(id) ? 1 : 0;
  }
  function run(t) { if (sid(t) === 'safe') return 1 - sm(seg(t, T.off, T.stop - 0.2)) * (t < st('real') ? 1 : 0); return 1; }
  const RATE = {      // [slow, real]
    knife: [1.0, 4.5], reel: [0.83, 4.1], auger: [0.45, 3.0], feed: [0.45, 2.2], drum: [0.5, 9.333], sieve: [1.2, 5.0], fan: [1.0, 15], lift: [1.0, 6.0], ret: [0.8, 5.0], engine: [1.5, 45], belt: [0.6, 12],
  };
  const KEYS = Object.keys(RATE), HZ = 120, NPH = Math.ceil(DUR * HZ) + 2, PH = {};
  for (const k of KEYS) PH[k] = new Float64Array(NPH);
  PH.track = new Float64Array(NPH);
  {
    let prev = mach(0);
    for (let i = 1; i < NPH; i++) {
      const t = (i - 0.5) / HZ, mx = realMix(t), r = run(t);
      for (const k of KEYS) PH[k][i] = PH[k][i - 1] + lerp(RATE[k][0], RATE[k][1], mx) * r / HZ;
      const m = mach(i / HZ); const d = Math.hypot(m.z - prev.z, m.x - prev.x); PH.track[i] = PH.track[i - 1] + (d < 0.5 ? d : 0); prev = m;
    }
  }
  function phase(k, t) { const f = clamp(t * HZ, 0, NPH - 1.001), i = Math.floor(f), u = f - i; return PH[k][i] + (PH[k][i + 1] - PH[k][i]) * u; }
  const rate = (k, t) => lerp(RATE[k][0], RATE[k][1], realMix(t)) * run(t);

  // ---------------- hopper fill + bagging station (2 outlets; a worker switches the flap, ties the full sack, drops it on the field) ----------------
  function hopFill(t) { const id = sid(t); if (id === 'lift') return lerp(0.06, 0.7, sm(seg(t, T.lift + 0.4, en('lift')))); return 0.55; }
  // per scene: f0 = fill of the active sack at the scene start, rate = fill per second, ev = switch events {sw, tie0, tie1, d0, d1, hook}
  const EV = (sw, tie0 = sw + 0.25, tie1 = sw + 1.15, d0 = sw + 1.35, d1 = sw + 2.15, hook = sw + 2.9) => ({ sw, tie0, tie1, d0, d1, hook });
  const BAGS = {
    charge: { f0: 0.55, rate: 0.06, ev: [] },
    pour: { f0: 0.78, rate: 0.14, ev: [EV(st('pour') + 1.1)] },
    unload: { f0: 0.3, rate: 0.7 / Math.max(1, T.fullB + 0.3 - st('unload')), ev: [EV(T.flip + 0.3, T.tie - 0.35, T.tie + 0.75, T.drop - 0.45, T.drop + 0.4, T.drop + 1.0)] },
    real: { f0: 0.35, rate: 0.12, ev: [EV(st('real') + 3.4)] },
    reveal: { f0: 0.2, rate: 0.1, ev: [] }, card: { f0: 0.75, rate: 0.1, ev: [] },
  };
  // slot k stands under outlet k; returns sack states + the falling / landed sacks (world)
  function bagSt(t) {
    const id = sid(t), s = BAGS[id] || { f0: 0.45, rate: 0, ev: [] }, t0 = st(id), B = MC.bag;
    if (id === 'safe' || id === 'sink' || id === 'track' || id === 'engine' || id === 'belts') s.rate = 0;
    const o = { act: 0, fill: [s.f0, 0], hook: [1, 1], tie: [0, 0], fall: null, landed: [], wk: { mode: 'lever', u: 0, slot: 0 }, flap: 0 };
    let tp = t0;
    for (const e of s.ev) {
      if (t < e.sw - 0.45) break;
      if (t < e.sw) { o.wk = { mode: 'lever', u: 1, slot: o.act }; break; }
      o.fill[o.act] = Math.min(1, o.fill[o.act] + s.rate * (e.sw - tp)); tp = e.sw;
      const full = o.act; o.act = 1 - o.act;
      o.wk = { mode: 'lever', u: 1 - seg(t, e.sw, e.sw + 0.3), slot: full };
      if (t >= e.tie0 - 0.4) { o.tie[full] = sm(seg(t, e.tie0, e.tie1)); o.wk = { mode: 'tie', u: seg(t, e.tie0 - 0.4, e.tie1), slot: full }; }
      if (t >= e.d0 - 0.35) o.wk = { mode: 'push', u: seg(t, e.d0 - 0.35, e.d1), slot: full };
      if (t >= e.d0) {
        o.hook[full] = 0;
        const m0 = mach(e.d0), m1 = mach(e.d1), p0 = [m0.x + B.sx, B.floor, m0.z + B.sz[full]], p1 = [m1.x + B.land, 0, m1.z + B.sz[full] + 0.05];
        if (t < e.d1) o.fall = { slot: full, u: seg(t, e.d0, e.d1), p0, p1 };
        else o.landed.push(p1);
      }
      if (t >= e.hook - 0.7) o.wk = { mode: 'hook', u: seg(t, e.hook - 0.7, e.hook), slot: full };
      if (t >= e.hook) { o.hook[full] = 1; o.fill[full] = 0; o.tie[full] = 0; o.wk = { mode: 'lever', u: 0, slot: o.act }; }
    }
    o.fill[o.act] = Math.min(1, o.fill[o.act] + s.rate * Math.max(0, t - tp));
    o.flap = o.act;
    { const e = s.ev[0]; if (e && t > e.sw - 0.3 && t < e.sw + 0.3) o.flap = lerp(1 - o.act, o.act, sm(seg(t, e.sw - 0.3, e.sw + 0.3))); }
    return o;
  }

  // ---------------- which parts are built / highlighted (build-up story) ----------------
  // order of the build: cutter → reel → auger+feeder → drum (+concave) → sieve → fan → returns → lift (+hopper) → unload → tracks → engine → belts
  const ORDER = ['cutter', 'pan', 'reel', 'auger', 'feeder', 'drum', 'concave', 'sieve', 'fan', 'returns', 'lift', 'tank', 'unload', 'tracks', 'engine', 'belts', 'hyd'];
  const BUILT_AT = { cutter: 'scissor', pan: 'scissor', reel: 'reel', auger: 'auger', feeder: 'auger', drum: 'drum', concave: 'drum', sieve: 'sieve', fan: 'fan', returns: 'return', lift: 'lift', tank: 'lift', unload: 'unload', tracks: 'track', engine: 'engine', belts: 'belts', hyd: 'belts' };
  function partsState(t) {
    const id = sid(t), i = scene(t), out = {};
    const full = ['charge', 'pour', 'unload', 'sink', 'track', 'safe', 'real', 'reveal', 'card'].includes(id);
    for (const p of ORDER) {
      const bi = IDS.indexOf(BUILT_AT[p]);
      let vis = full ? !['belts', 'hyd'].includes(p) || false : i >= bi, k = 1, hl = 0;
      if (['engine', 'belts', 'safe'].includes(id) || id === 'track') vis = true;
      if (['belts', 'hyd'].includes(p)) vis = id === 'belts';
      if (!full && vis) k = 0.42;
      if (id === 'try') vis = false;
      out[p] = { vis, k, hl };
    }
    const H = (p, a = 1) => { if (out[p]) { out[p].vis = true; out[p].k = 1; out[p].hl = a; } };
    const Hf = (p, t0) => H(p, sm(seg(t, t0 - 0.3, t0 + 0.5)) * 0.9 + 0.1);
    if (id === 'scissor') { H('cutter'); out.pan.vis = false; }
    if (id === 'fall') { H('cutter', 0.2); out.pan.k = 0.6; }
    if (id === 'reel') { Hf('reel', T.reel); out.cutter.k = 0.6; }
    if (id === 'pile') { out.pan.k = 0.9; out.reel.k = 0.5; out.cutter.k = 0.55; }
    if (id === 'auger') { Hf('auger', T.aug); if (t >= T.feed - 0.3) { Hf('feeder', T.feed); out.auger.hl = 0.25; } else out.feeder.vis = false; }
    if (id === 'drum' || id === 'knock') { H('drum', id === 'drum' ? 1 : 0.5); H('concave', id === 'knock' ? sm(seg(t, T.grate - 0.3, T.grate + 0.4)) : 0.15); }
    if (id === 'axial') { H('drum', 0.6); out.concave.k = 0.6; }
    if (id === 'mix') { out.drum.k = 0.55; out.concave.k = 0.7; }
    if (id === 'sieve') { Hf('sieve', T.sieve); out.concave.k = 0.5; }
    if (id === 'fan') { Hf('fan', T.fan); out.sieve.k = 0.8; }
    if (id === 'return') { Hf('returns', T.ret); out.sieve.k = 0.6; }
    if (id === 'lift') { Hf('lift', T.lift); Hf('tank', T.tank); }
    if (id === 'unload') Hf('unload', T.two);
    if (id === 'track') Hf('tracks', T.tracks);
    if (id === 'engine') { Hf('engine', T.eng); for (const p of ORDER) if (p !== 'engine' && out[p].vis) out[p].k = 0.42; }
    if (id === 'belts') { for (const p of ORDER) if (out[p].vis) out[p].k = 0.42; H('engine', 0.35); H('belts', 0); Hf('hyd', T.pump); }
    return out;
  }

  // ---------------- field state ----------------
  // cut(x, z): stubble; lanes: windrows (straw rows) behind the machine; patches cut by hand
  function field(t) {
    const id = sid(t), m = mach(t);
    let n = 3, lane = null, patches = [], clear = 0, hero = null, blade = null;
    if (id === 'charge') { n = 2; lane = { x: m.x, cz: cutterZ(m), rz: m.z + MC.body.z1 }; }
    if (id === 'farm') { n = 2; patches = [[-24.5, -18.5, -29.15, -20]]; }
    if (id === 'pour' || id === 'unload') { n = 3; lane = { x: m.x, cz: cutterZ(m), rz: m.z + MC.body.z1 }; }
    if (['try', 'hand', 'flail'].includes(id)) { n = 4; lane = { x: LANE(5), cz: -1.5 + MC.head.zk, rz: -1.5 + MC.body.z1 }; patches = [[KID[0] - 0.6, KID[0] + 0.7, KID[1] - 0.05 + (id === 'hand' ? -0.25 * Math.floor(clamp((t - T.bundle + 0.6) / 1.7, 0, 3)) : id === 'flail' ? -0.75 : 0), KID[1] + 1.3], [TUB[0] - 1.0, TUB[0] + 1.0, TUB[1] - 1.0, TUB[1] + 1.7]]; }
    if (id === 'blade') { n = 4; blade = { x0: BLADE.x - 1.0, x1: BLADE.x + 1.0, z0: -23.6, z1: BLADE.z0 + 0.1 }; }
    if (['scissor', 'fall', 'reel', 'pile', 'auger'].includes(id)) { n = 7; lane = { x: m.x, cz: cutterZ(m), rz: m.z + MC.body.z1 }; hero = { x0: m.x + MC.head.x0 + 0.02, x1: m.x + MC.head.x1 - 0.02, z0: -19.9, z1: BUILD.z0 + MC.head.zk + 0.02 }; }
    if (['drum', 'knock', 'axial', 'mix', 'sieve', 'fan', 'return', 'lift', 'sink', 'track', 'engine', 'belts', 'safe'].includes(id)) { n = 4; lane = { x: m.x, cz: cutterZ(m), rz: m.z + MC.body.z1 }; }
    if (id === 'safe') patches = [[m.x - 1.8, m.x + 1.3, cutterZ(m) - 1.9, cutterZ(m)]];
    if (['real', 'reveal', 'card'].includes(id)) { n = 3; lane = { x: m.x, cz: cutterZ(m), rz: m.z + MC.body.z1 }; }
    const C = CLEAR[id] || 0;
    return { n, xh: 2.94 - 2 * n, lane, patches, hero, blade, clear: C };
  }
  const CLEAR = { drum: 2.6, knock: 2.6, axial: 2.6, mix: 2.6, sieve: 2.6, fan: 2.6, return: 2.6, lift: 2.6, sink: 2.4, track: 2.4, engine: 2.4, belts: 4.4, charge: 1.6, scissor: 0, fall: 1.6, reel: 4.6, hand: 1.5, try: 1.4, blade: 1.7, flail: 1.5, safe: 2.0, farm: 2.2, pour: 0, unload: 0 };
  function isCut(F, x, z) {
    if (x > F.xh && x < WORLD.dikeX0) return true;
    if (F.lane && x > F.lane.x + MC.head.x0 && x < F.lane.x + MC.head.x1 && z > F.lane.cz) return true;
    for (const p of F.patches) if (x > p[0] && x < p[1] && z > p[2] && z < p[3]) return true;
    return false;
  }

  // ---------------- cameras {pos, tgt, up, fov, vp} ----------------
  const FULL = [0, 0, 1080, 1920];
  const C = (pos, tgt, fov = 45, up = [0, 1, 0]) => ({ pos, tgt, up, fov, vp: FULL });
  function cams(t) {
    const id = sid(t), u = seg(t, st(id), en(id)), m = mach(t), L = (p) => ML(m, p), us = sm(u);
    switch (id) {
      case 'charge': return C([-4.3 + 0.12 * t, 1.65 - 0.06 * t, -2.0 - 0.3 * t], [m.x + 0.05, 1.05, m.z - 0.6], 50);
      case 'farm': return C([FARM[0] + 4.3 + 0.25 * u, 1.75, FARM[1] - 2.6 + 0.1 * u], [FARM[0] - 0.9, 1.0, FARM[1] + 0.1], 42);
      case 'pour': return C(L([-1.5 + 0.4 * us, 3.7 - 0.15 * us, 5.9 - 0.5 * us]), L([0.95, 1.5, 0.75]), 46);
      case 'try': return C([KID[0] - 2.2 - 0.2 * u, 2.3, KID[1] - 3.4 - 0.25 * u], [KID[0] + 0.6, 0.55, KID[1] + 1.8], 50);
      case 'hand': return C([KID[0] - 1.25 - 0.15 * u, 1.85, KID[1] - 1.55 - 0.15 * u], [KID[0] + 0.05, 0.5, KID[1] + 0.3], 46);
      case 'blade': { const bz = bladeZ(t); return C([BLADE.x - 1.5, 1.75, bz - 2.0], [BLADE.x - 0.5, 0.2, bz + 0.1], 46); }
      case 'scissor': { const cz = cutterZ(m); return C([m.x - 0.3 + 0.03 * u, 0.42, cz + 0.34], [m.x - 0.3, 0.1, cz - 0.1], 44); }
      case 'fall': { const cz = cutterZ(m); return C([m.x - 0.35 - 0.1 * u, 2.25, cz + 1.5], [m.x - 0.4, 0.3, cz - 0.55], 46); }
      case 'reel': { const cz = cutterZ(m); return C([m.x - 5.4 - 0.1 * u, 0.88, cz + 0.32], [m.x - 0.3, 0.8, cz + 0.32], 40); }
      case 'pile': { const cz = cutterZ(m); return C([m.x - 0.06, 4.7 + 0.2 * u, cz + 0.52], [m.x - 0.06, 0.2, cz + 0.5], 46, [1, 0, 0]); }
      case 'auger': { const cz = cutterZ(m), k = sm(seg(t, T.feed - 0.6, T.feed + 1.4)); return C(V3([m.x - 1.75, 2.0, cz - 1.05], [m.x - 2.0, 2.05, cz + 0.05], k), V3([m.x - 0.25, 0.42, cz + 0.42], [m.x - 0.3, 0.75, cz + 1.25], k), 44); }
      case 'flail': return C([TUB[0] - 2.4 - 0.15 * u, 1.95, TUB[1] - 0.5 - 0.2 * u], [TUB[0] + 0.1, 0.45, TUB[1] + 0.45], 46);
      case 'drum': return C(L([-3.2 + 0.25 * u, 2.45, -1.5]), L([-0.55, 1.42, 0.5]), 44);
      case 'knock': return C(L([-2.1 + 0.12 * u, 1.75, -0.45]), L([-0.47, 1.38, 0.25]), 42);
      case 'axial': return C(L([-3.75 + 0.55 * us, 3.55 - 0.25 * us, -2.5 + 0.35 * us]), L([-0.47, 1.25, 0.45 + 0.1 * us]), 50);
      case 'mix': return C(L([-2.25 + 0.12 * u, 1.45, 0.55]), L([-0.47, 0.95, 0.5]), 42);
      case 'sieve': return C(L([-3.8 + 0.15 * u, 1.95, 0.55]), L([-0.47, 1.0, 0.62]), 48);
      case 'fan': return C(L([-3.6 + 0.15 * u, 1.85, 0.1]), L([-0.47, 1.15, 0.1]), 50);
      case 'return': return C(L([-3.8 + 0.15 * u, 2.3, 0.35]), L([-0.75, 1.25, 0.62]), 48);
      case 'lift': return C(L([-0.3 + 0.1 * u, 2.9, 4.5]), L([0.35, 1.75, 0.4]), 46);
      case 'unload': { // tie beat: rise and swing round to see the sack mouth over his shoulder; drop beat: tilt down to the field where the sack lands
        const tk = sm(seg(t, T.tie - 0.7, T.tie - 0.1)) * (1 - sm(seg(t, T.drop - 0.75, T.drop - 0.2))), dk = sm(seg(t, T.drop - 1.0, T.drop + 0.5));
        return C(L([-1.1 + 0.25 * us + 0.5 * tk + 2.9 * dk, 3.35 - 0.1 * us + 0.5 * tk + 0.35 * dk, 5.0 - 0.4 * us - 1.2 * tk - 1.3 * dk]), L([0.9 + 0.05 * tk + 0.6 * dk, 1.75 - 0.15 * tk - 0.85 * dk, 0.95 - 0.05 * tk + 0.05 * dk]), 44); }
      case 'sink': return C(L([7.4, 3.8 + 0.1 * u, -6.4 - 0.2 * u]), L([0.25, 0.8 + m.y * 0.5, -0.1]), 46);
      case 'track': return C(L([8.2, 0.95, -0.15 + 0.1 * u]), L([0.625, 0.6, -0.15]), 42);
      case 'engine': return C(L([2.75 - 0.15 * u, 1.75, -2.2]), L([0.62, 0.98, -0.75]), 44);
      case 'belts': return C(L([-5.6 + 0.2 * u, 2.5, -0.85 + 0.15 * u]), L([-1.24, 0.95, -0.62]), 46);
      case 'safe': return C(L([-3.75 - 0.1 * u, 2.0, -6.3]), L([-0.6, 1.0, -2.75]), 46);
      case 'real': { const k = sm(seg(u, 0.3, 1)), ph = lerp(0.546, 1.75, k), Rr = 12.5; return C(L([Rr * Math.sin(ph), lerp(6.5, 6.0, k), -Rr * Math.cos(ph)]), L([-0.2, 1.0, lerp(-0.6, -1.6, k)]), 44); }
      case 'reveal': return C(L([-6.0 - 0.6 * u, 7.1 + 0.9 * u, -10.0 - 0.7 * u]), L([-0.35, 1.1, -0.4]), 44);
      case 'card': return C(L([6.6 + 0.25 * u, 8.0 + 0.5 * u, -10.7 - 0.4 * u]), L([-0.4, 1.1, -0.4]), 44);
    }
    return C([0, 2, 5], [0, 1, 0]);
  }
  function bladeZ(t) { return BLADE.z0 - BLADE.v * clamp(t - T.bladeGo + 0.2, 0, 99); }

  // world → screen through a camera; returns [x, y, depth]
  function project(c, p) {
    const f = norm(sub(c.tgt, c.pos)), r = norm(cross(f, c.up)), u = cross(r, f), d = sub(p, c.pos);
    const xc = dot(d, r), yc = dot(d, u), zc = dot(d, f), k = (c.vp[3] / 2) / Math.tan(c.fov * Math.PI / 360);
    return [c.vp[0] + c.vp[2] / 2 + xc / zc * k, c.vp[1] + c.vp[3] / 2 - yc / zc * k, zc];
  }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(a) { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }

  G.GD = { DUR, VOICE_END, LN, W, SCN, S, NS, IDS, scene, sid, st, en, T, MC, LANE, WORLD, POUR, UNLD, KID, TUB, FARM, BLADE, BUILD, IN, REAL,
    clamp, lerp, seg, sm, V3, mach, ML, cutterZ, realMix, run, RATE, phase, rate, hopFill, bagSt, partsState, field, isCut, cams, bladeZ, project };
})(typeof window !== 'undefined' ? window : globalThis);
