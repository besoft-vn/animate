// =====================================================================
//  sc-hic.js — jolt · payoff · rate on the shared torso stage (torsoSide, wall room('#d6e8ee', 1300, PAL.wood)).
//  Owned by the sc-hic agent. Prefix HC_.
//  jolt   (29.5–34.5): on "giật" the hero JOLTS (contracts = flatter/lower), the person's mouth opens; on "hút" a BLUE
//          stream rushes in through the mouth down the airway, the lung gulps; tag "hít vào gấp". Through the silence
//          the stream front creeps up to the (still open) PURPLE glottis.
//  payoff (34.5–39.75, SLAM): complete on frame 1: glottis SHUT, purple burst, stream stopped at the folds, big "hức!",
//          tag "0,035 giây". "thanh môn" label on the word; a 2nd burst on the final "hức". Relaxes to breath 0 / glot 1.
//  rate   (39.75–44.5): the loop replays once (spark up -> spark down -> small jolt -> glottis snap + small "hức!") while
//          a ring of 4 arrows (yellow, yellow, coral, purple) draws itself; on "bốn" tag "4–60 lần/phút" + ticking clock.
//          Last 0.5 s: hero exactly at TS.dia (full eased back to 0 so torsoSide does not lift it).
// =====================================================================
const HC_WALL = '#d6e8ee';
const HC_PATH = [[840, 520], [740, 545], ...AIRWAY];          // same path torsoSide uses for airIn
const HC_LEN = (() => { let L = 0; for (let i = 1; i < HC_PATH.length; i++) L += dist(HC_PATH[i - 1], HC_PATH[i]); return L; })();
// fraction along HC_PATH where the stream front sits just above the vocal folds (TS.glot y 690, folds' top ≈ 682)
const HC_UG = (() => {
  let L = 0; for (let i = 1; i < HC_PATH.length; i++) { const a = HC_PATH[i - 1], b = HC_PATH[i], l = dist(a, b); if (b[1] >= 676) { return (L + l * (676 - a[1]) / (b[1] - a[1])) / HC_LEN; } L += l; }
  return 0.65;
})();

// the BLUE stream between fractions u0..u1 of the path (same look as torsoSide's airIn, but with a movable tail)
function HC_air(u0, u1, key = 'hcai') {
  if (u1 - u0 < 0.01) return;
  const P = polyPart(HC_PATH, u0, u1, 30), ph = TT * 8;
  const Q = P.map(([px, py], i) => { const j = P[Math.min(P.length - 1, i + 1)], h = P[Math.max(0, i - 1)], dx = j[0] - h[0], dy = j[1] - h[1], l = Math.hypot(dx, dy) || 1; const w = Math.sin(i * 0.9 - ph) * 7 * Math.min(1, (u1 - u0) * 6); return [px - dy / l * w, py + dx / l * w]; });
  ink(Q, { w: 12, color: COL.air, amt: 0.2, key: key + 'l' });
  const e = Q[Q.length - 1], f = Q[Math.max(0, Q.length - 4)], ux = e[0] - f[0], uy = e[1] - f[1], l = Math.hypot(ux, uy) || 1, nx = -uy / l, ny = ux / l, hl = 26;
  ink([[e[0] - ux / l * hl + nx * hl * 0.6, e[1] - uy / l * hl + ny * hl * 0.6], e, [e[0] - ux / l * hl - nx * hl * 0.6, e[1] - uy / l * hl - ny * hl * 0.6]], { w: 12, color: COL.air, amt: 0.2, key: key + 'h' });
}
// a paper tag kept inside x ≤ 920 (so it stays in frame under the 1.06 zoom); s = scale (0 hides)
function HC_tag(str, x, y, size, s, color) {
  if (s <= 0.01) return;
  const w = handW(str, size) + size * 0.9;
  tag(str, Math.max(70 + w / 2, Math.min(x, 920 - w / 2)), y, size, { s, color, rot: -0.03 });
}
// the "thanh môn" label + purple arrow pointing at the folds; k = arrow growth, a = text alpha / spring
function HC_glotLabel(t0, now) {
  const k = now ? 1 : EZ.o2(seg(TT, t0, t0 + 0.35));
  if (now) vtext('thanh môn', 235, 700, 58, { col: COL.glotD });
  else vlabel('thanh môn', 235, 700, t0, 58, { col: COL.glotD });
  simpleArrow(372, 684, 526, 690, { part: k, col: COL.glot, w: 7, key: 'hcga' });
}
// an envelope: quick rise (a) then ease down over d
const HC_env = (t, t0, a = 0.08, d = 0.7) => (t < t0 ? 0 : t < t0 + a ? EZ.o2((t - t0) / a) : 1 - EZ.io((t - t0 - a) / d));

// ---------------------------------------------------------------------
//  JOLT 29.5–34.5 — "Cơ hoành giật mạnh một cái, không khí bị hút ùa vào thật gấp..."
// ---------------------------------------------------------------------
SCENES.jolt = function () {
  const tG = VW('jolt', 'giật'), tH = VW('jolt', 'hút'), tEnd = SLAM;
  room(HC_WALL, 1300, PAL.wood);
  const jl = joltCurve(TT, tG);
  // breath: snaps to 0.45 with the jolt, keeps filling a little, then gulps to 0.8 on "hút"
  const breath = 0.45 * EZ.o2(seg(TT, tG, tG + 0.15)) + 0.1 * EZ.io(seg(TT, tG + 0.4, tH)) + 0.25 * EZ.o2(seg(TT, tH, tH + 0.6));
  // the stream: rushes in fast to the throat, then creeps up to the folds through the silence
  const front = 0.56 * EZ.o2(seg(TT, tH, tH + 0.45)) + (HC_UG - 0.56) * EZ.io(seg(TT, tH + 0.45, tEnd - 0.05));
  const mood = 'wow';
  torsoSide({ breath, full: 1, glot: 1, jolt: jl, mood, face: TT >= tG ? 'hic' : 'calm', key: 'ts' });
  if (TT >= tH) HC_air(0, front);
  // the diaphragm CONTRACTS = flattens DOWN: a small ink down-arrow beside it, from "giật"
  const da = EZ.o2(seg(TT, tG, tG + 0.3));
  if (da > 0.01) { const by = 6 * Math.sin(TT * TAU * 0.9); simpleArrow(752, 925 + by, 752, 1000 + by, { part: da, col: COL.textD, w: 8, key: 'hcda' }); }
  vlabel('giật!', 175, 1085, tG, 64, { col: COL.diaD });
  HC_tag('hít vào gấp', 780, 400, 54, pop(tH), COL.airD);
  viTag('06', 'giật!');
  viCaption(['khí bị hút ùa vào'], [0, 'ùa vào'], { col: COL.airL, at: 0.4 });
};

// ---------------------------------------------------------------------
//  PAYOFF 34.5–39.75 (SLAM) — "Ba mươi lăm phần nghìn giây sau, thanh môn đóng sập lại: hức!"
// ---------------------------------------------------------------------
SCENES.payoff = function () {
  const t0 = SLAM, tTM = VW('payoff', 'thanh'), tHuc = VW('payoff', 'hức'), tE = EE('payoff');
  room(HC_WALL, 1300, PAL.wood);
  const tOpen = Math.max(tHuc + 0.25, tE - 0.65);                 // folds reopen after the last "hức"
  const glot = EZ.io(seg(TT, tOpen, tOpen + 0.35));
  const breath = 0.8 * (1 - EZ.io(seg(TT, t0 + 2.1, tE - 0.45)));
  const hic = Math.max(TT < t0 + 0.4 ? 1 : 1 - EZ.io(seg(TT, t0 + 0.4, t0 + 1.6)), HC_env(TT, tHuc, 0.08, 0.6));
  torsoSide({ breath, full: 1, glot, jolt: 0, hic, mood: 'wow', face: TT < t0 + 2.6 ? 'hic' : 'calm', key: 'ts' });
  // the stream stopped at the folds; its tail runs into the folds as they reopen
  const tail = HC_UG * EZ.io(seg(TT, tOpen - 0.15, tOpen + 0.3));
  HC_air(tail, HC_UG);
  // big "hức!" beside the throat: settles from the slam, kicks again on the last "hức", fades before the boundary
  const kick = 0.14 * (1 - EZ.o2(seg(TT, t0, t0 + 0.35))) + 0.14 * HC_env(TT, tHuc, 0.06, 0.4);
  const hal = 1 - seg(TT, tE - 0.9, tE - 0.55);
  if (hal > 0.01) {
    ctx.save(); ctx.translate(670, 735); ctx.rotate(-0.06 + 0.025 * Math.sin(TT * TAU * 0.7)); ctx.scale(1 + kick, 1 + kick);
    vtext('hức!', 0, 0, 104, { col: COL.glot, al: hal, align: 'left' }); ctx.restore();
  }
  { const al035 = 1 - EZ.io(seg(TT, tE - 0.95, tE - 0.6));
    if (al035 > 0.01) simpleArrow(700, 812, 596, 708, { col: COL.textD, w: 6, head: 20, al: al035, key: 'hc035' });
    HC_tag('0,035 giây', 790, 850, 56, al035, COL.text); }
  HC_glotLabel(tTM, false);
  viTagNow('07', 'sập!');
  viCaption(['thanh môn đóng sập: hức!'], [0, 'hức!'], { col: COL.glotL, now: true });
};

// ---------------------------------------------------------------------
//  RATE 39.75–44.5 — "Vòng phản xạ ấy cứ lặp lại, từ bốn đến sáu mươi lần mỗi phút."
// ---------------------------------------------------------------------
const HC_RING = [178, 872, 92];
// arc k of the ring: angles (screen, y down) from s_k going counter-clockwise 75°; colours = the loop's 4 steps
const HC_ARCS = [[COL.nerveD, 40], [COL.nerveD, -50], [COL.dia, -140], [COL.glot, -230]];
function HC_ring(g, key = 'hcr') {
  const [cx, cy, r] = HC_RING, D = Math.PI / 180;
  // a faint paper disc behind the ring so it reads as one diagram
  if (g[0] > 0.01) cut(ellipsePts(cx, cy, r + 30, r + 30, 0, 36), '#eaf3f6', { key: key + 'bg', tear: 0.6, sb: 6, sy: 4, grain: 0.3 });
  HC_ARCS.forEach(([col, s], k) => {
    const gk = clamp(g[k]); if (gk <= 0.01) return;
    const a0 = s * D, a1 = (s - 75 * gk) * D, P = arcPts(cx, cy, r, a0, a1, 16);
    ink(P, { w: 13, color: col, amt: 0.2, key: key + 'a' + k });
    // arrowhead at the tip, tangent = direction of travel (decreasing angle)
    const [ex, ey] = P[P.length - 1], tx = Math.sin(a1), ty = -Math.cos(a1), nx = Math.cos(a1), ny = Math.sin(a1), hl = 24;
    ink([[ex - tx * hl + nx * hl * 0.6, ey - ty * hl + ny * hl * 0.6], [ex, ey], [ex - tx * hl - nx * hl * 0.6, ey - ty * hl - ny * hl * 0.6]], { w: 13, color: col, amt: 0.2, key: key + 'h' + k });
  });
}
SCENES.rate = function () {
  const tE = EE('rate'), t0 = ET('rate');
  const tU = t0 + 0.2, tD = tU + 0.6, tJ = tD + 0.5, tS = tJ + 0.28;   // the replay: up -> down -> jolt -> snap
  const tB = VW('rate', 'bốn');
  room(HC_WALL, 1300, PAL.wood);
  const jl = 0.75 * joltCurve(TT, tJ);
  const glot = 1 - (TT < tS ? 0 : TT < tS + 0.07 ? (TT - tS) / 0.07 : 1 - EZ.io(seg(TT, tS + 0.45, tS + 0.8)));
  const full = 1 - EZ.io(seg(TT, tB + 0.4, tE - 0.9));
  const up = TT >= tU && TT <= tD ? seg(TT, tU, tD - 0.02) : null, down = TT >= tD && TT <= tJ ? seg(TT, tD, tJ - 0.02) : null;
  torsoSide({ breath: 0.3 * EZ.o2(seg(TT, tJ, tJ + 0.15)) * (1 - EZ.io(seg(TT, tJ + 0.4, tJ + 1.6))), full, glot, jolt: jl, up, down,
    hic: 0.75 * HC_env(TT, tS, 0.06, 0.6), mood: 'calm', face: TT >= tJ && TT < tS + 0.6 ? 'hic' : 'calm', key: 'ts' });
  // a quick little gulp of air, stopped at the folds, absorbed as they reopen
  if (TT >= tJ && TT < tS + 0.85) HC_air(HC_UG * EZ.io(seg(TT, tS + 0.4, tS + 0.8)), HC_UG * EZ.o2(seg(TT, tJ, tS)), 'hcar');
  hicMark(690, 720, tS, 70);
  HC_glotLabel(t0, true);
  // the ring draws itself in step with the replay, then a light runs around it
  HC_ring([seg(TT, tU, tD), seg(TT, tD, tJ), seg(TT, tJ, tS), seg(TT, tS, tS + 0.3)]);
  if (TT > tS + 0.4) {
    const [cx, cy, r] = HC_RING, a = (40 - mod((TT - tS - 0.4) * 180, 360)) * Math.PI / 180;
    ctx.save(); ctx.shadowColor = 'rgba(255,250,220,0.9)'; ctx.shadowBlur = 14; dot(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 18, '#fffbe6'); ctx.restore();
  }
  // the ticking clock in the ring + the rate tag
  const cs = pop(tB);
  if (cs > 0.01) {
    const n = Math.floor(Math.max(0, TT - tB) / 0.5), f = Math.max(0, TT - tB) - n * 0.5, m = (n + clamp(springEase(f, 320, 16), 0, 1.2)) * 5;
    ctx.save(); ctx.translate(HC_RING[0], HC_RING[1]); ctx.scale(cs, cs); ctx.translate(-HC_RING[0], -HC_RING[1]);
    clock(HC_RING[0], HC_RING[1], 52, 10, m, 'hcck'); ctx.restore();
  }
  HC_tag('4–60 lần/phút', 240, 1150, 54, pop(tB + 0.1), COL.text);
  viTag('08', 'lặp lại');
  viCaption(['lặp lại 4–60 lần mỗi phút'], [0, '4–60'], { col: '#e6dccd', at: 0.4 });
};
