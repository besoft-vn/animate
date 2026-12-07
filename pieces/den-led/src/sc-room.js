// =====================================================================
//  sc-room — hook (0–5.5), old (5.5–12) | payoff (51.75–57.25, SLAM), end (57.25–66).  Owner: sc-room agent.
//  Screen A (the room).  hook+old share ONE draw (rm_roomA) so the boundary continues exactly; payoff+end share
//  rm_roomB.  All drawing in px at RES 270x480, PAL16, whole pixels.  Globals prefixed rm_.
// =====================================================================

// ---- shared bits
const rm_hero = (o = {}, dx = 0) => heroAt(HERO_PX[0] + dx, HERO_PX[1], o);
// a 2-step on/off blink (switch-on flicker): on from t, off at t+0.08, on again at t+0.17
const rm_flick = (t) => TT >= t && !(TT >= t + 0.08 && TT < t + 0.17);
// a parabola hop of height h starting at t lasting d (whole px)
const rm_hop = (t, h = 5, d = 0.35) => Math.round(h * Math.sin(Math.PI * seg(TT, t, t + d)));
// light rays (own version of bulbRays): 8 rays, 2 px thick, the ring steps round in 3 phases on 8ths and the
// length breathes on a 3-beat cycle, so the light visibly "hums" (never the same 1 s apart)
function rm_rays(cx, cy, R, col = Q.white, n = 8) {
  const ph = Math.floor(TT / E8 + 1e-6), rot = (ph % 3) / 3, ln = [0, 1, 2, 1, 0, 1][ph % 6];
  for (let k = 0; k < n; k++) {
    const a = ((k + rot) / n) * TAU, r0 = R + 6 + (ln >> 1), r1 = R + 11 + 2 * ln, c = Math.cos(a), sn = Math.sin(a);
    const x0 = Math.round(cx + r0 * c), y0 = Math.round(cy + r0 * sn), x1 = Math.round(cx + r1 * c), y1 = Math.round(cy + r1 * sn);
    pline(x0, y0, x1, y1, col); pline(x0 + 1, y0, x1 + 1, y1, col);
  }
}
// the cord's gentle sway (whole px, 3 s period)
const rm_sway = (ph = 0) => wig(3, 1, ph);
// pink heat on both sides of the old bulb's neck (rising above the halo, clear of base and rays)
function rm_heat(cx, cy, R, h = 24) {
  heatWaves(cx - 16, cy - R - 7, h, Q.pink, 1);
  heatWaves(cx + 16, cy - R - 7, h, Q.pink, 1);
}
// the old bulb's filament drawn at a given heat step (0 slate, 1 red, 2 white core + red rim) on a dark globe
function rm_filament(cx, cy, step) {
  for (let k = 0; k < 6; k++) pline(cx - 6 + 2 * k, cy + (k % 2 ? -3 : 3), cx - 4 + 2 * k, cy + (k % 2 ? 3 : -3), step >= 2 ? Q.white : step >= 1 ? Q.red : Q.slate);
  if (step >= 2) { prect(cx - 7, cy - 4, 15, 1, Q.red); prect(cx - 7, cy + 4, 15, 1, Q.red); }
}
// a magnifier: grey ring with an ink rim, white lens, a grey handle down-right
function rm_magnifier(mx, my, inner) {
  for (let k = 0; k < 4; k++) { pline(mx + 11 + k, my + 11, mx + 20 + k, my + 20, Q.ink); }
  for (let k = 1; k < 3; k++) { pline(mx + 11 + k, my + 11, mx + 20 + k, my + 20, Q.grey); }
  pcircle(mx, my, 16, Q.ink); pcircle(mx, my, 15, Q.grey); pcircle(mx, my, 13, Q.ink); pcircle(mx, my, 12, Q.white);
  inner(mx, my);
}

// =====================================================================
//  A: HOOK + OLD — one continuous room
// =====================================================================
function rm_roomA() {
  const T = TT;
  const tSang = VW('hook', 'sáng'), tBen = VW('hook', 'bên'), tSoi = VW('hook', 'sợi'), tNong = VW('hook', 'nóng');
  const tDen = VW('old', 'đèn'), tDot = VW('old', 'đốt'), tNung = VW('old', 'nung'), tDay = VW('old', 'dây');
  const tPhat = VW('old', 'phát'), tChin = VW('old', 'chín'), tPhan = VW('old', 'phần'), tDien = VW('old', 'điện');
  const tBien = VW('old', 'biến'), tNhiet = VW('old', 'nhiệt');
  ledWorld();

  // ---- the LED bulb: big in the hook (150,165,R30); slides right + shrinks on "đốt" to (205,150,R22)
  const s = EZ.io(seg(T, tDot, tDot + 0.5));
  const lx = Math.round(150 + 55 * s) + rm_sway(), ly = Math.round(165 - 15 * s - 200 * (1 - EZ.back(seg(T, 0.2, 1.2)))), lR = Math.round(30 - 8 * s);
  const ledOn = rm_flick(tSang);
  bulbLED(lx, ly, { R: lR, on: ledOn ? 1 : 0 });
  if (ledOn && s === 0) rm_rays(lx, ly, lR, Q.white);
  if (s >= 1) viLabel('LED', lx, ly + lR + 12, Q.grey, tDot + 0.5, null, { size: 13, align: 'center', dur: 0.3 });

  // ---- hook: magnifier over the globe ("bên trong") -> "?" -> a dashed filament crossed out ("chẳng có sợi dây")
  if (T >= tBen && T < tDen) {
    const mx = Math.round(lx - 4 + 70 * (1 - EZ.o3(seg(T, tBen, tBen + 0.3)))), my = 162;
    rm_magnifier(mx, my, (x, y) => {
      if (T < tSoi) { viText('?', x, y - 6 + (Math.floor(T / E8) % 2), Q.ink, { size: 18, align: 'center' }); return; }
      for (let k = 0; k < 6; k++) if (k % 2 === 0 || Math.floor(T / E8) % 2) pline(x - 6 + 2 * k, y + (k % 2 ? -3 : 3), x - 4 + 2 * k, y + (k % 2 ? 3 : -3), Q.slate);
      if (T >= tSoi + 0.25) {   // the grey X
        for (let d = -1; d < 2; d++) { pline(x - 8 + d, y - 8, x + 8 + d, y + 8, Q.grey); pline(x + 8 + d, y - 8, x - 8 + d, y + 8, Q.grey); }
      }
    });
  }
  viLabel('không có dây tóc', 150, 228, Q.white, tSoi + 0.25, tDot, { align: 'center', dur: 0.3 });

  // ---- old: the incandescent bulb drops in on its cord on "Đèn" (left, 80,160,R26), heats up in steps
  const oR = 26, ox = 80 + rm_sway(0.4);
  if (T >= tDen) {
    const u = seg(T, tDen, tDen + 0.5);
    const oy = Math.round(-60 + 220 * EZ.back(u));
    const step = T >= tPhat ? 3 : T >= tDay ? 2 : T >= tNung ? 1 : 0;
    if (step >= 3) {
      bulbOld(ox, oy, { R: oR, on: 1 });
      rm_rays(ox, oy, oR, Q.yellow);
    } else {
      bulbOld(ox, oy, { R: oR, on: 0 });
      rm_filament(ox, oy, step);
    }
    if (T >= tChin) rm_heat(ox, oy, oR, Math.min(26, 6 + Math.floor((T - tChin) * 24)));
    viLabel('sợi đốt', 80, 206, Q.white, tDot, null, { align: 'center', dur: 0.3 });
  }

  // ---- "chín mươi phần trăm": 10 cells, 9 PINK (nhiệt) + 1 WHITE (ánh sáng), filled one by one
  if (T >= tChin) {
    const bx = 16, by = 236, cw = 12;
    pframe(bx - 2, by - 2, 10 * (cw + 1) + 3, cw + 4, Q.slate);
    const n = Math.min(10, Math.floor((T - tChin) / 0.08) + 1);
    for (let i = 0; i < n; i++) prect(bx + i * (cw + 1), by, cw, cw, i < 9 ? Q.pink : Q.white);
    viLabel('nhiệt', bx + Math.round(4.5 * (cw + 1)), 258, Q.pink, tPhan, null, { align: 'center', dur: 0.3 });
    viLabel('sáng', bx + 9 * (cw + 1) + 6, 258, Q.white, tDien, null, { align: 'center', size: 13, dur: 0.3 });
  }

  // ---- the hero: looks up at the LED; hop on "sáng"; head shake on "nóng đỏ"; looks at the old bulb; 'wow' + fans
  let look = [1, -1], mood = 'smile';
  if (T >= tNong && T < tNong + 0.75) look = [Math.floor(T / 0.19) % 2 ? 1 : -1, 0];
  if (T >= tDen) look = [0.5, -1];
  if (T >= tChin) mood = 'wow';
  if (T >= tSang && T < tBen) mood = 'happy';
  const hop = rm_hop(tSang, 6) + rm_hop(tPhat, 3, 0.3);
  const walk = 1 - EZ.o2(seg(T, 0, 1.2)), wx = -Math.round(44 * walk);
  rm_hero({ look: walk > 0 ? [1, 0] : look, mood, hop: hop + (walk > 0 ? Math.floor(T * 8) % 2 : 0) }, wx);
  if (T >= tBien - 0.1 && T < tNhiet + 0.35) {   // fanning itself: a little grey hand-fan flapping on 16ths
    const up = Math.floor(T / E16) % 2;
    ppoly(up ? [[41, 298], [51, 286], [56, 293]] : [[41, 298], [55, 296], [52, 305]], Q.grey);
    pline(39, 300, 43, 297, Q.ink);
  }

  // ---- tag + caption
  if (T < tDen) viTag('đèn LED', { at: 0.2 }); else viTag('đèn sợi đốt', { at: tDen });
  viCaption('90% điện thành nhiệt', { at: tChin + 0.2, dur: 0.3 });
}

SCENES.hook = () => lowres(RES, rm_roomA);
SCENES.old = () => lowres(RES, rm_roomA);

// =====================================================================
//  B: PAYOFF + END — one continuous room (payoff complete on its first frame)
// =====================================================================
// the x-ray callout: a tiny energy step where lime electrons drop into holes and sky photons pop out, 1 per 2 beats
const RM_CC = [150, 258, 42];
function rm_callout(t0, k) {   // k 0..1: how open the circle is
  const [cx, cy, r0] = RM_CC, r = Math.round(r0 * k);
  if (r < 3) return;
  pcircle(cx, cy, r, Q.white); pcircle(cx, cy, r - 2, Q.night);
  if (k < 1) return;
  const upY = 238, loY = 270, edge = 148;
  prect(114, upY, edge - 114, 5, Q.slate); prect(114, upY, edge - 114, 1, Q.grey);
  prect(edge, loY, 186 - edge, 5, Q.purple); prect(edge, loY, 186 - edge, 1, Q.grey);
  for (let yy = upY + 5; yy < loY; yy += 4) prect(edge - 1, yy, 1, 2, Q.grey);
  const P = 3 * BEAT, start = Math.ceil(t0 / BEAT) * BEAT;
  const u = TT < start ? 0 : ((TT - start) / P) % 1, live = TT >= start;
  const r5 = 5, ey = upY - r5 - 1, hx = 168, hy = loY - r5 - 1;
  // queue: back electron, front electron (rolls to the edge, falls)
  const roll = live ? EZ.io(seg(u, 0, 0.3)) : 0;
  if (!live || u >= 0.3) electron(122, ey, r5);                    // a new one pops at the back
  electron(Math.round(122 + 14 * roll), ey, r5);                   // back one moves up to the front slot
  // the hole on the lower ledge (refills at 0.85)
  const merged = live && u >= 0.55 && u < 0.85;
  if (!merged) hole(hx, hy, r5);
  if (!live || u < 0.3) electron(Math.round(136 + 11 * roll), ey, r5);
  else if (u < 0.55) {                                             // falling
    const f = seg(u, 0.3, 0.55);
    electron(Math.round(147 + (hx - 147) * f), Math.round(ey + (hy - ey) * f * f), r5);
  } else if (merged && u < 0.75) {                                 // landed: the ring fills lime, a flash
    electron(hx, hy, r5);
    if (u < 0.62) { prect(hx - 1, hy - r5 - 4, 3, 2, Q.white); prect(hx + r5 + 2, hy - 1, 2, 3, Q.white); prect(hx - r5 - 4, hy - 1, 2, 3, Q.white); }
  }
  if (live && u >= 0.55 && u < 0.9) {                              // the photon flies up-right (sky)
    const e = EZ.o2(seg(u, 0.55, 0.9));
    photon(Math.round(hx + 30 * e), Math.round(hy - 6 - 44 * e), Q.sky, 14, -20);
  }
}

function rm_roomB() {
  const T = TT;
  const tChin = VW('payoff', 'chín'), tLED = VW('payoff', 'led'), tSoi = VW('payoff', 'sợi'), tSau = VW('payoff', 'sáu');
  const tToi = VW('end', 'tới'), tBat = VW('end', 'bật'), tNho = VW('end', 'nhớ'), tTrong = VW('end', 'trong');
  const tNhay = VW('end', 'nhảy'), tThap = VW('end', 'thắp');
  ledWorld();

  // ---- the old bulb (60 W): side by side, slides out to the left (off-frame) on its cord from "tới"
  const R = 24, ox = 80, rise = EZ.i2(seg(T, tToi - 0.2, tToi + 0.5));
  const oy = 165, oxs = Math.round(-150 * rise);
  if (oxs > -140) {
    const ox = 80 + oxs + rm_sway(0.4);
    bulbOld(ox, oy, { R, on: 1 });
    rm_rays(ox, oy, R, Q.yellow);
    rm_heat(ox, oy, R);
  }
  // ---- the LED bulb (9 W): returns to the hook's place/size (150,165,R30) after the old bulb has gone
  const back = EZ.io(seg(T, tToi + 0.1, tToi + 0.6));
  const lx = Math.round(190 - 40 * back) + rm_sway(), lR = Math.round(R + 6 * back), ly = 165;
  const xr = T >= tTrong + 0.4 ? 1 : 0;
  const ledOn = !(T >= tBat - 0.2 && T < tBat + 0.05) || (T >= tBat - 0.12 && T < tBat - 0.04);   // the switch: click off, flick, on
  bulbLED(lx, ly, { R: lR, on: ledOn ? 1 : 0, xray: xr });
  if (!xr && T >= tTrong && ledOn) {   // the cutaway: the cream glass clears from the middle out in 3 whole steps
    const k = Math.min(2, Math.floor((T - tTrong) / 0.134));
    pcircle(lx, ly, Math.round((lR - 2) * (k + 1) / 3), Q.night);
    prect(lx - 1, ly - lR + 2, 3, lR, Q.slate);
    const [x, y, w, h] = CHIP_IN_BULB(lx, ly);
    prect(x - 1, y - 1, w + 2, h + 2, Q.grey); prect(x, y, w, h, Q.sky);
  }
  if (xr && T >= tThap - 0.3) {   // each photon lights the see-through globe: it glows ice for a moment (chip stays visible)
    const P = 3 * BEAT, st = Math.ceil((tTrong + 0.7) / BEAT) * BEAT, u = ((T - st) / P) % 1;
    if (u >= 0.6 && u < 0.85) {
      pcircle(lx, ly, lR - 2, Q.white);
      prect(lx - 1, ly - lR + 2, 3, lR, Q.slate);
      const [x, y, w, h] = CHIP_IN_BULB(lx, ly);
      prect(x - 1, y - 1, w + 2, h + 2, Q.grey); prect(x, y, w, h, Q.sky);
    }
  }
  if (ledOn && (T < tTrong || T >= tThap)) rm_rays(lx, ly, lR, Q.white);

  // ---- the comparison (until the old bulb leaves)
  if (T < tToi - 0.2) {
    // both glows pulse TOGETHER (same brightness): a ring swells out on every 3rd beat
    const pu = ((T - SLAM) / (3 * BEAT)) % 1;
    if (pu >= 0.5 && pu < 0.75) for (const [x, c] of [[80, Q.yellow], [190, Q.white]]) { pcircle(x, 165, R + 9, c, { ring: 2 }); }
    viText('=', 135, 152, Q.white, { size: 24, align: 'center' });
    const p60 = T >= tSau && T < tSau + 0.9 && Math.floor(T / E16) % 2 === 0;
    const p9 = T >= tChin && T < tChin + 0.9 && Math.floor(T / E16) % 2 === 0;
    viText('60 W', ox, 205 - (p60 ? 1 : 0), Q.white, { size: 18, align: 'center' });
    viText('9 W', 190, 205 - (p9 ? 1 : 0), Q.white, { size: 18, align: 'center' });
    if (p60) pframe(ox - 26, 196, 53, 28, Q.white);
    if (p9) pframe(190 - 21, 196, 43, 28, Q.white);
    // a bracket joining both, the shared note
    prect(ox, 232, 191 - ox, 1, Q.grey); prect(ox, 228, 1, 4, Q.grey); prect(190, 228, 1, 4, Q.grey); prect(135, 233, 1, 4, Q.grey);
    viText('≈ 800 lumen', 135, 248, Q.white, { align: 'center' });
  }

  // ---- end: the x-ray callout from the chip
  if (T >= tTrong) {
    const [x, y, w, h] = CHIP_IN_BULB(lx, ly);
    const g = EZ.o2(seg(T, tTrong + 0.4, tTrong + 0.6));
    const [cx, cy] = RM_CC;
    if (g > 0) {
      pline(x, y + h, Math.round(x + (125 - x) * g), Math.round(y + h + (224 - y - h) * g), Q.grey);
      pline(x + w - 1, y + h, Math.round(x + w - 1 + (175 - x - w + 1) * g), Math.round(y + h + (224 - y - h) * g), Q.grey);
    }
    rm_callout(tTrong + 0.7, Math.round(4 * seg(T, tTrong + 0.45, tTrong + 0.7)) / 4);
  }

  // ---- "thắp sáng cho bạn": with every drop in the chip, a WHITE photon leaves the bulb and flies to the hero
  if (T >= tThap - 0.3) {
    const P = 3 * BEAT, st = Math.ceil((tTrong + 0.7) / BEAT) * BEAT, u = ((T - st) / P) % 1;
    if (u >= 0.6 || u < 0.05) {
      const e = EZ.i2(seg((u + 1 - 0.6) % 1, 0, 0.45));
      const x0 = lx - 26, y0 = ly + 18, x1 = 46, y1 = 288;
      photon(Math.round(x0 + (x1 - x0) * e), Math.round(y0 + (y1 - y0) * e), Q.white, x1 - x0, y1 - y0, 20);
      const x2 = lx + 30, y2 = ly - 8, x3 = 262, y3 = 96;     // and one out into the room
      photon(Math.round(x2 + (x3 - x2) * e), Math.round(y2 + (y3 - y2) * e), Q.white, x3 - x2, y3 - y2, 20);
    }
  }
  // ---- the hero: wow hop on "chín oát", looks LED <-> old bulb, happy hop on "thắp"
  let look = [1, -1], mood = 'smile';
  if (T < tToi) {
    if (T >= tChin) mood = 'wow';
    look = T >= tSoi ? [0.2, -1] : [1, -1];
  } else {
    look = T >= tNho && T < tTrong ? [0, 0] : [1, -1];
    if (T >= tThap) mood = 'happy';
    else if (T >= tTrong + 0.4) mood = 'wow';
  }
  const tNgang = VW('payoff', 'ngang'), tSang = VW('payoff', 'sáng');
  let hop = rm_hop(tChin, 6) + rm_hop(tSang, 3, 0.3) + rm_hop(tNgang, 3, 0.3) + rm_hop(tSoi, 3, 0.3) + rm_hop(tThap, 6, 0.4);
  // after "thắp sáng": happy little hops each time a light reaches the hero
  const P = 3 * BEAT, st = Math.ceil((tTrong + 0.7) / BEAT) * BEAT;
  if (T >= tThap + 0.5) hop += Math.round(6 * Math.sin(Math.PI * seg(((T - st) / P) % 1, 0.05, 0.3)));
  rm_hero({ look, mood, hop });

  // ---- tag + captions
  if (T < tToi + 0.5) viTag('cùng độ sáng', { at: -10 });
  else if (T < tTrong) viTag('đèn LED', { at: tToi + 0.5 });
  else viTag('bên trong đèn', { at: tTrong });
  if (T < tToi - 0.2) viCaption('9 W LED = 60 W sợi đốt', { at: -10 });
  viCaption('electron nhảy bậc = ánh sáng', { at: tNhay, dur: 0.3 });
}

SCENES.payoff = () => lowres(RES, rm_roomB);
SCENES.end = () => lowres(RES, rm_roomB);
