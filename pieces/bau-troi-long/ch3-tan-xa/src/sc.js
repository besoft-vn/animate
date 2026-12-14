// =====================================================================
//  SCENES — chapter 3 "Ánh sáng bị hất văng" (owned by the chapter agent). ONE page; every era draws the whole page
//  (c3_page) at its own time, the global camera (bridges.js) travels over it.
//
//  PAGE MAP (world = the 1920×1080 page), two spreads on the same sheet:
//    SPREAD 1 (b1–b5)   top-left: small Sun → white ray → prism → 6-colour fan.  top-right: the 6 colours converge
//                       back into one white ray, "trắng = mọi màu".  middle/bottom-left: red wave (λ 280) over blue
//                       wave (λ 180), brackets "~700 nm" / "~450 nm"; a pencil zoom call-out from a tiny spot beside a
//                       giant hair (graphite band) "sợi tóc ~70 µm", "> 100×"; one molecule (r 22) on the blue wave,
//                       "> 1.000×".
//    — an eraser sweeps spread 1 away at the start of b6; the molecule flies out of the wipe and grows —
//    SPREAD 2 (b6–b13)  left: the BIG molecule (r 50), a blue wave arriving, 8 blue arrows, "tán xạ" (the page's ONE
//                       highlight); Bé below.  b11: the molecule shrinks into a sky dome over Bé (6 molecules, one
//                       blue arrow each to Bé's eye, the dome coloured blue).  middle column: two molecules — blue wave
//                       → 8 dark-blue arrows; red wave → straight through, 2 thin red arrows (b8); b13 a blue wave
//                       over a shorter violet wave, "tím?".  right column: card with bars ×6 / ×1 "≈ 6×" (b9);
//                       taped portrait "Rayleigh · 1871" (b10).
//  Colour: terracotta = Bé only · yellow = Sun, white light, the "tán xạ" highlight · blue = blue light/sky/scatter ·
//  red = red light · violet = violet only · green = only inside the spectrum · graphite = molecules, hair, guides.
// =====================================================================
TITLES.b1 = 'Mặt Trời nhỏ góc trái trên, tia trắng vào lăng kính, dải 6 màu xòe ra bên phải';
TITLES.b2 = '6 tia màu chụm ngược lại thành một tia trắng; nhãn "trắng = mọi màu"';
TITLES.b3 = 'Sóng đỏ dài và sóng lam ngắn chạy trái→phải, ngoặc "~700 nm" / "~450 nm"';
TITLES.b4 = 'Khung phóng to từ một chấm cạnh sợi tóc khổng lồ (dải chì); "sợi tóc ~70 µm", "> 100×"';
TITLES.b5 = 'Phóng vào một bước sóng lam: phân tử khí nhỏ trên đó, vòng kính lúp; "> 1.000×"';
TITLES.b6 = 'Gôm xoá trang; phân tử lớn giữa, sóng lam tới, phân tử rung, 8 mũi tên lam tỏa ra; Bé "wow"';
TITLES.b7 = 'Chùm mũi tên nhấp nhô; nhãn "tán xạ" (dạ quang)';
TITLES.b8 = 'Hai phân tử: sóng lam → 8 mũi tên lam đậm; sóng đỏ đi thẳng qua, 2 mũi tên đỏ mảnh';
TITLES.b9 = 'Thẻ cột: cột lam cao 6 nấc, cột đỏ 1 nấc; "≈ 6×"';
TITLES.b10 = 'Chân dung doodle người có râu dán băng dính; "Rayleigh · 1871"';
TITLES.b11 = 'Phân tử thu nhỏ vào vòm trời trên Bé; 6 phân tử gửi mũi tên lam về mắt Bé; vòm tô xanh';
TITLES.b12 = 'Lùi ra cả trang; Bé vui rồi bối rối, dấu "?"';
TITLES.b13 = 'Sóng tím ngắn hơn dưới sóng lam; "tím?"; dấu "?" tím trong vòm trời';

// ---------------------------------------------------------------------------------------------------------------
//  geometry / times
// ---------------------------------------------------------------------------------------------------------------
const c3_SUN = [250, 232, 55];
const c3_PR = [580, 330, 95];                      // prism centre + size
const c3_FAN = [637, 337];                         // where the fan leaves the prism
const c3_SUM = [1400, 312];                        // the colours converge here (b2)
const c3_RW = { x0: 220, x1: 1060, y: 620, lam: 280, amp: 48 };   // red wave (b3)
const c3_BW = { x0: 220, x1: 1060, y: 830, lam: 180, amp: 48 };   // blue wave (b3)
const c3_MOL0 = [310, 830, 22];                    // b5: the small molecule on the blue wave
const c3_MOL1 = [560, 470, 50];                    // b6: the big one
const c3_GY = 866;                                 // spread 2 ground line
const c3_DOME = { cx: 560, cy: 866, rx: 380, ry: 520 };
const c3_DTH = [18, 48, 76, 104, 132, 162];        // dome molecules (deg from the right horizon)
const c3_DM = (i) => { const a = c3_DTH[i] * DEG; return [c3_DOME.cx + 0.86 * c3_DOME.rx * Math.cos(a), c3_DOME.cy - 0.86 * c3_DOME.ry * Math.sin(a)]; };
const c3_BIGTO = 3;                                // the big molecule becomes dome molecule #3 (104°)
const c3_MT = [1220, 290], c3_MB = [1220, 610];   // b8 pair
const c3_WIPE0 = 27.15, c3_WIPE1 = 28.35;         // spread 1 rubbed out
const c3_frac = (x) => x - Math.floor(x);
const c3_ph = (t0, v = 70) => -v * Math.max(0, TT - t0);   // waves travel left → right from when drawn

// a molecule drawn on: pencil loops, then ink, then paper + shading (k 0..1)
function c3_mol(x, y, r, rot, key, k, shake = 0) {
  if (k <= 0) return;
  if (k >= 1) return molecule(x, y, r, { rot, key, shake });
  const dx = Math.cos(rot) * r * 0.75, dy = Math.sin(rot) * r * 0.75;
  for (const [s, i] of [[-1, 0], [1, 1]]) {
    const P = loopPts(x + s * dx, y + s * dy, r, r, 0.05);
    if (k > 0.55) gfill(P, SK.sheet, { a: 1, key: key + 'f' + i });
    gpencil(P, { key: key + 'p' + i, w: 2.4, a: 0.7, part: seg(k, 0, 0.5) });
    gline(P, { w: Math.max(2.5, r * 0.12), key: key + 'o' + i, part: seg(k, 0.45, 1) });
  }
}
// a graphite bracket over one wavelength, written on (k 0..1), with a label above
function c3_bracket(x0, x1, y, k, str, key, size = 40, o = {}) {
  if (k <= 0) return;
  const w = o.w ?? 3.4;
  gpencil([[x0, y + 18], [x0, y], [x1, y], [x1, y + 18]], { key: key + 'b', w, a: 0.95, part: seg(k, 0, 0.6), amp: 1.2 });
  if (str) label(str, (x0 + x1) / 2, y - 14, size, { reveal: seg(k, 0.45, 1), key: key + 'l' });
}
// the pencil prop riding the end of a line being written
function c3_pen(P, t, d) { if (TT >= t && TT < t + d + 0.12) { const e = writeEnd(P, ev(t, d)); pencilTool(e[0], e[1], -0.75, 0.8); } }
// a taped card
function c3_card(x, y, w, h, rot, key, k) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(rot); ctx.translate(-x - w / 2, -y - h / 2);
  alphaDo(seg(k, 0.2, 0.7), () => gfill(sketchBox(x, y, w, h, 8, 0), SK.sheet, { off: [5, 5], key: key + 'f' }));
  gline(sketchBox(x, y, w, h, 8), { w: 4, key: key + 'o', part: seg(k, 0, 0.8) });
  ctx.restore();
  if (k > 0.6) alphaDo(seg(k, 0.6, 1), () => tapeStrip(x + w / 2, y + 4, 120, -0.06 + rot, key + 't', 38));
}

// ---------------------------------------------------------------------------------------------------------------
//  SPREAD 1 — prism, sum, waves, hair (b1–b5)
// ---------------------------------------------------------------------------------------------------------------
function c3_prismPart() {
  const [sx, sy, sr] = c3_SUN, tN = VW('b1', 'nắng');
  const pop = 1 + 0.08 * Math.sin(Math.PI * seg(TT, tN - 0.05, tN + 0.45));
  ctx.save(); ctx.translate(sx, sy); ctx.scale(pop, pop); ctx.translate(-sx, -sy);
  drawSun(sx, sy, sr, { key: 'c3sun', part: 0.55 + 0.45 * ev(0, 0.7), rays: 0.75 + 0.25 * Math.sin(TT * 2.4) });
  ctx.restore();
  const [px, py, ps] = c3_PR, entry = [px - ps * 0.55, py - ps * 0.95 + ps * 1.7 * 0.55];
  // b1: the white ray, then the prism, then the fan; b2 "trắng": the ray glows
  const tR = VW('b1', 'chiếu'), tP = VW('b1', 'lăng') - 0.2, tF = VW('b1', 'dải') - 0.15;
  const glow = Math.sin(Math.PI * seg(TT, VW('b2', 'trắng') - 0.1, VW('b2', 'trắng') + 1.2));
  const a0 = [sx + sr * 1.05 * 0.9, sy + sr * 1.05 * 0.38];
  if (glow > 0) sunRay(a0, entry, { w: 10 + 14 * glow, key: 'c3rayG', head: false, a: 0.5 * glow });
  sunRay(a0, entry, { part: ev(tR, 0.8), key: 'c3ray', head: false });
  prism(px, py, ps, { part: ev(tP, 0.7), key: 'c3prism' });
  if (TT > tF - 0.2) gpencil([entry, c3_FAN], { key: 'c3pin', w: 3, a: 0.8, part: ev(tF - 0.2, 0.25) });
  spectrumFan(c3_FAN, 0.02, 0.40, 360, { part: ev(tF, 1.0), key: 'c3fan', w: 12 });
  c3_pen([a0, entry], tR, 0.8);
}
function c3_sumPart() {
  // b2: the six colours run back together into one white ray (the sum), "trắng = mọi màu"
  const t0 = VW('b2', 'thật') - 0.05, tW = VW('b2', 'mọi') - 0.1, tL = VW('b2', 'trộn') - 0.05;
  if (TT < t0) return;
  for (let i = 0; i < 6; i++) { const a = [1090, 196 + i * 46];
    sunRay(a, c3_SUM, { col: SPEC[i], w: 11, part: ev(t0 + i * 0.12, 0.7), head: false, key: 'c3sum' + i }); }
  sunRay(c3_SUM, [1735, c3_SUM[1]], { part: ev(tW, 0.8), key: 'c3sumW', headLen: 26 });
  if (TT > tW) alphaDo(ev(tW, 0.3), () => { ctx.fillStyle = SK.ink; ctx.beginPath(); ctx.arc(c3_SUM[0], c3_SUM[1], 7, 0, TAU); ctx.fill(); });
  labelAt('trắng = mọi màu', 1330, 478, 44, tL, null, { d: 0.7 });
}
function c3_wavesPart() {
  const tR = VW('b3', 'đỏ') - 0.1, tRd = VW('b3', 'dài'), tB = VW('b3', 'xanh') - 0.05, tBn = VW('b3', 'ngắn');
  const tG = VW('b3', 'sóng') - 0.1;
  const R = c3_RW, Bw = c3_BW;
  // a graphite guide line for "làn sóng", then the colour goes over it
  if (TT > tG && TT < tR + 1.4) gpencil(wavePts(R.x0, R.x1, R.y, R.lam, R.amp, c3_ph(tG)), { key: 'c3wg', w: 2.6, a: 0.7 * (1 - ev(tR + 0.9, 0.4)), part: ev(tG, 0.8) });
  const RP = wavePts(R.x0, R.x1, R.y, R.lam, R.amp, c3_ph(tG)), BP = wavePts(Bw.x0, Bw.x1, Bw.y, Bw.lam, Bw.amp, c3_ph(tG));
  if (TT > tR) gline(RP, { w: 8, col: COL.red, key: 'c3wr', part: ev(tR, 0.9), amp: 1.1, second: false });
  if (TT > tB) gline(BP, { w: 8, col: COL.blue, key: 'c3wb', part: ev(tB, 0.8), amp: 1.1, second: false });
  c3_pen(RP, tR, 0.9); c3_pen(BP, tB, 0.8);
  // b5 "bước sóng": the blue bracket thickens for a beat
  const pulse = Math.sin(Math.PI * seg(TT, VW('b5', 'bước') - 0.1, VW('b5', 'sóng', 2) + 0.9));
  c3_bracket(500, 500 + R.lam, R.y - 78, ev(tRd - 0.05, 0.6), '~700 nm', 'c3br', 40);
  c3_bracket(580, 580 + Bw.lam, Bw.y - 78, ev(tBn - 0.05, 0.6), '~450 nm', 'c3bb', 40, { w: 3.4 + 3 * pulse });
}
const c3_HAIR = [[1150, 540], [1185, 650], [1200, 760], [1190, 870], [1170, 965]];
function c3_hairPart() {
  // b4: a tiny spot beside a giant hair; pencil call-out lines from the spot to the (zoomed) waves
  const tC = VW('b4', 'nhỏ') - 0.1, tH = VW('b4', 'sợi') - 0.15, tL = VW('b4', 'tóc'), tX = VW('b4', 'trăm') - 0.1;
  if (TT < tC) return;
  const spot = [1080, 700], k = ev(tC, 0.8);
  gpencil(sketchBox(spot[0] - 9, spot[1] - 9, 18, 18, 3), { key: 'c3spot', w: 3, part: seg(k, 0, 0.3) });
  gpencil(sketchBox(200, 495, 880, 395, 14), { key: 'c3zbox', w: 2.6, a: 0.55, part: seg(k, 0.2, 0.8) });
  gpencil([[spot[0] - 9, spot[1] - 9], [1080, 495]], { key: 'c3zl1', w: 2.4, a: 0.6, part: seg(k, 0.5, 1) });
  gpencil([[spot[0] - 9, spot[1] + 9], [1080, 890]], { key: 'c3zl2', w: 2.4, a: 0.6, part: seg(k, 0.5, 1) });
  if (TT < tH) return;
  const kh = ev(tH, 0.9), W2 = 110;
  const L = c3_HAIR.map(([x, y]) => [x - W2 / 2 + 20, y]), Rr = c3_HAIR.map(([x, y]) => [x + W2 / 2 + 40, y]);
  const band = [...L, ...Rr.slice().reverse()];
  alphaDo(seg(kh, 0.3, 0.8), () => { gfill(band, SK.graphL, { key: 'c3hairf', a: 0.55 });
    ctx.save(); gclip(band); ghatch(1080, 460, 1300, 970, { ang: 1.25, gap: 13, col: SK.graph, w: 2.2, a: 0.6, key: 'c3hairh' }); ctx.restore(); });
  gline(L, { w: 5, key: 'c3hairL', part: kh }); gline(Rr, { w: 5, key: 'c3hairR', part: kh });
  for (let i = 0; i < 4; i++) { const y = 600 + i * 95, xa = lerp(L[1][0], L[2][0], 0.5) + 4, xb = xa + 110;   // cuticle scales
    gpencil([[xa + 6, y], [xa + 60, y - 22], [xb + 14, y - 10]], { key: 'c3cut' + i, w: 2.4, a: 0.7, part: seg(kh, 0.5, 1) }); }
  labelAt('sợi tóc ~70 µm', 1530, 650, 52, tL - 0.05, null, { d: 0.7 });
  labelAt('> 100×', 1530, 780, 60, tX, null, { d: 0.45 });
}
function c3_spread1() {
  if (TT > c3_WIPE1 + 0.05) return;
  const ex = lerp(-60, 2000, EZ.io(seg(TT, c3_WIPE0, c3_WIPE1)));
  ctx.save();
  if (TT > c3_WIPE0) { ctx.beginPath(); ctx.rect(ex, -400, 4000, 2000); ctx.clip(); }
  // b5: everything outside the wave box fades away on purpose (the camera dives into the box)
  const f5 = 1 - seg(TT, ET('b5') - 0.1, ET('b5') + 0.7);
  alphaDo(f5, () => { c3_prismPart(); c3_sumPart(); c3_hairPart(); });
  c3_wavesPart();
  // b5: the magnifier ring and the "> 1.000×" label around the small molecule
  const tM = VW('b5', 'tí') - 0.1, tK = VW('b5', 'một') - 0.05;
  if (TT > tM) gpencil(loopPts(c3_MOL0[0], c3_MOL0[1], 68, 68, 0.1), { key: 'c3mag', w: 3, part: ev(tM, 0.6) });
  if (TT > tM + 0.4) gpencil([[c3_MOL0[0] + 48, c3_MOL0[1] + 48], [c3_MOL0[0] + 84, c3_MOL0[1] + 84]], { key: 'c3magH', w: 6, part: ev(tM + 0.4, 0.3) });
  labelAt('> 1.000×', 300, 736, 36, tK, null, { d: 0.5 });
  ctx.restore();
  // the eraser riding the wipe edge
  if (TT > c3_WIPE0 && TT < c3_WIPE1) { const y = 540 + 380 * Math.sin((TT - c3_WIPE0) * 17); eraserTool(ex + 30, y, 0.35, 1.2); }
}

// ---------------------------------------------------------------------------------------------------------------
//  the travelling molecule: small on the blue wave (b5) → BIG in the middle (b6) → a molecule of the dome (b11)
// ---------------------------------------------------------------------------------------------------------------
function c3_molState() {
  const tA = VW('b5', 'phân') - 0.1, tD0 = ET('b11') - 0.1, tD1 = tD0 + 1.1;
  const u = EZ.io(seg(TT, c3_WIPE0 + 0.25, c3_WIPE1 + 0.3)), v = EZ.io(seg(TT, tD0, tD1)), D = c3_DM(c3_BIGTO);
  let x = lerp(c3_MOL0[0], c3_MOL1[0], u), y = lerp(c3_MOL0[1], c3_MOL1[1], u) - 90 * Math.sin(Math.PI * u), r = lerp(c3_MOL0[2], c3_MOL1[2], u);
  x = lerp(x, D[0], v); y = lerp(y, D[1], v); r = lerp(r, 24, v);
  const bob = TT < c3_WIPE0 ? 4 * Math.sin(TT * 2.3) : 0;
  return { x, y: y + bob, r, k: ev(tA, 0.7) };
}
function c3_bigMol() {
  const m = c3_molState(); if (m.k <= 0) return m;
  const tS = VW('b6', 'rung') - 0.1, tE = VW('b6', 'tỏa') + 0.3;
  const shake = TT > tS && TT < ET('b11') ? (TT < tE ? 1 : 0.45) : 0;
  // b8–b10 the camera leaves: the big molecule fades out on purpose, and comes back as it flies into the dome (b11)
  const fa = 1 - seg(TT, ET('b8'), ET('b8') + 0.6) + seg(TT, ET('b11') - 0.1, ET('b11') + 0.5);
  alphaDo(clamp(fa), () => c3_mol(m.x, m.y, m.r, -0.35, 'c3big', m.k, shake));
  return m;
}
// b6–b7: the blue wave arriving and the burst
function c3_burst() {
  const tW = VW('b6', 'sóng') - 0.1, tB = VW('b6', 'tỏa') - 0.1, fade = 1 - seg(TT, ET('b8'), ET('b8') + 0.6);
  const [mx, my] = c3_MOL1;
  if (TT > tW && fade > 0) alphaDo(fade, () => {
    const P = wavePts(170, 468, my, 110, 30, c3_ph(tW, 80));
    gline(P, { w: 8, col: COL.blue, key: 'c3w6', part: ev(tW, 1.0), amp: 1.1, second: false });
    if (TT > tB) {
      // "nhấp nhô": the arrows breathe in and out; on "hất văng" they re-fire
      const tH = VW('b7', 'hất') - 0.1, re = seg(TT, tH, tH + 0.9);
      const pl = 140 + 18 * Math.sin(TT * 3.6);
      const part = TT < tH ? ev(tB, 1.1) : (re < 1 ? 0.25 + 0.75 * EZ.o3(re) : 1);
      scatterBurst(mx, my, { n: 8, r0: 80 + 10 * Math.sin(TT * 3.6), len: pl, part, col: COL.blue, w: 6, key: 'c3sb' });
    }
  });
  // "tán xạ" — the page's one highlight
  const tT = VW('b7', 'tán') - 0.1, tX = VW('b7', 'xạ');
  if (TT > tT) {
    const sz = 60, x = 280, y = 372, rv = ev(tT, 0.5);
    const [x0, x1] = label('tán xạ', x, y, sz, { reveal: rv, key: 'c3tx' });
    highlight(x0, x1, y - sz * 0.3, sz * 0.78, ev(tX, 0.45), { key: 'c3txh' });
    label('tán xạ', x, y, sz, { reveal: rv, key: 'c3tx' });
  }
}

// ---------------------------------------------------------------------------------------------------------------
//  middle column — the pair (b8) and, later, blue vs violet (b13)
// ---------------------------------------------------------------------------------------------------------------
function c3_pair() {
  const tM = ET('b8') - 0.05, tBw = VW('b8', 'sóng') - 0.15, tBu = VW('b8', 'ngắn') - 0.05, tRd = VW('b8', 'dễ') - 0.1;
  if (TT < tM) return;
  const [tx, ty] = c3_MT, [bx, by] = c3_MB;
  // waves (travel for the rest of the chapter)
  const BP = wavePts(975, tx - 60, ty, 95, 26, c3_ph(tBw, 70));
  const RPa = wavePts(975, bx - 60, by, 190, 26, c3_ph(tBw + 0.3, 70));
  gline(BP, { w: 7, col: COL.blue, key: 'c3pb', part: ev(tBw, 0.7), amp: 1, second: false });
  gline(RPa, { w: 7, col: COL.red, key: 'c3pr', part: ev(tBw + 0.3, 0.7), amp: 1, second: false });
  // the red wave goes straight on through the molecule
  if (TT > tRd - 0.6) { const RPb = wavePts(bx + 60, 1390, by, 190, 26, c3_ph(tBw + 0.3, 70) + (bx + 60 - 975));
    gline(RPb, { w: 7, col: COL.red, key: 'c3pr2', part: ev(tRd - 0.6, 0.6), amp: 1, second: false }); }
  c3_mol(tx, ty, 28, 0.3, 'c3mt', ev(tM, 0.6), TT > tBu ? 0.6 : 0);
  c3_mol(bx, by, 28, -0.25, 'c3mb', ev(tM + 0.2, 0.6), TT > tRd ? 0.2 : 0);
  // top: 8 dark-blue arrows; bottom: just 2 thin red ones
  const pl = 92 + 10 * Math.sin(TT * 3.4);
  scatterBurst(tx, ty, { n: 8, r0: 50, len: pl, part: ev(tBu, 1.0), col: COL.blueD, w: 7, key: 'c3pt' });
  if (TT > tRd) { for (const [i, a] of [[0, -2.45], [1, 0.62]].map((v) => v)) {
    const c = Math.cos(a), s = Math.sin(a); arrow([bx + c * 48, by + s * 48], [bx + c * 118, by + s * 118], { col: COL.red, w: 5, part: ev(tRd + i * 0.15, 0.5), key: 'c3prA' + i, head: 15 }); } }
}
function c3_violet() {
  const tB = ET('b13') - 0.05, tV = VW('b13', 'tím') - 0.1, tN = VW('b13', 'ngắn') - 0.1, tL = VW('b13', 'vậy') - 0.05;
  if (TT < tB) return;
  const BP = wavePts(990, 1250, 770, 130, 26, c3_ph(tB, 70)), VP = wavePts(990, 1250, 882, 112, 26, c3_ph(tV, 70));
  gline(BP, { w: 7, col: COL.blue, key: 'c3vb', part: ev(tB, 0.6), amp: 1, second: false });
  gline(VP, { w: 7, col: COL.violet, key: 'c3vv', part: ev(tV, 0.8), amp: 1, second: false });
  c3_pen(VP, tV, 0.8);
  c3_bracket(1000, 1130, 722, ev(tN, 0.5), null, 'c3vbb');
  c3_bracket(1000, 1112, 834, ev(tN + 0.25, 0.5), null, 'c3vvb');
  labelAt('tím?', 1312, 898, 50, tL, null, { d: 0.4, col: COL.violet });
}

// ---------------------------------------------------------------------------------------------------------------
//  right column — the bars card (b9) and the portrait (b10)
// ---------------------------------------------------------------------------------------------------------------
function c3_bars() {
  const tC = ET('b9') - 0.05, tBl = VW('b9', 'mạnh') - 0.3, tRd = VW('b9', 'đỏ') - 0.1, tS = VW('b9', 'sáu') - 0.05;
  if (TT < tC) return;
  c3_card(1435, 180, 255, 330, 0.02, 'c3card', ev(tC, 0.7));
  const base = 470, u = 38;
  gpencil([[1460, base], [1670, base]], { key: 'c3base', w: 3, part: ev(tC + 0.4, 0.5) });
  const hb = 6 * u * EZ.o3(ev(tBl, 1.1)), hr = u * EZ.o3(ev(tRd, 0.5));
  if (hb > 1) { const P = [[1480, base], [1540, base], [1540, base - hb], [1480, base - hb]];
    gfill(P, COL.blue, { key: 'c3bbf', a: 0.85 }); gline(closeP(P), { w: 4, key: 'c3bbo', second: false });
    for (let i = 1; i < 6; i++) if (hb > i * u + 4) gline([[1480, base - i * u], [1540, base - i * u]], { w: 2.4, key: 'c3tick' + i, col: SK.ink, second: false, a: 0.6 }); }
  if (hr > 1) { const P = [[1590, base], [1650, base], [1650, base - hr], [1590, base - hr]];
    gfill(P, COL.red, { key: 'c3brf', a: 0.85 }); gline(closeP(P), { w: 4, key: 'c3bro', second: false }); }
  labelAt('≈ 6×', 1620, 360, 54, tS, null, { d: 0.4 });
}
function c3_rayleigh() {
  const tC = ET('b10') - 0.1, tN = VW('b10', 'rây-li') - 0.05, tY = VW('b10', 'một', 1) - 0.05, tS = VW('b10', 'tính') - 0.05;
  if (TT < tC) return;
  const x = 1440, y = 545, w = 250, h = 290, cx = x + w / 2, k = ev(tC, 0.6);
  c3_card(x, y, w, h, -0.03, 'c3pc', k);
  const kd = ev(tC + 0.3, 1.1), hy = y + 120;
  // shoulders, head, hair, eyes, a big beard (graphite), a moustache — all ink/graphite
  gline([[cx - 95, y + h - 18], [cx - 70, y + 205], [cx + 70, y + 205], [cx + 95, y + h - 18]], { w: 4, key: 'c3psh', part: seg(kd, 0, 0.4), second: false });
  const Hd = loopPts(cx, hy, 52, 60, 0.06);
  if (kd > 0.2) alphaDo(seg(kd, 0.2, 0.5), () => gfill(Hd, SK.sheet, { key: 'c3phf' })); gline(Hd, { w: 4.5, key: 'c3pho', part: seg(kd, 0.1, 0.5) });
  const Bd = [[cx - 48, hy + 8], [cx - 40, hy + 70], [cx - 14, hy + 110], [cx + 14, hy + 110], [cx + 40, hy + 70], [cx + 48, hy + 8], [cx + 20, hy + 34], [cx - 20, hy + 34]];
  if (kd > 0.5) alphaDo(seg(kd, 0.5, 0.8), () => { gfill(Bd, SK.graphL, { key: 'c3pbf', a: 0.7 }); ctx.save(); gclip(Bd); ghatch(cx - 50, hy, cx + 50, hy + 112, { ang: 1.35, gap: 8, col: SK.graph, w: 2, a: 0.8, key: 'c3pbh' }); ctx.restore(); });
  gline(closeP(Bd), { w: 3.5, key: 'c3pbo', part: seg(kd, 0.5, 0.9), second: false });
  gline([[cx - 26, hy + 30], [cx, hy + 22], [cx + 26, hy + 30]], { w: 4.5, key: 'c3pmu', part: seg(kd, 0.6, 0.9), second: false });
  for (const s of [-1, 1]) { if (kd > 0.55) { ctx.fillStyle = SK.ink; ctx.beginPath(); ctx.arc(cx + s * 19, hy - 8, 5, 0, TAU); ctx.fill(); }
    gpencil([[cx + s * 52, hy - 30], [cx + s * 40, hy - 56], [cx + s * 16, hy - 62]], { key: 'c3phr' + s, w: 3, part: seg(kd, 0.3, 0.6) }); }
  gline([[cx - 30, hy - 26], [cx - 10, hy - 22]], { w: 3.5, key: 'c3pbr0', part: seg(kd, 0.6, 0.8), second: false });
  gline([[cx + 10, hy - 22], [cx + 30, hy - 26]], { w: 3.5, key: 'c3pbr1', part: seg(kd, 0.6, 0.8), second: false });
  // "tính ra": a little graphite working-out scribble beside the card
  if (TT > tS) graphiteScribble(1350, 770, 90 * ev(tS, 0.7), 60, 'c3calc', { a: 0.7 });
  // "Rayleigh" on the name, "· 1871" on the year
  if (TT > tN) { const str = 'Rayleigh · 1871', n = str.length, rv = ev(tN, 0.5);
    label(str, 1565, 895, 44, { reveal: rv, key: 'c3rl' }); }
}

// ---------------------------------------------------------------------------------------------------------------
//  the sky dome over Bé (b11–b13)
// ---------------------------------------------------------------------------------------------------------------
function c3_domePts(n = 40, k = 1) { const { cx, cy, rx, ry } = c3_DOME, P = []; for (let i = 0; i <= n; i++) { const a = Math.PI + Math.PI * k * i / n; P.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); } return P; }
const c3_EYE = () => [c3_heroX() + 8, c3_GY - 4 - HR * 1.42 * 0.9 + 6];
function c3_dome() {
  const tO = VW('b11', 'nhìn') - 0.15, tA = VW('b11', 'ánh') - 0.1, tF = VW('b11', 'khắp') - 0.1;
  if (TT < tO) return;
  const D = c3_domePts(48);
  // the sky colours in blue
  const sp = ev(tF, 1.4);
  if (sp > 0) { gfill([...D, D[0]], COL.blueL, { key: 'c3dsf', a: 0.3 * sp }); scribbleFill(D, COL.blueL, { key: 'c3dss', gap: 26, w: 8, base: 0.25, part: sp }); }
  gline(D, { w: 5, key: 'c3dome', part: ev(tO, 0.9) });
  // the molecules on the dome (the big one is already flying to #3), each sends one blue arrow to Bé's eye
  const e = c3_EYE();
  for (let i = 0; i < c3_DTH.length; i++) {
    const [x, y] = c3_DM(i), t0 = tO + 0.35 + i * 0.13;
    if (i !== c3_BIGTO) c3_mol(x, y, 24, 0.5 + i * 0.7, 'c3dm' + i, ev(t0, 0.5), 0.3);
    const ta = tA + i * 0.16, dx = e[0] - x, dy = e[1] - y, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    const pulse = TT > ET('b12') ? 1 - 0.08 * Math.sin(TT * 3 + i) : 1;
    if (TT > ta) arrow([x + ux * 40, y + uy * 40], [e[0] - ux * 110 * pulse, e[1] - uy * 110 * pulse], { col: COL.blue, w: 6, part: ev(ta, 0.55), key: 'c3da' + i, head: 18 });
  }
  // b13: a violet "?" floats in the dome
  const tQ = VW('b13', 'sao') - 0.1;
  if (TT > tQ) { const s = 1 + 0.05 * Math.sin(TT * 3); handLetter('?', 560, 640, 120 * s, { face: 'hand', key: 'c3vq', reveal: ev(tQ, 0.35), col: COL.violet }); }
}

// ---------------------------------------------------------------------------------------------------------------
//  Bé (spread 2): appears on b6 beside the molecule, walks under the dome on b11
// ---------------------------------------------------------------------------------------------------------------
const c3_HX0 = 300;
function c3_heroX() { const t0 = ET('b11') + 0.1, t1 = VW('b11', 'nào') + 0.2; return lerp(c3_HX0, c3_DOME.cx, EZ.io(seg(TT, t0, t1))); }
function c3_hero() {
  const tIn = VW('b6', 'qua') - 0.2; if (TT < tIn) return;
  const pop = EZ.back(seg(TT, tIn, tIn + 0.4)), x = c3_heroX();
  const tw0 = ET('b11') + 0.1, tw1 = VW('b11', 'nào') + 0.2, st = TT > tw0 && TT < tw1 ? Math.sin((TT - tw0) * TAU * 2) : 0;
  let mood = 'calm', look = [0.6, -0.5], arms = null, sy = 1;
  if (TT > VW('b6', 'tỏa') - 0.1) { mood = 'wow'; look = [0.7, -0.6]; arms = [1.1 + 0.1 * Math.sin(TT * 4), 1.1 + 0.1 * Math.sin(TT * 4 + 1)]; }
  if (TT > VW('b7', 'mọi') - 0.1) { look = [Math.sin((TT - 35) * 2.2), -0.7]; arms = null; }
  if (TT > VW('b7', 'tán')) { mood = 'happy'; look = [0.5, -0.8]; }
  if (TT > ET('b8')) { mood = 'calm'; look = [1, -0.4]; }
  if (TT > ET('b11')) { look = [Math.sin((TT - ET('b11')) * 2.5), -1]; }
  if (TT > VW('b11', 'mắt') - 0.1) { mood = 'wow'; look = [0, -1]; }
  const tH = VW('b12', 'xanh') - 0.1, hop = Math.sin(Math.PI * seg(TT, tH, tH + 0.45));
  if (TT > tH) { mood = 'happy'; look = [0.3, -0.6]; arms = TT < VW('b12', 'nhưng') ? [1.3, 1.3] : null; }
  if (TT > VW('b12', 'nhưng') - 0.05) { mood = 'puzzled'; look = [0.9, -0.3]; }
  if (TT > ET('b13') + 0.3) { look = [1, 0.1]; }
  sy = 1 - 0.06 * hop;
  const feet = c3_GY - 4 - 30 * hop;
  alphaDo(clamp(pop * 3), () => heroFeet(x, feet, HR * Math.max(0.2, pop), { mood, look, arms, sy, step: st, key: 'hero' }));
  // the ground under Bé (grows into the dome's base on b11)
  const gk = ev(tIn, 0.5), gx1 = lerp(470, 980, ev(ET('b11') + 0.1, 0.9));
  gpencil([[150, c3_GY], [gx1, c3_GY + 2]], { key: 'c3gnd', w: 3.2, a: 0.8, part: gk });
  // b12 "câu đố": a graphite "?" over Bé
  const tQ = VW('b12', 'đố') - 0.15;
  if (TT > tQ) handLetter('?', x + 92, feet - HR * 2.9, 74, { face: 'hand', key: 'c3hq', reveal: ev(tQ, 0.3), col: SK.graph });
}

// ---------------------------------------------------------------------------------------------------------------
//  THE PAGE — every era draws it all, at its own time
// ---------------------------------------------------------------------------------------------------------------
function c3_page() {
  sketchPage({ grid: 'dots' });
  chTag();
  c3_spread1();
  c3_dome();
  c3_burst();
  c3_pair();
  c3_violet();
  c3_bars();
  c3_rayleigh();
  c3_hero();
  c3_bigMol();
}
for (const id of IDS) SCENES[id] = c3_page;
