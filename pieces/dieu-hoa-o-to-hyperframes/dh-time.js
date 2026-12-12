// Shared clock for "Bạn là nhà phát minh: … (tên được giữ kín tới câu cuối)" — picture + sound. Pure functions of t (s), no randomness.
// Narration is LOCKED (voice.json, voice/voice.wav, 87,33 s): 22 lines, one scene per line. Every scene starts 0,15 s before its
// line's t0 (the measured speech onset); key words (wd()) trigger the visual events (part appears, belt slips off, clutch lets go …).
// Visual speeds are slowed down (pill "chậm lại"): crank pulley 1 vòng/s on screen (real idle ≈ 13 vòng/s), refrigerant dashes
// ≈ 30 px/s in world units, fans ≈ 2–3 vòng/s.
(function (G) {
  const LINES = [
    ['hook', 0.900, 7.102, [["trưa",0.90],["hè",1.27],["bạn",1.64],["ngồi",1.74],["trong",1.96],["chiếc",2.16],["xe",2.36],["phơi",2.52],["nắng",2.72],["nóng",3.24],["như",3.42],["lò",3.60],["nướng",3.76],["nên",4.06],["bạn",4.50],["thử",4.70],["tự",4.96],["chế",5.16],["một",5.44],["cỗ",5.64],["máy",5.84],["thổi",6.08],["ra",6.28],["gió",6.46],["mát",6.62]]],
    ['window', 7.602, 10.641, [["mở",7.44],["cửa",7.80],["sổ",7.94],["chỉ",8.20],["đón",8.48],["thêm",8.62],["gió",8.80],["nóng",8.98],["vậy",9.52],["phải",9.76],["làm",10.04],["cách",10.24],["khác",10.38]]],
    ['evap', 11.141, 14.689, [["đầu",11.12],["tiên",11.30],["bạn",11.90],["giấu",12.02],["sau",12.28],["táp",12.48],["lô",12.72],["một",12.92],["dàn",13.22],["lạnh",13.42],["và",13.66],["một",13.98],["quạt",14.16],["gió",14.32]]],
    ['boil', 15.189, 19.335, [["trong",15.08],["dàn",15.32],["môi",15.92],["chất",16.02],["lạnh",16.22],["sôi",16.44],["ở",16.76],["gần",16.96],["không",17.14],["độ",17.30],["hút",17.84],["nhiệt",17.96],["của",18.20],["gió",18.42],["thổi",18.68],["qua",18.84]]],
    ['comp', 19.835, 22.604, [["muốn",19.78],["dùng",20.00],["lại",20.16],["hơi",20.34],["đó",20.52],["bạn",21.12],["gắn",21.24],["máy",21.42],["nén",21.66],["cho",21.82],["động",22.00],["cơ",22.16],["kéo",22.32]]],
    ['belt', 23.104, 26.451, [["rắc",23.18],["rối",23.34],["máy",23.98],["nén",24.14],["quay",24.30],["mãi",24.56],["muốn",25.12],["tắt",25.18],["phải",25.42],["tháo",25.78],["dây",26.06],["đai",26.24]]],
    ['clutch', 26.951, 29.606, [["thêm",26.95],["ly",27.10],["hợp",27.28],["điện",27.46],["từ",27.60],["bấm",28.12],["nút",28.26],["là",28.46],["máy",28.66],["nén",28.88],["nhả",29.02],["ra",29.28]]],
    ['cond', 30.106, 33.980, [["hơi",30.08],["nén",30.26],["nóng",30.48],["rực",30.68],["nên",31.16],["bạn",31.36],["đặt",31.56],["dàn",31.82],["nóng",31.96],["trước",32.22],["két",32.40],["nước",32.60],["cho",32.80],["gió",33.16],["thổi",33.42],["nguội",33.60]]],
    ['fan', 34.480, 37.378, [["kẹt",34.48],["xe",34.62],["không",35.18],["có",35.28],["gió",35.46],["thêm",36.04],["quạt",36.18],["điện",36.40],["cho",36.66],["dàn",36.88],["nóng",37.08]]],
    ['valve', 37.878, 42.149, [["hơi",37.84],["hoá",38.00],["lỏng",38.22],["chui",38.62],["qua",38.72],["van",38.94],["tiết",39.26],["lưu",39.40],["áp",40.02],["suất",40.14],["tụt",40.28],["mạnh",40.50],["môi",41.06],["chất",41.16],["lạnh",41.36],["hẳn",41.62],["đi",41.84]]],
    ['moist', 42.649, 46.380, [["nhưng",42.62],["hơi",42.84],["ẩm",43.06],["lọt",43.33],["vào",43.60],["sẽ",43.78],["đóng",44.02],["băng",44.20],["ở",44.36],["van",44.52],["còn",45.10],["sinh",45.22],["axít",45.52],["ăn",45.80],["mòn",46.08]]],
    ['drier', 46.880, 48.673, [["thêm",46.80],["bình",47.04],["lọc",47.22],["ga",47.44],["có",47.66],["hạt",47.88],["hút",48.10],["ẩm",48.26]]],
    ['ice', 49.173, 53.032, [["dàn",49.17],["lạnh",49.43],["quá",49.68],["lạnh",49.84],["sẽ",50.14],["đóng",50.34],["băng",50.56],["cảm",51.12],["biến",51.28],["ngắt",51.50],["máy",51.68],["nén",51.88],["ở",52.04],["chừng",52.26],["ba",52.48],["độ",52.70]]],
    ['press', 53.532, 57.049, [["áp",53.53],["quá",53.82],["cao",53.96],["hay",54.38],["mất",54.62],["ga",54.88],["công",55.54],["tắc",55.66],["áp",55.84],["suất",55.98],["cũng",56.21],["ngắt",56.43],["máy",56.66]]],
    ['dust', 57.549, 61.325, [["quạt",57.55],["hút",57.73],["gió",57.92],["ngoài",58.18],["vào",58.48],["kéo",58.78],["theo",59.16],["bụi",59.36],["phấn",60.14],["hoa",60.18],["và",60.54],["khói",60.74],["xe",60.96]]],
    ['mould', 61.825, 64.277, [["bụi",61.83],["bám",62.02],["dàn",62.21],["lạnh",62.40],["ẩm",62.62],["ướt",62.98],["còn",63.24],["sinh",63.52],["mùi",63.78],["mốc",63.94]]],
    ['filter', 64.777, 68.738, [["bạn",64.78],["đặt",64.97],["tấm",65.16],["lọc",65.38],["gió",65.62],["xếp",65.86],["nếp",66.22],["sau",66.50],["hộc",66.70],["đựng",66.88],["đồ",67.06],["mỗi",67.32],["năm",67.78],["thay",68.04],["một",68.28],["lần",68.42]]],
    ['blend', 69.238, 73.134, [["lạnh",69.22],["quá",69.44],["hay",69.76],["kính",70.16],["mờ",70.42],["cửa",71.14],["gió",71.36],["trộn",71.52],["thêm",71.84],["hơi",72.06],["ấm",72.22],["từ",72.46],["két",72.66],["sưởi",72.90]]],
    ['defog', 73.634, 75.775, [["gió",73.76],["đã",73.92],["khô",74.10],["nên",74.40],["kính",74.74],["hết",75.02],["mờ",75.22],["nhanh",75.42]]],
    ['drain', 76.275, 79.203, [["nước",76.24],["ngưng",76.46],["chảy",76.64],["theo",76.98],["ống",77.12],["xả",77.32],["nhỏ",77.56],["tong",78.02],["tong",78.26],["dưới",78.50],["gầm",78.76],["xe",78.92]]],
    ['cold', 79.703, 82.263, [["giờ",79.70],["gió",79.92],["ra",80.14],["cửa",80.30],["chỉ",80.68],["còn",80.92],["chừng",81.10],["năm",81.33],["đến",81.56],["tám",81.78],["độ",82.04]]],
    ['congrats', 82.763, 85.334, [["chúc",82.76],["mừng",82.90],["bạn",83.16],["vừa",83.50],["phát",83.80],["minh",83.96],["ra",84.24],["điều",84.38],["hoà",84.60],["ô",84.88],["tô",85.02]]],  ];
  const DUR = 88.6;
  const NS = LINES.length;                                   // 22 scenes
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
  // start time of the k-th occurrence of word w (lower case, no punctuation) in line id
  function wd(id, w, k = 0) { const ws = LINES[IDX[id]][3]; let n = 0; for (const [x, t] of ws) if (x === w && n++ === k) return t; throw new Error('word ' + w + ' in ' + id); }

  // ---------------- event times ----------------
  const T = {
    hot: wd('hook', 'nóng'), idea: wd('hook', 'cỗ'),
    winDown: [SS('window') + 0.1, wd('window', 'gió') + 0.1], hotAir: wd('window', 'đón'), winUp: [wd('window', 'vậy'), wd('window', 'khác') + 0.3],
    evap: wd('evap', 'dàn'), blower: wd('evap', 'quạt'),
    boil: wd('boil', 'sôi'), absorb: wd('boil', 'hút'),
    comp: wd('comp', 'máy'), compRun: wd('comp', 'động'),
    beltOff: wd('belt', 'tháo'), packard: wd('belt', 'quay'),
    clutch: wd('clutch', 'ly'), engage: wd('clutch', 'điện') + 0.1, button: wd('clutch', 'bấm'), release: wd('clutch', 'nhả'), reEngage: L1('clutch') + 0.2,
    hotGas: wd('cond', 'nóng'), cond: wd('cond', 'dàn'), drive: [SS('cond') + 0.2, wd('fan', 'kẹt')], coolAir: wd('cond', 'gió'),
    jam: wd('fan', 'kẹt'), fan: wd('fan', 'quạt'),
    valve: wd('valve', 'van'), drop: wd('valve', 'tụt'), coldMix: wd('valve', 'lạnh'),
    moist: wd('moist', 'hơi'), ice: wd('moist', 'đóng'), acid: wd('moist', 'axít'),
    drier: wd('drier', 'bình'), absorbW: wd('drier', 'hút'),
    frost: wd('ice', 'đóng'), sensor: wd('ice', 'cảm'), cutIce: wd('ice', 'ngắt'), three: wd('ice', 'ba'), reIce: L1('ice') + 0.1,
    hiP: wd('press', 'quá'), tripHi: wd('press', 'cao') + 0.25, okP: wd('press', 'hay') + 0.05, loP: wd('press', 'mất'), tripLo: wd('press', 'ga') + 0.25, pswitch: SS('press') + 0.3, pswLabel: wd('press', 'công'), cutP: wd('press', 'ngắt'), reP: L1('press') + 0.1,
    dust: wd('dust', 'bụi'), pollen: wd('dust', 'phấn'), smoke: wd('dust', 'khói'), intake: wd('dust', 'quạt'),
    mould: wd('mould', 'bám'), smell: wd('mould', 'mùi'),
    filter: wd('filter', 'tấm'), glove: wd('filter', 'hộc'), year: wd('filter', 'mỗi'),
    cold: wd('blend', 'lạnh'), fog: wd('blend', 'kính'), blend: wd('blend', 'cửa'), heater: wd('blend', 'két'),
    defog: wd('defog', 'gió'), clear: [wd('defog', 'kính'), L1('defog') + 0.3],
    drain: wd('drain', 'ống'), drip1: wd('drain', 'tong'), drip2: wd('drain', 'tong', 1),
    vent: wd('cold', 'gió'), temp: wd('cold', 'năm'),
    congrats: L0('congrats'), reveal: wd('congrats', 'điều'),
  };

  // ---------------- compressor: belt on? clutch engaged? (picture + sound) ----------------
  const BELT_ON = [[T.comp, T.beltOff + 0.05], [SS('clutch') + 0.15, 1e9]];
  // shaft driven (clutch engaged) intervals; before the clutch exists the shaft is driven whenever the belt is on
  const DRIVE = [[T.compRun, T.beltOff + 0.05], [T.engage, T.release], [T.reEngage, T.cutIce], [T.reIce, T.tripHi], [T.okP + 0.2, T.tripLo], [T.reP, 1e9]];
  const inAny = (t, R) => R.some(([a, b]) => t >= a && t < b);
  const CLICKS = [[T.engage, 1], [T.release, 0], [T.reEngage, 1], [T.cutIce, 0], [T.reIce, 1], [T.tripHi, 0], [T.okP + 0.2, 1], [T.tripLo, 0], [T.reP, 1]];
  const W_CRANK = TAU * 1.0;                                // visual: 1 vòng/s (chậm lại)
  const RATIO = 22 / 18;                                    // crank pulley Ø / compressor pulley Ø
  const DT = 1 / 240, NSTEP = Math.ceil(DUR / DT) + 2;
  const AC = new Float64Array(NSTEP), AP = new Float64Array(NSTEP), AH = new Float64Array(NSTEP), FL = new Float64Array(NSTEP), AF = new Float64Array(NSTEP), AB = new Float64Array(NSTEP), RUN = new Float32Array(NSTEP);
  {
    let ac = 0, ap = 0, ah = 0, fl = 0, af = 0, ab = 0, wp = 0, wh = 0, wf = 0, wb = 0;
    for (let k = 0; k < NSTEP; k++) {
      const t = k * DT;
      const crank = t >= T.comp - 0.6 ? W_CRANK : 0;
      const belt = inAny(t, BELT_ON);
      wp += ((belt ? crank * RATIO : 0) - wp) * (1 - Math.exp(-DT * (belt ? 8 : 2.2)));
      const drv = inAny(t, DRIVE) && belt;
      wh += ((drv ? wp : 0) - wh) * (1 - Math.exp(-DT * (drv ? 14 : 3.5)));
      const fanOn = t >= T.fan;
      wf += ((fanOn ? TAU * 3 : 0) - wf) * (1 - Math.exp(-DT * 3));
      const blowOn = t >= T.blower;
      wb += ((blowOn ? TAU * 2.2 : 0) - wb) * (1 - Math.exp(-DT * 3));
      ac += crank * DT; ap += wp * DT; ah += wh * DT; af += wf * DT; ab += wb * DT;
      const run = wh / (W_CRANK * RATIO);
      fl += 30 * run * DT;
      AC[k] = ac; AP[k] = ap; AH[k] = ah; FL[k] = fl; AF[k] = af; AB[k] = ab; RUN[k] = run;
    }
  }
  const tab = (A, t) => { const f = clamp(t / DT, 0, NSTEP - 1.001), i = Math.floor(f); return lerp(A[i], A[i + 1], f - i); };
  const crankAng = (t) => tab(AC, t), pulleyAng = (t) => tab(AP, t), hubAng = (t) => tab(AH, t), flow = (t) => tab(FL, t), run = (t) => tab(RUN, t);
  const fanAng = (t) => tab(AF, t), blowAng = (t) => tab(AB, t);
  const fanSpd = (t) => clamp((t - T.fan) / 0.4), blowSpd = (t) => clamp((t - T.blower) / 0.4);
  const beltOn = (t) => inAny(t, BELT_ON);

  // cabin heat 1 = parked in the sun (≈ 47 °C air), falls once the loop is complete and the vent air is cold
  const heat = (t) => 1 - 0.25 * sm(seg(t, T.coldMix, SS('cold'))) - 0.55 * sm(seg(t, SS('cold'), T.temp + 0.6));

  // drain drops (scene 20): [spawn, fall time]; 'tong tong' words land exactly on two of them
  const DRIPS = [];
  for (let t = T.drain + 0.2; t < SE('drain') - 0.2; t += 0.46) DRIPS.push([t, 0.32]);
  DRIPS.push([T.drip1 - 0.32, 0.32], [T.drip2 - 0.32, 0.32]);
  DRIPS.sort((a, b) => a[0] - b[0]);

  // ---------------- sound events [time, kind, value] ----------------
  const EVENTS = [];
  const PARTS = [[T.evap, 0], [T.comp, 1], [T.clutch, 2], [T.cond, 3], [T.fan, 4], [T.valve, 5], [T.drier, 6], [T.sensor, 7], [T.pswitch, 8], [T.filter, 9], [T.blend, 10], [T.drain, 11]];
  for (const [t, v] of PARTS) EVENTS.push([t, 'part', v]);
  for (const [t, v] of CLICKS) EVENTS.push([t, 'click', v]);
  EVENTS.push([T.beltOff + 0.05, 'belt', 0], [T.blower, 'whirr', 0], [T.fan, 'whirr', 1], [T.drop, 'hiss', 0], [T.ice, 'crackle', 0], [T.frost, 'crackle', 1]);
  EVENTS.push([T.hot, 'hero', 0], [T.boil, 'hero', 1], [T.three, 'hero', 2], [T.temp, 'hero', 3], [T.idea, 'idea', 0], [T.congrats, 'congrats', 0], [T.reveal, 'reveal', 0]);
  EVENTS.push([T.packard, 'tag', 0], [T.acid, 'tag', 1], [T.smell, 'tag', 2]);
  for (const d of DRIPS) EVENTS.push([d[0] + d[1], 'drip', 0]);

  G.DH = { DUR, S, NS, LINES, T, scene, sid, wd, L0, L1, SS, SE, crankAng, pulleyAng, hubAng, flow, run, fanAng, blowAng, fanSpd, blowSpd, beltOn, heat, DRIPS, EVENTS, CLICKS, clamp, seg, sm, lerp };
})(typeof window !== 'undefined' ? window : globalThis);
