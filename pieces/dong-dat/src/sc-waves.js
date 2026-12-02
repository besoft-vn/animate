// =====================================================================
//  sc-waves.js — screen D, THE SECTION: focus (chấn tiêu deep on the fault, chấn tâm on the surface straight above)
//  → waves (BLUE P rings fast and first, PLUM S rings slower behind) → surface (a GREEN ripple runs ALONG the surface
//  from EPI; the house shakes hard, cracks, leans, then settles upright for the bridge).
//  One continuous picture: every era calls the same w_section() which is a pure function of TT, so nothing jumps at
//  the 43.25 / 50.75 seams. All top-level names start with w_.
// =====================================================================
const w_T = {
  vo: VW('focus', 'vỡ'), sau: VW('focus', 'sâu'), tieu: VW('focus', 'chấn', 1), ngay: VW('focus', 'ngay'),
  tren: VW('focus', 'trên'), tam: VW('focus', 'chấn', 2),
  lan: VW('waves', 'lan'), pe: VW('waves', 'Pê'), nhanh: VW('waves', 'nhanh'), truoc: VW('waves', 'trước'),
  et: VW('waves', 'Ét'), theo: VW('waves', 'theo'),
  be: VW('surface', 'bề'), lac: VW('surface', 'lắc'), manh: VW('surface', 'mạnh'), pha: VW('surface', 'phá'), huy: VW('surface', 'hủy'),
};
const w_END = ET('end');                          // 56.0: the bridge to the land
const w_CALM = w_END - 0.5;                       // house upright + still, labels gone from here
const w_LOFF = w_CALM - 0.25;                     // labels fade out by then
// wave speeds (px/s): P ≈ 1.7 × S, like 6 vs 3.5 km/s
const w_VP = 210, w_VS = 120, w_VG = 150;   // director (6b fix): slower so P and S share the frame
const w_PE = [0, 0.5].map((d) => w_T.pe + d);          // P ring emission times
const w_SE = [0, 0.5].map((d) => w_T.pe + d);                     // S rings leave the focus WITH the P rings (same quake), just slower
const w_RMAX = 1000;                                               // rings fade out by this radius
const w_TG = w_T.be + 0.05;                                       // the surface wave leaves EPI
const w_HERO_D = Math.hypot(HERO_SEC[0] - FOCUS[0], SURF_Y - FOCUS[1]);
const w_HOUSE_D = Math.hypot(HOUSE_SEC[0] - FOCUS[0], SURF_Y - FOCUS[1]);

// the surface ripple (green): rightwards towards the house, leftwards towards the hero. Returns dy at x.
function w_rip(x, t = TT) {
  if (t < w_TG) return 0;
  const fade = 1 - seg(t, w_CALM - 0.65, w_CALM - 0.15);
  if (fade <= 0) return 0;
  const run = w_VG * (t - w_TG), side = x >= EPI[0] ? 1 : -1, A = side > 0 ? 28 : 20;
  const d = run - Math.abs(x - EPI[0]);                         // how far behind the front this x is
  if (d <= 0) return 0;
  const a = A * Math.min(1, d / 45) * Math.exp(-d / 420) * fade;
  return -a * Math.sin(TAU * d / 140);
}
// the moment a front of speed v emitted at te reaches distance D
const w_arr = (te, v, D) => te + D / v;
// a decaying bump after t0 (0 before), period per, lasting dur
const w_jolt = (t0, dur, per) => { const u = seg(TT, t0, t0 + dur); return TT < t0 || u >= 1 ? 0 : Math.sin(TAU * (TT - t0) / per) * (1 - u); };

// a label that writes on at t0 and fades out over [t1 - 0.3, t1]
function w_lab(str, x, y, size, t0, t1, o = {}) {
  if (TT < t0) return;
  alphaDo(1 - seg(TT, t1 - 0.3, t1), () => label(str, x, y, size, { reveal: ev(t0, o.d ?? 0.45), col: o.col, key: 'w_' + (o.key ?? str), align: o.align }));
}
// a short graphite pointer line with a small head at (x1, y1)
function w_ptr(x0, y0, x1, y1, part, key, a = 1, col = SK.graph) {
  if (part <= 0.01) return;
  alphaDo(a, () => {
    gline([[x0, y0], [x1, y1]], { w: 4, col, key, part: EZ.o2(part), second: false, amp: 0.5 });
    const k = seg(part, 0.75, 1); if (k <= 0) return;
    const an = Math.atan2(y1 - y0, x1 - x0);
    for (const s of [-1, 1]) gline([[x1, y1], [x1 - Math.cos(an + s * 0.5) * 20 * k, y1 - Math.sin(an + s * 0.5) * 20 * k]], { w: 4, col, key: key + s, second: false, amp: 0.3 });
  });
}
// rings live inside the rock only: clip to the section block
function w_inRock(f) { ctx.save(); ctx.beginPath(); ctx.rect(44, SURF_Y + 6, 992, 1246 - SURF_Y - 6); ctx.clip(); f(); ctx.restore(); }

// ---- THE SHARED PICTURE (a pure function of TT: the same at every seam)
function w_section() {
  sketchPage({ grid: 'plain' });
  section({ fault: 1 });

  // ---- the dashed line from chấn tiêu straight up to chấn tâm ("ngay phía trên")
  const dk = EZ.io(ev(w_T.ngay, 1.3)), labA = 1 - seg(TT, w_LOFF - 0.3, w_LOFF);
  if (dk > 0.01) alphaDo(labA, () => {
    const yb = FOCUS[1] - 78, yt = EPI[1] + 12, yNow = lerp(yb, yt, dk);
    for (let y = yb, i = 0; y > yNow; y -= 36, i++) gline([[FOCUS[0], y], [FOCUS[0], Math.max(yNow, y - 20)]], { w: 5, col: SK.ink, key: 'w_dash' + i, second: false, amp: 0.3 });
  });

  // a graphite chevron climbs the dashed line, again and again: "straight above" (until the waves take over)
  {
    const ca = ev(w_T.ngay + 0.9, 0.3) * (1 - seg(TT, w_T.lan - 0.3, w_T.lan + 0.2)) * labA;
    if (ca > 0.01) {
      const u = mod((TT - w_T.ngay - 0.9) / 1.1, 1), y = lerp(FOCUS[1] - 100, EPI[1] + 40, EZ.io(u));
      alphaDo(ca * Math.sin(Math.PI * u), () => gline([[FOCUS[0] - 30, y + 22], [FOCUS[0], y - 8], [FOCUS[0] + 30, y + 22]], { w: 7, col: SK.graph, key: 'w_chev', second: false, amp: 0.3 }));
    }
  }

  // ---- the waves (under the burst and the labels), clipped to the rock
  w_inRock(() => {
    // "lan ra": four graphite arrows spread out of the burst
    const la = ev(w_T.lan, 0.7) * (1 - seg(TT, w_T.pe - 0.5, w_T.pe));
    if (la > 0.01) [-2.45, -1.95, -1.2, -0.7, 0.15, 2.95].forEach((an, i) => {
      const r0 = 92, r1 = 92 + 85 * EZ.o2(ev(w_T.lan + i * 0.06, 0.6)) + 10 * Math.sin(TT * 4 + i);
      w_ptr(FOCUS[0] + Math.cos(an) * r0, FOCUS[1] + Math.sin(an) * r0, FOCUS[0] + Math.cos(an) * r1, FOCUS[1] + Math.sin(an) * r1, 1, 'w_lan' + i, la);
    });
    // S rings (plum, wobbly, slower) — drawn first, the P rings ride on top
    w_SE.forEach((te, i) => {
      const R = w_VS * (TT - te); if (R < 6 || R > w_RMAX) return;
      waveRing(FOCUS[0], FOCUS[1], R, COL.s, { wob: 0.45, w: 8, key: 'w_s' + i, a: seg(R, 6, 40) * (1 - seg(R, w_RMAX - 140, w_RMAX)) });
    });
    // P rings (blue, fast) + compression ticks across the ring (push-pull)
    w_PE.forEach((te, i) => {
      const R = w_VP * (TT - te); if (R < 6 || R > w_RMAX) return;
      const a = seg(R, 6, 40) * (1 - seg(R, w_RMAX - 140, w_RMAX));
      waveRing(FOCUS[0], FOCUS[1], R, COL.p, { w: 8, key: 'w_p' + i, a });
      if (i === 0 || i === 2) for (let j = 0; j < 9; j++) {
        const an = -Math.PI + (j + 0.5) / 9 * TAU * 0.999;
        for (const dd of [-7, 7]) {
          const c = Math.cos(an + dd / Math.max(R, 40)), s = Math.sin(an + dd / Math.max(R, 40));
          gline([[FOCUS[0] + c * (R - 13), FOCUS[1] + s * (R - 13)], [FOCUS[0] + c * (R + 13), FOCUS[1] + s * (R + 13)]], { w: 4, col: COL.p, key: 'w_pt' + i + j + dd, a: a * 0.9, second: false, amp: 0.2 });
        }
      }
    });
  });

  // ---- the rupture spreads ALONG the fault from the focus (director): a thick ink crack that grows both ways from
  // "vỡ" to the end of focus, with a small travelling yellow tick at each tip (energy front) while it grows
  {
    const g = seg(TT, w_T.vo, ET('waves') - 0.4), n = Math.hypot(0.35, 1), ux = 0.35 / n, uy = 1 / n;
    const up = 330 * g, dn = 150 * g;
    if (g > 0.01) {
      const A = [FOCUS[0] - ux * up, FOCUS[1] - uy * up], B = [FOCUS[0] + ux * dn, FOCUS[1] + uy * dn];
      gline([A, B], { w: 11, col: SK.ink, key: 'w_rup', second: false, amp: 0.5 });
      const live = 1 - seg(TT, ET('waves') - 0.6, ET('waves') - 0.2);
      for (const [x, y, i] of [[...A, 0], [...B, 1]]) if (live > 0.02) alphaDo(live, () => gfill(loopPts(x, y, 22, 22, 0, 0, 12), COL.energy, { key: 'w_rt' + i }));
    }
  }

  // ---- a soft yellow glow of released energy breathing around the focus (director: keeps the focus beat alive on a phone)
  {
    const on = seg(TT, w_T.vo, w_T.vo + 0.4) * (1 - seg(TT, w_T.lan - 0.3, w_T.lan + 0.5));
    if (on > 0.01) {
      const ph = 0.5 + 0.5 * Math.sin(TAU * (TT - w_T.vo) / 1.4);
      const R = 150 + 70 * ph;
      alphaDo(on * (0.25 + 0.35 * ph), () => gfill(loopPts(FOCUS[0], FOCUS[1], R, R * 0.8, 0, 0, 40), COL.energy, { key: 'w_glow' }));
    }
  }
  // ---- the focus burst (yellow = the release): already there at the bridge, pops big on "vỡ", then a smaller pulse
  {
    const pop = Math.sin(Math.PI * seg(TT, w_T.vo, w_T.vo + 0.55));
    let r = 62 + 26 * pop + 24 * Math.sin(TAU * (TT - w_T.vo) / 1.2) * seg(TT, w_T.vo + 0.5, w_T.vo + 1) * (1 - seg(TT, w_T.lan - 0.4, w_T.lan)) - 10 * seg(TT, w_T.lan - 0.4, w_T.lan + 0.6);
    for (const te of [...w_PE, ...w_SE]) r += 8 * Math.sin(Math.PI * seg(TT, te - 0.1, te + 0.25));
    burst(FOCUS[0], FOCUS[1], r, 1, 'w_bu');
    // two little release ticks flash beside it on "vỡ"
    const fl = Math.sin(Math.PI * seg(TT, w_T.vo, w_T.vo + 0.8));
    if (fl > 0.02) [-0.4, 0.4, Math.PI - 0.4, Math.PI + 0.4].forEach((an, i) => alphaDo(fl, () => gline([[FOCUS[0] + Math.cos(an) * (r + 14), FOCUS[1] + Math.sin(an) * (r + 14)], [FOCUS[0] + Math.cos(an) * (r + 44), FOCUS[1] + Math.sin(an) * (r + 44)]], { w: 5, col: COL.energyD, key: 'w_fl' + i, second: false, amp: 0.3 })));
  }

  // ---- the surface wave: the ground line itself ripples, green, running away from EPI
  if (TT >= w_TG && TT < w_CALM) {
    const P = []; let runs = [];
    for (let x = 44; x <= 1036; x += 8) { const dy = w_rip(x); if (Math.abs(dy) > 0.6) P.push([x, SURF_Y + dy]); else if (P.length) { runs.push(P.splice(0)); } }
    if (P.length) runs.push(P);
    runs.forEach((R, i) => { if (R.length > 1) gline(R, { w: 10, col: COL.surf, key: 'w_sw' + i, second: false, amp: 0.3 }); });
  }

  // ---- the red ✕ on the surface at chấn tâm ("trên")
  {
    const k = ev(w_T.tren, 0.35), k2 = ev(w_T.tren + 0.2, 0.3), s = 24, [x, y] = EPI;
    if (k > 0) gline([[x - s, y - s], [x + s, y + s]], { w: 9, col: SK.red, key: 'w_x1', part: k, second: false, amp: 0.4 });
    if (k2 > 0) gline([[x + s, y - s], [x - s, y + s]], { w: 9, col: SK.red, key: 'w_x2', part: k2, second: false, amp: 0.4 });
  }

  // a graphite loop drawn round the ✕ ("ngay phía trên mặt đất"), gone once it is named
  {
    const k = ev(w_T.tren + 0.35, 0.6), a = 1 - seg(TT, w_T.tam + 0.9, w_T.tam + 1.3);
    if (k > 0 && a > 0) alphaDo(a, () => gpencil(loopPts(EPI[0], EPI[1] - 4, 58, 46, 0.12), { w: 5, col: SK.graph, key: 'w_eloop', part: EZ.o2(k) }));
  }

  // ---- the house (rides the ripple; P jolts it a little, S sways it, the surface wave shakes it hard; crack + lean on
  // "phá hủy"; upright and still from w_CALM)
  {
    const tP = w_arr(w_PE[0], w_VP, w_HOUSE_D), tS = w_arr(w_SE[0], w_VS, w_HOUSE_D);
    let dy = w_rip(HOUSE_SEC[0]) - 6 * w_jolt(tP, 0.6, 0.2) - 4 * w_jolt(tP + 0.6, 0.5, 0.2);
    const sway = 0.035 * w_jolt(tS, 1.1, 0.55);
    const shake = clamp(seg(TT, w_T.lac - 0.05, w_T.lac + 0.15) * (1 - seg(TT, w_T.huy + 0.35, w_CALM - 0.2)));
    const lean = 0.07 * EZ.o2(ev(w_T.pha, 0.4)) * (1 - EZ.io(seg(TT, w_T.huy + 0.5, w_CALM - 0.1)));
    const tilt = TT >= w_CALM ? 0 : sway + lean;
    const sh = TT >= w_CALM ? 0 : shake;
    house(HOUSE_SEC[0], HOUSE_SEC[1] + (TT >= w_CALM ? 0 : dy), { key: 'w_hs', shake: sh, tilt });
    // the crack in the wall, same transform as house()
    const ck = ev(w_T.pha + 0.05, 0.45);
    if (ck > 0) {
      const x = HOUSE_SEC[0], jx = sh * 10 * Math.sin(TT * 43 + x), tl = tilt + sh * 0.05 * Math.sin(TT * 37 + x);
      ctx.save(); ctx.translate(x + jx, HOUSE_SEC[1] + (TT >= w_CALM ? 0 : dy)); ctx.rotate(tl);
      gline([[-48, -93], [-40, -74], [-52, -58], [-36, -40], [-44, -22]], { w: 4.5, col: SK.ink, key: 'w_crk', part: EZ.o2(ck), second: false, amp: 0.5 });
      if (ck > 0.6) gline([[-40, -74], [-26, -68]], { w: 3.5, col: SK.ink, key: 'w_crk2', part: seg(ck, 0.6, 1), second: false, amp: 0.4 });
      ctx.restore();
    }
  }

  // ---- the hero on the surface at HERO_SEC: watches the burst, the ✕; jolts up-down (P), sways (S), holds on (surface)
  {
    const tP = w_arr(w_PE[0], w_VP, w_HERO_D), tS = w_arr(w_SE[0], w_VS, w_HERO_D), tG = w_TG + (EPI[0] - HERO_SEC[0]) / w_VG;
    let dy = w_rip(HERO_SEC[0]) + 0, dx = 0, rot = 0, sx = 1, sy = 1;
    // a gentle idle breath (always something alive)
    dy += 4 * Math.sin(TAU * TT / 2.0);
    // little hops of recognition on "chấn tiêu" and "chấn tâm"
    for (const th of [w_T.tieu + 0.3, w_T.tren + 0.1, w_T.tam + 0.15]) { const u = seg(TT, th, th + 0.4); if (u > 0 && u < 1) { dy -= 22 * Math.sin(Math.PI * u); sy += 0.06 * Math.sin(Math.PI * u); } }
    // leans over towards the ✕ ("ngay phía trên"), then stands back up before the waves
    const ln = EZ.io(seg(TT, w_T.ngay + 0.3, w_T.tren + 0.4)) * (1 - EZ.io(seg(TT, w_T.tam + 0.3, ET('waves') - 0.1)));
    rot += 0.24 * ln; dx += 24 * ln;
    // P: push-pull — quick up-down jolts (+ squash)
    const jp = w_jolt(tP, 0.7, 0.22) + 0.7 * w_jolt(tP + 0.6, 0.5, 0.22);
    dy -= 9 * jp; sy += 0.05 * jp; sx -= 0.04 * jp;
    // S: side-to-side sway
    const js = w_jolt(tS, 1.4, 0.6);
    dx += 12 * js; rot += 0.12 * js;
    const hold = seg(TT, tG - 0.2, tG + 0.1) * (1 - seg(TT, w_CALM - 0.9, w_CALM - 0.3));
    // looking: at the burst (down-right) → the ✕ (right) → the rings → the house
    let look = [0.4, 0.4];
    if (TT >= w_T.sau - 0.2) look = [0.7, 1];
    if (TT >= w_T.tren) look = [1, 0.2];
    if (TT >= w_T.lan) look = [0.6, 1];
    if (TT >= tP - 0.3) look = [0.5, 0.9];
    if (TT >= w_TG) look = [1, 0];
    if (TT >= w_T.lac) look = [1, -0.2];
    const startled = (TT >= w_T.vo && TT < w_T.vo + 0.9) || (TT >= tP && TT < tP + 0.8) || (TT >= tS && TT < tS + 0.9) || hold > 0.3;
    const arms = hold > 0.05 ? [0.15 + 0.5 * hold, 0.15 + 0.5 * hold] : null;
    hero(HERO_SEC[0] + dx, HERO_SEC[1] + dy, HR_C, { key: 'w_hero', legs: true, look, mood: startled ? 'wow' : 'calm', rot, sx, sy, arms, shake: 0.55 * hold });
  }

  // ---- labels (persistent across the three eras; all gone by w_LOFF)
  w_lab('chấn tiêu', 230, 1110, 60, w_T.tieu, w_LOFF, { key: 'tieu' });
  w_ptr(330, 1094, 392, 1086, ev(w_T.tieu + 0.3, 0.35), 'w_ptieu', 1 - seg(TT, w_LOFF - 0.3, w_LOFF));
  w_lab('chấn tâm', 590, 520, 60, w_T.tam, w_LOFF, { key: 'tam' });
  w_ptr(560, 545, 498, 610, ev(w_T.tam + 0.3, 0.35), 'w_ptam', 1 - seg(TT, w_LOFF - 0.3, w_LOFF));
  // P / S legend in the rock (right side), gone as the surface wave takes over
  const legOff = w_T.be + 1.0;
  w_lab('P', 600, 830, 84, w_T.pe, w_T.et + 0.7, { col: COL.p, key: 'P', d: 0.2 });
  w_lab('nhanh nhất', 765, 822, 56, w_T.nhanh, w_T.et + 0.7, { col: COL.p, key: 'nn' });
  w_lab('S', 600, 990, 84, w_T.et, legOff, { col: COL.s, key: 'S', d: 0.2 });
  w_lab('theo sau', 750, 982, 56, w_T.theo, legOff, { col: COL.s, key: 'ts' });
  // the surface wave's name, just under the rippling ground on the hero side (the house side holds the P/S legend)
  w_lab('sóng bề mặt', 220, 745, 60, w_T.be, w_LOFF, { col: COL.surf, key: 'sbm' });
  w_ptr(250, 705, 280, 668, ev(w_T.be + 0.4, 0.35), 'w_psbm', 1 - seg(TT, w_LOFF - 0.3, w_LOFF), COL.surf);
}

SCENES.focus = function () {
  w_section();
  viTag('Chấn tiêu, chấn tâm');
  pageCaption(['Chấn tiêu: dưới sâu', 'chấn tâm: ngay trên'], [[0, 'Chấn tiêu']], { size: 62, at: 0.6 });
};
SCENES.waves = function () {
  w_section();
  viTag('Sóng địa chấn');
  pageCaption(['Sóng P đến trước,', 'sóng S theo sau'], [[0, 'trước']], { size: 62, at: 0.3 });
};
SCENES.surface = function () {
  w_section();
  viTag('Sóng bề mặt');
  pageCaption(['Sóng bề mặt đến cuối,', 'thường lắc mạnh nhất'], [[1, 'lắc mạnh']], { size: 62, at: 0.3 });
};
