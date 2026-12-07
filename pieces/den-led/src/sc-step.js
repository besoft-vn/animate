// =====================================================================
//  sc-step — drop (26.25–32), photon (32–37.5), color (37.5–43.75).  Owner: sc-step agent.
//  ONE screen (the energy step). The three eras draw the SAME picture from absolute time (st_draw), so the
//  continuations at 32 and 37.5 are seamless by construction.  All globals prefixed st_.
//  Story: electrons wait on the upper ledge (slate), holes on the lower ledge (purple). Each drop k: the front
//  electron rolls to the edge, falls (parabola) into the front hole, they merge, and a photon leaves the landing
//  point up-right (drop 0 = only a sky glint: the photon is revealed on "bật ra").  Then the queues shift and a new
//  electron / hole pops in at the back.  In color the step lowers (red photon) and returns tall by ~43.
// =====================================================================
const ST_EX = [100, 78, 56];          // electron slots on the upper ledge (front = 100)
const ST_HX = [170, 194, 218];        // hole slots on the lower ledge (front = 170 = landing point)
const ST_EDGE = 128, ST_LAND = 170;
const ST_PDIR = [0.45, -0.89], ST_PV = 50;   // photon direction (up-right) and speed px/s (slow: one is always in view)

// drop schedule (land times) — all on words
function st_drops() {
  if (st_drops.c) return st_drops.c;
  const L = [
    VW('drop', 'lỗ'), VW('drop', 'năng'),
    VW('photon', 'dư'), VW('photon', 'ánh'), VW('photon', 'phô-tôn') + 0.35,
    VW('color', 'cao'), VW('color', 'xanh'), VW('color', 'thì'),
  ];
  const D = L.map((l, k) => {
    const red = k === L.length - 1, h = red ? STEP_H_RED : STEP_H, tf = 0.5 * Math.sqrt(h / STEP_H);
    const fs = l - tf, rs = fs - 0.3;
    return { L: l, tf, fs, rs, sh0: l + 0.3, sh1: l + 0.6, rf: l + 0.65, col: red ? Q.red : Q.sky, glint: k < 2 };
  });
  return (st_drops.c = D);
}
// step height over time: tall; lowers on "bậc thấp", back up after the red photon
function st_h() {
  const t0 = VW('color', 'bậc', 2), D = st_drops(), up0 = D[D.length - 1].L + 0.5;
  const dn = EZ.io(seg(TT, t0, t0 + 0.45)), up = EZ.io(seg(TT, up0, up0 + 0.45));
  return Math.round(STEP_H - (STEP_H - STEP_H_RED) * (dn - up));
}
// sum of queue-shift progress of drops j < i
function st_shift(i) {
  const D = st_drops(); let s = 0;
  for (let j = 0; j < Math.min(i, D.length); j++) s += EZ.io(seg(TT, D[j].sh0, D[j].sh1));
  return s;
}
// pop-in radius for particle i (i >= 3 spawns at the refill of drop i-3)
function st_pop(i) {
  if (i < 3) return ER;
  const D = st_drops(); if (i - 3 >= D.length) return 0;
  const r0 = D[i - 3].rf; if (TT < r0) return 0;
  return Math.min(ER, 2 + 2 * Math.floor((TT - r0) / 0.08));
}
// a vertical grey double arrow (measures the drop)
function st_darrow(x, y0, y1, col) {
  const m = Math.round((y0 + y1) / 2);
  parrow(x, m, x, y0, col, 4); parrow(x, m, x, y1, col, 4);
}
// a short sky (or red) burst of rays at the landing point
function st_burst(x, y, t, col) {
  const k = Math.floor(t / 0.08); if (k > 3) return;
  const r0 = 8 + 3 * k, r1 = r0 + 4;
  for (let a = 0; a < 8; a++) {
    const c = Math.cos(a * TAU / 8 + 0.2), s = Math.sin(a * TAU / 8 + 0.2);
    if (s > 0.3) continue;   // only the upper rays (the lower ones would go into the ledge)
    pline(Math.round(x + r0 * c), Math.round(y + r0 * s), Math.round(x + r1 * c), Math.round(y + r1 * s), col);
  }
}

function st_draw() {
  ledWorld();
  const D = st_drops(), h = st_h(), top = LOW_Y - h, ey = top - ER, hy = LOW_Y - ER;
  const tag0 = ET('drop') + 0.3;

  // glints / bursts at the landing point (under everything)
  for (const d of D) if (TT >= d.L && TT < d.L + 0.4) {
    st_burst(ST_LAND, hy, TT - d.L, d.col);
    if (TT < d.L + 0.17) pcircle(ST_LAND, hy, 15, d.col);
    else if (TT < d.L + 0.34) { pcircle(ST_LAND, hy, 19, d.col); pcircle(ST_LAND, hy, 17, Q.night); }
  }
  // drop era (glint drops): a bigger merge — two sky rings spread out from the landing point (whole px steps)
  for (const d of D) if (d.glint && TT >= d.L + 0.17 && TT < d.L + 0.75) {
    const k = Math.floor((TT - d.L - 0.17) / 0.083), r = 20 + 5 * k;
    pcircle(ST_LAND, hy, r, d.col); pcircle(ST_LAND, hy, r - 2, Q.night);
    if (r > 30) { pcircle(ST_LAND, hy, r - 12, d.col); pcircle(ST_LAND, hy, r - 14, Q.night); }
  }

  energyStep(h);
  // "tụt xuống một bậc" / "Bậc càng cao": the ledges light up white for a moment (look: this is the step)
  const tHi = VW('drop', 'tụt'), tHi2 = VW('color', 'bậc');
  if ((TT >= tHi && TT < tHi + 0.34) || (TT >= tHi2 && TT < tHi2 + 0.34)) { prect(30, top, STEP_X - 30, 6, Q.white); }
  if (TT >= tHi && TT < tHi + 0.34) prect(STEP_X, LOW_Y, 232 - STEP_X, 6, Q.white);
  viLabel('năng lượng', 26, 100, Q.ice, tag0, null, { dur: 0.3 });

  // the double arrow measuring the drop: "1 bậc" (drop, photon) → "cao" → "thấp"; gone when the step rises again
  const ta = VW('drop', 'tụt'), tCao = VW('color', 'cao'), tTh = VW('color', 'thấp'), aOff = D[D.length - 1].L + 0.5;
  if (TT >= ta && TT < aOff) {
    const y1 = Math.round(top + 8 + (LOW_Y - 2 - top - 8) * EZ.o2(seg(TT, ta, ta + 0.4)));
    st_darrow(116, top + 8, y1, Q.grey);
    for (let x = 108; x < ST_EDGE; x += 4) prect(x, LOW_Y, 2, 1, Q.grey);   // lower level guide
    const ly = Math.round((top + LOW_Y) / 2) - 2;
    const tDu = VW('photon', 'năng');
    viLabel('1 bậc', 109, ly, Q.grey, VW('drop', 'bậc'), tDu, { align: 'right', dur: 0.2 });
    viLabel('năng lượng', 109, ly - 10, Q.ice, tDu, tCao, { align: 'right', dur: 0.3 });
    viLabel('dư', 109, ly + 10, Q.ice, tDu + 0.3, tCao, { align: 'right', dur: 0.1 });
    viLabel('cao', 109, ly, Q.grey, tCao, tTh, { align: 'right', dur: 0.2 });
    viLabel('thấp', 109, ly, Q.grey, tTh, null, { align: 'right', dur: 0.2 });
  }

  // holes (white rings) on the lower ledge; the front one fills lime when its electron lands
  let st_fh = null, st_fe = null;   // front hole / front electron positions (the labels ride on them)
  for (let i = 0; i < 10; i++) {
    const r = st_pop(i); if (!r) continue;
    const d = D[i];
    if (d && TT >= d.L + 0.3) continue;
    const s = i - st_shift(i), x = Math.round(ST_HX[0] + 24 * s);
    if (!st_fh) st_fh = [x, hy];
    if (d && TT >= d.L) {   // merged: the ring is filled lime, a white flash on the 2nd frame
      pcircle(x, hy, ER, Q.white); pcircle(x, hy, ER - 1, TT < d.L + 0.16 ? Q.lime : Q.white);
      continue;
    }
    if (r < ER) { pcircle(x, hy, r, Q.white); if (r > 2) pcircle(x, hy, r - 1, Q.ink); } else hole(x, hy);
  }
  // electrons (lime) on the upper ledge, jiggling 1 px; the front one rolls and falls
  for (let i = 0; i < 10; i++) {
    const r = st_pop(i); if (!r) continue;
    const d = D[i];
    if (d && TT >= d.L) continue;
    let x, y;
    if (d && TT >= d.fs) {
      const u = seg(TT, d.fs, d.L);
      x = ST_EDGE + (ST_LAND - ST_EDGE) * u; y = ey + (hy - ey) * u * u;   // gravity: x steady, y faster and faster
    } else if (d && TT >= d.rs) {
      x = ST_EX[0] + (ST_EDGE - ST_EX[0]) * seg(TT, d.rs, d.fs); y = ey;
    } else {
      const s = i - st_shift(i);
      x = ST_EX[0] - 22 * s; y = ey - (wig(0.7, 1, i * 0.37) > 0 ? 1 : 0);
    }
    if (!st_fe) st_fe = [Math.round(x), Math.round(y)];
    if (r < ER) { pcircle(Math.round(x), Math.round(y), r, Q.lime); } else electron(Math.round(x), Math.round(y));
  }
  // photons: leave the landing point and drift SLOWLY up-right (whole px) until they leave the frame (drop 0/1: glint only).
  // The newest one at least 0.6 s old carries the "phô-tôn" label.
  let st_ph = null;
  for (const d of D) {
    if (d.glint || TT < d.L) continue;
    const dist = Math.floor(ST_PV * (TT - d.L));
    const hx = Math.round(ST_LAND + ST_PDIR[0] * dist), hyy = Math.round(hy + ST_PDIR[1] * dist);
    if (hx > 290 || hyy < -20) continue;
    const len = Math.min(30, dist);
    photon(hx, hyy, d.col, ST_PDIR[0], ST_PDIR[1], len);
    if (!st_ph || TT - d.L >= 0.6) st_ph = [hx, hyy];
  }

  // labels
  const lt1 = VW('drop', 'tụt') + 0.9;
  // the labels ride on the front electron (it rolls and falls with it) and on the front hole (it slides with the queue)
  const fe = st_fe || [ST_EX[0], ey], fh = st_fh || [ST_LAND, hy];
  viLabel('electron', clamp(fe[0], 45, 205), fe[1] - 20, Q.lime, ET('drop') + 0.45, lt1, { align: 'center', dur: 0.25 });
  viLabel('lỗ trống', clamp(fh[0], 45, 205), LOW_Y + 14, Q.white, ET('drop') + 0.85, lt1, { align: 'center', dur: 0.25 });
  // "phô-tôn" marks the photons' path (sky); blinks white when the word is said
  const tp = D[2].L + 0.3, tw = VW('photon', 'phô-tôn');
  if (TT >= tp && TT < tCao && st_ph) {
    const bl = TT >= tw && TT < tw + 0.5 && Math.floor((TT - tw) / (E8 / 2)) % 2 === 0;
    const lx = Math.max(15 + viTextW('phô-tôn'), st_ph[0] - 12), lyy = st_ph[1] - 16;
    pline(lx + 1, lyy + 9, st_ph[0] - 5, st_ph[1] - 4, Q.grey);   // short leader to the photon's head
    viLabel('phô-tôn', lx, lyy, bl ? Q.white : Q.sky, tp, tCao, { align: 'right', dur: 0.25 });
  }
  // colour rule, under the lower ledge: "bậc cao → xanh" (sky) and "bậc thấp → đỏ" (red)
  const tX = D[D.length - 2].L, tR = VW('color', 'bậc', 2);
  const st_rule = (a, b, col, y, t0) => {
    if (TT < t0) return;
    viLabel(a, 136, y, Q.grey, t0, null, { dur: 0.2 });
    viLabel(b, 136 + viTextW(a) + 3, y, col, t0 + 0.2, null, { dur: 0.1 });
  };
  st_rule('bậc cao →', 'xanh', Q.sky, LOW_Y + 14, tX);
  st_rule('bậc thấp →', 'đỏ', Q.red, LOW_Y + 32, tR);

  // the hero watches: looks up-right at the drops, 'wow' + small hop at each landing (never near a boundary)
  let hop = 0, wow = false;
  for (const d of D) {
    if (TT >= d.L && TT < d.L + 0.5) wow = true;
    if (Math.min(Math.abs(d.L - ET('photon')), Math.abs(d.L - ET('color'))) > 0.9) hop = Math.max(hop, Math.round(5 * Math.sin(Math.PI * seg(TT, d.L, d.L + 0.35))));
  }
  const look = TT >= ta && TT < ta + 0.8 ? [1, 0] : [1, -1];
  heroAt(HERO_PX[0], HERO_PX[1], { look, hop, mood: wow ? 'wow' : 'smile' });

  viTag('bậc năng lượng', { at: tag0 });
  const c1 = VW('drop', 'electron'), c2 = VW('photon', 'thành'), c3 = VW('color', 'bậc', 2) - 0.5;
  if (TT < c2 - 0.2) viCaption('electron rơi xuống 1 bậc', { at: c1, dur: 0.3 });
  else if (TT >= c2 && TT < VW('color', 'xanh') - 0.3) viCaption('năng lượng dư → phô-tôn', { at: c2, dur: 0.3 });
  else if (TT >= c3) viCaption('độ cao bậc → màu ánh sáng', { at: c3, dur: 0.3 });
}

SCENES.drop = () => lowres(RES, st_draw);
SCENES.photon = () => lowres(RES, st_draw);
SCENES.color = () => lowres(RES, st_draw);
