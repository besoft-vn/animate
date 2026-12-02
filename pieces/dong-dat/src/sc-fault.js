// =====================================================================
//  sc-fault.js — screen C, THE FAULT FROM ABOVE (Reid's elastic rebound): lock → bend → years (one continuous picture,
//  no bridges: every era calls f_field() which is a pure function of TT) and payoff (opens on the SLAM, complete on its
//  first frame: the fence straight but OFFSET at the fault, the yellow burst = the energy released).
//  LEFT block tan moves UP the page, RIGHT block sage moves DOWN. Yellow = stored strain energy / its release only.
//  All top-level names start with f_.
// =====================================================================
const f_T = {
  hai: VW('lock', 'hai'), giap: VW('lock', 'giáp'), ma: VW('lock', 'ma'), dinh: VW('lock', 'dính'), khong: VW('lock', 'không'),
  van: VW('bend', 'vẫn'), day: VW('bend', 'đẩy'), da: VW('bend', 'đá'), cong: VW('bend', 'cong'), thanh: VW('bend', 'thanh'), uon: VW('bend', 'uốn'),
  hang: VW('years', 'hàng'), tram: VW('years', 'trăm'), nang: VW('years', 'năng'), don: VW('years', 'dồn'),
  truot: VW('payoff', 'trượt'), bat: VW('payoff', 'bật'), xa: VW('payoff', 'xả'), choc: VW('payoff', 'chốc'),
};
const f_HOLD = snap8(VL('years').t1) + 0.05;          // ≈ 29.25: the pause, everything holds
const f_OFF = ET('focus') - 0.5;                       // 36.75: payoff labels gone, field still-ish for the bridge
const f_B0 = f_T.da, f_B1 = 29.2;                      // the bend grows from "đá" to the end of the voice
const f_BP = Math.log(0.4) / Math.log(1 - (ET('years') - f_B0) / (f_B1 - f_B0));   // so bend = 0.6 exactly at the seam
// the elastic bend (0..1) at time t — one curve across bend + years (0.6 at the bend → years seam, 1.0 in the pause)
const f_bend = (t) => (t <= f_B0 ? 0 : 1 - (1 - seg(t, f_B0, f_B1)) ** f_BP);
const f_RAIL = '#8a5a33';

// a label written on at t0 (over d), faded out over [t1 - 0.3, t1]
function f_label(str, x, y, size, t0, t1, o = {}) {
  const f = t1 == null ? 1 : 1 - seg(TT, t1 - 0.3, t1); if (TT < t0 || f <= 0) return null;
  let r = null;
  alphaDo(f, () => { r = label(str, x, y, size, { reveal: o.now ? 1 : ev(t0, o.d ?? 0.35), key: 'f_lb' + str, align: o.align, col: o.col }); });
  return r;
}
// the fence (rail + posts) for bend/slip, written on from the left (part); split at the fault
function f_fence(bend, slip, part = 1, key = 'f_fn') {
  if (part <= 0.01) return;
  const xEnd = 100 + 880 * part, xs = []; for (let x = 100; x <= 980; x += 10) xs.push(x);
  const L = xs.filter((x) => x < FAULT_X && x <= xEnd).map((x) => [x, fenceY(x, bend, slip)]);
  const R = xs.filter((x) => x > FAULT_X && x <= xEnd).map((x) => [x, fenceY(x, bend, slip)]);
  if (slip === 0 && xEnd > FAULT_X) {                 // locked: the rail runs continuous THROUGH the fault
    const P = [...L, [FAULT_X, fenceY(FAULT_X - 0.01, bend, 0)], ...R];
    gline(P, { w: 6, col: f_RAIL, key: key + 'r', amp: 0.4 });
  } else {
    L.push([FAULT_X - 3, fenceY(FAULT_X - 0.01, bend, slip)]);
    if (L.length > 1) gline(L, { w: 6, col: f_RAIL, key: key + 'rl', amp: 0.4 });
    if (xEnd > FAULT_X) { R.unshift([FAULT_X + 3, fenceY(FAULT_X + 0.01, bend, slip)]); if (R.length > 1) gline(R, { w: 6, col: f_RAIL, key: key + 'rr', amp: 0.4 }); }
  }
  for (let x = 100; x <= xEnd; x += 70) {
    if (Math.abs(x - FAULT_X) < 20) continue;
    const y = fenceY(x, bend, slip);
    gfill(loopPts(x, y, 11, 11, 0, 0, 12), f_RAIL, { key: key + 'p' + x });
    gline(loopPts(x, y, 11, 11, 0.05), { w: 3.5, key: key + 'po' + x, second: false });
  }
}
// the yellow strain glow: a soft band hugging the BENT part of the fence (only where it is bent), strength g 0..1
function f_glow(bend, g, key = 'f_gw') {
  if (g <= 0.01) return;
  const top = [], bot = [];
  for (let x = FAULT_X - 330; x <= FAULT_X + 330; x += 15) {
    const d = Math.abs(x - FAULT_X), taper = Math.cos(Math.PI / 2 * Math.min(1, d / 330)) ** 0.7;
    const h = (12 + 30 * g) * taper * (1 + 0.08 * Math.sin(TT * 4 + x * 0.02)), y = fenceY(x, bend, 0);
    top.push([x, y - h]); bot.push([x, y + h]);
  }
  const P = [...top, ...bot.reverse()];
  gfill(P, COL.energy, { key: key + 'f', a: 0.35 + 0.35 * g });
  scribbleFill(P, COL.energy, { key: key + 's', gap: 12, w: 5, base: 0.3, a: 0.5 + 0.5 * g });
}
// a small graphite padlock on the fault (k pops it in)
function f_lock(x, y, k, key = 'f_pl') {
  if (k <= 0.01) return;
  const s = EZ.back(k);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(0.06 * Math.sin(TT * 2.2));
  gline(arcPts(0, -20, 17, Math.PI, TAU, 10), { w: 6, col: SK.graph, key: key + 'sh', second: false });
  const Bd = [[-27, -20], [27, -20], [27, 22], [-27, 22]];
  gfill(Bd, SK.sheet, { key: key + 'bf' });
  gline(closeP(Bd), { w: 5, col: SK.ink, key: key + 'bo' });
  gline([[0, -6], [0, 8]], { w: 5, col: SK.ink, key: key + 'kh', second: false });
  ctx.restore();
}
// the bamboo inset: a taped card, two hands bending a bamboo stick (bow 0..1); a = card alpha
function f_bamboo(cx, cy, bow, a) {
  alphaDo(a, () => {
    const w = 330, h = 190, C = sketchBox(cx - w / 2, cy - h / 2, w, h, 14);
    gfill(C, SK.sheet, { key: 'f_bbc' });
    gline(C, { w: 4, col: SK.graph, key: 'f_bbo', second: false });
    tapeStrip(cx, cy - h / 2, 110, 0.05, 'f_bbt', 34);
    const half = 120, sag = 70 * bow, P = [];
    for (let i = 0; i <= 16; i++) { const u = i / 16 * 2 - 1; P.push([cx + half * u * (1 - 0.12 * bow * u * u), cy + 20 - sag * (1 - u * u)]); }
    // the stick: a thick wood stroke with an ink edge and node marks
    gline(P, { w: 20, col: SK.ink, key: 'f_bbe', second: false, amp: 0.3 });
    gline(P, { w: 13, col: '#c9b06a', key: 'f_bbs', second: false, amp: 0.3 });
    [4, 8, 12].forEach((i) => { const [x, y] = P[i], [x2, y2] = P[i + 1], an = Math.atan2(y2 - y, x2 - x) + Math.PI / 2; gline([[x - Math.cos(an) * 10, y - Math.sin(an) * 10], [x + Math.cos(an) * 10, y + Math.sin(an) * 10]], { w: 3.5, key: 'f_bbn' + i, second: false }); });
    // two fists at the ends (graphite mittens), tilted with the stick
    [[0, 1], [16, -1]].forEach(([i, s]) => {
      const [x, y] = P[i], tilt = s * (0.15 + 0.55 * bow);
      ctx.save(); ctx.translate(x, y); ctx.rotate(-tilt);
      const M = loopPts(0, 4, 24, 20, 0, 0, 16);
      gfill(M, SK.sheet, { key: 'f_bbh' + i });
      gline(closeP(M), { w: 4, col: SK.ink, key: 'f_bbho' + i, second: false });
      for (let k = -1; k <= 1; k++) gline([[-s * 6 + k * 9, -10], [-s * 6 + k * 9, 6]], { w: 2.5, col: SK.graph, key: 'f_bbf' + i + k, second: false });
      gline([[s * 16, 18], [s * 30, 50]], { w: 4, col: SK.ink, key: 'f_bba' + i, second: false });   // the wrist/arm
      ctx.restore();
    });
    // two little bend arrows (the push at the ends)
    [[-1, 0], [1, 16]].forEach(([s, i]) => {
      const [x, y] = P[i];
      arrowPencil(arcPts(x + s * 6, y - 40, 34, s < 0 ? Math.PI * 1.15 : -Math.PI * 0.15, s < 0 ? Math.PI * 1.55 : -Math.PI * 0.55, 8), 1, { key: 'f_bbw' + i, w: 3.5 });
    });
  });
}

// ---------------------------------------------------------------------
//  The shared picture of lock → bend → years. A pure function of TT, so the seams at 18.25 and 24.5 never jump.
// ---------------------------------------------------------------------
function f_field() {
  sketchPage({ grid: 'plain' });
  const t = TT, still = t >= f_HOLD;                  // the pause: hold the picture
  const tq = still ? f_HOLD : t;                      // the time the moving parts see
  const bend = f_bend(tq);
  const locked = EZ.o2(seg(t, f_T.ma, f_T.ma + 0.6));
  faultField({ bend, slip: 0, locked, push: 0, posts: 0 });
  // the strain energy (yellow) on the bent part, growing with the bend
  f_glow(bend, clamp((bend - 0.08) / 0.92) ** 1.2);
  // the fence: written on in the first second (field already in place for the bridge)
  f_fence(bend, 0, EZ.io(seg(t, ET('lock') + 0.45, ET('lock') + 1.5)));
  // the padlock on "dính chặt"
  f_lock(FAULT_X, 698, seg(t, f_T.dinh, f_T.dinh + 0.45));
  // the push arrows (left ↑ tan, right ↓ sage), growing on "hai mảng", then pulsing: they keep pushing
  const pk = EZ.o3(seg(t, f_T.hai - 0.1, f_T.hai + 0.5));
  const pu = still ? 0 : Math.sin(TAU * (tq - f_T.hai) / 1.0) * seg(t, f_T.hai + 0.5, f_T.hai + 1.0);
  const amp = 14 + 6 * seg(t, ET('bend'), ET('bend') + 1);
  const oL = -amp * Math.max(0, pu), oR = amp * Math.max(0, pu);
  bigArrow(200, 725 + oL, 200, 505 + oL, { col: COL.plateA, w: 44, part: pk, key: 'f_aL' });
  bigArrow(905, 960 + oR, 905, 1175 + oR, { col: COL.plateB, w: 44, part: pk, key: 'f_aR' });
  // labels: "đứt gãy" (persists), "ma sát" (persists while locked)
  if (f_label('đứt gãy', 395, 568, 56, f_T.giap, null)) arrowPencil([[492, 552], [528, 558]], ev(f_T.giap + 0.3, 0.25), { key: 'f_dga', w: 4 });
  if (f_label('ma sát', 420, 1190, 56, f_T.ma + 0.1, null)) arrowPencil([[496, 1170], [522, 1156]], ev(f_T.ma + 0.4, 0.25), { key: 'f_msa', w: 4 });
  // the bamboo inset on "thanh tre" (upper right, away from the fence), the stick bending with the fence
  const ba = seg(t, f_T.thanh - 0.2, f_T.thanh + 0.15) * (1 - seg(t, 26.3, 26.7));
  if (ba > 0.01) f_bamboo(770, 642, 0.35 + 0.5 * EZ.io(seg(t, f_T.thanh, f_T.uon + 0.6)) + 0.06 * Math.sin(TT * 3), ba);
  // the year counter "10… 100 năm" (upper right), ticking on "hàng chục … hàng trăm"
  if (t >= f_T.hang - 0.05) {
    const n = Math.round(lerp(10, 100, EZ.io(seg(tq, f_T.hang + 0.3, f_T.tram + 0.35))) / 10) * 10;
    const rx = 905, y = 478, s1 = n + ' năm';
    alphaDo(1, () => label(s1, rx, y, 56, { align: 'right', reveal: ev(f_T.hang - 0.05, 0.3), key: 'f_yrn' }));
    if (n >= 100) {
      const w1 = letterW('100 năm', 56, 'hand');
      label('10…', rx - w1 - 16, y, 56, { align: 'right', reveal: ev(f_T.tram + 0.35, 0.3), key: 'f_yr10' });
    }
  }
  // "năng lượng": ink lettering on a yellow highlighter swipe (yellow = the stored energy), pointing at the glow
  if (t >= f_T.nang - 0.05) {
    const [x0, x1] = [680 - letterW('năng lượng', 58, 'hand') / 2, 680 + letterW('năng lượng', 58, 'hand') / 2];
    highlight(x0, x1, 1012 - 16, 34, ev(f_T.nang + 0.3, 0.35), { key: 'f_nlh', col: COL.energy });
    f_label('năng lượng', 680, 1012, 58, f_T.nang - 0.05, null);
    arrowPencil([[610, 962], [585, 905]], ev(f_T.nang + 0.4, 0.25), { key: 'f_nla', w: 4 });
  }
  // the hero: walks in to HERO_FENCE early in lock, then stands and watches (look, breathe, sweat in years)
  const wk = EZ.io(seg(t, ET('lock') + 0.55, ET('lock') + 2.2));
  const hx = lerp(-70, HERO_FENCE[0], wk), walking = wk > 0 && wk < 1;
  const br = still ? 0 : Math.sin(TT * 2.6) * 0.03;
  let look = [0.5, -0.8], mood = 'calm';
  if (t < ET('lock') + 2.2) look = [1, 0];
  else if (t < f_T.dinh) look = [0.8, -0.5];
  else if (t < ET('bend')) look = [0.9, -0.6];
  else if (t > f_T.thanh - 0.1 && t < 26.3) look = [1, -1];
  else if (t >= ET('years')) { look = [0.6 + 0.3 * Math.sin(Math.min(tq, f_HOLD) * 1.3), -0.7]; mood = 'puzzled'; }
  if (t >= f_T.cong && t < f_T.thanh - 0.1) mood = 'puzzled';
  hero(hx, HERO_FENCE[1] - (walking ? 6 * Math.abs(Math.sin(TT * 9)) : 0), HR_C, { key: 'f_hero', legs: true, step: walking ? Math.sin(TT * 9) : 0, look, mood, sx: 1 - br, sy: 1 + br });
  if (t >= ET('years') + 0.6 && !still) sweat(HERO_FENCE[0] + 38, HERO_FENCE[1] - 40, ((t - ET('years') - 0.6) / 1.3) % 1, 'f_sw');
  if (still) sweat(HERO_FENCE[0] + 38, HERO_FENCE[1] - 40, 0.35, 'f_sw');
}

SCENES.lock = function () {
  f_field();
  viTag('Đứt gãy bị khóa');
  pageCaption(['Ma sát giữ chặt,', 'không trượt được'], [[0, 'giữ chặt']], { size: 62, at: 1.6 });
};
SCENES.bend = function () {
  f_field();
  viTagNow('Đứt gãy bị khóa');
  pageCaption(['Bị đẩy mãi,', 'đá cong dần'], [[1, 'cong dần']], { size: 62, at: 0.3 });
};
SCENES.years = function () {
  f_field();
  viTagNow('Đứt gãy bị khóa');
  pageCaption(['Trăm năm dồn', 'năng lượng vào đá'], [[1, 'năng lượng']], { size: 62, at: 0.3 });
};

// ---------------------------------------------------------------------
//  PAYOFF (SLAM at 30.0, complete on the first frame) — "Rồi ma sát thua: đá trượt phựt, bật về, xả năng lượng trăm
//  năm trong chốc lát!" The fence straight on each side but OFFSET at the fault (left half higher); the yellow burst
//  at the fault (released); the glow is gone from the rock; graphite motion ticks (left ↑, right ↓); hero startled.
//  "bật về": a faint dashed ghost of the bent fence (the before) fading in the first 1.5 s, replayed on "bật về".
// ---------------------------------------------------------------------
function f_dashed(P, key, a) {
  for (let i = 0, k = 0; i < P.length - 1; i += 4, k++) {
    if (k % 2) continue;
    const S = P.slice(i, Math.min(P.length, i + 3));
    if (S.length > 1) gpencil(S, { w: 4, col: SK.graph, key: key + i, a, amp: 0.4 });
  }
}
SCENES.payoff = function () {
  sketchPage({ grid: 'plain' });
  const E = ET('payoff'), t = TT, calm = t >= f_OFF;
  const tq = Math.min(t, f_OFF);
  faultField({ bend: 0, slip: SLIP, locked: 0, push: 0, posts: 0 });
  // the release: a yellow burst at the fault (big at the slam, settling), two thin yellow rings spreading out
  for (let i = 0; i < 2; i++) {
    const u = seg(tq, E - 0.35 + i * 0.45, E + 1.9 + i * 0.45);
    if (u > 0 && u < 1) gline(loopPts(FAULT_X, 830, 95 + 260 * EZ.o2(u), 95 + 260 * EZ.o2(u), 0.03), { w: 7, col: COL.energyD, a: 0.85 * (1 - u), key: 'f_rr' + i, second: false });
  }
  const br = lerp(92, 66, EZ.io(seg(tq, E, E + 3)));
  burst(FAULT_X, 830, br, 1, 'f_bu');
  // the ghost of the bent fence (the before), dashed graphite: fading over 1.5 s, replayed on "bật về"
  const ga = Math.max(0.85 * (1 - seg(t, E, E + 1.5)), 0.75 * Math.sin(Math.PI * seg(t, f_T.bat - 0.15, f_T.bat + 1.6)));
  if (ga > 0.01) {
    const G = []; for (let x = 100; x <= 980; x += 10) G.push([x, fenceY(x, 1, 0)]);
    f_dashed(G, 'f_gh', ga);
    // spring-back arrows: near the fault the bent rock snaps to the new straight line (left up, right down)
    arrowPencil([[455, 812], [455, 768]], 1, { key: 'f_sbL', w: 4, col: SK.graph });
    arrowPencil([[625, 848], [625, 892]], 1, { key: 'f_sbR', w: 4, col: SK.graph });
  }
  // the fence: straight on each side, offset at the fault
  f_fence(0, SLIP, 1, 'f_pf');
  // motion ticks (graphite): left block ↑, right block ↓ — a quick flicker that dies down
  const mk = 1 - seg(t, 34.3, 35.1);
  if (mk > 0.01) alphaDo(mk, () => {
    const j = 7 * Math.max(0, Math.sin(TT * 14)) * (1 - seg(t, E, E + 2.5)) + 3 * Math.sin(TT * 3);
    [180, 300, 420].forEach((x, i) => arrowPencil([[x, 715 - j], [x, 650 - j]], 1, { key: 'f_mtL' + i, w: 5 }));
    [660, 780, 900].forEach((x, i) => arrowPencil([[x, 945 + j], [x, 1010 + j]], 1, { key: 'f_mtR' + i, w: 5 }));
  });
  // the offset bracket + "trượt!"
  const bk = ev(E - 0.2, 0.15) * (1 - seg(t, f_OFF - 0.3, f_OFF));
  if (bk > 0.01) alphaDo(bk, () => {
    f_dashed([[548, 755], [580, 755], [610, 755], [640, 755], [670, 755], [700, 755]], 'f_obd', 0.9);
    const y0 = fenceY(FAULT_X - 1, 0, SLIP), y1 = fenceY(FAULT_X + 1, 0, SLIP), x = 690, pu = 1 + 0.06 * Math.sin(TT * 4);
    gline([[x, y0 + 4], [x, y1 - 4]], { w: 4.5, key: 'f_obv', second: false });
    gline([[x - 12, y0 + 4], [x + 12, y0 + 4]], { w: 4.5, key: 'f_obt', second: false });
    gline([[x - 12, y1 - 4], [x + 12, y1 - 4]], { w: 4.5, key: 'f_obb', second: false });
    ctx.save(); ctx.translate(x + 26, 850); ctx.scale(pu, pu);
    label('trượt!', 0, 0, 66, { align: 'left', reveal: ev(f_T.truot - 0.1, 0.3), key: 'f_tru' });
    ctx.restore();
  });
  // "bật về" (upper left, by the left motion ticks)
  f_label('bật về', 300, 482, 62, f_T.bat - 0.05, f_OFF);
  // "vài giây" + a stopwatch whose hand sweeps quickly (seconds, vs. the hundred years)
  f_label('vài giây', 700, 1125, 60, f_T.xa, f_OFF);
  if (t >= f_T.xa) alphaDo(ev(f_T.xa, 0.3) * (1 - seg(t, f_OFF - 0.3, f_OFF)), () => {
    const cx = 862, cy = 1104;
    gline(loopPts(cx, cy, 30, 30, 0.08), { w: 4, key: 'f_swo' });
    gline([[cx - 6, cy - 34], [cx + 6, cy - 34]], { w: 5, key: 'f_swb', second: false });
    const an = -Math.PI / 2 + TAU * (tq - f_T.xa) / 1.2;
    gline([[cx, cy], [cx + Math.cos(an) * 22, cy + Math.sin(an) * 22]], { w: 4, key: 'f_swh', second: false });
  });
  // "đứt gãy" stays (same place as before the slam)
  if (f_label('đứt gãy', 395, 568, 56, -1, f_OFF, { now: true })) alphaDo(1 - seg(t, f_OFF - 0.3, f_OFF), () => arrowPencil([[492, 552], [528, 558]], 1, { key: 'f_dga', w: 4 }));
  // the hero: startled on the slam, the jolt dies down; looks at the fault, then at the burst
  const sh = calm ? 0 : 1 - EZ.o2(seg(t, E + 0.2, E + 2.2));
  const br2 = calm ? 0 : Math.sin(TT * 2.6) * 0.03;
  const look = t < f_T.bat ? [1, -0.6] : t < f_T.xa ? [0.6, -1] : [1, -0.4];
  hero(HERO_FENCE[0], HERO_FENCE[1], HR_C, { key: 'f_hero', legs: true, mood: t < f_T.xa + 0.8 ? 'wow' : 'calm', look, shake: sh * 0.8, sx: 1 - br2, sy: 1 + br2, arms: t < E + 2.5 ? [1.1, 1.1] : null });
  if (t < f_T.truot) alphaDo(1 - seg(t, f_T.truot - 0.5, f_T.truot), () => label('!', 372, 960, 70, { key: 'f_ex' }));
  viTagNow('Đá trượt, bật về');
  pageCaption(['Phựt! Đá trượt,', 'xả năng lượng'], [[1, 'năng lượng']], { size: 62, at: -10 });
};
