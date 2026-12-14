// =====================================================================
//  SCENES — chapter 4 "Tím, mây và Mặt Trăng" (owned by the chapter agent). ONE page; every era draws the whole
//  page (c4_page) at its own time; the global camera (bridges.js) travels over it.
//
//  PAGE MAP (world = the 1920×1080 page):
//    A  top-left    n1–n2  card "1" (x 200–580): sunlight's spectrum as 6 bars, violet the shortest ("ít tím");
//                          card "2" (x 640–1020): an eye + the eye's sensitivity curve (peak at green, low at violet)
//    A' bottom-left n3     "+" between the cards, two graphite arrows converge to a paint chip (x 440–800) of
//                          COL.blueL, its strip says "xanh da trời" (the page's ONE highlight); Bé beside it, happy
//    B  top-right   n4–n5  a cloud, a magnifier: one big droplet + a tiny molecule; a white ray into the droplet,
//                          6 colour rays out, all the same length ("mọi màu → trắng")
//    C  bottom-right n6    the Moon panel (x 1060–1560): black sky, the Sun, one ray straight down, nothing knocked
//                          aside; Bé with a helmet looks up
//    n7                    whole page: on the chip a white ray hits a molecule and a blue ray bends to Bé's eye
//                          ("lệch đường"); a taped card in the right corner: a half-sunk orange Sun and "?"
//  Colour: terracotta = Bé · yellow = Sun / white light / the one highlight · blue = blue light, the sky chip ·
//  violet only the violet bar / dot · green only the spectrum + eye curve · graphite = droplet, molecules ·
//  night = Moon sky · orange = the sunset teaser · red = chTag underline only.
// =====================================================================
TITLES.n1 = 'Thẻ "1": cột phổ ánh nắng (6 màu), cột tím thấp nhất; nhãn "ít tím"';
TITLES.n2 = 'Thẻ "2": con mắt + đường cong độ nhạy (đỉnh ở lục, tụt ở tím); nhãn "mắt kém nhạy tím"';
TITLES.n3 = 'Hai thẻ cộng lại → mẫu màu xanh da trời nhạt (dạ quang "xanh da trời"); Bé vui';
TITLES.n4 = 'Camera sang phải: đám mây, kính lúp: giọt nước to cạnh phân tử bé tí; "giọt mây 10–20 µm", "≈ chục nghìn ×"';
TITLES.n5 = 'Tia trắng vào giọt → 6 tia màu dài bằng nhau; mây sáng trắng; nhãn "mọi màu → trắng"';
TITLES.n6 = 'Khung Mặt Trăng: trời đen, Mặt Trời chói, tia nắng đi thẳng xuống, Bé đội mũ phi hành gia';
TITLES.n7 = 'Lùi ra cả trang: tia nắng gặp phân tử, lệch về mắt Bé ("lệch đường"); thẻ góc phải: Mặt Trời cam nửa chìm "?"';

// ---------------------------------------------------------------------------------------------------------------
//  geometry
// ---------------------------------------------------------------------------------------------------------------
const C4_C1 = { x: 200, y: 210, w: 380, h: 345 };
const C4_C2 = { x: 640, y: 210, w: 380, h: 345 };
const C4_CHIP = { x: 220, y: 630, w: 360, h: 250, split: 785 };
const C4_BE = [760, 895, 58];                       // page Bé: feet x, feet y, r
const C4_CLOUD = [1180, 330, 90];
const C4_LENS = [1500, 360, 140];
const C4_DROP = [1465, 362, 72];
const C4_MOL = [1572, 438];
const C4_MOON = { x: 1060, y: 620, w: 500, h: 310, hz: 850 };
const C4_MSUN = [1470, 692, 36];
const C4_SET = { x: 1675, y: 790, w: 190, h: 160 };
const C4_BARS = [0.74, 0.83, 0.92, 0.98, 1.0, 0.55];
const C4_SENS = { x0: 680, y0: 462, pk: 832, wd: 78, h: 128 };
const c4_dotX = (i) => 690 + i * 56;
const c4_sens = (x) => C4_SENS.y0 - C4_SENS.h * Math.exp(-(((x - C4_SENS.pk) / C4_SENS.wd) ** 2));
const c4_frac = (x) => x - Math.floor(x);


// ---- labels drawn WORD BY WORD (one fillText per word: stacked Vietnamese marks such as "ọ" stay attached and
//      kerned; the kit's per-letter lettering opened a gap after them). Written on word by word.
function c4_lab(str, x, y, size, reveal = 1, o = {}) {
  if (reveal <= 0) return; const font = skFont(size, 'hand'), W = str.split(' ');
  ctx.save(); ctx.font = font; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left'; ctx.lineJoin = 'round';
  const sp = ctx.measureText(' ').width, ws = W.map((w) => ctx.measureText(w).width), tot = ws.reduce((a, b) => a + b, 0) + sp * (W.length - 1);
  let xx = x - tot / 2; const n = W.length, shown = clamp(reveal) * n;
  ctx.fillStyle = o.col ?? SK.ink; ctx.strokeStyle = o.col ?? SK.ink; ctx.lineWidth = size * 0.024;
  const tf = ctx.getTransform(), off = (x0, x1) => { const sx0 = tf.a * x0 + tf.c * (y - size) + tf.e, sx1 = tf.a * x1 + tf.c * y + tf.e, sy0 = tf.b * x0 + tf.d * (y - size) + tf.f, sy1 = tf.b * x1 + tf.d * (y + size * 0.3) + tf.f;
    return Math.max(sx0, sx1) < 0 || Math.min(sx0, sx1) > W || Math.max(sy0, sy1) < 0 || Math.min(sy0, sy1) > H; };   // wholly off-screen: nothing to draw
  for (let i = 0; i < n; i++) { const k = clamp(shown - i); if (k > 0 && !off(xx, xx + ws[i])) { const R = RNG('c4lab', o.key ?? str, i);
      ctx.save(); ctx.globalAlpha *= 0.25 + 0.75 * k; ctx.translate(xx + R.n(1.2), y + R.n(1.2) + (1 - k) * size * 0.12);
      ctx.fillText(W[i], 0, 0); ctx.strokeText(W[i], 0, 0); ctx.restore(); }
    xx += ws[i] + sp; }
  ctx.restore();
}
function c4_labelAt(str, x, y, size, t0, t1, o = {}) { if (TT < t0) return; alphaDo(o.a ?? 1, () => c4_lab(str, x, y, size, ev(t0, o.d ?? 0.4), o)); }

// a taped index card (sheet white), number tab "1"/"2" written inside its top-left corner
function c4_card(c, num, key, part, tNum) {
  if (part <= 0) return;
  const P = sketchBox(c.x, c.y, c.w, c.h, 14);
  alphaDo(seg(part, 0, 0.4), () => gfill(P, SK.sheet, { key: key + 'f', off: [6, 6] }));
  gline(P, { w: 4.5, key: key + 'o', part });
  alphaDo(seg(part, 0.5, 1), () => tapeStrip(c.x + c.w / 2, c.y - 4, 120, 0.04 * (num === '1' ? -1 : 1), key + 'tp', 38));
  if (num && TT >= tNum) {
    const k = ev(tNum, 0.35), cx = c.x + 40, cy = c.y + 44;
    gline(loopPts(cx, cy, 25, 25, 0.1), { w: 3.5, key: key + 'nc', part: k });
    handLetter(num, cx, cy + 16, 44, { face: 'hand', key: key + 'n', reveal: seg(k, 0.4, 1) });
  }
}

// ---------------------------------------------------------------------------------------------------------------
//  A — card 1: sunlight's spectrum (n1)
// ---------------------------------------------------------------------------------------------------------------
function c4_card1() {
  const c = C4_C1, base = 470, tS = VW('n1', 'nắng'), tT = VW('n1', 'tím'), tI = VW('n1', 'ít'), tL = VW('n1', 'lam', 1);
  c4_card(c, '1', 'c4c1', 1, -1);
  // the sun this light comes from (top right of the card)
  if (TT >= tS - 0.3) drawSun(528, 262, 24, { key: 'c4c1sun', part: ev(tS - 0.3, 0.5), rays: ev(tS, 0.4) });
  gline([[238, base], [552, base + 2]], { w: 4, key: 'c4c1ax', part: 1 });
  for (let i = 0; i < 6; i++) {
    const t0 = i < 5 ? 0.45 + i * 0.3 : 1.95, grow = EZ.o3(ev(t0, 0.45));
    const h = 150 * C4_BARS[i] * grow * (1 + (i === 5 ? 0.06 * Math.sin(TT * 3) * seg(TT, tI, tI + 0.4) : 0)); if (h < 2) continue;
    const x0 = 258 + i * 48, x1 = x0 + 36, P = [[x0, base], [x0 + 1, base - h], [x1 - 1, base - h + 2], [x1, base]];
    scribbleFill(P, SPEC[i], { key: 'c4bar' + i, gap: 10, w: 4, a: 0.9, base: 0.35, ang: -0.7 });
    gline(P, { w: 3.5, key: 'c4baro' + i });
  }
  // "lam" vs "tím": a pencil guide from the blue bar's top over the violet bar, a short arrow down to it
  if (TT >= tL - 0.15) {
    const yb = base - 150 * C4_BARS[4], yv = base - 150 * C4_BARS[5];
    gpencil([[450, yb], [548, yb]], { w: 2.6, key: 'c4c1g', part: ev(tL - 0.15, 0.35), a: 0.85 });
    arrowPencil([[536, yb + 6], [536, yv - 8]], ev(tL + 0.15, 0.35), { key: 'c4c1ga', w: 3 });
  }
  c4_labelAt('ít tím', 512, 532, 44, tI, null, { key: 'c4lbit', d: 0.35, a: TT < 37.3 ? 1 - seg(TT, 16.4, 16.8) : seg(TT, 37.3, 37.7) });   // rests while the camera is away
}

// ---------------------------------------------------------------------------------------------------------------
//  A — card 2: the eye and its sensitivity (n2)
// ---------------------------------------------------------------------------------------------------------------
function c4_card2() {
  const t0 = ET('n2') + 0.05; if (TT < t0) return;
  const tH = VW('n2', 'hai'), tM = VW('n2', 'mắt'), tK = VW('n2', 'kém'), tV = VW('n2', 'tím'), tL = VW('n2', 'lam'), tG = VW('n2', 'lục');
  c4_card(C4_C2, '2', 'c4c2', ev(t0, 0.6), tH - 0.1);
  if (TT >= tM - 0.2) eyeDoodle(742, 288, 0.44, { key: 'c4eye', part: ev(tM - 0.2, 0.6), dir: 1, col: SK.graphL });
  const ax = ev(tM + 0.3, 0.35);
  gline([[C4_SENS.x0, C4_SENS.y0], [1000, C4_SENS.y0 + 2]], { w: 4, key: 'c4c2ax', part: ax });
  // the six colour ticks along the axis (long wave left → short wave right, as on card 1)
  for (let i = 0; i < 6; i++) { const k = popS(tM + 0.45 + i * 0.07); if (k <= 0) continue;
    const x = c4_dotX(i), P = [[x - 15 * k, C4_SENS.y0 + 6], [x + 15 * k, C4_SENS.y0 + 6], [x + 15 * k, C4_SENS.y0 + 22 * k], [x - 15 * k, C4_SENS.y0 + 22 * k]];
    gfill(P, SPEC[i], { key: 'c4tk' + i, off: [0, 0], a: 0.95 }); }
  // the curve (drawn left to right while "kém nhạy" is said)
  const CP = []; for (let x = C4_SENS.x0 + 4; x <= 996; x += 8) CP.push([x, c4_sens(x)]);
  gline(CP, { w: 6, key: 'c4cur', part: ev(tK - 0.2, 1.0) });
  // dots ON the curve: violet in the dip (on "tím"), then blue, then green at the top
  const dot = (i, t, key) => { const k = popS(t); if (k <= 0) return; const x = c4_dotX(i), y = c4_sens(x), r = 15 * k * (1 + 0.12 * Math.sin((TT - t) * 5) * seg(TT, t, t + 0.3) * (1 - seg(TT, t + 1.2, t + 1.6)));
    const C = loopPts(x, y, r, r, 0.1); gfill(C, SPEC[i], { a: 0.95, off: [0, 0], key: key + 'f' }); gline(C, { w: 3.5, key: key + 'o' }); };
  dot(5, tV, 'c4dv'); dot(4, tL, 'c4db'); dot(3, tG, 'c4dg');
  if (TT >= tV) { const x = c4_dotX(5), y = c4_sens(x); arrowPencil([[x - 4, y - 120], [x - 2, y - 70], [x, y - 26]], ev(tV + 0.05, 0.35), { key: 'c4dva', w: 3 }); }
  c4_labelAt('mắt kém nhạy tím', 830, 536, 44, VW('n2', 'nhạy', 1) + 0.25, null, { key: 'c4lbmk', d: 0.5 });
}

// ---------------------------------------------------------------------------------------------------------------
//  A' — the mix (n3): "+", converging arrows, the paint chip "xanh da trời", Bé
// ---------------------------------------------------------------------------------------------------------------
// region A' (arrows, chip, page Bé) fades out before the camera leaves for the cloud (so it never slides through the
// caption band) and fades back in once the camera has settled on the whole page in n7
const c4_fadeA2 = () => TT < 37.3 ? 1 - seg(TT, 16.05, 16.4) : seg(TT, 37.3, 37.75);
function c4_mix() {
  const tR = VW('n3', 'trộn'), tLai = VW('n3', 'lại'), tN = VW('n3', 'não'), tX = VW('n3', 'xanh'), tNh = VW('n3', 'nhạt');
  if (TT < tR - 0.1) return;
  const kp = ev(tR - 0.1, 0.3);
  gline([[592, 380], [628, 380]], { w: 6, key: 'c4plh', part: seg(kp, 0, 0.5), second: false });
  gline([[610, 362], [610, 398]], { w: 6, key: 'c4plv', part: seg(kp, 0.5, 1), second: false });
}
function c4_mixB() {
  const tR = VW('n3', 'trộn'), tLai = VW('n3', 'lại'), tN = VW('n3', 'não'), tX = VW('n3', 'xanh');
  if (TT < tR - 0.1) return;
  arrowPencil([[392, 562], [386, 594], [352, 622]], ev(tR + 0.2, 0.5), { key: 'c4cv1', w: 3.2 });
  arrowPencil([[830, 562], [760, 604], [470, 626]], ev(tR + 0.35, 0.5), { key: 'c4cv2', w: 3.2 });
  const ke = ev(tLai + 0.1, 0.3);
  gline([[396, 604], [432, 604]], { w: 5, key: 'c4eq1', part: seg(ke, 0, 0.5), second: false });
  gline([[396, 617], [432, 617]], { w: 5, key: 'c4eq2', part: seg(ke, 0.5, 1), second: false });
  // the chip
  const c = C4_CHIP, P = sketchBox(c.x, c.y, c.w, c.h, 10), top = sketchBox(c.x, c.y, c.w, c.split - c.y, 10);
  const pc = ev(tLai + 0.25, 0.6); if (pc <= 0) return;
  alphaDo(seg(pc, 0, 0.4), () => gfill(P, SK.sheet, { key: 'c4chf', off: [6, 6] }));
  const sp = ev(tN - 0.1, 1.3);
  if (sp > 0) { gfill(top, COL.blueL, { key: 'c4chsf', a: 0.45 * sp, off: [2, 2] }); scribbleFill(top, COL.blueL, { key: 'c4chss', gap: 16, w: 7, base: 0.35, part: sp }); }
  gline([[c.x + 4, c.split], [c.x + c.w - 4, c.split + 2]], { w: 3.5, key: 'c4chsl', part: seg(pc, 0.4, 1) });
  gline(P, { w: 4.5, key: 'c4cho', part: pc });
  // the label on the white strip, with the page's ONE highlight
  if (TT >= tX - 0.05) {
    const s = 52, str = 'xanh da trời', w = letterW(str, s, 'hand'), x0 = 400 - w / 2, y = 850;
    highlight(x0, x0 + w, y - s * 0.28, s * 0.62, ev(tX + 0.45, 0.4), { key: 'c4hi' });
    c4_lab(str, 400, y, s, ev(tX - 0.05, 0.5));
  }
}
// the page Bé (from "não" in n3 to the end); n7: the bent blue ray reaches its eye
function c4_bePage() {
  const tN = VW('n3', 'não'); if (TT < tN - 0.1) return;
  const [x, fy, r] = C4_BE, k = popS(tN - 0.1); if (k <= 0) return;
  const tNh = VW('n3', 'nhạt'), tHit = VW('n7', 'lệch') + 0.2;
  const hop = Math.abs(Math.sin((TT - tNh) * 6)) * 16 * seg(TT, tNh, tNh + 0.1) * (1 - seg(TT, tNh + 0.9, tNh + 1.1));
  const hop2 = Math.abs(Math.sin((TT - tHit) * 6)) * 14 * seg(TT, tHit, tHit + 0.1) * (1 - seg(TT, tHit + 0.9, tHit + 1.1));
  let mood = 'calm', look = [-1, -0.2], arms = [null, null];
  if (TT >= VW('n3', 'thấy')) { mood = 'calm'; arms = [0.25 + 0.08 * Math.sin(TT * 3), null]; }
  if (TT >= tNh - 0.2) { mood = 'happy'; }
  if (TT >= VW('n4', 'còn') + 0.4) { arms = [null, null]; mood = 'calm'; look = [-0.5, -0.8]; }
  if (TT >= ET('n7') + 0.2) { look = [-1, -0.5]; }
  if (TT >= tHit) { mood = TT < tHit + 1.0 ? 'wow' : 'happy'; arms = TT < tHit + 1.6 ? [0.9, 0.9] : [null, null]; }
  heroFeet(x, fy - hop - hop2, r * k, { key: 'c4be', mood, look, arms, sy: 1 + 0.012 * Math.sin(TT * 2.6) });
}

// ---------------------------------------------------------------------------------------------------------------
//  B — the cloud, the magnifier, the droplet (n4–n5)
// ---------------------------------------------------------------------------------------------------------------
function c4_cloudGlow() {
  const tM = VW('n5', 'mây'), g = ev(tM - 0.1, 0.6); if (g <= 0) return;
  const [cx, cy, r] = C4_CLOUD;
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + 0.2, rr = r * (1.55 + 0.06 * Math.sin(TT * 4 + i)), r0 = r * 1.3, sy = 0.72;
    const k = clamp(g * 1.4 - i * 0.05);
    gline([[cx + Math.cos(a) * r0, cy + 8 + Math.sin(a) * r0 * sy], [cx + Math.cos(a) * lerp(r0, rr, k), cy + 8 + Math.sin(a) * lerp(r0, rr, k) * sy]], { w: 3.5, key: 'c4cg' + i, second: false, amp: 0.5 }); }
  for (let i = 0; i < 2; i++) sparkle(cx - 70 + i * 150, cy - 70 + i * 20, 26, c4_frac((TT - tM) / 1.3 + i * 0.5), 'c4spk' + i);
}
function c4_cloudPart() {
  const tC = VW('n4', 'mây', 1), tS = VW('n4', 'sao'), tG = VW('n4', 'giọt'), tTo = VW('n4', 'to'), tP = VW('n4', 'phân'), tHg = VW('n4', 'hàng');
  if (TT < tC - 0.35) return;
  const [cx, cy, r] = C4_CLOUD;
  c4_cloudGlow();
  cloud(cx, cy, r, { key: 'c4cloud', part: ev(tC - 0.35, 0.9) });
  // "?" beside the cloud on "sao", gone when the magnifier arrives
  const q = popS(tS - 0.05) * (1 - ev(tG + 0.2, 0.3));
  if (q > 0) handLetter('?', cx + 128, cy - 62, 72 * q, { face: 'hand', key: 'c4cq' });
  if (TT < tG - 0.15) return;
  // the zoom cone and the lens
  const [lx, ly, lr] = C4_LENS, pl = ev(tG - 0.15, 0.7);
  gpencil(loopPts(cx + 40, cy + 6, 18, 16, 0.1), { w: 2.6, key: 'c4spot', part: pl, a: 0.85 });
  gpencil([[cx + 56, cy - 4], [lx - lr * 0.92, ly - lr * 0.4]], { w: 2.4, key: 'c4cn1', part: seg(pl, 0.2, 1), a: 0.7 });
  gpencil([[cx + 56, cy + 18], [lx - lr * 0.9, ly + lr * 0.44]], { w: 2.4, key: 'c4cn2', part: seg(pl, 0.25, 1), a: 0.7 });
  const LP = loopPts(lx, ly, lr, lr, 0.06);
  alphaDo(seg(pl, 0.2, 0.7), () => gfill(LP, SK.sheet, { key: 'c4lf', a: 0.85, off: [0, 0] }));
  gline([[lx + lr * 0.72, ly + lr * 0.72], [lx + lr * 1.26, ly + lr * 1.24]], { w: 14, key: 'c4lh', part: seg(pl, 0.5, 1), col: SK.graph, second: false });
  gline(LP, { w: 7, key: 'c4lo', part: pl });
  // the droplet (big) and the molecule (tiny)
  const [dx, dy, dr] = C4_DROP, kd = popS(tG + 0.55);
  const n5h = VW('n5', 'hất'), shake = 3 * Math.sin(TT * 23) * seg(TT, n5h - 0.2, n5h) * (1 - seg(TT, n5h + 1.6, n5h + 2.0));
  if (kd > 0) {
    blob(dx + shake, dy, dr * kd, { key: 'c4drop' });
    gline(arcPts(dx - dr * 0.25 + shake, dy - dr * 0.25, dr * 0.5 * kd, Math.PI * 1.05, Math.PI * 1.5, 8), { w: 5, col: SK.sheet, key: 'c4drh', second: false, amp: 0.4 });
  }
  if (TT >= tP - 0.1) molecule(C4_MOL[0], C4_MOL[1], 13, { key: 'c4mol', part: ev(tP - 0.1, 0.4), rot: 0.4, shake: 0.5 });
  if (TT >= tP + 0.2) arrowPencil([[C4_MOL[0] + 70, C4_MOL[1] + 52], [C4_MOL[0] + 42, C4_MOL[1] + 34], [C4_MOL[0] + 24, C4_MOL[1] + 20]], ev(tP + 0.2, 0.35), { key: 'c4mola', w: 2.8 });
  c4_labelAt('giọt mây 10–20 µm', 1440, 562, 46, tTo + 0.1, null, { key: 'c4lbgm', d: 0.5 });
  c4_labelAt('≈ chục nghìn ×', 1186, 470, 46, tHg - 0.05, null, { key: 'c4lbcn', d: 0.45 });
}
// n5: a white ray into the droplet, six colour rays out, all the same length
function c4_dropRays() {
  const tH = VW('n5', 'hạt'), tHat = VW('n5', 'hất'), tMoi = VW('n5', 'mọi'), tGan = VW('n5', 'gần'), tTr = VW('n5', 'trắng');
  if (TT < tH) return;
  const [dx, dy, dr] = C4_DROP;
  const a = [1700, 186], e = [dx + dr * 0.82, dy - dr * 0.6];
  sunRay(a, e, { key: 'c4win', part: ev(tH, 0.9), w: 10 });
  if (TT < tMoi - 0.2) return;
  const ANG = [1.25, 1.85, 2.45, 3.05, 3.65, 4.25], len = 62, r0 = dr + 12;
  const pulse = 1 + 0.05 * Math.sin((TT - tMoi) * 4.5);
  for (let i = 0; i < 6; i++) {
    const an = ANG[i], k = ev(tMoi - 0.2 + i * 0.11, 0.4), L = len * pulse;
    sunRay([dx + Math.cos(an) * r0, dy + Math.sin(an) * r0], [dx + Math.cos(an) * (r0 + L), dy + Math.sin(an) * (r0 + L)], { col: SPEC[i], w: 9, part: k, key: 'c4out' + i, headLen: 16 });
  }
  // "gần như nhau": a dashed pencil arc through the six tips (same length → same circle)
  if (TT >= tGan - 0.1) {
    const R = r0 + len + 8, A = arcPts(dx, dy, R, ANG[0] - 0.12, ANG[5] + 0.12, 28), pa = ev(tGan - 0.1, 0.7);
    const S = writeOn(resample(A, false, 10), pa);
    if (S) for (let j = 0; j + 1 < S.length; j += 2) gpencil([S[j], S[j + 1]], { w: 2.4, key: 'c4arc' + j, a: 0.8 });
  }
  c4_labelAt('mọi màu → trắng', 1186, 214, 48, VW('n5', 'mây') + 0.1, null, { key: 'c4lbmt', d: 0.5, a: TT < 37.3 ? 1 - seg(TT, 28.5, 28.9) : seg(TT, 37.3, 37.7) });
}

// ---------------------------------------------------------------------------------------------------------------
//  C — the Moon panel (n6)
// ---------------------------------------------------------------------------------------------------------------
function c4_moon() {
  const t0 = VW('n6', 'mặt') - 0.05; if (TT < t0) return;
  const tTr = VW('n6', 'trăng'), tKk = VW('n6', 'không', 2), tCh = VW('n6', 'chẳng'), tHat = VW('n6', 'hất'), tMat = VW('n6', 'mắt'), tDen = VW('n6', 'đen'), tTroi = VW('n6', 'trời');
  const m = C4_MOON, P = sketchBox(m.x, m.y, m.w, m.h, 12), part = ev(t0, 0.7);
  const sky = [[m.x, m.y + 6], [m.x + m.w, m.y + 6], [m.x + m.w, m.hz], [m.x, m.hz]];
  const sk = sketchBox(m.x, m.y, m.w, m.hz - m.y, 12);
  alphaDo(seg(part, 0, 0.5), () => gfill(P, SK.sheet, { key: 'c4mbf', off: [6, 6] }));
  const sp = ev(tTr - 0.1, 0.7);
  if (sp > 0) gfill(sk, COL.night, { key: 'c4msk', a: 0.9 * sp, off: [0, 0] });
  if (TT >= tTroi - 0.1) scribbleFill(sk, COL.night, { key: 'c4msk2', gap: 18, w: 9, base: 0.25, part: ev(tTroi - 0.1, 0.8), a: 1 });
  // the ground
  const G = [[m.x, m.hz], [m.x + m.w, m.hz], [m.x + m.w, m.y + m.h], [m.x, m.y + m.h]];
  alphaDo(seg(part, 0.3, 0.8), () => gfill(G, COL.moon, { key: 'c4mgf', a: 0.9, off: [0, 0] }));
  for (let i = 0; i < 3; i++) gline(loopPts(m.x + 120 + i * 150 + (i === 1 ? 40 : 0), m.hz + 32 + (i % 2) * 28, 46 - i * 6, 11, 0.08), { w: 3, key: 'c4mcr' + i, part: seg(part, 0.5, 1) });
  gline([[m.x, m.hz], [m.x + m.w, m.hz + 2]], { w: 4, key: 'c4mhz', part });
  gline(P, { w: 4.5, key: 'c4mbo', part });
  tapeStrip(m.x + m.w / 2, m.y - 2, 130, -0.03, 'c4mtp', 38);
  // the Sun, blazing; a small blue Earth
  const [sx, sy, sr] = C4_MSUN;
  drawSun(sx, sy, sr * (1 + 0.04 * Math.sin(TT * 3.1)), { key: 'c4msun', part: ev(tTr + 0.1, 0.5) });
  const ke = popS(tTr + 0.5); if (ke > 0) { const E = loopPts(1110, 672, 15 * ke, 15 * ke, 0.1); gfill(E, COL.blue, { key: 'c4mearth', off: [0, 0] }); gline(E, { w: 3, col: SK.sheet, key: 'c4mearo', second: false }); }
  // labels on the black sky (paper-coloured)
  c4_labelAt('Mặt Trăng', 1292, 700, 50, tTr + 0.3, null, { key: 'c4lbmt2', col: SK.sheet, d: 0.4 });
  c4_labelAt('khí ≈ 0', 1290, 784, 46, tKk - 0.05, null, { key: 'c4lbk0', col: SK.sheet, d: 0.35 });
  // one sunbeam straight down to the ground: nothing knocks it aside
  sunRay([sx - 30, sy + 50], [sx - 46, m.hz - 6], { key: 'c4mray', part: ev(tCh, 0.7), w: 9 });
  // Bé in a helmet, standing on the ground, looking up at the sky
  const kb = popS(tTr + 0.2); if (kb <= 0) return;
  const r = 40 * kb, fx = 1180, fy = 900, cy = fy - r * 1.42;
  const mood = TT >= tDen - 0.1 ? 'wow' : TT >= tCh ? 'puzzled' : 'calm', look = TT >= tMat ? [0.8, -0.6] : [0.3, -0.9];
  heroFeet(fx, fy, r, { key: 'c4bem', mood, look, sy: 1 + 0.015 * Math.sin(TT * 2.8) });
  const Hm = loopPts(fx, cy - 2, r * 1.28, r * 1.28, 0.06);
  gfill(Hm, SK.sheet, { key: 'c4bemhf', a: 0.18, off: [0, 0] });
  gline(Hm, { w: 3.5, key: 'c4bemh', col: SK.sheet });
  gline(arcPts(fx, cy - 2, r * 1.05, Math.PI * 1.15, Math.PI * 1.45, 6), { w: 3, key: 'c4bemhl', col: SK.sheet, second: false, amp: 0.4 });
}

// ---------------------------------------------------------------------------------------------------------------
//  n7 — the summary on the chip (a ray bent by a molecule to Bé's eye) and the sunset teaser card
// ---------------------------------------------------------------------------------------------------------------
function c4_bent() {
  const tA = VW('n7', 'ánh'), tK = VW('n7', 'không'), tH = VW('n7', 'hất'), tL = VW('n7', 'lệch'), tD = VW('n7', 'đường');
  if (TT < tA - 0.2) return;
  const M = [462, 700];
  sunRay([572, 636], [M[0] + 26, M[1] - 12], { key: 'c4bw', part: ev(tA - 0.2, 0.7), w: 9, head: false });
  if (TT >= tK - 0.1) molecule(M[0], M[1], 20, { key: 'c4bmol', part: ev(tK - 0.1, 0.4), rot: -0.5, shake: TT > tH - 0.1 ? 1 : 0 });
  // the bend: a pencil kink mark, then the blue ray to Bé's eye
  const eye = [C4_BE[0] - 26, C4_BE[1] - C4_BE[2] * 1.42 - 6];
  sunRay([M[0] + 30, M[1] + 22], [eye[0] - 66, eye[1] - 4], { key: 'c4bb', col: COL.blue, w: 10, part: ev(tH - 0.05, 0.7), headLen: 22 });
  c4_labelAt('lệch đường', 330, 762, 44, tD - 0.15, null, { key: 'c4lbld', d: 0.45 });
}
function c4_sunsetCard() {
  const tC = VW('n7', 'còn'), tHo = VW('n7', 'hoàng'), tS = VW('n7', 'sao');
  if (TT < tC - 0.2) return;
  const s = C4_SET, k = EZ.o3(ev(tC - 0.2, 0.5)), x = s.x, y = s.y + (1 - k) * 30, rot = 0.04 + (1 - k) * 0.12;
  if (k <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(k * 1.5);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const P = sketchBox(-s.w / 2, -s.h / 2, s.w, s.h, 10), hz = 34;
  gfill(P, SK.sheet, { key: 'c4sf', off: [6, 6] });
  const skyP = sketchBox(-s.w / 2, -s.h / 2, s.w, s.h / 2 + hz, 10);
  const sp = ev(tHo - 0.1, 0.7);
  if (sp > 0) { gfill(skyP, COL.orangeL, { key: 'c4ssf', a: 0.5 * sp, off: [0, 0] }); scribbleFill(sketchBox(-s.w / 2, hz - 50, s.w, 50, 4), COL.orange, { key: 'c4ssb', gap: 14, w: 6, base: 0.25, part: sp, a: 0.8 }); }
  const sunY = hz + 8 * (1 - ev(tHo - 0.1, 0.9)) + 3 * Math.sin(TT * 2);
  drawSun(26, sunY, 34, { key: 'c4ssun', col: COL.orange, clipY: hz, part: ev(tHo - 0.2, 0.5), rays: 0.6 });
  gline([[-s.w / 2 + 4, hz], [s.w / 2 - 4, hz + 2]], { w: 3.5, key: 'c4shz' });
  gline(P, { w: 4.5, key: 'c4so' });
  ctx.restore();
  tapeStrip(x, y - s.h / 2 - 2, 110, 0.06, 'c4stp', 36);
  const q = popS(tS - 0.05);
  if (q > 0) handLetter('?', x - 48, y - 4, 74 * q * (1 + 0.04 * Math.sin(TT * 3.4)), { face: 'hand', key: 'c4sq' });
  ctx.restore();
}

// ---------------------------------------------------------------------------------------------------------------
//  THE PAGE — every era draws it all, at its own time
// ---------------------------------------------------------------------------------------------------------------
function c4_page() {
  sketchPage({ grid: 'dots' });
  chTag();
  c4_card1();
  c4_card2();
  c4_mix();
  alphaDo(c4_fadeA2(), () => { c4_mixB(); c4_bent(); c4_bePage(); });
  c4_cloudPart();
  c4_dropRays();
  c4_moon();
  c4_sunsetCard();
}
for (const id of IDS) SCENES[id] = c4_page;
