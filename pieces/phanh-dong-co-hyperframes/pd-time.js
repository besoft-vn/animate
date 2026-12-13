// Shared clock for "Phanh động cơ xe tải" — picture + sound. Pure functions of t (s), no randomness.
// Narration is LOCKED (voice.json, voice/voice.wav, 78,93 s): 20 lines, one scene per line, every scene starts 0,15 s before
// its line's t0. Key words (wd()) trigger the visual events. The video runs to 81,5 s (≥ 4 s hold after the last word).
// Reference engine: Cummins X15 (137 × 169 mm, rod 261,5, CR 18,9, firing order 1-5-3-6-2-4), Jacobs Intebrake curve (research.md).
(function (G) {
  const LINES = [
    ['hook', 0.900, 4.959, [["xe",0.64],["tải",1.12],["bốn",1.32],["mươi",1.52],["tấn",1.72],["trên",1.96],["đỉnh",2.20],["đèo",2.46],["bảo",2.66],["lộc",2.78],["trước",3.32],["mặt",3.42],["là",3.66],["mười",3.86],["cây",4.14],["số",4.34],["dốc",4.52]]],
    ['gravity', 5.459, 8.236, [["xuống",5.42],["dốc",5.68],["trọng",5.98],["lực",6.28],["đẩy",6.52],["xe",6.78],["mạnh",6.94],["chừng",7.12],["ba",7.34],["trăm",7.57],["mã",7.79],["lực",8.02]]],
    ['drum', 8.736, 12.209, [["chỉ",8.60],["đạp",8.88],["phanh",9.06],["thì",9.24],["sức",9.64],["đẩy",9.84],["ấy",10.08],["dồn",10.28],["hết",10.68],["thành",10.88],["nhiệt",11.08],["trong",11.36],["tang",11.64],["trống",11.88]]],
    ['hot', 12.709, 15.669, [["vài",12.14],["phút",13.00],["sau",13.12],["tang",13.36],["trống",13.80],["nóng",14.06],["quá",14.38],["hai",14.56],["trăm",14.74],["sáu",14.92],["mươi",15.10],["độ",15.28]]],
    ['fade', 16.169, 19.136, [["trống",16.02],["nở",16.40],["ra",16.66],["má",17.32],["phanh",17.42],["trơn",17.62],["đi",17.88],["phanh",18.52],["yếu",18.62],["dần",18.88]]],
    ['hidden', 19.636, 22.398, [["vì",19.52],["thế",19.82],["xe",20.26],["tải",20.36],["còn",20.58],["một",20.82],["cái",21.02],["phanh",21.16],["giấu",21.44],["trong",21.78],["động",21.96],["cơ",22.08]]],
    ['cyl', 22.898, 26.155, [["nhìn",22.84],["vào",23.08],["một",23.28],["xi",23.46],["lanh",23.66],["dầu",24.28],["ngừng",24.40],["phun",24.58],["bánh",25.18],["xe",25.24],["kéo",25.48],["máy",25.71],["quay",25.94]]],
    ['compress', 26.655, 29.796, [["pít",26.66],["tông",26.88],["đi",27.04],["lên",27.24],["ép",27.46],["không",27.76],["khí",27.92],["nặng",28.58],["như",28.78],["bơm",29.00],["quả",29.28],["bóng",29.38],["căng",29.58]]],
    ['spring', 30.296, 34.660, [["bình",30.26],["thường",30.44],["khí",30.70],["nén",31.12],["bật",31.32],["pít",31.56],["tông",31.74],["xuống",31.92],["như",32.24],["lò",32.40],["xo",32.80],["trả",33.20],["lại",33.34],["gần",33.56],["hết",33.76],["sức",33.96],["đã",34.18],["nén",34.36]]],
    ['release', 35.160, 38.739, [["nhưng",35.10],["sát",35.38],["điểm",35.60],["chết",35.86],["trên",36.04],["một",36.62],["cò",36.74],["mổ",36.95],["phụ",37.16],["mở",37.36],["hé",37.70],["xu",37.96],["páp",38.22],["xả",38.48]]],
    ['pop', 39.239, 42.462, [["khí",39.24],["nén",39.40],["phụt",39.58],["ra",39.94],["kêu",40.12],["bành",40.46],["bạch",40.64],["pít",40.98],["tông",41.32],["đi",41.52],["xuống",41.74],["tay",42.00],["không",42.14]]],
    ['six', 42.962, 45.942, [["mỗi",42.94],["lần",43.14],["nén",43.34],["thành",43.58],["một",43.72],["lần",43.94],["hãm",44.10],["sáu",44.47],["xi",44.84],["lanh",45.02],["thay",45.32],["nhau",45.42],["hãm",45.64]]],
    ['peak', 46.442, 51.112, [["ở",46.44],["vòng",46.58],["quay",46.76],["cao",46.96],["máy",47.54],["hãm",47.64],["tới",47.88],["năm",48.10],["trăm",48.33],["bốn",48.56],["mươi",48.78],["mã",49.01],["lực",49.24],["hơn",49.46],["cả",49.88],["công",50.06],["suất",50.20],["của",50.42],["chính",50.60],["nó",50.76]]],
    ['exhaust', 51.612, 55.149, [["nhiều",51.52],["xe",51.82],["dùng",52.10],["cách",52.44],["đơn",52.62],["giản",52.86],["hơn",53.04],["van",53.30],["bướm",53.90],["đóng",54.40],["bớt",54.54],["ống",54.74],["xả",54.90]]],
    ['half', 55.649, 58.897, [["phanh",55.70],["khí",55.84],["xả",56.02],["này",56.22],["cũng",56.42],["ghìm",56.70],["máy",56.90],["lại",57.14],["nhưng",57.60],["chỉ",57.76],["khoẻ",58.00],["chừng",58.22],["một",58.44],["nửa",58.62]]],
    ['gear', 59.397, 62.808, [["tài",59.40],["xế",59.52],["về",59.78],["số",60.04],["thấp",60.30],["trước",60.50],["dốc",60.76],["rồi",61.38],["gạt",61.46],["công",61.70],["tắc",61.92],["phanh",62.10],["động",62.28],["cơ",62.50]]],
    ['rpm', 63.308, 66.188, [["số",63.32],["càng",63.52],["thấp",63.74],["máy",64.34],["quay",64.50],["càng",64.68],["nhanh",64.94],["hãm",65.26],["càng",65.70],["mạnh",65.92]]],
    ['foot', 66.688, 69.930, [["phanh",66.62],["chân",66.88],["chỉ",67.14],["dùng",67.46],["trước",67.68],["khúc",67.88],["cua",68.08],["nên",68.66],["tang",68.86],["trống",69.14],["vẫn",69.42],["mát",69.66]]],
    ['safe', 70.430, 72.990, [["mười",70.43],["cây",70.66],["số",70.84],["đèo",71.02],["xe",71.58],["xuống",71.72],["đều",72.00],["và",72.24],["an",72.50],["toàn",72.68]]],
    ['moral', 73.490, 76.929, [["xuống",73.48],["dốc",73.74],["dài",73.88],["hãy",74.18],["để",74.58],["động",74.74],["cơ",74.92],["hãm",75.10],["đừng",75.72],["bắt",75.84],["phanh",76.02],["gánh",76.24],["một",76.38],["mình",76.58]]],
  ];
  const DUR = 81.5;
  const NS = LINES.length;
  const S = LINES.map((l, i) => (i === 0 ? 0 : +(l[1] - 0.15).toFixed(3))); S.push(DUR);
  const IDX = {}; LINES.forEach((l, i) => (IDX[l[0]] = i));
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const lerp = (a, b, u) => a + (b - a) * u;
  const mod = (a, n) => ((a % n) + n) % n;
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };
  const sid = (t) => LINES[scene(t) - 1][0];
  const L0 = (id) => LINES[IDX[id]][1], L1 = (id) => LINES[IDX[id]][2], SS = (id) => S[IDX[id]], SE = (id) => S[IDX[id] + 1];
  function wd(id, w, k = 0) { const ws = LINES[IDX[id]][3]; let n = 0; for (const [x, t] of ws) if (x === w && n++ === k) return t; throw new Error('word ' + w + ' in ' + id); }
  // chapters (one picture each; titles change per line)
  const CHAP = { hook: 'truck', gravity: 'truck', drum: 'drum', hot: 'drum', fade: 'drum', hidden: 'truck', cyl: 'cyl', compress: 'cyl', spring: 'cyl', release: 'cyl', pop: 'cyl',
    six: 'six', peak: 'six', exhaust: 'exh', half: 'exh', gear: 'cab', rpm: 'cab', foot: 'drum', safe: 'truck', moral: 'truck' };
  const chap = (t) => CHAP[sid(t)];

  // monotone cubic (Fritsch–Carlson: |slope| ≤ 3 × the segment's mean slope) through keyframes [[t, v], …]
  function mono(K) {
    const n = K.length, d = [], m = [];
    for (let i = 0; i < n - 1; i++) d.push((K[i + 1][1] - K[i][1]) / (K[i + 1][0] - K[i][0]));
    m[0] = d[0]; m[n - 1] = d[n - 2];
    for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
    for (let i = 0; i < n - 1; i++) {
      if (d[i] === 0) { m[i] = 0; m[i + 1] = 0; continue; }
      const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b;
      if (s > 9) { const k = 3 / Math.sqrt(s); m[i] = k * a * d[i]; m[i + 1] = k * b * d[i]; }
    }
    return (t) => {
      if (t <= K[0][0]) return K[0][1] + m[0] * (t - K[0][0]);
      if (t >= K[n - 1][0]) return K[n - 1][1] + m[n - 1] * (t - K[n - 1][0]);
      let i = 0; while (t > K[i + 1][0]) i++;
      const h = K[i + 1][0] - K[i][0], u = (t - K[i][0]) / h, u2 = u * u, u3 = u2 * u;
      return (2 * u3 - 3 * u2 + 1) * K[i][1] + (u3 - 2 * u2 + u) * h * m[i] + (-2 * u3 + 3 * u2) * K[i + 1][1] + (u3 - u2) * h * m[i + 1];
    };
  }

  // ---------------- event times ----------------
  const T = {
    top: wd('hook', 'đỉnh'), tenkm: wd('hook', 'mười'),
    push: wd('gravity', 'đẩy'), hp300: wd('gravity', 'ba'),
    pedal: wd('drum', 'đạp'), heat: wd('drum', 'nhiệt'), drumW: wd('drum', 'tang'),
    minutes: wd('hot', 'vài'), t260: wd('hot', 'hai'),
    expand: wd('fade', 'nở'), glaze: wd('fade', 'trơn'), weak: wd('fade', 'yếu'),
    hiddenEng: wd('hidden', 'giấu'),
    noFuel: wd('cyl', 'dầu'), wheels: wd('cyl', 'bánh'),
    up: wd('compress', 'đi'), heavy: wd('compress', 'nặng'),
    normal: wd('spring', 'bình'), down: wd('spring', 'xuống'), back: wd('spring', 'trả'),
    tdc: wd('release', 'điểm'), rocker: wd('release', 'cò'), open: wd('release', 'mở'), valve: wd('release', 'xu'),
    blast: wd('pop', 'phụt'), bang: wd('pop', 'bành'), empty: wd('pop', 'tay'),
    six: wd('six', 'sáu'),
    peakHi: wd('peak', 'cao'), hp540: wd('peak', 'năm'), more: wd('peak', 'hơn'),
    butterfly: wd('exhaust', 'van'), shut: wd('exhaust', 'đóng'),
    hold: wd('half', 'ghìm'), halfW: wd('half', 'một'),
    low: wd('gear', 'về'), lowIn: wd('gear', 'thấp'), sw: wd('gear', 'gạt'),
    rpmUp: wd('rpm', 'máy'), strong: wd('rpm', 'hãm'),
    tap: wd('foot', 'trước'), cool: wd('foot', 'vẫn'),
    safe: wd('safe', 'xuống'), moral: L0('moral'),
  };

  // ---------------- truck on the pass (world mm, x forward/right, y up). Crest at x = 0, then a smooth bend to the drawn slope.
  // Drawn slope 8° (tan 0,14) — steeper than the real ≈ 6 % so that it reads on a phone (said in the subtitle).
  const TAN = Math.tan(8 * Math.PI / 180), LB = 9000;
  const road = (x) => { if (x <= 0) return 0; if (x <= LB) { const u = x / LB; return -TAN * LB * (u * u * u - u * u * u * u / 2); } return -TAN * (LB / 2 + (x - LB)); };
  // speed (m/s): creeping at the crest, rolling down from "Xuống dốc", ≈ 40 km/h (11 m/s) from the drum scene on
  const vT = (t) => 3.0 + 6.0 * sm(seg(t, SS('gravity'), SE('gravity') + 0.2)) + 2.0 * sm(seg(t, SS('hidden'), SS('hidden') + 2));
  const DTT = 1 / 120, NTT = Math.ceil(DUR / DTT) + 2, XT = new Float64Array(NTT);
  { let x = 0; for (let i = 0; i < NTT; i++) { XT[i] = x; x += vT(i * DTT) * 1000 * DTT; } }
  const xOff = -XT[Math.round(L0('gravity') / DTT)];   // front axle crosses the crest when "Xuống dốc" starts
  const truckX = (t) => { const f = clamp(t / DTT, 0, NTT - 1.001), i = Math.floor(f); return lerp(XT[i], XT[i + 1], f - i) + xOff; };

  // ---------------- drum temperature (°C, time-lapse "tua nhanh") ----------------
  const drumTemp = (t) => {
    if (chap(t) === 'drum' && t < SS('hidden')) return 60 + 150 * sm(seg(t, T.pedal, SS('hot') + 0.3)) + 60 * seg(t, SS('hot') + 0.3, T.t260 + 0.6) ** 0.8 + 30 * sm(seg(t, T.t260 + 0.6, SE('fade')));
    return 70 + 18 * Math.sin(Math.PI * seg(t, T.tap, T.tap + 2.4));          // foot scene: short tap, stays cool
  };
  const pressDrum = (t) => (t < SS('hidden') ? sm(seg(t, T.pedal, T.pedal + 0.35)) : Math.min(sm(seg(t, T.tap, T.tap + 0.25)), 1 - sm(seg(t, T.tap + 0.9, T.tap + 1.15))));

  // ---------------- one cylinder (chapter 'cyl'): crank angle θ (deg). θ = 0 and 720: compression TDC of cycle 1 and 2.
  // phase φ = θ mod 720: 0–180 expansion · 180–360 exhaust · 360–540 intake · 540–720 compression.  Slowed ≈ ×100 … ×1000.
  // cycle 1 (cyl → spring): intake, compression, then the "spring" expansion stops at ≈125° (exhaust still shut).
  // cycle 2 (release → pop): a clean scene change, the crank restarts just after BDC with both valves shut (θ 572, IVC).
  const TH1 = mono([
    [SS('cyl'), -330], [T.wheels, -250], [SE('cyl'), -182],
    [T.up, -165], [T.heavy, -55], [SE('compress') - 0.3, -2], [T.normal, 0.5],
    [T.down, 40], [T.back, 85], [SE('spring'), 125]]);
  const TH2 = mono([
    [SS('release'), 572], [T.tdc + 0.35, 610], [T.open, 699], [T.open + 0.34, 702.5], [T.valve + 0.52, 708], [T.blast - 0.34, 714],
    [T.blast + 0.36, 721], [T.empty - 1.0, 745], [T.empty + 0.16, 850], [SE('pop'), 900],
  ]);
  const theta1 = (t) => (t < SS('release') ? TH1(t) : TH2(t));
  const CR = 84.5, ROD = 261.5, STROKE = 169, CLR = 9, BORE = 137, GAM = 1.35, RC = 18.9;
  const pistonS = (deg) => { const a = deg * Math.PI / 180, s = Math.sin(a); return CR * (1 - Math.cos(a)) + ROD - Math.sqrt(ROD * ROD - CR * CR * s * s); };
  const VC = STROKE / (RC - 1);                                     // clearance volume as a height (mm of bore)
  const vol = (deg) => VC + pistonS(deg);                            // gas volume (mm of bore)
  const V0 = VC + STROKE;
  const pAd = (deg) => Math.pow(V0 / vol(deg), GAM);                 // adiabatic from BDC, p_BDC = 1
  const eComp = (deg) => (Math.pow(V0 / vol(deg), GAM - 1) - 1) / (Math.pow(V0 / VC, GAM - 1) - 1);   // compression work so far, 0…1
  const PMAX = Math.pow(RC, GAM);
  // valve lifts (mm, drawn ×1): exhaust 130–375, intake 345–570 (φ from compression TDC) [E, 6X]
  const liftE = (ph) => (ph > 130 && ph < 375 ? 14 * Math.pow(Math.sin(Math.PI * (ph - 130) / 245), 2) : 0);
  const liftI = (ph) => (ph > 345 && ph < 570 ? 14 * Math.pow(Math.sin(Math.PI * (ph - 345) / 225), 2) : 0);
  // brake event (cycle 2 only, cò mổ phụ): exhaust valve cracked open from 18° before TDC; drawn 7 mm (real ≈ 2–3 mm [E])
  const brakeLift1 = (th) => (th > 600 ? sm(seg(th, 702, 712)) * (1 - sm(seg(th, 770, 805))) : 0);
  const BLMAX = 7;
  // mass left in the cylinder (1 → 0,12) while the brake valve is open, cycle 2
  const mass1 = (th) => (th > 600 ? 1 - 0.88 * sm(seg(th, 707, 722)) : 1);
  const press1 = (th) => {
    const ph = mod(th, 720), c2 = th > 600;
    let p = 1;
    if (ph >= 540 || ph <= 180) p = pAd(ph);                          // compression / expansion (closed cylinder)
    if (ph > 180 && ph < 540) p = 1;
    if (c2) p = Math.max(1, p * Math.pow(mass1(th), GAM));            // after the release almost nothing is left to push
    return p;
  };
  // braking work meter (0…1): cycle 1 goes up and comes back (spring); cycle 2 stays up after the release
  const meter1 = (th) => {
    if (th < -180) return 0;
    if (th <= 0) return eComp(th);
    if (th <= 180) return eComp(th) + 0.07 * (th / 180);               // "gần hết": a little is lost
    if (th < 540) return 0.07 * (1 - sm(seg(th, 230, 330)));
    const ph = th - 720;
    if (th <= 707) return eComp(ph);
    return eComp(707 - 720);                                           // released: the work is not given back
  };

  // ---------------- six cylinders: crank θ6 (deg), slowed → real 1.900 v/ph (11.400 °/s) ----------------
  const FIRE = [0, 480, 240, 600, 120, 360], ORDER = [1, 5, 3, 6, 2, 4];
  const R6 = 1900 * 6;
  const rate6 = (t) => { const u = sm(seg(t, T.six - 0.2, SS('peak') + 0.6)); return 240 * Math.pow(R6 / 240, u); };
  const T6 = SS('six'), DT6 = 1 / 2400, N6 = Math.ceil((SS('exhaust') - T6) / DT6) + 4, TH6 = new Float64Array(N6);
  { let th = -60; for (let i = 0; i < N6; i++) { TH6[i] = th; th += rate6(T6 + i * DT6) * DT6; } }
  const theta6 = (t) => { const f = clamp((t - T6) / DT6, 0, N6 - 1.001), i = Math.floor(f); return lerp(TH6[i], TH6[i + 1], f - i); };
  const slow6 = (t) => R6 / rate6(t);
  // release (pop) times: cylinder c at θ6 = FIRE[c−1] + 720 n
  const POPS6 = [];
  for (let i = 1; i < N6; i++) for (let c = 1; c <= 6; c++) { const a = Math.floor((TH6[i - 1] - FIRE[c - 1]) / 720), b = Math.floor((TH6[i] - FIRE[c - 1]) / 720); if (b > a) POPS6.push([T6 + i * DT6, c]); }

  // ---------------- exhaust brake: butterfly angle (0 open … 1 closed) ----------------
  const flap = (t) => sm(seg(t, T.shut - 0.4, T.shut + 0.3));
  // ---------------- cab: lever (0 high gear … 1 low gear), switch, rpm ----------------
  const lever = (t) => sm(seg(t, T.low + 0.1, T.lowIn + 0.25));
  const switchOn = (t) => sm(seg(t, T.sw + 0.15, T.sw + 0.3));
  const rpm = (t) => 1100 + 800 * sm(seg(t, T.rpmUp - 0.2, T.strong + 0.4));
  const JAKE = [[1100, 122], [1300, 283], [1500, 403], [1700, 490], [1900, 540], [2100, 591]];   // braking hp vs rpm [V Jacobs]
  const jakeHp = (r) => { for (let i = 0; i < JAKE.length - 1; i++) if (r <= JAKE[i + 1][0]) return lerp(JAKE[i][1], JAKE[i + 1][1], clamp((r - JAKE[i][0]) / 200)); return 591; };

  // ---------------- sound events [time, kind, value] ----------------
  const EVENTS = [];
  EVENTS.push([T.hp300, 'hero', 0], [T.t260, 'hero', 1], [T.hp540, 'hero', 2], [T.halfW, 'hero', 3], [T.strong, 'hero', 4], [T.safe, 'hero', 5]);
  EVENTS.push([T.pedal, 'squeal', 0], [T.expand, 'creak', 0], [T.hiddenEng, 'reveal', 0], [T.noFuel, 'tick', 0]);
  EVENTS.push([T.rocker, 'tick', 1], [T.butterfly, 'tick', 1], [T.shut - 0.4, 'hiss', 0], [T.lowIn, 'clunk', 0], [T.sw + 0.2, 'click', 0], [T.tap + 1.0, 'hiss', 1], [T.moral, 'end', 0]);
  // single-cylinder pop: when most of the gas leaves (slow motion), + the 'bành' word
  EVENTS.push([T.blast - 0.05, 'pop', 1.0]);
  for (const [t, c] of POPS6) EVENTS.push([t, 'pop6', c]);
  // chapter cuts
  const CUTS = []; for (let i = 1; i < NS; i++) if (CHAP[LINES[i][0]] !== CHAP[LINES[i - 1][0]] || LINES[i][0] === 'release') CUTS.push(S[i]);

  G.PD = { DUR, S, NS, LINES, T, IDX, scene, sid, chap, CHAP, wd, L0, L1, SS, SE, clamp, seg, sm, lerp, mod, mono,
    TAN, road, truckX, vT, drumTemp, pressDrum,
    theta1, pistonS, CR, ROD, STROKE, CLR, BORE, PMAX, liftE, liftI, brakeLift1, BLMAX, mass1, press1, meter1, eComp, pAd,
    FIRE, ORDER, theta6, rate6, slow6, R6, POPS6, flap, lever, switchOn, rpm, jakeHp, EVENTS, CUTS };
})(typeof window !== 'undefined' ? window : globalThis);
