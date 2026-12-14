// Shared clock for "Bạn là nhà phát minh: … (tên giữ kín tới câu cuối)" — picture + sound. Pure functions of t (s), no randomness.
// Narration is LOCKED (voice.json, voice/voice.wav, 121,07 s): 25 lines, one scene per line. Each scene starts 0,15 s before its
// line's t0; key words (wd()) trigger the visual events. Machine speeds on screen: "chậm lại" scenes show the big gear at
// 0,35–0,6 vòng/s, normal running 3 vòng/s with motion blur (real small inflators: tens of strokes per second [E]).
(function (G) {
  const LINES = [
    ['flat', 0.900, 4.260, [["sáng",0.70],["ra",1.14],["bạn",1.66],["thấy",1.74],["bánh",1.92],["xe",2.06],["ô",2.30],["tô",2.48],["xẹp",2.64],["lép",2.92],["phải",3.40],["bơm",3.54],["thêm",3.72],["hơi",3.86]]],
    ['hand', 4.660, 8.234, [["bạn",4.66],["lấy",4.82],["bơm",4.96],["tay",5.16],["ra",5.30],["ấn",5.54],["nhưng",6.06],["mới",6.14],["vài",6.32],["chục",6.58],["cái",6.72],["tay",7.18],["đã",7.32],["mỏi",7.48],["rã",7.68],["rời",7.90]]],
    ['why', 8.634, 14.213, [["vì",8.60],["lốp",8.86],["ô",8.98],["tô",9.18],["phải",9.34],["căng",9.64],["tới",9.90],["hai",10.12],["phẩy",10.33],["ba",10.55],["ký",10.76],["mỗi",11.42],["xăng",11.60],["ti",11.78],["mét",11.98],["vuông",12.14],["bị",12.44],["hơi",12.74],["đè",13.06],["hơn",13.38],["hai",13.62],["ký",13.88]]],
    ['wide', 14.613, 19.274, [["nếu",14.58],["ống",14.80],["bơm",14.92],["to",15.16],["bằng",15.40],["cổ",15.56],["tay",15.74],["mỗi",16.36],["lần",16.50],["ấn",16.68],["sẽ",16.84],["nặng",17.18],["như",17.50],["nhấc",17.66],["bao",17.86],["gạo",18.06],["gần",18.30],["năm",18.52],["mươi",18.69],["ký",18.86]]],
    ['narrow', 19.674, 24.671, [["ống",19.64],["bơm",19.84],["nhỏ",20.06],["bằng",20.34],["nửa",20.66],["thì",20.96],["ấn",21.16],["nhẹ",21.62],["đi",21.88],["bốn",22.10],["lần",22.32],["nhưng",22.94],["mỗi",23.08],["lần",23.30],["chỉ",23.52],["đẩy",23.76],["được",23.94],["ít",24.14],["hơi",24.38]]],
    ['strokes', 25.071, 29.048, [["lốp",25.07],["xẹp",25.28],["hẳn",25.56],["phải",26.04],["ấn",26.14],["hơn",26.40],["hai",26.58],["trăm",26.75],["lần",26.92],["mới",27.20],["căng",27.38],["lại",27.60],["mồ",27.80],["hôi",28.11],["nhễ",28.43],["nhại",28.74]]],
    ['foot', 29.448, 33.813, [["bạn",29.45],["đổi",29.63],["sang",29.81],["đạp",30.00],["bằng",30.18],["chân",30.30],["vì",30.86],["chân",30.96],["khoẻ",31.20],["hơn",31.46],["tay",31.60],["nhưng",32.22],["đạp",32.44],["mãi",32.74],["chân",33.02],["cũng",33.32],["mỏi",33.48]]],
    ['idea', 34.213, 36.723, [["hay",34.16],["là",34.34],["để",34.48],["một",34.62],["cái",34.78],["mô",34.96],["tơ",35.10],["điện",35.24],["làm",35.60],["thay",35.90],["đôi",36.12],["tay",36.26],["mình",36.40]]],
    ['crank', 37.123, 43.499, [["mô",37.12],["tơ",37.27],["quay",37.42],["bánh",37.72],["răng",37.84],["bánh",38.42],["răng",38.56],["kéo",38.80],["thanh",39.08],["truyền",39.28],["đẩy",39.92],["pít",40.08],["tông",40.26],["nhỏ",40.46],["lên",40.72],["xuống",40.96],["trong",41.24],["xi",41.42],["lanh",41.79],["nhanh",42.16],["mà",42.54],["không",42.86],["biết",43.08],["mỏi",43.20]]],
    ['valve', 43.899, 48.593, [["pít",43.84],["tông",44.04],["ép",44.18],["hơi",44.38],["qua",44.58],["một",44.84],["lá",45.02],["van",45.24],["nhỏ",45.44],["vào",45.74],["lốp",45.92],["van",46.32],["đóng",46.72],["lại",46.90],["để",47.14],["hơi",47.46],["không",47.74],["chạy",47.92],["ngược",48.12],["ra",48.26]]],
    ['aa', 48.993, 52.676, [["cỗ",48.99],["máy",49.12],["cần",49.32],["điện",49.50],["nên",49.78],["bạn",50.12],["lắp",50.30],["tám",50.60],["viên",50.82],["pin",51.06],["tiểu",51.22],["cho",51.50],["đủ",51.76],["mười",51.98],["hai",52.14],["vôn",52.30]]],
    ['aafail', 53.076, 58.146, [["nhưng",53.02],["mô",53.26],["tơ",53.41],["ăn",53.56],["điện",53.80],["bằng",54.02],["cả",54.30],["chục",54.54],["bóng",54.72],["đèn",54.96],["pin",55.56],["tiểu",55.74],["không",55.98],["cấp",56.20],["nổi",56.38],["mô",56.62],["tơ",56.92],["quay",57.22],["yếu",57.62],["ớt",57.84]]],
    ['pack', 58.546, 63.475, [["đổi",58.55],["sang",58.70],["cục",58.94],["pin",59.17],["sạc",59.41],["lớn",59.64],["thì",59.96],["bơm",60.16],["được",60.36],["nhưng",60.90],["chừng",61.04],["hai",61.26],["bánh",61.46],["xẹp",61.68],["hẳn",61.98],["là",62.24],["pin",62.56],["đã",62.84],["cạn",62.94]]],
    ['carbat', 63.875, 68.977, [["rồi",63.86],["bạn",64.08],["để",64.30],["ý",64.48],["xe",65.18],["đã",65.24],["có",65.42],["sẵn",65.58],["bình",65.84],["ắc",66.04],["quy",66.30],["chứa",66.46],["điện",66.98],["gấp",67.20],["chừng",67.46],["ba",67.70],["mươi",67.87],["lần",68.04],["cục",68.28],["pin",68.57],["đó",68.86]]],
    ['alt', 69.377, 72.800, [["nổ",69.34],["máy",69.56],["lên",69.76],["máy",70.30],["phát",70.36],["còn",70.54],["nạp",70.72],["điện",70.92],["liên",71.06],["tục",71.22],["nên",71.42],["điện",71.86],["không",72.16],["lo",72.32],["cạn",72.48]]],
    ['socket', 73.200, 77.931, [["trên",73.20],["táp",73.38],["lô",73.56],["lại",73.80],["có",74.06],["sẵn",74.22],["cái",74.44],["tẩu",74.58],["ngày",75.26],["xưa",75.36],["để",75.64],["châm",75.80],["thuốc",75.98],["nay",76.32],["là",76.68],["ổ",76.88],["điện",77.04],["mười",77.21],["hai",77.37],["vôn",77.54]]],
    ['plug', 78.331, 82.367, [["bạn",78.32],["làm",78.50],["cho",78.72],["cỗ",78.90],["máy",79.04],["một",79.30],["phích",79.54],["cắm",79.78],["vừa",80.02],["khít",80.30],["tẩu",80.48],["dây",80.82],["dài",81.24],["tới",81.50],["tận",81.66],["bánh",81.82],["sau",81.96]]],
    ['fuse', 82.767, 87.956, [["nếu",82.77],["mô",82.91],["tơ",83.04],["bị",83.18],["kẹt",83.42],["dòng",83.76],["điện",84.08],["tăng",84.30],["vọt",84.50],["làm",85.00],["dây",85.12],["nóng",85.30],["ran",85.48],["cầu",85.78],["chì",86.08],["sẽ",86.38],["tự",86.66],["đứt",86.86],["để",87.12],["bảo",87.34],["vệ",87.48],["xe",87.66]]],
    ['heat', 88.356, 92.502, [["bơm",88.36],["lâu",88.58],["xi",89.18],["lanh",89.28],["nóng",89.46],["bỏng",89.68],["tay",89.92],["vì",90.48],["không",90.64],["khí",90.82],["bị",91.06],["ép",91.22],["chặt",91.42],["thì",91.62],["nóng",91.84],["lên",92.08]]],
    ['rest', 92.902, 96.803, [["nên",92.82],["chạy",93.08],["chừng",93.32],["mười",93.50],["phút",93.68],["bạn",94.24],["cho",94.36],["cỗ",94.56],["máy",94.76],["nghỉ",94.96],["cho",95.14],["nguội",95.38],["rồi",95.92],["mới",96.08],["bơm",96.26],["tiếp",96.48]]],
    ['gauge', 97.203, 102.645, [["nhìn",97.14],["bằng",97.38],["mắt",97.56],["thì",97.76],["không",98.00],["biết",98.20],["lốp",98.40],["đủ",98.64],["căng",98.88],["chưa",99.08],["nên",99.70],["bạn",99.90],["gắn",100.06],["đồng",100.24],["hồ",100.42],["đo",100.64],["xem",100.84],["hơi",101.46],["đang",101.58],["đè",101.78],["bao",101.96],["nhiêu",102.14],["ký",102.36]]],
    ['auto', 103.045, 106.622, [["rồi",103.02],["bạn",103.28],["cài",103.52],["sẵn",103.72],["hai",104.00],["phẩy",104.17],["ba",104.35],["ký",104.52],["đủ",105.12],["hơi",105.26],["là",105.50],["cỗ",105.78],["máy",105.98],["tự",106.20],["dừng",106.36]]],
    ['chuck', 107.022, 110.262, [["đầu",107.02],["ống",107.20],["vặn",107.40],["ren",107.66],["chặt",107.92],["vào",108.20],["van",108.39],["lốp",108.59],["để",108.78],["hơi",109.16],["không",109.42],["xì",109.64],["ra",109.86],["ngoài",110.00]]],
    ['done', 110.662, 114.929, [["giờ",110.60],["chỉ",110.88],["cần",111.06],["nổ",111.24],["máy",111.44],["cắm",111.74],["tẩu",112.04],["vặn",112.34],["van",112.60],["vài",112.86],["phút",113.36],["sau",113.50],["lốp",113.74],["đã",114.10],["căng",114.30],["tròn",114.48]]],
    ['congrats', 115.329, 119.070, [["chúc",115.28],["mừng",115.46],["bạn",115.66],["vừa",116.10],["phát",116.36],["minh",116.52],["ra",116.78],["máy",116.96],["bơm",117.24],["lốp",117.48],["mini",117.62],["cắm",117.92],["tẩu",118.36],["ô",118.60],["tô",118.76]]],
  ];
  const DUR = 121.5;
  const NS = LINES.length;
  const S = LINES.map((l, i) => (i === 0 ? 0 : +(l[1] - 0.15).toFixed(3))); S.push(DUR);
  const IDX = {}; LINES.forEach((l, i) => (IDX[l[0]] = i));
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const lerp = (a, b, u) => a + (b - a) * u;
  const TAU = Math.PI * 2;
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };
  const sid = (t) => LINES[scene(t) - 1][0];
  const L0 = (id) => LINES[IDX[id]][1], L1 = (id) => LINES[IDX[id]][2], SS = (id) => S[IDX[id]], SE = (id) => S[IDX[id] + 1];
  function wd(id, w, k = 0) { const ws = LINES[IDX[id]][3]; let n = 0; for (const [x, t] of ws) if (x === w && n++ === k) return t; throw new Error('word ' + w + ' in ' + id); }

  // ---------------- event times ----------------
  const T = {
    xep: wd('flat', 'xẹp'),
    pumpOn: wd('hand', 'ấn'), handTired: wd('hand', 'mỏi'),
    why23: wd('why', 'hai'), sq: wd('why', 'xăng'), press: wd('why', 'đè'),
    wrist: wd('wide', 'cổ'), sack: wd('wide', 'bao'), n50: wd('wide', 'năm'),
    half: wd('narrow', 'nửa'), light: wd('narrow', 'nhẹ'), four: wd('narrow', 'bốn'), puff: wd('narrow', 'ít'),
    n200: wd('strokes', 'hai'), sweat: wd('strokes', 'mồ'),
    foot: wd('foot', 'đạp'), strong: wd('foot', 'khoẻ'), legTired: wd('foot', 'mỏi'),
    bulb: wd('idea', 'hay'), motor: wd('idea', 'mô'),
    gear: wd('crank', 'bánh'), rod: wd('crank', 'thanh'), piston: wd('crank', 'pít'), cyl: wd('crank', 'xi'), fast: wd('crank', 'nhanh'),
    reed: wd('valve', 'lá'), close: wd('valve', 'đóng'),
    aa: wd('aa', 'tám'), v12: wd('aa', 'mười'),
    bulbs: wd('aafail', 'bóng'), cant: wd('aafail', 'không'), weak: wd('aafail', 'yếu'),
    pack: wd('pack', 'cục'), packOk: wd('pack', 'bơm'), two: wd('pack', 'hai'), empty: wd('pack', 'cạn'),
    bat: wd('carbat', 'bình'), x30: wd('carbat', 'ba'),
    engine: wd('alt', 'nổ'), alt: wd('alt', 'máy', 1), charge: wd('alt', 'nạp'),
    tau: wd('socket', 'tẩu'), lighter: wd('socket', 'châm'), outlet: wd('socket', 'ổ'),
    plug: wd('plug', 'phích'), fit: wd('plug', 'khít'), cable: wd('plug', 'dây'), rear: wd('plug', 'bánh'),
    jam: wd('fuse', 'kẹt'), spike: wd('fuse', 'tăng'), wireHot: wd('fuse', 'nóng'), fuse: wd('fuse', 'cầu'), blow: wd('fuse', 'đứt'),
    hot: wd('heat', 'nóng'), squeeze: wd('heat', 'ép'),
    ten: wd('rest', 'mười'), rest: wd('rest', 'nghỉ'), cool: wd('rest', 'nguội'),
    eye: wd('gauge', 'mắt'), gauge: wd('gauge', 'đồng'), reads: wd('gauge', 'hơi'),
    preset: wd('auto', 'cài'), stop: wd('auto', 'dừng'), full: wd('auto', 'đủ') + 0.2,
    screw: wd('chuck', 'vặn'), tight: wd('chuck', 'chặt'), noLeak: wd('chuck', 'không'),
    dEngine: wd('done', 'nổ'), dPlug: wd('done', 'cắm'), dScrew: wd('done', 'vặn'), inflate: wd('done', 'vài'), round: wd('done', 'tròn'),
    congrats: L0('congrats'), name: wd('congrats', 'máy'),
  };

  // ---------------- motor: [sound level 0..1, big-gear speed on screen (vòng/s)] ----------------
  function motorTarget(t) {
    const id = sid(t);
    if (t < T.motor + 0.2) return [0, 0];
    switch (id) {
      case 'idea': return [0.8, 2.2];
      case 'crank': return t < T.fast ? [0.8, 0.55] : [1, 3];
      case 'valve': return [1, 0.35];
      case 'aa': return t < T.v12 + 0.1 ? [0, 0] : [0.55, 1.4];
      case 'aafail': return t < T.cant ? [0.45, 1.1] : [0.16, 0.28];
      case 'pack': return t >= T.packOk - 0.2 && t < T.empty + 0.25 ? [1, 3] : [0, 0];
      case 'plug': return t >= T.fit + 0.15 ? [1, 3] : [0, 0];
      case 'fuse': return t < T.jam ? [1, 3] : [0, 0];
      case 'heat': return [1, 0.5];
      case 'rest': return t < T.rest ? [1, 3] : [0, 0];
      case 'gauge': return t >= T.gauge ? [1, 3] : [0, 0];
      case 'auto': return t < T.full ? [1, 3] : [0, 0];
      case 'done': return t >= T.dScrew + 0.3 && t < T.round + 0.25 ? [1, 3] : [0, 0];
      default: return [0, 0];
    }
  }
  // hand / foot pump stroke rate (strokes per second, on screen)
  function pumpRate(t) {
    const id = sid(t);
    if (id === 'hand') return t >= T.pumpOn - 0.1 ? 2.6 : 0;
    if (id === 'wide' || id === 'narrow') return 0.9;
    if (id === 'strokes') return 3.4;
    if (id === 'foot') return t >= T.foot - 0.1 ? 1.5 : 0;
    return 0;
  }
  const DT = 1 / 240, NSTEP = Math.ceil(DUR / DT) + 2;
  const GA = new Float64Array(NSTEP), ML = new Float32Array(NSTEP), MV = new Float32Array(NSTEP), PP = new Float64Array(NSTEP);
  {
    let ga = 0, lv = 0, sp = 0, pp = 0, ps = 0;
    for (let k = 0; k < NSTEP; k++) {
      const t = k * DT, [L, V] = motorTarget(t), jam = sid(t) === 'fuse' && t >= T.jam;
      const kU = 1 - Math.exp(-DT * 6), kD = 1 - Math.exp(-DT * (jam ? 40 : 4));
      lv += (L - lv) * (L > lv ? kU : kD); sp += (V - sp) * (V > sp ? kU : kD);
      ga += TAU * sp * DT;
      const r = pumpRate(t); ps += (r - ps) * (1 - Math.exp(-DT * 10)); pp += ps * DT;
      GA[k] = ga; ML[k] = lv; MV[k] = sp; PP[k] = pp;
    }
  }
  const tab = (A, t) => { const f = clamp(t / DT, 0, NSTEP - 1.001), i = Math.floor(f); return lerp(A[i], A[i + 1], f - i); };
  const gearAng = (t) => tab(GA, t), mLevel = (t) => tab(ML, t), mSpeed = (t) => tab(MV, t), pumpPh = (t) => tab(PP, t);

  // tyre: 1 = flat, 0 = round (inflates in the last scene)
  const sag = (t) => 1 - sm(seg(t, T.inflate - 0.1, T.round + 0.2));
  // gauge reading (kg/cm²): 1,6 → 2,1 in 'gauge', 2,1 → 2,3 in 'auto' (stops on "dừng")
  const pressure = (t) => (t < T.gauge + 0.3 ? 1.6 : t < SS('auto') ? lerp(1.6, 2.1, seg(t, T.gauge + 0.3, SS('auto'))) : lerp(2.1, 2.3, sm(seg(t, SS('auto'), T.full))));
  // stroke counters
  const countHand = (t) => Math.floor(30 * seg(t, T.pumpOn, SE('hand') - 0.3));
  const countStrokes = (t) => Math.floor(200 * sm(seg(t, SS('strokes') + 0.25, T.n200 + 0.35)) + 50 * seg(t, T.n200 + 0.35, SE('strokes') - 0.3));
  // current in the fuse scene (A): ≈ 10 A running, jumps after the jam, 0 when the fuse blows
  const current = (t) => (t < T.jam ? 10 : t < T.blow ? lerp(10, 28, sm(seg(t, T.jam, T.blow - 0.3))) : 0);

  // ---------------- sound events [time, kind, value] ----------------
  const EVENTS = [];
  const PARTS = [[T.motor, 0], [T.gear, 1], [T.rod, 2], [T.piston, 3], [T.reed, 4], [T.aa, 5], [T.pack, 6], [T.bat, 7], [T.alt, 8], [T.outlet, 9], [T.plug, 10], [T.fuse, 11], [T.gauge, 12], [T.preset, 13], [T.screw, 14]];
  for (const [t, v] of PARTS) EVENTS.push([t, 'part', v]);
  // hand / foot pump "phì": one short air puff per down stroke (phase crosses .5)
  for (let k = 1; k < NSTEP; k++) { const a = PP[k - 1] + 0.5, b = PP[k] + 0.5; if (Math.floor(b) > Math.floor(a)) { const t = k * DT; EVENTS.push([t, 'puff', sid(t) === 'foot' ? 1 : sid(t) === 'strokes' ? 2 : 0]); } }
  // reed valve opens once per revolution (push stroke) in the slow valve scene: tiny hiss
  for (let k = 1; k < NSTEP; k++) { const t = k * DT; if (sid(t) !== 'valve') continue; const a = Math.floor(GA[k - 1] / TAU + 0.75), b = Math.floor(GA[k] / TAU + 0.75); if (b > a) EVENTS.push([t, 'hiss', 0]); }
  EVENTS.push([T.xep, 'hero', 0], [T.why23, 'hero', 1], [T.n50, 'hero', 2], [T.four, 'hero', 3], [T.n200, 'hero', 4], [T.v12, 'hero', 5], [T.x30, 'hero', 6], [T.outlet, 'hero', 7], [T.blow + 0.25, 'hero', 8], [T.ten, 'hero', 9]);
  EVENTS.push([T.bulb, 'idea', 0], [T.jam, 'jam', 0], [T.blow, 'fuse', 0], [T.full, 'click', 0], [T.round + 0.25, 'click', 1], [T.fit, 'click', 2], [T.dPlug, 'click', 2], [T.lighter + 0.5, 'click', 3]);
  EVENTS.push([T.engine, 'engine', 0], [T.dEngine, 'engine', 1], [T.screw - 0.15, 'leak', 0], [T.dScrew, 'tick', 0], [T.tight, 'tick', 1], [T.empty, 'down', 0], [T.weak, 'down', 1]);
  EVENTS.push([T.congrats, 'congrats', 0], [T.name, 'reveal', 0]);
  const ENGINE_ON = [[T.engine, SE('alt') + 0.3], [T.dEngine, DUR]];

  G.DH = { DUR, S, NS, LINES, T, scene, sid, wd, L0, L1, SS, SE, gearAng, mLevel, mSpeed, pumpPh, pumpRate, sag, pressure, countHand, countStrokes, current, EVENTS, ENGINE_ON, clamp, seg, sm, lerp };
})(typeof window !== 'undefined' ? window : globalThis);
