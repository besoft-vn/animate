// Shared clock for "Phanh động cơ xe tải" — picture + sound. Pure functions of t (s), no randomness.
// Narration v2 is LOCKED (voice.json, voice/voice.wav, 96,31 s): 22 lines, one scene per line, every scene starts 0,15 s before
// its line's t0. Key words (wd()) trigger the visual events. The video runs to 98,5 s (≥ 4 s hold after the last word).
// Reference engine: Cummins X15 (137 × 169 mm, rod 261,5, CR 18,9, firing order 1-5-3-6-2-4), Jacobs Intebrake curve (research.md).
(function (G) {
  const LINES = [
    ['hook', 0.900, 3.758, [["xe",0.70],["tải",1.14],["bốn",1.36],["mươi",1.53],["tấn",1.70],["xuống",2.18],["con",2.34],["đèo",2.50],["dài",2.78],["mười",3.02],["cây",3.27],["số",3.51]]],
    ['drum', 4.258, 8.098, [["chỉ",4.18],["đạp",4.46],["phanh",4.58],["thì",4.82],["tang",5.04],["trống",5.23],["nóng",5.42],["quá",5.68],["hai",5.92],["trăm",6.11],["sáu",6.30],["mươi",6.49],["độ",6.68],["phanh",7.36],["yếu",7.48],["dần",7.72]]],
    ['hidden', 8.598, 12.810, [["nên",8.54],["xe",8.78],["tải",9.00],["có",9.24],["thêm",9.46],["một",9.61],["cái",9.76],["phanh",9.88],["nằm",10.14],["ngay",10.50],["trong",10.68],["động",10.84],["cơ",10.98],["nó",11.72],["hãm",11.94],["bằng",12.24],["cách",12.40],["nào",12.54]]],
    ['pump', 13.310, 16.784, [["hãy",13.30],["thử",13.44],["với",13.68],["một",13.94],["cái",14.10],["bơm",14.28],["xe",14.48],["đạp",14.62],["lấy",14.88],["ngón",15.38],["tay",15.52],["bịt",15.72],["kín",16.06],["đầu",16.32],["ống",16.48]]],
    ['press', 17.284, 20.334, [["ấn",17.28],["cán",17.44],["bơm",17.66],["xuống",17.84],["không",18.42],["khí",18.52],["bị",18.74],["ép",18.92],["chặt",19.04],["tay",19.54],["phải",19.60],["dùng",19.82],["sức",20.00]]],
    ['back', 20.834, 24.822, [["buông",20.78],["tay",21.02],["ra",21.18],["khí",21.76],["bị",21.90],["ép",22.08],["đẩy",22.48],["cán",22.58],["bơm",22.86],["bật",23.08],["ngược",23.26],["lên",23.40],["trả",23.96],["lại",24.08],["sức",24.22],["cho",24.40],["tay",24.56]]],
    ['even', 25.322, 28.007, [["ép",25.30],["rồi",25.56],["được",25.74],["trả",25.90],["lại",26.10],["nên",26.66],["tay",26.74],["gần",26.98],["như",27.24],["không",27.42],["mất",27.62],["sức",27.78]]],
    ['lift', 28.507, 31.947, [["giờ",28.51],["ép",28.70],["xuống",28.88],["tận",29.10],["đáy",29.26],["rồi",29.58],["mới",29.82],["nhấc",30.04],["ngón",30.22],["tay",30.36],["khí",31.08],["xì",31.24],["ra",31.52],["hết",31.72]]],
    ['lost', 32.447, 36.911, [["lần",32.38],["này",32.62],["cán",32.86],["bơm",33.22],["nằm",33.48],["im",33.68],["sức",33.88],["tay",34.50],["đã",34.70],["ép",34.90],["vào",35.16],["khí",35.28],["bay",35.60],["mất",36.02],["theo",36.20],["tiếng",36.40],["xì",36.62]]],
    ['cyl', 37.411, 41.518, [["động",37.36],["cơ",37.64],["xe",37.80],["tải",37.98],["cũng",38.22],["có",38.54],["những",38.84],["cái",39.08],["bơm",39.32],["như",39.56],["thế",39.68],["xi",39.90],["lanh",40.48],["và",40.80],["pít",41.02],["tông",41.22]]],
    ['drive', 42.018, 46.636, [["xuống",42.02],["dốc",42.23],["dầu",42.44],["ngừng",42.78],["phun",43.00],["bánh",43.60],["xe",43.72],["phải",43.96],["kéo",44.16],["máy",44.42],["quay",44.60],["đẩy",44.86],["pít",45.14],["tông",45.42],["đi",45.66],["lên",45.84],["ép",46.04],["khí",46.26]]],
    ['normal', 47.136, 52.296, [["bình",47.14],["thường",47.26],["khí",47.50],["nén",47.90],["lại",48.10],["đẩy",48.34],["pít",48.54],["tông",48.68],["xuống",48.84],["trả",49.44],["sức",49.56],["về",49.72],["cho",49.92],["bánh",50.04],["xe",50.18],["nên",50.80],["xe",50.98],["chẳng",51.24],["chậm",51.50],["đi",51.66],["bao",51.80],["nhiêu",51.94]]],
    ['open', 52.796, 56.447, [["phanh",52.78],["động",53.02],["cơ",53.18],["mở",53.52],["hé",53.86],["xu",54.05],["páp",54.25],["xả",54.44],["đúng",54.80],["lúc",55.06],["khí",55.26],["bị",55.64],["ép",55.80],["chặt",56.04],["nhất",56.20]]],
    ['pop', 56.947, 60.572, [["khí",56.95],["phụt",57.12],["ra",57.42],["ống",57.52],["xả",57.70],["kêu",57.98],["bành",58.36],["bạch",58.56],["không",59.08],["còn",59.20],["gì",59.40],["đẩy",59.60],["pít",59.81],["tông",60.02],["xuống",60.18]]],
    ['thrown', 61.072, 64.730, [["sức",61.00],["bánh",61.24],["xe",61.42],["bỏ",61.64],["ra",61.86],["để",62.10],["ép",62.48],["khí",62.74],["bị",63.00],["ném",63.26],["ra",63.52],["ngoài",63.68],["theo",63.96],["luồng",64.14],["khí",64.32]]],
    ['brake', 65.230, 68.310, [["bánh",65.18],["xe",65.38],["mất",65.64],["sức",65.84],["thì",66.04],["quay",66.32],["chậm",66.52],["lại",66.72],["đó",67.26],["chính",67.36],["là",67.60],["lực",67.80],["hãm",67.94]]],
    ['six', 68.810, 71.930, [["sáu",68.81],["xi",69.01],["lanh",69.22],["thay",69.42],["nhau",69.72],["làm",69.90],["thế",70.08],["mỗi",70.64],["giây",70.78],["chín",70.97],["mươi",71.16],["lăm",71.35],["lần",71.54]]],
    ['peak', 72.430, 76.110, [["máy",72.43],["hãm",72.64],["tới",72.96],["năm",73.20],["trăm",73.42],["bốn",73.65],["mươi",73.87],["mã",74.10],["lực",74.32],["mà",74.70],["tang",74.96],["trống",75.25],["vẫn",75.54],["mát",75.80]]],
    ['exhaust', 76.610, 80.147, [["nhiều",76.58],["xe",76.82],["dùng",77.10],["cách",77.44],["đơn",77.62],["giản",77.86],["hơn",78.02],["van",78.28],["bướm",78.90],["đóng",79.20],["bớt",79.46],["ống",79.72],["xả",79.88]]],
    ['straw', 80.647, 85.459, [["pít",80.65],["tông",80.78],["phải",80.98],["đẩy",81.24],["khí",81.44],["qua",81.68],["khe",81.88],["hẹp",82.08],["nặng",82.60],["như",82.78],["thổi",82.92],["qua",83.12],["ống",83.32],["hút",83.48],["nhỏ",83.64],["nên",84.12],["hãm",84.28],["được",84.60],["chừng",84.72],["một",84.92],["nửa",85.08]]],
    ['gear', 85.959, 90.373, [["tài",85.96],["xế",86.10],["về",86.34],["số",86.58],["thấp",86.78],["cho",87.02],["máy",87.26],["quay",87.50],["nhanh",87.72],["hơn",87.94],["ép",88.42],["khí",88.52],["nhiều",88.76],["lần",89.02],["hơn",89.18],["hãm",89.42],["mạnh",89.88],["hơn",90.04]]],
    ['moral', 90.873, 94.313, [["xuống",90.87],["dốc",91.07],["dài",91.26],["hãy",91.70],["để",91.96],["động",92.12],["cơ",92.28],["hãm",92.48],["đừng",93.10],["bắt",93.24],["phanh",93.40],["gánh",93.59],["một",93.78],["mình",93.96]]],
  ];
  const DUR = 98.5;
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
  const CHAP = { hook: 'truck', drum: 'drum', hidden: 'truck', pump: 'pump', press: 'pump', back: 'pump', even: 'pump', lift: 'pump', lost: 'pump',
    cyl: 'cyl', drive: 'cyl', normal: 'cyl', open: 'cyl', pop: 'cyl', thrown: 'cyl', brake: 'cyl', six: 'six', peak: 'six', exhaust: 'exh', straw: 'exh',
    gear: 'cab', moral: 'truck' };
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
    down0: wd('hook', 'xuống'),
    pedal: wd('drum', 'đạp'), drumW: wd('drum', 'tang'), t260: wd('drum', 'hai'), expand: wd('drum', 'độ') + 0.1, glaze: wd('drum', 'phanh', 1) - 0.1, weak: wd('drum', 'yếu'),
    hiddenEng: wd('hidden', 'động'), how: wd('hidden', 'nó'),
    pumpW: wd('pump', 'bơm'), finger: wd('pump', 'ngón'), block: wd('pump', 'bịt'),
    press: wd('press', 'ấn'), tight: wd('press', 'chặt'), effort: wd('press', 'tay'),
    let: wd('back', 'buông'), bounce: wd('back', 'đẩy'), ret: wd('back', 'trả'),
    even: wd('even', 'ép'), evenRet: wd('even', 'trả'), noLoss: wd('even', 'nên'),
    press2: wd('lift', 'ép'), bottom: wd('lift', 'đáy'), lift: wd('lift', 'nhấc'), hissW: wd('lift', 'xì'),
    still: wd('lost', 'cán'), lostW: wd('lost', 'sức'), flyW: wd('lost', 'bay'),
    cylW: wd('cyl', 'bơm'), cylX: wd('cyl', 'xi'), pis: wd('cyl', 'pít'),
    noFuel: wd('drive', 'dầu'), wheels: wd('drive', 'bánh'), upW: wd('drive', 'đẩy'), compW: wd('drive', 'ép'),
    pushDown: wd('normal', 'đẩy'), down: wd('normal', 'xuống'), back: wd('normal', 'trả'), toWheel: wd('normal', 'bánh'), notSlow: wd('normal', 'nên'),
    rocker: wd('open', 'phanh'), open: wd('open', 'mở'), valve: wd('open', 'xu'), tightest: wd('open', 'khí'), rel: wd('open', 'chặt') + 0.06,
    blast: wd('pop', 'phụt'), bang: wd('pop', 'bành'), empty: wd('pop', 'không'),
    thrownW: wd('thrown', 'ném'), outW: wd('thrown', 'ngoài'),
    lose: wd('brake', 'mất'), slow: wd('brake', 'chậm'), brakeF: wd('brake', 'lực'),
    six: wd('six', 'sáu'), real: wd('six', 'mỗi'),
    hp540: wd('peak', 'năm'), more: wd('peak', 'mã'), cool: wd('peak', 'tang'),
    butterfly: wd('exhaust', 'van'), shut: wd('exhaust', 'đóng'),
    gap: wd('straw', 'khe'), straw: wd('straw', 'thổi'), halfS: wd('straw', 'nên'), halfW: wd('straw', 'một'),
    sw: S[IDX['gear']] + 0.2, low: wd('gear', 'về'), lowIn: wd('gear', 'thấp'), rpmUp: wd('gear', 'máy'), fast: wd('gear', 'nhanh'), more2: wd('gear', 'ép'), strong: wd('gear', 'hãm'),
    moral: L0('moral'),
  };

  // ---------------- truck on the pass (world mm, x forward/right, y up). Crest at x = 0, then a smooth bend to the drawn slope.
  // Drawn slope 8° (tan 0,14) — steeper than the real ≈ 6 % so that it reads on a phone (said in the subtitle).
  const TAN = Math.tan(8 * Math.PI / 180), LB = 9000;
  // already ≈ 3° downhill before the bend (the hook must read "xuống dốc"), then a smooth bend to the drawn 8°
  const RA = 0.4;
  const road = (x) => { if (x <= 0) return -TAN * RA * x; if (x <= LB) { const u = x / LB; return -TAN * (RA * x + (1 - RA) * LB * (u * u * u - u * u * u * u / 2)); } return -TAN * (RA * LB + (1 - RA) * LB / 2 + (x - LB)); };
  // speed (m/s): creeping at the crest, rolling down from "Xuống dốc", ≈ 40 km/h (11 m/s) from the drum scene on
  const vT = (t) => 3.0 + 6.0 * sm(seg(t, T.down0 - 0.2, SE('hook') + 0.3)) + 2.0 * sm(seg(t, SS('hidden'), SS('hidden') + 2));
  const DTT = 1 / 120, NTT = Math.ceil(DUR / DTT) + 2, XT = new Float64Array(NTT);
  { let x = 0; for (let i = 0; i < NTT; i++) { XT[i] = x; x += vT(i * DTT) * 1000 * DTT; } }
  const xOff = -XT[Math.round(T.down0 / DTT)];   // front axle crosses the crest on "xuống con đèo"
  const truckX = (t) => { const f = clamp(t / DTT, 0, NTT - 1.001), i = Math.floor(f); return lerp(XT[i], XT[i + 1], f - i) + xOff; };

  // ---------------- drum temperature (°C, time-lapse "tua nhanh") ----------------
  const drumTemp = (t) => (t < SS('hidden') ? 60 + 205 * sm(seg(t, T.pedal, T.t260 + 0.2)) + 25 * sm(seg(t, T.t260 + 0.2, SE('drum'))) : 70);
  const pressDrum = (t) => sm(seg(t, T.pedal, T.pedal + 0.35));

  // ---------------- the bicycle pump (chapter 'pump', and small in 'cyl'): stroke s 0 (handle up) … 1 (down)
  const SP = mono([
    [SS('pump'), 0], [T.press, 0], [T.tight + 0.1, 0.72], [T.effort + 0.4, 0.76], [T.let + 0.15, 0.76],
    [T.let + 0.5, 0.66], [T.ret + 0.3, 0.04], [T.even - 0.1, 0.03],
    [T.even + 0.45, 0.6], [T.evenRet - 0.05, 0.6], [T.evenRet + 0.45, 0.05], [T.noLoss + 0.2, 0.5], [T.noLoss + 0.6, 0.05], [T.noLoss + 1.0, 0.48], [T.noLoss + 1.4, 0.04], [L0('lift') + 0.05, 0.03],
    [T.bottom + 0.25, 0.95], [SE('lost'), 0.95]]);
  const sPump = (t) => (t < SS('cyl') ? clamp(SP(t), 0, 1) : 0.95);
  const gripP = (t) => (t < T.let ? sm(seg(t, T.pumpW - 0.3, T.pumpW + 0.3)) : t < T.even - 0.6 ? 1 - sm(seg(t, T.let, T.let + 0.35)) : t < L0('lost') - 0.1 ? sm(seg(t, T.even - 0.6, T.even - 0.2)) : 1 - sm(seg(t, L0('lost') - 0.1, L0('lost') + 0.3)));
  const fingerB = (t) => (t < T.lift ? sm(seg(t, T.block - 0.1, T.block + 0.3)) : 1 - sm(seg(t, T.lift, T.lift + 0.3)));          // 1 = hose blocked
  const fingerA = (t) => sm(seg(t, T.finger - 0.5, T.finger)) * (1 - sm(seg(t, T.lift + 0.9, T.lift + 1.4)));
  const massP = (t) => 1 - 0.9 * sm(seg(t, T.lift + 0.2, T.hissW + 0.5));
  const RMAXP = 4.56;
  const eP = (s) => Math.log(426 / (426 - 350 * s)) / Math.log(RMAXP);       // work stored in the squeezed air, 0…≈1

  // ---------------- one cylinder (chapter 'cyl'): crank angle θ (deg). θ = 0 and 720: compression TDC of cycle 1 and 2.
  // phase φ = θ mod 720: 0–180 expansion · 180–360 exhaust · 360–540 intake · 540–720 compression.  Slowed ≈ ×100 … ×1000.
  // cycle 1 (cyl → normal): intake (slow, in step with the small pump), compression by the wheels, the "spring" expansion (both
  // valves shown shut). Cycle 2 (open → brake): a clean scene change; the crank restarts in the compression stroke, valves shut.
  const TH1 = mono([
    [SS('cyl'), -334], [SS('cyl') + 1.0, -330], [L1('cyl') + 0.1, -186], [SE('cyl'), -183], [T.wheels + 0.1, -150],
    [T.upW, -122], [T.compW, -40], [SE('drive') - 0.3, -6], [L0('normal') + 0.1, 0.5],
    [T.pushDown, 12], [T.down, 40], [T.back, 75], [T.toWheel, 110], [T.notSlow + 0.4, 150], [SE('normal'), 172]]);
  const TH2 = mono([
    [SS('open'), 625], [T.open, 699], [wd('open', 'xả'), 703], [wd('open', 'nhất'), 707], [T.blast - 0.2, 709.5], [wd('pop', 'ra'), 716],
    [wd('pop', 'ra') + 0.5, 721], [T.bang, 728], [wd('pop', 'đẩy'), 760], [wd('pop', 'xuống'), 815], [SE('pop'), 870],
    [wd('thrown', 'ép'), 930], [SE('thrown'), 990], [SE('brake'), 1030]]);
  const theta1 = (t) => (t < SS('open') ? TH1(t) : TH2(t));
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
  // opens on "chặt nhất" (θ ≈ 706.7, t ≈ 56.1): the gap and the jet start together, the jet runs on into "Khí phụt ra"
  const brakeLift1 = (th) => (th > 600 ? sm(seg(th, 706.7, 708.0)) * (1 - sm(seg(th, 770, 805))) : 0);
  const BLMAX = 7;
  // mass left in the cylinder (1 → 0,12) while the brake valve is open, cycle 2
  const mass1 = (th) => (th > 600 ? 1 - 0.88 * sm(seg(th, 706.9, 718)) : 1);
  const press1 = (th) => {
    const ph = mod(th, 720), c2 = th > 600;
    let p = 1;
    if (ph >= 540 || ph <= 180) p = pAd(ph);                          // compression / expansion (closed cylinder)
    if (ph > 180 && ph < 540) p = 1;
    if (c2) p = Math.max(1, p * Math.pow(mass1(th), GAM));            // after the release almost nothing is left to push
    return p;
  };
  // braking work meter (0…1): cycle 1 goes up and comes back (spring); cycle 2 stays up after the release
  const K1 = (th) => (mass1(th) - 0.12) / 0.88;   // what is left of the stored work when the gas leaves (cycle 2)
  const meter1 = (th) => {
    if (th < -180) return 0;
    if (th <= 0) return eComp(th);
    if (th <= 180) return eComp(th) + 0.07 * (th / 180);               // "gần hết": a little is lost
    if (th < 540) return 0.07 * (1 - sm(seg(th, 230, 330)));
    const ph = th - 720;
    if (th <= 706.9) return eComp(ph);
    return eComp(706.9 - 720) * (K1(th));                                           // released: the work is not given back
  };

  // ---------------- six cylinders: crank θ6 (deg), slowed → real 1.900 v/ph (11.400 °/s) ----------------
  const FIRE = [0, 480, 240, 600, 120, 360], ORDER = [1, 5, 3, 6, 2, 4];
  const R6 = 1900 * 6;
  const rate6 = (t) => { const u = sm(seg(t, T.six - 0.2, T.real)); return 240 * Math.pow(R6 / 240, u); };
  const T6 = SS('six'), DT6 = 1 / 2400, N6 = Math.ceil((SS('exhaust') - T6) / DT6) + 4, TH6 = new Float64Array(N6);
  { let th = -60; for (let i = 0; i < N6; i++) { TH6[i] = th; th += rate6(T6 + i * DT6) * DT6; } }
  const theta6 = (t) => { const f = clamp((t - T6) / DT6, 0, N6 - 1.001), i = Math.floor(f); return lerp(TH6[i], TH6[i + 1], f - i); };
  const slow6 = (t) => R6 / rate6(t);
  // release (pop) times: cylinder c at θ6 = FIRE[c−1] + 720 n
  const POPS6 = [];
  for (let i = 1; i < N6; i++) for (let c = 1; c <= 6; c++) { const a = Math.floor((TH6[i - 1] - FIRE[c - 1]) / 720), b = Math.floor((TH6[i] - FIRE[c - 1]) / 720); if (b > a) POPS6.push([T6 + i * DT6, c]); }

  // ---------------- exhaust brake: butterfly angle (0 open … 1 closed) ----------------
  const flap = (t) => sm(seg(t, T.shut - 0.1, T.shut + 0.6));
  // ---------------- cab: lever (0 high gear … 1 low gear), switch, rpm ----------------
  const lever = (t) => sm(seg(t, T.low + 0.05, T.lowIn + 0.25));
  const switchOn = (t) => sm(seg(t, T.sw + 0.15, T.sw + 0.3));
  const rpm = (t) => 1100 + 450 * sm(seg(t, T.rpmUp - 0.2, T.fast + 0.3)) + 350 * sm(seg(t, T.more2 - 0.1, T.more2 + 0.8));
  const JAKE = [[1100, 122], [1300, 283], [1500, 403], [1700, 490], [1900, 540], [2100, 591]];   // braking hp vs rpm [V Jacobs]
  const jakeHp = (r) => { for (let i = 0; i < JAKE.length - 1; i++) if (r <= JAKE[i + 1][0]) return lerp(JAKE[i][1], JAKE[i + 1][1], clamp((r - JAKE[i][0]) / 200)); return 591; };

  // ---------------- sound events [time, kind, value] ----------------
  const EVENTS = [];
  EVENTS.push([T.t260, 'hero', 1], [T.brakeF, 'hero', 2], [T.hp540, 'hero', 3], [T.halfW - 0.6, 'hero', 4], [T.fast, 'hero', 5]);
  EVENTS.push([T.pedal, 'squeal', 0], [T.expand, 'creak', 0], [T.hiddenEng, 'reveal', 0], [T.noFuel, 'tick', 0], [T.block + 0.2, 'tick', 2]);
  EVENTS.push([T.lift + 0.15, 'hiss', 2], [T.rocker + 0.2, 'tick', 1], [T.butterfly, 'tick', 1], [T.shut - 0.1, 'hiss', 0], [T.straw, 'blow', 0]);
  EVENTS.push([T.sw + 0.1, 'click', 0], [T.lowIn, 'clunk', 0], [T.moral, 'end', 0], [T.thrownW - 0.6, 'whoosh', 0], [T.slow - 0.3, 'slow', 0]);
  // pump squeaks at the start of each downstroke, compression-release POP at "phụt"
  for (const t of [T.press, T.even, T.noLoss - 0.2, T.noLoss + 0.6, L0('lift') + 0.05]) EVENTS.push([t, 'squeak', 0]);
  EVENTS.push([T.rel + 0.02, 'pop', 1.0]);
  for (const [t, c] of POPS6) EVENTS.push([t, 'pop6', c]);
  // chapter cuts (dissolve), not between the pump and the cylinder (the pump shrinks beside it), plus the crank reset at 'open'
  const CUTS = []; for (let i = 1; i < NS; i++) { const a = CHAP[LINES[i - 1][0]], b = CHAP[LINES[i][0]]; if (a !== b || LINES[i][0] === 'open') CUTS.push(S[i]); }

  G.PD = { DUR, S, NS, LINES, T, IDX, scene, sid, chap, CHAP, wd, L0, L1, SS, SE, clamp, seg, sm, lerp, mod, mono,
    TAN, road, truckX, vT, drumTemp, pressDrum, sPump, gripP, fingerB, fingerA, massP, eP, RMAXP,
    theta1, pistonS, CR, ROD, STROKE, CLR, BORE, PMAX, liftE, liftI, brakeLift1, BLMAX, mass1, K1, press1, meter1, eComp, pAd,
    FIRE, ORDER, theta6, rate6, slow6, R6, POPS6, flap, lever, switchOn, rpm, jakeHp, EVENTS, CUTS };
})(typeof window !== 'undefined' ? window : globalThis);
