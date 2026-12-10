// =====================================================================
//  SCENES — chapter 5 "Lời giải" (owned by the chapter agent). ONE page, two acts:
//   ACT A (v1–v7): the opening picture comes back on a runway (horizon/runway y 860, clouds (380,300) and (1500,220),
//     the airliner s 1.0, "575 tấn", Gió at (1350,560)). Thrust (graphite) → a lens on the flap (cánh tà slides out)
//     → "gần 300 km/h" (the page's ONE highlight), nose up → downwash (blue), lift (green) beats weight (graphite),
//     wheels leave the runway, the plane climbs to the opening pose → a ruler "≈ 3.800 m · Tân Sơn Nhất" → hot day:
//     Sun, orange shimmer, air dots thin out, the take-off run grows.
//   ACT B (v8–v10): act A fades (horizon + clouds stay); the gift box from ch1 opens, a little aerobatic plane loops,
//     rolls inverted and noses up; an upside-down wing section at an angle of attack still throws the air DOWN, lift UP;
//     the old "two streams meet" book gets the page's ONE red cross. Ends on the full page.
//  Colour: terracotta = Gió · blue = air · green = lift · graphite = weight/thrust · orange = heat (v7 only) ·
//  yellow = Sun + "gần 300 km/h" highlight · red = tag underline + the cross on the book.
// =====================================================================
TITLES.v1 = 'Hình mở đầu trên đường băng: máy bay hai tầng đứng trên đường băng, "575 tấn", mây, Gió nhìn';
TITLES.v2 = 'Động cơ phụt, vạch đường băng trượt nhanh dần, mũi tên chì "lực đẩy" chĩa tới';
TITLES.v3 = 'Kính lúp: mặt cắt cánh, cánh tà trượt ra ở mép sau, cánh cong + dài hơn, dòng khí uốn xuống; nhãn "cánh tà"';
TITLES.v4 = '"gần 300 km/h" (highlight), máy bay ngóc mũi, bánh mũi nhấc lên';
TITLES.v5 = 'Gió xanh hất xuống sau cánh; mũi tên xanh lá "lực nâng" dài hơn mũi tên chì trọng lượng; bánh rời đất, cất cánh ra tư thế mở đầu';
TITLES.v6 = 'Lùi ra cả trang: thước đo dọc đường băng "Tân Sơn Nhất" — "≈ 3.800 m"';
TITLES.v7 = 'Mặt Trời + gợn nóng cam trên đường băng; chấm khí xanh thưa ra; vạch "chạy đà" dài thêm; Gió đổ mồ hôi';
TITLES.v8 = 'Trang thu gọn; hộp quà "?" mở nắp, máy bay nhào lộn nhỏ bay ra, nhào một vòng, "!"';
TITLES.v9 = 'Máy bay lật úp, ngóc mũi; mặt cắt cánh lộn ngược chếch "góc tấn"';
TITLES.v10 = 'Dòng khí xanh vẫn bị hất xuống, mũi tên xanh lá "lực nâng" lên, Gió cưỡi gió; sách "thuyết cũ" bị gạch đỏ; lùi ra cả trang';

// ---------------------------------------------------------------------
//  small helpers (chapter prefix c5_)
// ---------------------------------------------------------------------
const c5_out = (t0, d = 0.4) => 1 - seg(TT, t0, t0 + d);
function c5_lab(str, x, y, size, t0, o = {}) {
  if (TT < t0) return null; let r = null;
  alphaDo(o.a ?? 1, () => { r = label(str, x, y, size, { reveal: ev(t0, o.d ?? 0.4), key: 'c5' + (o.key ?? str), align: o.align, col: o.col }); });
  return r;
}
function c5_dash(P, o = {}) { ctx.save(); ctx.setLineDash(o.dash ?? [16, 12]); gpencil(P, { w: o.w ?? 3, key: o.key ?? 'c5d', a: o.a ?? 0.85, part: o.part ?? 1, passes: 1, col: o.col }); ctx.restore(); }
const c5_bob = (ph = 0, amp = 4) => amp * Math.sin(TT * 2.4 + ph);
const c5_sm = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
// the shared planeSide's rot sign: "+ = nose up" is promised, measure it so this chapter is right either way
const C5_UP = planePt(-410, 0, 0, 0, 1, 0.1)[1] < planePt(-410, 0, 0, 0, 1, 0)[1] ? 1 : -1;

// ---------------------------------------------------------------------
//  ACT A — the airliner on the runway
// ---------------------------------------------------------------------
const C5_Y0 = 708, C5_Y1 = 380;                     // on the runway (wheels on y 860) → the opening pose
const c5_tOff = () => VW('v5', 'rời') - 0.25;       // wheels leave the runway
function c5_plane() {
  const tR0 = VW('v4', 'kéo'), tR1 = VE('v4', 'tăng'), tOff = c5_tOff();
  const u = EZ.io(seg(TT, tOff, ET('v6') + 1.2));
  return { x: 860, y: lerp(C5_Y0, C5_Y1, u) + c5_bob(0.5, 3) * seg(TT, tOff + 1, tOff + 2), rot: C5_UP * 0.12 * EZ.io(seg(TT, tR0, tR1)),
    gear: 1 - EZ.io(seg(TT, tOff + 0.9, tOff + 1.9)), u };
}
const c5_pp = (S, lx, ly) => planePt(lx, ly, S.x, S.y, 1, S.rot);
const c5_flapK = () => EZ.io(seg(TT, VW('v3', 'thò') - 0.1, VW('v3', 'thò') + 0.9)) * (1 - EZ.io(seg(TT, ET('v6') + 0.8, ET('v6') + 2.0)));
// runway speed (px/s) and the distance the dashes have slid (integrated, deterministic)
function c5_speed(t) { return 1000 * Math.pow(seg(t, VW('v2', 'đẩy'), VW('v4', 'kéo')), 1.4) * (1 - EZ.io(seg(t, ET('v6'), ET('v6') + 1.6))); }
let c5_slC = { t: -1, v: 0 };
function c5_slide() { if (c5_slC.t === TT) return c5_slC.v; let s = 0; const dt = 1 / 24; for (let t = 0; t < TT; t += dt) s += c5_speed(t) * dt; c5_slC = { t: TT, v: s }; return s; }

function c5_cloud(x, y, k) {
  const dx = 8 * Math.sin(TT * 0.4 + x);
  for (const [ox, oy, r] of [[-60, 0, 42], [0, -20, 58], [64, 0, 40]]) gpencil(arcPts(x + dx + ox, y + oy, r, Math.PI * 1.05, Math.PI * 1.95, 12), { w: 3, key: 'c5cl' + x + ox, a: 0.8 * k });
  gpencil([[x + dx - 104, y + 2], [x + dx + 106, y + 2]], { w: 3, key: 'c5clb' + x, a: 0.7 * k });
}
// the flap seen from the side, hanging from the wing's trailing edge
function c5_flapSide(S, f) {
  const loc = [[148, 38], [196, 43], [150, 47]].map(([a, b]) => { const c = Math.cos(0.6 * f), s = Math.sin(0.6 * f), dx = a - 148, dy = b - 42; return [148 + 18 * f + dx * c - dy * s, 42 + 4 * f + dx * s + dy * c]; });
  const P = loc.map(([a, b]) => c5_pp(S, a, b));
  gfill(P, SK.sheet, { key: 'c5fsf' }); gline(closeP(P), { w: 3.5, key: 'c5fso', second: false });
}
// the three blue downwash strokes behind/below the wing (plane-local parabolas → they ride with the plane)
function c5_dwPts(S, i) { const P = []; const L = lerp(0.5, 1, S.u); for (let j = 0; j <= 14; j++) { const u = j / 14 * L; P.push(c5_pp(S, 160 + 270 * u, 52 + i * 16 + (90 + 40 * i) * u * u)); } return P; }
function c5_downwash(S, a) {
  const t0 = VW('v5', 'hất'); if (TT < t0 || a <= 0) return;
  alphaDo(a, () => { for (let i = 0; i < 3; i++) {
    const P = c5_dwPts(S, i); gline(P, { w: 5, col: COL.air, key: 'c5dw' + i, part: ev(t0 + i * 0.15, 0.6), a: 0.9, amp: 1.2 });
    if (TT > t0 + 0.9) flowChevron(P, ((TT - t0) * 0.7 + i * 0.33) % 1, { key: 'c5dwc' + i, s: 16 });
  } });
}

// v3: the lens on the flap
const C5_L = [560, 360], C5_LR = 200;
function c5_lensLeaders(S) {      // drawn BEFORE the plane, so they tuck behind the fuselage onto the wing
  const k = ev(VW('v3', 'cánh') + 0.15, 0.6), a = c5_out(ET('v4') - 0.3, 0.4); if (k <= 0 || a <= 0) return;
  const [lx, ly] = C5_L, R = C5_LR, tg = c5_pp(S, 178, 46), d = Math.hypot(tg[0] - lx, tg[1] - ly), th = Math.atan2(tg[1] - ly, tg[0] - lx), al = Math.acos(R / d);
  alphaDo(a, () => { for (const s of [-1, 1]) gpencil([[lx + R * Math.cos(th + s * al), ly + R * Math.sin(th + s * al)], tg], { w: 2.4, key: 'c5ll' + s, part: k, a: 0.6 }); });
}
function c5_lens(S) {
  const k = ev(VW('v3', 'cánh') + 0.15, 0.6), a = c5_out(ET('v4') - 0.3, 0.4); if (k <= 0 || a <= 0) return;
  const f = c5_flapK(), [lx, ly] = C5_L, R = C5_LR;
  alphaDo(a, () => {
    const C = loopPts(lx, ly, R, R, 0.04);
    if (k >= 1) gfill(C, SK.sheet, { key: 'c5lnf' });
    ctx.save(); gclip(loopPts(lx, ly, R - 4, R - 4, 0, 0, 60));
    alphaDo(seg(k, 0.5, 1), () => {
      const fx = 520, fy = 370, aoa = 0.06, at = (x, y) => xform([[x, y]], fx, fy, aoa)[0];
      // airflow (blue) through the lens: bends down more as the flap comes out
      const up = [], lo = [];
      for (let x = 340; x <= 790; x += 10) { up.push([x, 282 - 24 * Math.exp(-(((x - 500) / 120) ** 2)) + (22 + 58 * f) * c5_sm(560, 780, x)]); lo.push([x, 458 + (14 + 52 * f) * c5_sm(600, 790, x)]); }
      gline(up, { w: 5, col: COL.air, key: 'c5lfu', a: 0.85, amp: 1 }); gline(lo, { w: 5, col: COL.air, key: 'c5lfl', a: 0.85, amp: 1 });
      flowChevron(up, (TT * 0.45) % 1, { key: 'c5lcu', s: 16 }); flowChevron(lo, (TT * 0.45 + 0.5) % 1, { key: 'c5lcl', s: 16 });
      // the flap (drawn first, the main wing covers it when stowed)
      ctx.save(); ctx.translate(fx, fy); ctx.scale(1, 1.6); ctx.translate(-fx, -fy);   // cartoon: sections drawn 1.6× thicker
      const [px, py] = at(lerp(104, 186, f), lerp(6, 30, f)), FP = xform(_foilLocal(108), px, py, aoa + 0.55 * f);
      gfill(FP, SK.sheet, { key: 'c5lflf' }); litHatch(FP, { key: 'c5lflh', gap: 8, a: 0.45 }); gline(FP, { w: 4.5, key: 'c5lflo', closed: true });
      airfoil({ x: fx, y: fy, c: 300, aoa, key: 'c5lw' });
      ctx.restore();
      // the chord grows: a graphite bracket under the section, from the leading edge to the flap's trailing edge
      const te = xform([[54, 0]], px, py, aoa + 0.55 * f)[0], le = at(-150, 0), yb = 528;
      gpencil([[le[0], yb], [te[0], yb]], { w: 3, key: 'c5lbr', a: 0.85 });
      for (const x of [le[0], te[0]]) gpencil([[x, yb - 14], [x, yb + 14]], { w: 3, key: 'c5lbt' + Math.round(x), a: 0.85 });
    });
    ctx.restore();
    gline(C, { w: 7, key: 'c5lno', part: k });
    gpencil(loopPts(lx, ly, R + 12, R + 12, 0.02), { w: 2.4, key: 'c5lno2', part: k, a: 0.5 });
  });
  // label beside the lens + a pencil pointer to the flap
  const tl = VW('v3', 'thò') + 0.35;
  alphaDo(a, () => { c5_lab('cánh tà', 880, 300, 56, tl);
    if (TT > tl + 0.3) arrowPencil([[840, 318], [790, 360], [742, 404]], ev(tl + 0.3, 0.5), { key: 'c5lta', w: 3 }); });
}

// v7: the hot day
const C5_DOTS = [[-240, -45], [-120, 40], [0, -50], [120, 45], [240, -40], [-180, 0], [60, 5], [180, -5], [-60, 50]];
function c5_hot(a) {
  if (TT < ET('v7') || a <= 0) return;
  alphaDo(a, () => {
    drawSun(1700, 330, 62, { part: ev(ET('v7') + 0.15, 0.9), key: 'c5sun' });
    // heat shimmer over the runway (orange = heat)
    const hk = ev(VW('v7', 'nóng') - 0.1, 0.6);
    if (hk > 0) for (let i = 0; i < 5; i++) {
      const x0 = 380 + i * 230, P = [];
      for (let j = 0; j <= 10; j++) { const u = j / 10; P.push([x0 + 12 * Math.sin(u * 9 - TT * 5 + i * 1.3), 818 - u * 70 * hk]); }
      gline(P, { w: 4, col: COL.heat, key: 'c5ht' + i, a: 0.85 * hk, second: false, amp: 1 });
    }
    // air dots thin out (fewer, farther apart)
    const dk = ev(VW('v7', 'không') - 0.1, 0.4), sp = EZ.io(seg(TT, VW('v7', 'loãng') - 0.1, VW('v7', 'loãng') + 0.9));
    if (dk > 0) C5_DOTS.forEach(([ox, oy], i) => {
      const fade = i >= 5 ? 1 - sp : 1, s = 1 + 0.55 * sp, x = 720 + ox * s + 6 * Math.sin(TT * 1.7 + i), y = 650 + oy * s * 0.8 + 5 * Math.cos(TT * 1.4 + i * 2);
      alphaDo(dk * fade, () => { const P = loopPts(x, y, 19, 19, 0.06); gfill(P, COL.airL, { key: 'c5dtf' + i, a: 0.8 }); gline(P, { w: 3.5, col: COL.airD, key: 'c5dto' + i, second: false }); });
    });
    // the take-off run (graphite): a normal run, then it stretches on the hot day
    const r0 = ev(VW('v7', 'máy') - 0.1, 0.5), r1 = EZ.io(seg(TT, VW('v7', 'chạy') - 0.1, VE('v7', 'xa') + 0.3));
    if (r0 > 0) {
      const xe = lerp(1700, lerp(1120, 480, r1), r0);
      arrow([1700, 834], [xe, 834], { w: 6, col: SK.graph, key: 'c5run', head: 26 });
      gpencil([[1700, 814], [1700, 854]], { w: 3, key: 'c5runs', a: 0.8 * r0 });
      c5_lab('chạy đà', 1480, 792, 52, VW('v7', 'máy'));
    }
  });
}

function c5_actA(heroAt) {
  const aA = c5_out(ET('v8'), 0.6);                         // act A fades when the gift arrives
  const S = c5_plane(), f = c5_flapK();
  // the runway (stays for act B as the ground line)
  runway({ y: 860, x0: 120, x1: 1800, slide: c5_slide() });
  const ri = ev(VW('v1', 'trên') - 0.05, 0.7);                              // v1: the runway gets re-inked
  if (ri > 0) alphaDo(c5_out(VW('v1', 'trên') + 1.6, 0.6), () => gline([[120, 862], [1800, 860]], { w: 8, key: 'c5rwi', part: ri, second: false }));
  c5_hot(aA);
  // v6: the ruler along the runway
  const rk = ev(VW('v6', 'dài') - 0.1, 0.9), ra = c5_out(ET('v7') + 0.1, 0.5);
  if (rk > 0 && ra > 0) alphaDo(ra, () => {
    const y = 800, xe = lerp(180, 1740, EZ.o2(rk));
    gline([[180, y], [xe, y]], { w: 4, key: 'c5rul', second: false });
    gline([[180, y - 26], [180, y + 26]], { w: 4, key: 'c5rul0', second: false });
    if (rk >= 1) gline([[1740, y - 26], [1740, y + 26]], { w: 4, key: 'c5rul1', second: false });
    for (let i = 1; i < 4; i++) { const x = 180 + i * 390; if (x < xe) gpencil([[x, y - 12], [x, y + 12]], { w: 3, key: 'c5rult' + i }); }
    c5_lab('Tân Sơn Nhất', 360, 772, 54, VW('v6', 'tân') - 0.1);
    c5_lab('≈ 3.800 m', 1080, 772, 60, VW('v6', 'gần') - 0.25);
  });
  // the airliner
  alphaDo(aA, () => {
    // v2: thrust (graphite) out ahead of the nose
    const tk = ev(VW('v2', 'đẩy'), 0.6), ta = c5_out(VW('v4', 'kéo') - 0.2, 0.4);
    if (tk > 0 && ta > 0) alphaDo(ta, () => { const n = c5_pp(S, -410, 0); forceArrow(n[0] - 22, n[1], n[0] - 262, n[1], { col: SK.graphL, w: 40, part: tk, key: 'c5thr' }); c5_lab('lực đẩy', n[0] - 150, n[1] - 62, 52, VW('v2', 'đẩy') + 0.3); });
    // v5: downwash (blue), then lift (green) vs weight (graphite) at the moment of lift-off
    c5_downwash(S, 1);
    c5_lensLeaders(S);
    const tL = VW('v5', 'lực') - 0.1, tW = VW('v5', 'sức') - 0.1, fa = c5_out(c5_tOff() + 1.0, 0.45);
    planeSide(S.x, S.y, 1, { rot: S.rot, gear: S.gear, exhaust: 0.9 * ev(VW('v2', 'đẩy') - 0.2, 0.5) * c5_out(ET('v6') + 1.5, 1), key: 'c5pl' });
    if (f > 0.02) c5_flapSide(S, f);
    if (TT > tL && fa > 0) alphaDo(fa, () => {
      const b = c5_pp(S, 60, 20), w0 = c5_pp(S, -190, 62);
      forceArrow(b[0], b[1] - 10, b[0], b[1] - 330, { col: COL.lift, w: 46, part: EZ.o2(ev(tL, 0.7)), key: 'c5lift' });
      c5_lab('lực nâng', b[0] + 50, b[1] - 260, 52, tL + 0.4, { align: 'left' });
      if (TT > tW) forceArrow(w0[0], w0[1], w0[0], w0[1] + 110, { col: SK.graphL, w: 40, part: EZ.o2(ev(tW, 0.5)), key: 'c5wt' });
    });
    // "575 tấn": above the airliner in v1, under its belly once it reaches the opening pose
    c5_lab('575 tấn', 690, 600, 64, VW('v1', 'năm') - 0.05, { a: c5_out(ET('v2') + 0.6, 0.5), key: '575a' });
    c5_lab('575 tấn', 860, 650, 64, ET('v6') + 1.0, { a: c5_out(ET('v7') + 0.1, 0.5), key: '575b' });
    // v4: speed (the page's ONE highlight) and the nose coming up
    const tS = VW('v4', 'gần') - 0.1, sa = c5_out(ET('v5') + 0.4, 0.5);
    if (TT > tS && sa > 0) alphaDo(sa, () => {
      const str = 'gần 300 km/h', x0 = 560 - letterW(str, 64) / 2;
      highlight(x0, x0 + letterW(str, 64), 500 - 20, 40, ev(tS + 0.6, 0.4), { key: 'c5hi' });
      c5_lab(str, 560, 500, 64, tS);
      const tk2 = VW('v4', 'kéo') - 0.1;
      if (TT > tk2) arrowPencil([[402, 742], [380, 700], [392, 650]], ev(tk2, 0.5), { key: 'c5nose', w: 3.2 });
    });
    c5_lens(S);
  });
  return S;
}

// ---------------------------------------------------------------------
//  ACT B — the upside-down surprise
// ---------------------------------------------------------------------
// a planeSide drawn about its own centre with rotation r (+ = nose up) and a roll (1 upright .. -1 inverted)
function c5_acro(x, y, s, r, roll, key) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s * (Math.abs(roll) < 0.06 ? 0.06 * Math.sign(roll || 1) : roll));
  planeSide(0, 0, 1, { gear: 0, key }); ctx.restore();
}
const C5_LOOP = [600, 470], C5_LR2 = 150;
function c5_acroState() {
  const tL0 = VW('v8', 'máy') + 0.25, tL1 = ET('v9') + 0.15;
  const ph = TAU * EZ.io(seg(TT, tL0, tL1));
  const roll = Math.cos(Math.PI * EZ.io(seg(TT, VW('v9', 'lật') - 0.3, VW('v9', 'lật') + 0.45)));
  const mv = EZ.io(seg(TT, VW('v9', 'lật'), VW('v9', 'ngóc') - 0.2));
  const nose = 0.17 * EZ.io(seg(TT, VW('v9', 'ngóc') - 0.1, VE('v9', 'lên') + 0.2));
  const lx = C5_LOOP[0] - C5_LR2 * Math.sin(ph), ly = C5_LOOP[1] + C5_LR2 * Math.cos(ph);
  return { x: lerp(lx, 560, mv), y: lerp(ly, 450, mv) + c5_bob(1, 4) * mv, s: lerp(0.32, 0.52, mv) * EZ.o3(ev(tL0 - 0.35, 0.35)), r: ph + nose, roll, on: TT > tL0 - 0.35 };
}
function c5_gift(a) {
  const t0 = ET('v8') + 0.15; if (TT < t0 || a <= 0) return;
  const k = ev(t0, 0.9), op = EZ.io(seg(TT, VW('v8', 'máy') - 0.25, VW('v8', 'máy') + 0.2));
  alphaDo(a, () => {
    const body = sketchBox(470, 722, 220, 138, 8);
    if (k >= 1) { gfill(body, SK.sheet, { key: 'c5gbf' }); litHatch(body, { key: 'c5gbh', gap: 11, a: 0.35 }); }
    gline(body, { w: 5, key: 'c5gbo', part: k });
    gpencil([[580, 724], [580, 858]], { w: 6, key: 'c5gbr', part: seg(k, 0.4, 1), a: 0.7 });
    c5_lab('?', 620, 822, 64, t0 + 0.6, { key: 'gq' });
    // the lid swings open about its left hinge
    ctx.save(); ctx.translate(456, 722); ctx.rotate(-1.15 * op); ctx.translate(-456, -722);
    const lid = sketchBox(456, 690, 248, 34, 6);
    if (k >= 1) gfill(lid, SK.sheet, { key: 'c5glf' });
    gline(lid, { w: 5, key: 'c5glo', part: seg(k, 0.2, 1) });
    if (k > 0.6) for (const s of [-1, 1]) gline(loopPts(580 + s * 26, 676, 24, 14, 0.05), { w: 4, key: 'c5gbw' + s, second: false });
    ctx.restore();
  });
}
// the inverted wing section at an angle of attack: the shared airfoil, flipped top-to-bottom
const C5_IW = { x: 1280, y: 470, c: 520, aoa: 0.2 };
// an UPSIDE-DOWN cambered section (curved side DOWN, flat side up), exaggerated so the flip reads; LE left, tilted LE-up by aoa
function c5_invFoilPts() {
  const { x, y, c, aoa } = C5_IW, N = 40, U = [], L = [], m = 0.085, p = 0.4;
  for (let i = 0; i <= N; i++) {
    const t = (1 - Math.cos(Math.PI * i / N)) / 2;
    const th = 0.15 * 5 * (0.2969 * Math.sqrt(t) - 0.126 * t - 0.3516 * t * t + 0.2843 * t ** 3 - 0.1036 * t ** 4);
    const cb = t < p ? m / (p * p) * (2 * p * t - t * t) : m / ((1 - p) ** 2) * (1 - 2 * p + 2 * p * t - t * t);
    U.push([(t - 0.5) * c, (cb - th) * c]); L.push([(t - 0.5) * c, (cb + th) * c]);   // y flipped: the camber bulges DOWN
  }
  return xform([...U, ...L.reverse()], x, y, aoa);
}
function c5_invWing(part) {
  const P = c5_invFoilPts();
  if (part >= 1) { gfill(P, SK.sheet, { key: 'c5iwf' }); litHatch(P, { key: 'c5iwh', gap: 10, a: 0.4 }); }
  gline(P, { w: 6, key: 'c5iwo', part, closed: true });
}
function c5_actB(fromA) {
  const tB = ET('v8'); if (TT < tB) return;
  const gA = c5_out(ET('v9') + 0.3, 0.5);
  c5_gift(gA);
  const A = c5_acroState();
  if (A.on && A.s > 0.01) c5_acro(A.x, A.y, A.s, A.r, A.roll, 'c5ap');
  const tx = VW('v8', 'ngược') + 0.1;                       // "!" after the loop
  if (TT > tx) alphaDo(c5_out(VW('v9', 'lật') + 0.2, 0.4), () => { const p = popS(tx); if (p > 0) handLetter('!', 830, 520, 96 * p, { face: 'hand', key: 'c5ex' }); });
  c5_lab('lộn ngược', 650, 326, 56, VW('v9', 'lật') + 0.35);
  // the wing section, its chord and the angle (v9)
  const tw = VW('v9', 'cánh') - 0.35, wk = ev(tw, 0.8);
  if (wk > 0) {
    c5_invWing(wk);
    const { x, y, c, aoa } = C5_IW, LE = [x - c / 2 * Math.cos(aoa), y - c / 2 * Math.sin(aoa)], ak = ev(VW('v9', 'chếch') - 0.1, 0.6);
    if (ak > 0) {
      c5_dash([LE, [LE[0] - 230 * Math.cos(aoa), LE[1] - 230 * Math.sin(aoa)]], { part: ak, key: 'c5ich', w: 3.5 });
      c5_dash([LE, [LE[0] - 230, LE[1]]], { part: ak, key: 'c5ihz', w: 3.5 });
      gline(arcPts(LE[0], LE[1], 175, Math.PI, Math.PI + aoa, 10), { w: 5, key: 'c5iarc', part: seg(ak, 0.4, 1), second: false });
      c5_lab('góc tấn', 900, 482, 50, VW('v9', 'chếch') + 0.25);
    }
  }
  // v10: the air still goes DOWN behind the upside-down wing; lift UP
  const tf = VW('v10', 'hất') - 0.15;
  if (TT > tf) {
    Object.assign(WING, C5_IW);
    [-250, -140, 140, 250].forEach((h, i) => {
      const P = flowPts(h, { x0: 830, x1: 1860, down: 1.2 });
      gline(P, { w: 5, col: COL.air, key: 'c5if' + i, part: ev(tf + i * 0.15, 0.9), a: 0.9, amp: 1.2 });
      if (TT > tf + 1.1) flowChevron(P, ((TT - tf) * 0.32 + i * 0.27) % 1, { key: 'c5ifc' + i, s: 18 });
    });
    const tl = VW('v10', 'nâng') - 0.25;
    if (TT > tl) { forceArrow(1300, 430, 1300, 175, { col: COL.lift, w: 46, part: EZ.o2(ev(tl, 0.6)), key: 'c5ilift' }); c5_lab('lực nâng', 1250, 282, 46, tl + 0.3, { align: 'right' }); }
  }
  // the old theory's book, bottom left, crossed out in red (the page's one red mark besides the tag underline)
  const tb = VW('v10', 'thuyết') - 0.2, bk = ev(tb, 0.7);
  if (bk > 0) {
    ctx.save(); ctx.translate(0, -34);                       // lifted clear of the ground line
    const L = sketchBox(300, 708, 180, 168, 6), R = sketchBox(480, 708, 180, 168, 6);
    if (bk >= 1) { gfill(L, SK.sheet, { key: 'c5bkl' }); gfill(R, SK.sheet, { key: 'c5bkr' }); }
    gline(L, { w: 4.5, key: 'c5bklo', part: bk }); gline(R, { w: 4.5, key: 'c5bkro', part: bk });
    for (let i = 0; i < 4; i++) gpencil([[322, 748 + i * 30], [456 - (i % 2) * 30, 748 + i * 30]], { w: 2.4, key: 'c5bkt' + i, part: seg(bk, 0.4, 1), a: 0.7 });
    if (bk > 0.5) {
      const P = airfoilPts(570, 800, 120, 0.0);
      gline(P, { w: 3.5, key: 'c5bkf', closed: true, part: seg(bk, 0.5, 1) });
      gpencil([[500, 788], [530, 768], [570, 760], [610, 768], [640, 790]], { w: 2.6, key: 'c5bku', part: seg(bk, 0.6, 1) });
      gpencil([[500, 812], [640, 812]], { w: 2.6, key: 'c5bkd', part: seg(bk, 0.6, 1) });
    }
    c5_lab('thuyết cũ', 480, 680, 54, tb + 0.3);
    const tx2 = VW('v10', 'chịu') - 0.2;
    if (TT > tx2) { gline([[310, 724], [650, 866]], { w: 9, col: SK.red, key: 'c5x1', part: ev(tx2, 0.25), second: false }); gline([[650, 724], [310, 866]], { w: 9, col: SK.red, key: 'c5x2', part: ev(tx2 + 0.2, 0.25), second: false }); }
    ctx.restore();
  }
}

// ---------------------------------------------------------------------
//  Gió (the hero): one continuous path across the chapter
// ---------------------------------------------------------------------
function c5_heroPos() {
  const tm = ET('v8') + 0.2, m = EZ.io(seg(TT, tm, tm + 1.0));
  let x = lerp(1350, 860, m), y = lerp(560, 770, m) - 60 * Math.sin(Math.PI * m);
  const tr = VW('v10', 'hất') + 0.4, r = EZ.io(seg(TT, tr, tr + 1.6));
  if (r > 0) { Object.assign(WING, C5_IW); const P = flowPts(140, { x0: 830, x1: 1860, down: 1.2 }), q = P[Math.min(P.length - 1, Math.round((1640 - 830) / 10))];
    x = lerp(x, q[0], r); y = lerp(y, q[1] - 52, r) - 50 * Math.sin(Math.PI * r); }
  x += 140 * Math.sin(Math.PI * EZ.io(seg(TT, VW('v4', 'kéo') - 0.5, ET('v6') + 1.6)));
  return [x, y + c5_bob(2, 5)];
}
function c5_hero() {
  const [x, y] = c5_heroPos(), t = TT;
  let mood = 'calm', look = [-1, -0.2], arms = null, wind = 0;
  if (t > ET('v2')) look = [-1, 0.3];
  if (t > ET('v3') && t < ET('v4')) look = [-1, -0.6];
  if (t > c5_tOff() - 0.2 && t < ET('v6')) { mood = 'wow'; look = [-1, -0.5]; arms = [1.2, 1.2]; }
  if (t > ET('v6') && t < ET('v7')) { mood = 'happy'; look = [-1, 0.6]; }
  if (t > ET('v7') && t < ET('v8')) { mood = 'puzzled'; look = [-0.5, 0.6]; }
  if (t > ET('v8')) { look = [-1, -0.5]; mood = t > VW('v8', 'máy') ? 'wow' : 'calm'; }
  if (t > VW('v10', 'hất') + 0.4) { mood = 'happy'; look = [0.6, 0.4]; wind = 1; arms = [0.9, 0.9]; }
  heroAir(x, y, t > ET('v8') + 0.2 ? 54 : 60, { mood, look, arms, wind, dir: 0.35, key: 'hero' });
  if (t > ET('v7') + 0.6 && t < ET('v8')) sweat(x + 52, y - 40, ((t - ET('v7') - 0.6) % 1.3) / 1.3, 'c5sw');
}

// ---------------------------------------------------------------------
//  THE PAGE — every era draws the same page from global time
// ---------------------------------------------------------------------
function c5_page() {
  sketchPage({ grid: 'dots' }); chTag();
  c5_cloud(380, 300, 1); c5_cloud(1500, 220, 1);
  c5_actA();
  c5_actB();
  c5_hero();
}
for (const id of IDS) SCENES[id] = c5_page;
