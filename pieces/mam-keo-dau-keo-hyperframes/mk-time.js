// Shared clock for "Nối đầu kéo với thùng hàng: bạn thử từng cách" — picture + sound. Pure functions of t (s), no randomness.
// Narration is LOCKED (voice.json → mk-lines.js, speech 0,90–138,87 s): 26 lines, one scene per line. Each scene starts 0,15 s before
// its line's t0 (the end card starts exactly on the reveal line). Key words (wd()) trigger the visual events.
// World units: 1 px = 10 mm. Side view: x forward (tractor faces right), y down, ground y = 1450. Top view: x forward, y lateral.
(function (G) {
  const LINES = G.MKL;
  const DUR = 144.5;
  const NS = LINES.length;
  const IDX = {}; LINES.forEach((l, i) => (IDX[l[0]] = i));
  const S = LINES.map((l, i) => (i === 0 ? 0 : l[0] === 'reveal' ? l[1] : +(l[1] - 0.15).toFixed(3))); S.push(DUR);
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
    rope: wd('rope', 'sợi'),
    run: wd('jerk', 'chạy'), taut: wd('jerk', 'căng'), snap: wd('jerk', 'phựt'), yank: wd('jerk', 'giật'),
    brake: wd('bump', 'phanh'), slack: wd('bump', 'chùng'), lunge: wd('bump', 'lao'), crash: wd('bump', 'sầm'),
    pull: wd('ropewhy', 'kéo'), push: wd('ropewhy', 'đẩy'), back: wd('ropewhy', 'lùi'),
    bar: wd('bar', 'thanh'), pins: wd('bar', 'chốt'),
    bRun: wd('barok', 'chạy'), bBrake: wd('barok', 'phanh'),
    turnL: wd('turntable', 'rẽ'), ring: wd('turntable', 'vòng'), horse: wd('turntable', 'ngựa'),
    two: wd('sway', 'hai'), fast: wd('sway', 'nhanh'), wag: wd('sway', 'lắc'), rev: wd('sway', 'lùi'), fold: wd('sway', 'bẻ'),
    spin: wd('slip', 'quay'), light: wd('slip', 'nhẹ'),
    drop: wd('idea', 'bỏ'), place: wd('idea', 'đặt'), back2: wd('idea', 'lưng'),
    press: wd('grip', 'đè'), n16: wd('grip', 'mười'), grip: wd('grip', 'bám'),
    short: wd('onepivot', 'ngắn'), one: wd('onepivot', 'một'), rev2: wd('onepivot', 'lùi'),
    plate: wd('plate', 'tấm'), wide: wd('plate', 'rộng'), bolt: wd('plate', 'bắt'),
    pin: wd('pin', 'chốt'), n5: wd('pin', 'năm'), insert: wd('pin', 'cắm'),
    pivot: wd('turn', 'xoay'), steer: wd('turn', 'bẻ'), square: wd('turn', 'vuông'),
    tilt: wd('tilt', 'chúc'), up: wd('tilt', 'dốc'), down: wd('tilt', 'dốc', 1),
    heavy: wd('heavy', 'nặng'), lift: wd('heavy', 'nhấc'), drop2: wd('heavy', 'thả'),
    slot: wd('slot', 'rãnh'), sRev: wd('slot', 'lùi'), slide: wd('slot', 'trượt'),
    centre: wd('jaws', 'tới'), shut: wd('jaws', 'sập'), hug: wd('jaws', 'ôm'),
    lever: wd('lock', 'gạt'), safety: wd('lock', 'cài'), nudge: wd('lock', 'nhích'), ok: wd('lock', 'chắc'),
    unhook: wd('legs', 'tháo'), lose: wd('legs', 'mất'), legs: wd('legs', 'chân'), crank: wd('legs', 'quay'), ground: wd('legs', 'đất'),
    lBrake: wd('lines', 'phanh'), hoses: wd('lines', 'hai'), cable: wd('lines', 'dây'),
    red: wd('red', 'đỏ'), off: wd('red', 'tuột'), rBrake: wd('red', 'phanh'), squeeze: wd('red', 'bóp'), still: wd('red', 'đứng'),
    grease: wd('grease', 'bôi'), gTurn: wd('grease', 'xoay'),
    dRev: wd('drive', 'lùi'), clack: wd('drive', 'cạch'), joined: wd('drive', 'nối'), dPull: wd('drive', 'kéo'), n48: wd('drive', 'bốn'), roll: wd('drive', 'lăn'),
    reveal: L0('reveal'), name: wd('reveal', 'mâm'),
  };

  // view of each scene: side (shared side view) or top (seen from above)
  const TOPV = { turntable: 1, sway: 1, turn: 1, slot: 1, jaws: 1, lock: 1, grease: 1 };
  const view = (id) => (TOPV[id] ? 'top' : 'side');

  // ---------------- side-view state per scene ----------------
  // Bf: trailer front x · tdx: tractor shift · rdy: trailer lift · vref: road speed (px/s, + = forward) · rope / bar / dolly alpha
  // legs: 0 up … 1 down · legA: legs drawn · tp: tractor pitch (deg, about the plate pivot) · spinX: extra drive-wheel spin (rad/s)
  // brake: tractor brake lights · tbrake: trailer spring brake applied · ax3: extra trailer axles · slope: road slope (deg)
  const BASE = { Bf: 270, tdx: 0, rdy: 0, vref: 0, rope: 0, bar: 0, dolly: 1, dollyDy: 0, legs: 0, legA: 0, tp: 0, spinX: 0, brake: 0, tbrake: 0, ax3: 0, slope: 0, plate: 0, pinA: 0, crank: 0 };
  const jolt = (d, a = 10) => (d <= 0 ? 0 : a * Math.exp(-d * 4.5) * Math.sin(d * 15));
  function sideRaw(id, t) {
    const s = Object.assign({}, BASE);
    switch (id) {
      case 'rope': s.rope = sm(seg(t, T.rope - 0.4, T.rope + 0.3)); break;
      case 'jerk': s.rope = 1; s.tdx = 48 * sm(seg(t, T.run, T.taut + 0.1)); s.vref = 260 * sm(seg(t, T.snap, T.snap + 1.6)); s.Bf = 270 + jolt(t - T.snap, 9); break;
      case 'bump': {
        s.rope = 1; s.tdx = 48; s.brake = seg(t, T.brake - 0.1, T.brake + 0.1);
        s.vref = 260 * (1 - sm(seg(t, T.brake, T.brake + 1.3)));
        const u = seg(t, T.brake + 0.25, T.crash), d = t - T.crash;
        s.Bf = 270 + (d < 0 ? 158 * u * u : 150 + 8 * Math.exp(-d * 5) * Math.cos(d * 13));
        break;
      }
      case 'ropewhy': {
        s.rope = 1; s.Bf = 270;
        s.tdx = t < T.push ? lerp(-102, 48, sm(seg(t, T.pull - 0.5, T.pull + 0.5))) : t < T.back ? lerp(48, -50, sm(seg(t, T.push - 0.2, T.push + 0.6))) : lerp(-50, -96, sm(seg(t, T.back - 0.1, T.back + 1.2)));
        break;
      }
      case 'bar': s.rope = 1 - sm(seg(t, T.bar - 0.6, T.bar)); s.bar = sm(seg(t, T.bar - 0.3, T.bar + 0.4)); s.tdx = 20; break;
      case 'barok': {
        s.bar = 1; s.tdx = 20;
        s.vref = t < T.bBrake ? 280 * sm(seg(t, T.bRun - 0.2, T.bRun + 1.4)) : 280 * (1 - sm(seg(t, T.bBrake, T.bBrake + 1.6)));
        s.brake = seg(t, T.bBrake - 0.1, T.bBrake + 0.1) * (1 - seg(t, T.bBrake + 2.4, T.bBrake + 2.6));
        break;
      }
      case 'slip': s.bar = 1; s.tdx = 20; s.slope = 5; s.spinX = 26 * sm(seg(t, T.spin - 0.6, T.spin + 0.3)); break;
      case 'idea': {
        s.bar = 1 - sm(seg(t, T.drop, T.drop + 0.6)); s.dolly = 1 - sm(seg(t, T.drop + 0.3, T.place + 0.1)); s.dollyDy = 40 * sm(seg(t, T.drop + 0.3, T.place + 0.1));
        const u = sm(seg(t, T.place - 0.2, T.back2 + 0.5)); s.Bf = lerp(270, 632, u); s.rdy = -18 * Math.sin(Math.PI * u); s.tdx = lerp(20, 0, u);
        s.plate = sm(seg(t, T.back2 + 0.3, T.back2 + 0.8)); s.pinA = s.plate; break;
      }
      case 'grip': s.Bf = 632; s.dolly = 0; s.plate = 1; s.pinA = 1; s.vref = 220 * sm(seg(t, T.grip - 0.1, T.grip + 1.6)); break;
      case 'onepivot': s.Bf = 632; s.dolly = 0; s.plate = 1; s.pinA = 1; s.vref = t < T.rev2 ? 220 : lerp(220, -110, sm(seg(t, T.rev2 - 0.6, T.rev2 + 0.9))); break;
      case 'plate': s.Bf = 632; s.dolly = 0; s.plate = 1; s.pinA = 1; break;
      case 'pin': s.Bf = 632; s.dolly = 0; s.plate = 1; s.pinA = 1; s.rdy = -22 * (1 - sm(seg(t, T.insert - 0.1, T.insert + 1.1))); break;
      case 'tilt': {
        s.Bf = 632; s.dolly = 0; s.plate = 1; s.pinA = 1;
        s.tp = t < T.up + 0.4 ? -8 * sm(seg(t, T.tilt - 0.2, T.up + 0.3)) : lerp(-8, 8, sm(seg(t, T.up + 0.4, T.down + 0.4)));
        break;
      }
      case 'heavy': s.Bf = 632; s.dolly = 0; s.plate = 1; s.pinA = 1; s.tdx = 900; s.legs = 1; s.legA = 0.4; break;
      case 'legs': {
        s.Bf = 632; s.dolly = 0; s.plate = 1; s.pinA = 1; s.legA = 1;
        s.legs = sm(seg(t, T.crank, T.ground + 0.1)); s.crank = seg(t, T.crank, T.ground + 0.1) * 5;
        s.tdx = 420 * Math.pow(seg(t, T.ground + 0.25, SE('legs') + 0.6), 2);
        break;
      }
      case 'lines': s.Bf = 632; s.dolly = 0; s.plate = 1; s.pinA = 1; s.legA = 0.4; break;
      case 'red': {
        s.Bf = 632; s.dolly = 0; s.plate = 1; s.pinA = 1; s.legA = 0.4;
        s.tbrake = sm(seg(t, T.squeeze - 0.5, T.squeeze + 0.2)); s.vref = 120 * (1 - sm(seg(t, T.squeeze - 0.4, T.squeeze + 0.9)));
        break;
      }
      case 'drive': {
        s.Bf = 632; s.dolly = 0; s.plate = 1; s.pinA = 1; s.legA = 0.55; s.ax3 = sm(seg(t, SS('drive') + 0.1, SS('drive') + 0.7));
        s.tdx = 430 * Math.pow(1 - seg(t, SS('drive') + 0.15, T.clack), 1.7);
        s.legs = 1 - sm(seg(t, T.clack + 0.15, T.joined + 0.3));
        s.vref = 820 * sm(seg(t, T.joined - 0.1, T.joined + 3.0));
        break;
      }
      case 'reveal': s.Bf = 632; s.dolly = 0; s.plate = 1; s.pinA = 1; s.legA = 0.55; s.ax3 = 1; s.vref = lerp(820, 380, sm(seg(t, T.reveal, T.reveal + 3))); break;
      default: break;
    }
    return s;
  }
  // blend from the previous side scene over the first 0,6 s of a scene (no jumps at cuts)
  function side(t) {
    const sc = scene(t), id = LINES[sc - 1][0], s = sideRaw(id, t);
    if (sc > 1 && t < S[sc - 1] + 0.6) {
      let p = sc - 1; while (p > 1 && view(LINES[p - 1][0]) !== 'side') p--;
      const pid = LINES[p - 1][0];
      if (view(pid) === 'side' && p === sc - 1) {
        const q = sideRaw(pid, S[sc - 1] - 1e-3), w = sm(seg(t, S[sc - 1], S[sc - 1] + 0.6));
        for (const k in s) if (k !== 'vref' && k !== 'spinX' && k !== 'crank') s[k] = lerp(q[k], s[k], w);
      }
    }
    return s;
  }

  // ---------------- integrate road distance and wheel angles ----------------
  const DT = 1 / 120, NSTEP = Math.ceil(DUR / DT) + 2;
  const XS = new Float64Array(NSTEP), WT = new Float64Array(NSTEP), WD = new Float64Array(NSTEP), WR = new Float64Array(NSTEP), CR = new Float64Array(NSTEP);
  {
    let xs = 0, wt = 0, wd2 = 0, wr = 0, cr = 0, prev = side(0);
    for (let k = 0; k < NSTEP; k++) {
      const t = k * DT, s = side(t);
      const vT = s.vref + (s.tdx - prev.tdx) / DT, vR = s.vref + (s.Bf - prev.Bf) / DT;
      xs += s.vref * DT; wt += vT / 52 * DT; wd2 += (vT / 52 + s.spinX) * DT; wr += (s.tbrake > 0.9 ? 0 : vR / 50) * DT;
      cr += Math.abs(s.legs - prev.legs) / DT * 14 * DT;
      XS[k] = xs; WT[k] = wt; WD[k] = wd2; WR[k] = wr; CR[k] = cr; prev = s;
    }
  }
  const tab = (A, t) => { const f = clamp(t / DT, 0, NSTEP - 1.001), i = Math.floor(f); return lerp(A[i], A[i + 1], f - i); };
  const roadX = (t) => tab(XS, t), wheelT = (t) => tab(WT, t), wheelD = (t) => tab(WD, t), wheelR = (t) => tab(WR, t), crankAng = (t) => tab(CR, t);
  // road speed for sound (px/s)
  const speed = (t) => side(t).vref;

  // ---------------- top-view poses ----------------
  // turntable: tractor yaw (deg) about its rear-axle centre; sway: dolly angle φ and trailer yaw θ (deg); turn: tractor yaw about the pin
  const turnYaw = (t) => -22 * sm(seg(t, T.turnL - 0.3, T.ring + 1.2));
  function swayAng(t) {
    if (t < T.rev - 0.3) { const a = sm(seg(t, T.fast - 0.6, T.fast + 0.6)); const w = Math.sin((t - T.fast) * 4.2); return [-7 * a * w, 9 * a * Math.sin((t - T.fast) * 4.2 - 0.9)]; }
    const u = sm(seg(t, T.rev, T.fold + 0.9)), w = 1 - sm(seg(t, T.rev - 0.3, T.rev + 0.4));
    const wPrev = Math.sin((T.rev - 0.3 - T.fast) * 4.2);
    return [-7 * wPrev * w - 24 * u, 9 * Math.sin((T.rev - 0.3 - T.fast) * 4.2 - 0.9) * w + 34 * u];
  }
  const laneX = (t) => { const id = sid(t); if (id === 'sway') return t < T.rev ? (t - SS('sway')) * 420 : (T.rev - SS('sway')) * 420 - (t - T.rev) * 90; return 0; };
  const steerYaw = (t) => -88 * sm(seg(t, T.pivot - 0.2, T.square + 0.6));
  // slot: tractor shift (px, + = forward) while reversing under the pin; pin lateral offset guided by the V
  const slotDx = (t) => 62 * (1 - sm(seg(t, T.sRev - 0.4, T.slide + 1.0)));
  const jawOpen = (t) => { const id = sid(t); if (id === 'slot') return 1; if (id === 'jaws') return 1 - Math.pow(seg(t, T.shut - 0.12, T.shut), 2); return 0; };
  const leverU = (t) => (sid(t) === 'lock' ? sm(seg(t, T.lever - 0.1, T.lever + 0.5)) : sid(t) === 'jaws' ? 0 : 1);
  const safetyU = (t) => (sid(t) === 'lock' ? sm(seg(t, T.safety, T.safety + 0.5)) : 0);
  const nudgeDx = (t) => (sid(t) === 'lock' ? 4 * sm(seg(t, T.nudge, T.nudge + 0.8)) : 0);
  const greaseU = (t) => sm(seg(t, T.grease - 0.2, T.gTurn));
  const greaseYaw = (t) => 10 * sm(seg(t, T.gTurn - 0.2, SE('grease') - 0.3));

  // ---------------- sound events [time, kind, value] ----------------
  const EVENTS = [
    [T.rope, 'part', 0], [T.snap, 'snap', 0], [T.yank, 'creak', 0], [T.crash, 'crash', 0], [T.push + 0.2, 'down', 0], [T.back + 0.4, 'down', 1],
    [T.bar, 'part', 1], [T.pins, 'tick', 0], [T.ring, 'part', 2], [T.two, 'hero', 0], [T.light, 'hero', 1], [T.place - 0.2, 'idea', 0],
    [T.back2 + 0.5, 'thud', 0], [T.n16, 'hero', 2], [T.one, 'hero', 3], [T.plate, 'part', 3], [T.wide, 'hero', 4], [T.pin, 'part', 4], [T.insert + 1.0, 'clunk', 0],
    [T.square, 'hero', 5], [T.up, 'hero', 6], [T.lift, 'strain', 0], [T.slot, 'part', 5], [T.slide + 0.4, 'scrape', 0], [T.shut, 'clack', 0],
    [T.lever + 0.4, 'clank', 0], [T.safety + 0.45, 'tick', 1], [T.nudge + 0.7, 'clunk', 1], [T.ok, 'hero', 7], [T.legs, 'part', 6],
    [T.hoses, 'part', 7], [T.hoses + 0.8, 'part', 8], [T.off, 'pop', 0], [T.squeeze, 'brake', 0], [T.grease, 'part', 9], [T.clack, 'clack', 1], [T.n48, 'hero', 8],
    [T.reveal, 'reveal0', 0], [T.name, 'reveal', 0],
  ];
  // landing-leg crank: one ratchet click every 0,12 rad of handle turn
  { let last = 0; for (let k = 1; k < NSTEP; k++) { const c = CR[k]; if (c - last >= 0.9) { EVENTS.push([k * DT, 'ratchet', 0]); last = c; } } }

  G.MK = { DUR, S, NS, LINES, T, scene, sid, wd, L0, L1, SS, SE, view, side, sideRaw, roadX, wheelT, wheelD, wheelR, crankAng, speed,
    turnYaw, swayAng, laneX, steerYaw, slotDx, jawOpen, leverU, safetyU, nudgeDx, greaseU, greaseYaw, EVENTS, clamp, seg, sm, lerp };
})(typeof window !== 'undefined' ? window : globalThis);
