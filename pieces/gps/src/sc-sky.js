// =====================================================================
//  sc-sky.js — the sky scenes (owned by the sc-sky agent; prefix SK_).
//  hook  (0–6.75)     a phone under 3 satellites. On "không hề gửi gì" a RED arrow goes UP from the phone and is
//                     crossed out; on "Nó chỉ lặng lẽ lắng nghe" the BLUE arcs come DOWN to the phone, an ear on screen.
//  sats  (6.75–11.25) Earth (r 95) + one orbit ring (r 400, ≈ 4,2×); 6 satellites (stand-ins) orbit the same way
//                     (counter-clockwise), dishes to Earth's centre. "hơn 30 vệ tinh", brace "≈ 20 200 km".
//  clock (11.25–18.5) one satellite close up; its YELLOW atomic clock (second hand running); blue arcs leave the dish
//                     downward onto a message card Written: "giờ phát: 08:00:00,000000" / "tôi ở: (x, y, z)".
//  end   (51.25–58)   the hook again, changed: no arrow; arcs come down; the screen is a map with the gold pin; "≈ 5 m".
// =====================================================================

// ---- the shared sky (hook / end): one phone, three satellites aimed at it
const SK_PH = { x: 420, y: 960, s: 0.9 };
const SK_SAT = [[200, 470], [480, 420], [760, 500]];
const SK_TOP = [SK_PH.x, SK_PH.y - 225 * SK_PH.s + 10];               // where the signal reaches the phone (its top)
const SK_aim = (i) => Math.atan2(SK_TOP[1] - SK_SAT[i][1], SK_TOP[0] - SK_SAT[i][0]);
const SK_bob = (i, t) => Math.sin(t * 0.9 + i * 2.1) * 6;               // a slow, small drift of each craft

// three satellites (each with its build progress) + their arcs coming DOWN to the phone
function SK_sky(t, pSat, arcAl, drift = 0) {
  for (let i = 0; i < 3; i++) {
    const x = SK_SAT[i][0] - drift * (1 + 0.3 * i), y = SK_SAT[i][1] + SK_bob(i, t), a = Math.atan2(SK_TOP[1] - y, SK_TOP[0] - x);
    const { dish } = satellite(x, y, 0.6, { aim: a, p: lagged(pSat, i, 3, 0.5) });
    if (arcAl > 0) {
      const d = Math.hypot(SK_TOP[0] - dish[0], SK_TOP[1] - dish[1]);
      sigArcs(dish[0], dish[1], t + i * 0.37, { dir: a, r0: 24, r1: d - 10, speed: 150, n: 3, half: 0.26, w: 7, al: arcAl });
    }
  }
}
// the phone receives: a soft blue glow at its top, pulsing as fronts arrive
function SK_rx(t, al) {
  if (al <= 0) return;
  glowAt(SK_TOP[0], SK_TOP[1] + 30, 150, COL.sig, al * (0.12 + 0.16 * (0.5 + 0.5 * Math.cos(TAU * t / 0.75))));
}
// the phone's screen, lit (a flat grey wash)
function SK_lit(l, t, w, h, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = ctx.globalAlpha * 0.2 * a; ctx.fillStyle = COL.dev; ctx.fillRect(l, t, w, h); ctx.restore(); }
// an ear (listening), drawn on with p, centred at (x, y)
function SK_ear(x, y, s, p, al = 1) {
  if (p <= 0) return;
  const outer = [...arcPts(x, y - 10 * s, 40 * s, Math.PI * 0.95, Math.PI * 2.25, 26), [x + 14 * s, y + 46 * s], ...arcPts(x - 2 * s, y + 52 * s, 14 * s, 0, Math.PI * 0.9, 8)];
  showCreation(outer, p, { c: COL.text, w: 6, al });
  showCreation(arcPts(x + 2 * s, y - 8 * s, 16 * s, Math.PI * 1.05, Math.PI * 2.1, 12), clamp(p * 1.5 - 0.5), { c: COL.text, w: 5, al });
}

// =====================================================================
//  HOOK (0–6.75) — "Điện thoại của bạn không hề gửi gì lên vệ tinh GPS. Nó chỉ lặng lẽ lắng nghe."
// =====================================================================
SCENES.hook = function () {
  const tKhong = VW('hook', 'không'), tGi = VW('hook', 'gì'), tNo = VW('hook', 'Nó'), tChi = VW('hook', 'chỉ'), tLang = VW('hook', 'lặng');
  const off = 1 - seg(TT, tNo - 1.0, tNo - 0.4), offT = 1 - seg(TT, tNo - 0.05, tNo + 0.35);                     // the "send" idea leaves before the listening
  const arcAl = seg(TT, tNo - 0.9, tNo - 0.2);   // the listening starts in the pause before "Nó"
  SK_sky(TT, runS(0.05, 1.0), arcAl);
  SK_rx(TT, arcAl);
  const wake = runS(VW('hook', 'bạn') - 0.1, 0.7) * (1 - 0.5 * seg(TT, tNo - 0.4, tNo + 0.2));   // "your phone" wakes up
  phone(SK_PH.x, SK_PH.y, SK_PH.s, { p: runS(0.1, 0.8), screen: (l, t, w, h) => (SK_lit(l, t, w, h, wake), SK_ear(l + w / 2 - 4, t + h / 2 - 20, 1.1, runS(tChi, 0.8))) });
  // the RED arrow UP from the phone ("gửi lên") … crossed out on "gì"
  const A0 = [SK_PH.x, SK_TOP[1] - 30], A1 = [SK_PH.x + 40, 560];
  const pa = runS(tKhong + 0.2, 0.6), sink = 50 * EZ.io(seg(TT, tNo - 1.2, tNo - 0.4));   // crossed out, it sinks back
  A0[1] += sink; A1[1] += sink;
  if (pa > 0 && pa < 1) glowAt(lerp(A0[0], A1[0], pa), lerp(A0[1], A1[1], pa), 90, COL.err, 0.5 * off);
  mArrow(...A0, ...A1, COL.err, 11, pa, off);
  const mx = (A0[0] + A1[0]) / 2, my = (A0[1] + A1[1]) / 2, xr = 52, px = runS(tGi, 0.35), py = runS(tGi + 0.25, 0.35);
  // the "no": a red glow throbs behind the cross while the voice says it
  if (px > 0) glowAt(mx, my, 170, COL.err, off * px * (0.12 + 0.4 * (0.5 + 0.5 * Math.cos(TAU * (TT - tGi) / 2.0))));
  segLine(mx - xr, my - xr, mx + xr, my + xr, COL.err, 10, px, off);
  segLine(mx + xr, my - xr, mx - xr, my + xr, COL.err, 10, py, off);
  vt('không gửi', 210, 660, 56, runS(tGi + 0.1, 0.8), { col: COL.err, al: offT });
  // the listening
  vt('chỉ nghe', 175, 905, 58, runS(tChi - 0.2, 0.8));
  const look = TT < tKhong + 0.2 ? [SK_PH.x, SK_PH.y] : TT < tNo ? [mx, my] : TT < 5.6 ? SK_SAT[1] : [SK_PH.x, SK_PH.y - 100];
  const hop = seg(TT, tGi + 0.3, tGi + 0.8);
  heroAt(...HOME, { look, mood: TT > tGi && TT < tNo + 0.3 ? 'wow' : 'calm', hop: hop < 1 ? hop : 0 });
  viTag('1', TITLES.hook);
};

// =====================================================================
//  SATS (6.75–11.25) — "Hơn ba mươi vệ tinh bay quanh Trái Đất, cao hai mươi nghìn ki-lô-mét."
// =====================================================================
const SK_E = { x: 480, y: 800, r: 95, R: 400 };
SCENES.sats = function () {
  const E = ET('sats'), tTrai = VW('sats', 'Trái'), tDat = VW('sats', 'Đất,'), tBay = VW('sats', 'bay');
  // Earth (grey disk) + the orbit ring
  const pe = runS(E + 0.05, 0.8);
  const k = indicateS(seg(TT, tTrai, tTrai + 0.6), 0.08);
  showCreation(arcPts(SK_E.x, SK_E.y, SK_E.r * k, -Math.PI / 2, 1.5 * Math.PI, 48), pe, { c: COL.dev, w: 6, closed: true, fill: 0.16 });
  showCreation(arcPts(SK_E.x, SK_E.y, SK_E.R, Math.PI / 2, 2.5 * Math.PI, 120), runS(E + 0.3, 1.0), { c: COL.guide, w: 4, closed: true });
  // 6 satellites, all counter-clockwise (screen angle decreasing), dishes to Earth's centre
  const th0 = -(TT - E) * 0.22 - 0.4, ps = runS(E + 0.35, 1.0);
  for (let i = 0; i < 6; i++) {
    const a = th0 + (i / 6) * TAU, x = SK_E.x + Math.cos(a) * SK_E.R, y = SK_E.y + Math.sin(a) * SK_E.R;
    satellite(x, y, 0.45, { aim: a + Math.PI, tilt: a + Math.PI / 2, p: lagged(ps, i, 6, 0.4) });
  }
  // "hơn 30 vệ tinh" inside the ring, over Earth
  vt('hơn 30 vệ tinh', SK_E.x, 615, 60, runS(E + 0.2, 0.9));
  // brace from Earth's surface down to the orbit, "≈ 20 200 km"
  const pb = runS(tDat, 0.6);
  const ym = SK_E.y + (SK_E.r + SK_E.R) / 2, bx = SK_E.x;
  segLine(bx - 16, SK_E.y + SK_E.r + 2, bx + 16, SK_E.y + SK_E.r + 2, COL.textD, 4, pb);
  segLine(bx - 16, SK_E.y + SK_E.R, bx + 16, SK_E.y + SK_E.R, COL.textD, 4, pb);
  mArrow(bx, ym, bx, SK_E.y + SK_E.r + 6, COL.textD, 4, pb);
  mArrow(bx, ym, bx, SK_E.y + SK_E.R - 4, COL.textD, 4, pb);
  vt('≈ 20 200 km', bx - 24, ym + 18, 54, runS(tDat + 0.25, 0.8), { align: 'right' });
  heroAt(...HOME, { look: TT < tBay ? [SK_E.x, 450] : [SK_E.x + 300, SK_E.y + 200], mood: TT > E + 0.6 && TT < EE('sats') - 0.6 && TT > tBay ? 'wow' : 'calm' });
  viTag('2', TITLES.sats);
};

// =====================================================================
//  CLOCK (11.25–18.5) — "Mỗi vệ tinh mang đồng hồ nguyên tử, và liên tục phát: bây giờ là mấy giờ, tôi đang ở đâu."
// =====================================================================
const SK_C = { sx: 400, sy: 560, ss: 1.2, cx: 790, cy: 560, cr: 92, card: { x: 470, y0: 940, y1: 1170 } };
SCENES.clock = function () {
  const E = ET('clock'), tDong = VW('clock', 'đồng'), tNguyen = VW('clock', 'nguyên'), tLien = VW('clock', 'liên');
  const tBay = VW('clock', 'bây'), tToi = VW('clock', 'tôi');
  const C = SK_C, dy = Math.sin((TT - E) * 0.8) * 5;
  const { dish } = satellite(C.sx, C.sy + dy, C.ss, { p: runS(E + 0.05, 0.9) });
  // the atomic clock beside it (yellow), its second hand running; a thin yellow tie to the craft
  const pc = runS(tDong, 0.8);
  segLine(C.sx + 160 * C.ss + 4, C.sy + dy, C.cx - C.cr - 6, C.cy, COL.time, 3, pc, 0.6);
  // it ticks on the 8th grid (a soft yellow glow on each tick); one tick every 0.75 s
  const u = (TT - tDong) / (3 * E8), k = Math.floor(u), f = u - k, step = k + smoothM(clamp(f / 0.3));
  if (pc > 0.5) glowAt(C.cx, C.cy, C.cr * 2.1, COL.time, pc * 0.42 * Math.exp(-f * 3.5));
  clockFace(C.cx, C.cy, C.cr * indicateS(seg(TT, tNguyen, tNguyen + 0.6), 0.1), 8 * 3600 + step * 5, { p: pc });
  // the broadcast: blue arcs DOWN from the dish
  const arcAl = 0.45 * seg(TT, E + 0.9, E + 1.5) + 0.55 * seg(TT, VW('clock', 'và') - 0.1, VW('clock', 'và') + 0.5);   // it always broadcasts; brighter on "liên tục phát"
  sigArcs(dish[0], dish[1], TT, { dir: Math.PI / 2, r0: 26, r1: C.card.y0 - dish[1] - 18, speed: 140, n: 3, half: 0.5, w: 7, al: arcAl });
  // the message card: grey outline, lines Written with the words
  const K = C.card, pk = runS(tLien + 0.2, 0.7), L = 110, R = 830;
  showCreation([[L, K.y0], [R, K.y0], [R, K.y1], [L, K.y1]], pk, { c: COL.devD, w: 4, closed: true, fill: 0.1 });
  vt([{ s: 'giờ phát: ', c: COL.time }, { s: '08:00:00,000000', c: COL.time }], K.x, K.y0 + 82, 54, runS(tBay - 0.15, 1.0));
  vt([{ s: 'tôi ở: ', c: COL.text }, { s: '(x, y, z)', c: COL.text, it: true }], K.x, K.y0 + 178, 54, runS(Math.min(tToi - 0.3, VE('clock', 'giờ,') + 0.05), 0.8));
  const look = TT < tDong ? [C.sx, C.sy] : TT < tLien ? [C.cx, C.cy] : TT < tBay ? [dish[0], dish[1] + 150] : [K.x, K.y0 + 120];
  heroAt(...HOME, { look, mood: TT > tNguyen && TT < tLien + 0.4 ? 'wow' : 'calm' });
  viTag('3', TITLES.clock);
};

// =====================================================================
//  END (51.25–58) — "Vậy đấy: bạn chẳng gửi đi gì cả, chỉ nghe giờ từ bầu trời mà biết mình ở đâu."
// =====================================================================
function SK_map(l, t, w, h, p, pin, ring) {
  // two grey roads and a side street, then the gold pin with its faint accuracy ring
  const cx = l + w / 2, cy = t + h * 0.55;
  showCreation([[l - 10, t + h * 0.72], [l + w * 0.45, t + h * 0.5], [l + w + 10, t + h * 0.38]], seg(p, 0, 0.7), { c: COL.devD, w: 12 });
  showCreation([[l + w * 0.32, t - 10], [l + w * 0.5, t + h * 0.45], [l + w * 0.62, t + h + 10]], seg(p, 0.2, 0.9), { c: COL.devD, w: 10 });
  if (ring > 0) showCreation(arcPts(cx, cy, 30, 0, TAU, 32), ring, { c: COL.you, w: 3, al: 0.7, closed: true, fill: 0.18 });
  // "you are here": a gold ring keeps spreading from the pin (period 1.6 s), once the pin has landed
  if (pin >= 1) { const q = mod(TT - VW('end', 'bạn') - 0.5, 1.6) / 1.6; showCreation(arcPts(cx, cy, 30 + 70 * q, 0, TAU, 40), 1, { c: COL.you, w: 5, al: 0.75 * (1 - q), closed: true }); glowAt(cx, cy - 20, 130, COL.you, 0.4 * Math.exp(-q * 3)); }
  youPin(cx, cy, 1.15, pin);
  return [cx, cy];
}
SCENES.end = function () {
  const E = ET('end'), tBan = VW('end', 'bạn'), tGui = VW('end', 'gửi'), tNghe = VW('end', 'nghe'), tBiet = VW('end', 'biết');
  const arcAl = seg(TT, E + 0.1, E + 0.7);
  SK_sky(TT, runS(E + 0.05, 0.9), arcAl, 9 * Math.max(0, TT - E - 0.5));   // they keep orbiting, slowly
  SK_rx(TT, arcAl * 1.4);
  let pinAt = null;
  const pinP = runS(tBan, 0.5), bob = Math.sin((TT - tBan) * 2.4) * 3 * seg(TT, tBan + 0.5, tBan + 1);
  const ph = phone(SK_PH.x, SK_PH.y, SK_PH.s, { p: runS(E + 0.2, 0.8), screen: (l, t, w, h) => { pinAt = SK_map(l, t + bob, w, h, runS(E + 0.5, 1.0), pinP, runS(tGui, 0.6)); } });
  // "≈ 5 m": the accuracy under open sky, with a thin leader to the pin's ring
  const lp = runS(tGui + 0.2, 0.8), lx = ph.l + ph.w + 140, ly = SK_PH.y + 30;
  if (pinAt) segLine(pinAt[0] + 32, pinAt[1], lx - 90, ly - 18, COL.guide, 3, lp);
  vt('≈ 5 m', lx, ly, 56, lp);
  // a gentle flash when the pin lands, and the receiving glow under the arcs
  if (pinAt) flashAt(pinAt[0], pinAt[1] - 30, seg(TT, tBan + 0.35, tBan + 0.8), COL.you, 40, 4);
  // the hook's words come back: "chỉ nghe" (no red arrow this time)
  vt('chỉ nghe', 175, 905, 58, runS(VW('end', 'chỉ') - 0.1, 0.8));
  const hop = seg(TT, tBiet, tBiet + 0.5);
  heroAt(...HOME, { look: TT < tNghe ? [SK_PH.x, SK_PH.y] : TT < tBiet ? SK_SAT[1] : [SK_PH.x, SK_PH.y], mood: TT > E + 0.6 ? 'happy' : 'calm', hop: hop < 1 ? hop : 0 });
  viTag('10', TITLES.end);
};
