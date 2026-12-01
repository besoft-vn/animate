// =====================================================================
//  SCENES — hook, payoff, end (screen A: the phone; screen C: the phone x-ray with the electron loop). World 1080x1920.
//  The phone never moves: phone(PH_X, PH_Y) (x 335–745, y 430–1250); its battery pouch (x-ray) sits at BAT.
//  The thought bubble lives at the upper right (PP_BUB), overlapping only the empty top-right corner of the screen.
//  Colour: yellow = "điện" liquid (the misconception) / the lit screen · red ✕ = "no" · terracotta = ions · blue = electrons.
//  Bridges: hook ends x-ray on (3.75 → 4.25) · payoff shows the x-ray pouch throughout · end opens x-ray on, fades it.
// =====================================================================
const PP_BUB = [765, 610, 150, 185];                    // thought bubble: centre x, y, rx, ry
const PP_JUG = [800, 590];                              // the jug inside the bubble

// ---- the thought bubble: paper fill + dashed ink outline + two trail puffs toward the phone. s = pop scale, al = alpha
function PP_bubble(s, al, key) {
  if (s <= 0.01 || al <= 0.01) return;
  const [bx, by, rx, ry] = PP_BUB;
  ctx.save(); ctx.globalAlpha = al;
  ctx.translate(bx, by); ctx.scale(s, s); ctx.translate(-bx, -by);
  for (const [px, py, r, k] of [[702, 842, 16, 'a'], [672, 890, 10, 'b']]) {
    paint(ellipsePts(px, py, r, r, 0, 16), { fill: '#fbf6ea', key: key + 'tr' + k, w: 3 });
    ctx.globalAlpha = al;
  }
  paint(ellipsePts(bx + 8, by + 12, rx, ry, 0, 64), { fill: 'rgba(58,36,23,0.18)', line: false, key: key + 'sh', tex: [{ k: 'hatch', a: 0.8, gap: 5, al: 0.4 }] });
  ctx.globalAlpha = al;
  paint(ellipsePts(bx, by, rx, ry, 0, 64), { fill: '#fbf6ea', line: false, key: key + 'f' });
  ctx.globalAlpha = al;
  ctx.setLineDash([18, 12]);
  ink(ellipsePts(bx, by, rx, ry, 0, 64), { closed: true, w: 4, key: key + 'o', alpha: al });
  ctx.setLineDash([]);
  ctx.restore();
}

// ---- a glass jug, filled to `lev` (0..1) with yellow liquid; pour stream strength `pour` (0..1). al = alpha
function PP_jug(lev, pour, al, key, u) {
  if (al <= 0.01) return;
  const [cx, cy] = PP_JUG, top = cy - 62, bot = cy + 62;
  const body = [[cx - 44, top], [cx + 40, top], [cx + 58, top - 12], [cx + 50, top + 10], [cx + 54, cy], [cx + 50, bot - 10], [cx + 38, bot], [cx - 38, bot], [cx - 50, bot - 10], [cx - 54, cy], [cx - 46, top + 10]];
  ctx.save(); ctx.globalAlpha = al;
  // pour stream from above into the jug (yellow ribbon, ink edge)
  if (pour > 0.02) {
    const sy = top - 70, ey = lerp(bot - 6, top + 8, lev);
    const S = []; for (let k = 0; k <= 8; k++) { const yy = lerp(sy, ey, k / 8); S.push([cx + 6 + 3 * Math.sin(u * 9 + k), yy]); }
    ink(S, { w: 15 * pour, color: C.ink, key: key + 'st0', alpha: al, amt: 0.4 });
    ink(S, { w: 9 * pour, color: COL.en, key: key + 'st1', alpha: al, amt: 0.4 });
  }
  ctx.globalAlpha = al;
  paint(body, { fill: '#eef2ee', line: false, key: key + 'gl', tex: [{ k: 'hatch', a: 0.8, gap: 9, al: 0.12 }] });
  // liquid: clip to the body, fill below the wavy level
  if (lev > 0.01) {
    const ly = lerp(bot, top + 8, lev);
    ctx.save(); trace(body, true); ctx.clip();
    const L = []; for (let k = 0; k <= 10; k++) { const xx = lerp(cx - 70, cx + 70, k / 10); L.push([xx, ly + 3.5 * Math.sin(u * 6 + k * 1.1)]); }
    L.push([cx + 70, bot + 20], [cx - 70, bot + 20]);
    ctx.globalAlpha = al;
    paint(L, { fill: COL.en, key: key + 'lq', w: 2.4, raw: true, tex: [{ k: 'hatch', a: 0.8, gap: 6, al: 0.3 }] });
    ctx.restore();
  }
  ctx.globalAlpha = al;
  ink(body, { closed: true, w: 4, key: key + 'ou', alpha: al });
  ink([[cx - 50, top + 26], [cx - 82, top + 34], [cx - 86, cy + 18], [cx - 52, cy + 34]], { w: 6, key: key + 'hd', alpha: al });
  ink([[cx - 30, top + 22], [cx - 32, bot - 26]], { w: 3, color: 'rgba(255,255,255,0.8)', key: key + 'hl', alpha: al, amt: 0.6 });
  ctx.restore();
}

// ---- the jug label "điện?" under the jug (inside the bubble)
function PP_jugLabel(frac, al, key) {
  if (al <= 0.01) return;
  const str = 'điện?', sz = 54, w = handW(str, sz);
  handText(str, PP_BUB[0] - w / 2, 752, sz, C.ink, { key, frac, al });
}

// =====================================================================
//  1 HOOK — "Pin điện thoại không hề đựng điện như nước trong bình."
//  The dark phone; a thought bubble pops at the upper right: a jug filling with yellow "điện"; "điện?" writes on;
//  a red ✕ lands on the jug on "bình"; meanwhile the phone goes x-ray (pouch at BAT) — the bridge object.
// =====================================================================
SCENES.hook = function () {
  paperSheet('hook', { ruled: false });
  const t = TT, tBinh = VW('hook', 'bình'), tDien = VW('hook', 'điện');
  const xr = EZ.io(seg(t, 2.85, 3.7));
  phone(PH_X, PH_Y, { xray: xr, batt: 0.7, screen: 0 });
  const pop = EZ.back(seg(t, 0.25, 0.65)), fade = 1 - EZ.io(seg(t, 3.85, 4.2));
  PP_bubble(pop * (1 + 0.012 * Math.sin(t * 3)), fade, 'ppHb');
  if (pop > 0.6) {
    const lev = 0.82 * EZ.io(seg(t, 0.55, 2.9)), pour = Math.sin(Math.PI * seg(t, 0.45, 3.0)) ** 0.4;
    PP_jug(lev, pour, fade, 'ppHj', t);
    PP_jugLabel(seg(t, tDien, tDien + 0.45), fade, 'ppHl');
    blockX(PP_JUG[0], PP_JUG[1] + 10, { s: 62, frac: seg(t, tBinh - 0.15, tBinh + 0.15), key: 'ppHx' });
  }
  inkTag('pin = bình chứa điện?');
};

// =====================================================================
//  8 PAYOFF — "Dòng electron đi vòng ấy chính là thứ nuôi cả chiếc máy!"   (SLAM: complete on frame 1)
//  The phone lit, x-ray on. A thin copper loop: out of the pouch's RIGHT (−, graphite) side, up the right edge,
//  across the top right → left, down the left edge, into the pouch's LEFT (+, sage) side. 4 electrons run it.
// =====================================================================
const PP_LOOP = [[659, 1020], [700, 1020], [700, 640], [380, 640], [380, 1020], [421, 1020]];
function PP_loopPoint(u) {
  const P = PP_LOOP, L = []; let tot = 0;
  for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); L.push(d); tot += d; }
  let s = clamp(u) * tot;
  for (let i = 0; i < L.length; i++) { if (s <= L[i] || i === L.length - 1) { const k = L[i] ? s / L[i] : 0; return [lerp(P[i][0], P[i + 1][0], k), lerp(P[i][1], P[i + 1][1], k)]; } s -= L[i]; }
  return P[P.length - 1];
}
function PP_chev(x, y, dx, dy, key) {    // a small ink chevron pointing (dx, dy)
  const a = Math.atan2(dy, dx), h = 20;
  ink([[x - Math.cos(a - 0.6) * h, y - Math.sin(a - 0.6) * h], [x, y], [x - Math.cos(a + 0.6) * h, y - Math.sin(a + 0.6) * h]], { w: 5, key, amt: 0.4 });
}
SCENES.payoff = function () {
  paperSheet('payoff', { ruled: false });
  const t = TT, u = t - ET('payoff'), tNuoi = VW('payoff', 'nuôi');
  phone(PH_X, PH_Y, { xray: 1, screen: 1, batt: 0.7 });
  // screen content: 2 rows of 3 glowing tiles; a brightness wave runs through them, flaring on "nuôi"
  const flare = Math.sin(Math.PI * seg(t, tNuoi - 0.1, tNuoi + 1.0));
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
    const cx = 460 + c * 80, cy = 735 + r * 78, k = 0.5 + 0.5 * Math.sin(u * 4 - (c + r * 3) * 0.9);
    const g = clamp(0.25 + 0.45 * k + 0.5 * flare);
    if (g > 0.35) paint(rrectPts(cx - 38, cy - 38, 76, 76, 16), { fill: `rgba(240,197,90,${0.35 * g})`, line: false, key: 'ppPg' + r + c });
    paint(rrectPts(cx - 28, cy - 28, 56, 56, 12), { fill: `rgb(${Math.round(lerp(251, 240, g))},${Math.round(lerp(231, 197, g))},${Math.round(lerp(166, 90, g))})`, key: 'ppPt' + r + c, w: 2.4 });
  }
  // the loop wire (ink edge + copper core), drawn over the lit screen
  ink(PP_LOOP, { w: 12, color: C.ink, key: 'ppPw0', amt: 0.5 });
  ink(PP_LOOP, { w: 6, color: '#c98245', key: 'ppPw1', amt: 0.5 });
  PP_chev(700, 900, 0, -1, 'ppPc1'); PP_chev(540, 640, -1, 0, 'ppPc2'); PP_chev(380, 900, 0, 1, 'ppPc3');
  // 4 electrons, continuously round the loop (u: 0 → 1 = right side up, top right → left, left side down)
  for (let i = 0; i < 4; i++) {
    const v = ((u * 0.2 + i / 4) % 1 + 1) % 1, [ex, ey] = PP_loopPoint(v);
    const al = Math.min(seg(v, 0, 0.04), 1 - seg(v, 0.96, 1));
    electron(ex, ey, { key: 'ppPe' + i, al });
  }
  // labels (present from frame 1): "dòng / electron" at the left run, "nuôi / cả máy" at the screen tiles
  const pl = 1 + 0.04 * Math.sin(u * 3);
  handText('dòng', 96, 790, 54, C.ink, { key: 'ppPl1' });
  handText('electron', 84, 852, 54, C.ink, { key: 'ppPl2' });
  ink([[290, 822], [366, 822]], { w: 2.8 * pl, color: 'rgba(58,36,23,0.8)', key: 'ppPll', amt: 1 });
  handText('nuôi', 758, 740, 50, C.ink, { key: 'ppPl3' });
  handText('cả', 758, 800, 50, C.ink, { key: 'ppPl4' });
  handText('máy', 758, 860, 50, C.ink, { key: 'ppPl5' });
  ink([[762, 760], [668, 748]], { w: 2.8 * pl, color: 'rgba(58,36,23,0.8)', key: 'ppPlr', amt: 1 });
};

// =====================================================================
//  10 END — "Vậy pin không phải bình chứa điện: nó là con dốc cho ion liti."
//  Same phone; x-ray fades out after +0.5 s. The jug bubble returns: red ✕ on "bình chứa điện"; the jug fades and a
//  slope (low LEFT → high RIGHT) draws in; 3 ions roll up it on "con dốc cho ion liti" (hero on top, face); the screen
//  turns on with a full battery. Gentle life to the end: the hero rocks, the bubble breathes.
// =====================================================================
const PP_SL = [[694, 700], [878, 548]];                 // slope surface: low-left → high-right
function PP_slopePt(v, r) {                             // a point on the slope at v (0..1), lifted by r off the surface
  const [a, b] = PP_SL, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = dy / L, ny = -dx / L;   // n points up-left (off the surface)
  return [lerp(a[0], b[0], v) + nx * r, lerp(a[1], b[1], v) + ny * r];
}
SCENES.end = function () {
  paperSheet('end', { ruled: false });
  const t = TT, t0 = ET('end'), tBinh = VW('end', 'bình'), tNo = VW('end', 'nó'), tCon = VW('end', 'con'), tIon = VW('end', 'ion');
  const scr = EZ.io(seg(t, tIon - 0.2, tIon + 0.5));
  phone(PH_X, PH_Y, { xray: 1 - EZ.io(seg(t, t0 + 0.5, t0 + 1.5)), screen: scr, batt: 1 });
  if (scr > 0.4) {     // a soft pulse around the full battery icon
    const k = 0.5 + 0.5 * Math.sin((t - tIon) * 3);
    ink(rrectPts(466, 528, 158, 78, 16), { closed: true, w: 6, color: `rgba(240,197,90,${(0.3 + 0.4 * k) * seg(scr, 0.4, 1)})`, key: 'ppEbg' });
  }
  const pop = EZ.back(seg(t, t0 + 0.3, t0 + 0.7));
  PP_bubble(pop * (1 + 0.012 * Math.sin(t * 2.6)), 1, 'ppEb');
  if (pop > 0.6) {
    // the jug (already full), its label, the ✕ on "bình chứa điện"; gone on "nó"
    const jf = 1 - EZ.io(seg(t, tNo - 0.25, tNo + 0.1));
    PP_jug(0.82, 0, jf, 'ppEj', t);
    PP_jugLabel(1, jf, 'ppEl');
    if (jf > 0.01) { ctx.save(); ctx.globalAlpha = jf; blockX(PP_JUG[0], PP_JUG[1] + 10, { s: 62, frac: seg(t, tBinh, tBinh + 0.35), key: 'ppEx' }); ctx.restore(); }
    // the slope draws in
    const sf = EZ.io(seg(t, tNo + 0.05, tCon + 0.05));
    if (sf > 0.01) {
      const [a, b] = PP_SL, hill = [[a[0] - 20, a[1] + 2], [b[0], b[1]], [b[0], a[1] + 2]];
      ctx.save(); ctx.globalAlpha = sf;
      paint(hill, { fill: '#e6dcc4', line: false, key: 'ppEhf', tex: [{ k: 'hatch', a: 0.8, gap: 7, al: 0.35, dens: (px, py) => clamp((px - a[0]) / (b[0] - a[0])) }] });
      ctx.restore();
      ink([[a[0] - 20, a[1] + 2], b], { w: 5, key: 'ppEhl', frac: sf, amt: 0.6 });
      ink([[a[0] - 30, a[1] + 2], [b[0] + 4, a[1] + 2]], { w: 3.5, key: 'ppEhg', frac: sf, amt: 0.6 });
      // 3 ions roll up the slope, the hero first (it goes furthest); then a gentle rock
      const tgt = [0.84, 0.54, 0.24];
      for (let i = 0; i < 3; i++) {
        const ts = tCon + i * 0.22, k = EZ.io(seg(t, ts, ts + 0.9)), al = seg(t, ts - 0.05, ts + 0.15);
        const rock = 0.012 * Math.sin((t - ts) * 2.4 + i * 1.7) * seg(t, ts + 0.9, ts + 1.5);
        const [ix, iy] = PP_slopePt(lerp(0.0, tgt[i], k) + rock, 25);
        ion(ix, iy, { r: 24, face: i === 0, key: 'ppEi' + i, al });
      }
    }
  }
  const tl = tCon;
  label('con dốc', 772, 890, 800, 704, { size: 52, ly: -46, frac: seg(t, tl, tl + 0.45), key: 'ppElab' });
  inkTag('pin là con dốc');
};
