// =====================================================================
//  sc-charge.js — beats 2, 3, 4: inside, charge, park (one animation agent owns this file)
//  ONE continuous picture across 4.25 → 21.25 s: the same cell, the same camera, no bridges. Everything below is a
//  pure function of TT (CG_scene draws the whole stretch; the three SCENES only differ by their tag).
//  inside : the cell with 8 ions in SLOT_CAT; labels write on ("hai cực"); on "màng nhựa xốp" the separator glows and
//           a loupe over the electrolyte shows the porous membrane slice next to a (thicker) hair: "mỏng hơn sợi tóc".
//  charge : the charger pops onto the top wire; ions leave SLOT_CAT one by one (hero 0 first), roll RIGHT along their
//           gap line, squeeze through the separator, settle in SLOT_AN[i]. Electrons (blue) run the top wire
//           u 0 → 1 (left → right) through the charger into the copper foil.
//  park   : the last three ions slide into their graphite gaps like cars (slow in, settle); "than chì" label;
//           floor numbers + a "P" sign at the anode's left edge on "bãi nhiều tầng".
//  END (21.25): all 8 ions at SLOT_AN[i] + (0, 3 sin(2 TT + i)), charger on the wire, no electrons, labels on.
// =====================================================================

// ---- ion timetable: departure time + trip duration (ion i ↔ slot i). Hero (0) first.
const CG_DEP = () => {
  const t0 = VW('charge', 'ion');
  return [
    [t0 + 0.04, 1.4], [t0 + 0.97, 1.3], [t0 + 2.17, 1.3], [t0 + 2.97, 1.3], [t0 + 3.82, 1.3],
    [ET('park') + 0.35, 1.5], [ET('park') + 1.25, 1.5], [ET('park') + 2.15, 1.5],
  ];
};
// ---- electron timetable (spawn times; each runs the wire in CG_ETRIP s). ≤ 4 on the wire at once.
const CG_ETRIP = 2.4;
const CG_ESP = () => { const t0 = VW('charge', 'ion'); return [t0 + 0.17, t0 + 1.32, t0 + 2.62, t0 + 3.42, t0 + 4.22, t0 + 5.02, t0 + 6.02, t0 + 7.02]; };
const CG_sine = (u) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(u));
const CG_SEPC = (CELL.sepX[0] + CELL.sepX[1]) / 2;
const CG_jig = (i) => 3 * Math.sin(TT * 2 + i);

// state of ion i at TT: { x, y, r, moving }
function CG_ionState(i) {
  const [td, dur] = CG_DEP()[i], A = SLOT_CAT[i], Bp = SLOT_AN[i];
  const u = (TT - td) / dur;
  if (u <= 0) return { x: A[0], y: A[1] + CG_jig(i), r: 26, moving: false, u: 0 };
  if (u >= 1) {
    const s = TT - (td + dur), set = 5 * Math.exp(-s * 4.5) * Math.sin(s * 13) * (1 - seg(s, 0, 1));   // parking settle
    return { x: Bp[0] + set, y: Bp[1] + CG_jig(i), r: 26, moving: false, u: 1 };
  }
  const x = lerp(A[0], Bp[0], CG_sine(u));
  const d = Math.abs(x - CG_SEPC), sq = d < 60 ? 0.5 + 0.5 * Math.cos(Math.PI * d / 60) : 0;   // squeeze through the pores
  return { x, y: A[1] + CG_jig(i), r: 26 - 4 * sq, moving: true, u };
}
function CG_ions() {
  const S = [0, 1, 2, 3, 4, 5, 6, 7].map(CG_ionState);
  // passing in the same gap: the mover slips just over the resting ion, which ducks a little
  for (let i = 0; i < 8; i++) {
    if (!S[i].moving) continue;
    for (let k = 0; k < 8; k++) {
      if (k === i || S[k].moving || SLOT_CAT[k][1] !== SLOT_CAT[i][1]) continue;
      const d = Math.abs(S[i].x - S[k].x);
      if (d < 74) { const b = 0.5 + 0.5 * Math.cos(Math.PI * d / 74); S[i].y -= 30 * b; S[k].y += 18 * b; S[i].r = Math.min(S[i].r, 26 - 4 * b); }
    }
  }
  S.filter((s) => !s.moving).forEach((s) => ion(s.x, s.y, { key: 'cgi' + S.indexOf(s), face: S.indexOf(s) === 0, r: s.r }));
  S.filter((s) => s.moving).forEach((s) => ion(s.x, s.y, { key: 'cgi' + S.indexOf(s), face: S.indexOf(s) === 0, r: s.r }));
  return S;
}
function CG_electrons() {
  let lead = null;
  CG_ESP().forEach((ts, k) => {
    const u = (TT - ts) / CG_ETRIP; if (u <= 0 || u >= 1) return;
    const al = seg(u, 0, 0.05) * (1 - seg(u, 0.95, 1)), p = wirePoint(u);
    electron(p[0], p[1], { key: 'cge' + k, al });
    if (u > 0.55 && u < 0.85 && (!lead || u < lead.u)) lead = { u, p };
  });
  return lead;
}

// ---- the loupe: separator slice (porous) beside a hair strand, over the electrolyte
const CG_LP = [537, 900, 190];
function CG_loupe(s, fHair, fText) {
  if (s <= 0.01) return;
  const [cx, cy, R] = CG_LP;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s); ctx.translate(-cx, -cy);
  paint(ellipsePts(cx + 10, cy + 14, R, R, 0, 64), { fill: 'rgba(58,36,23,0.25)', line: false, key: 'cglpsh', tex: [{ k: 'hatch', a: 0.8, gap: 4, al: 0.5 }] });
  paint(ellipsePts(cx, cy, R, R, 0, 64), { fill: '#f7f1e2', key: 'cglp', w: 4 });
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R - 3, 0, TAU); ctx.clip();
  // membrane slice: a thin violet band full of pores
  const mx0 = 420, mx1 = 466;
  paint(box(mx0, cy - 70, mx1 - mx0, 230), { fill: COL.sep, key: 'cglpm', w: 3, tex: [{ k: 'hatch', a: 1.57, gap: 8, al: 0.3 }] });
  [[452, -50], [436, -14], [455, 22], [433, 58], [450, 96], [440, 128]].forEach(([px, py], k) =>
    paint(ellipsePts(px, cy + py, 8, 10, 0, 12), { fill: '#f7f1e2', key: 'cglpo' + k, w: 2 }));
  handText('màng', 404, cy - 92, 50, C.ink, { key: 'cglpl1' });
  // the hair: a much thicker strand (≈3×) drawn on beside it
  if (fHair > 0.01) {
    const hx = 600, top = cy - 70, bot = cy + 150, yb = lerp(top, bot, fHair), P = [], Q = [];
    for (let y = top; y <= yb + 0.1; y += 10) { const wv = 8 * Math.sin((y - top) / 60); P.push([hx - 64 + wv, y]); Q.unshift([hx + 64 + wv, y]); }
    if (P.length > 1) paint([...P, ...Q], { fill: '#6b4a34', key: 'cglph', w: 3, tex: [{ k: 'hatch', a: 0.8, gap: 6, al: 0.35, c: '#2a1a10' }] });
    handText('tóc', 570, cy - 92, 50, C.ink, { key: 'cglpl2', frac: clamp(fHair * 2) });
  }
  ctx.restore();
  ink(ellipsePts(cx, cy, R, R, 0, 64), { closed: true, w: 6, key: 'cglprim', double: true });
  ctx.restore();
  if (fText > 0.01) {
    const str = 'mỏng hơn sợi tóc', sz = 52, w = handW(str, sz) + 36, x = cx - w / 2, y = cy + R + 40;
    ctx.save(); ctx.globalAlpha = clamp(s);
    paint(rrectPts(x, y - 4, w, 74, 12), { fill: '#f7f1e2', key: 'cgcap', w: 3 });
    handText(str, x + 18, y + 52, sz, C.ink, { key: 'cgcapt', frac: fText });
    ctx.restore();
  }
}

// ---- park: floor numbers + "P" sign at the anode's left edge
function CG_parkSign(f) {
  if (f <= 0.01) return;
  ctx.save(); ctx.globalAlpha = clamp(f * 1.5);
  const sx = 600, sy = 1118;
  paint(rrectPts(sx, sy, 72, 72, 10), { fill: '#f7f1e2', key: 'cgP', w: 4 });
  handText('P', sx + 20, sy + 56, 56, C.ink, { key: 'cgPt' });
  CELL.GAPS.forEach((gy, k) => handText(String(4 - k), 664, gy + 18, 50, C.ink, { key: 'cgfl' + k, frac: clamp(f * 4 - k * 0.6) }));
  ctx.restore();
}

function CG_scene() {
  const tHai = VW('inside', 'hai'), tMang = VW('inside', 'màng'), tMong = VW('inside', 'mỏng');
  const tSac = VW('charge', 'sạc'), tIon = VW('charge', 'ion'), tLen = VW('charge', 'len'), tNgan = VW('charge', 'ngăn');
  const tEl = VW('charge', 'electron'), tThan = VW('park', 'than'), tBai = VW('park', 'bãi');
  const loupeOut = tIon - 0.35;                  // gone just before the hero leaves
  const glow = Math.max(ev(tMang - 0.05, 0.4) * (1 - ev(loupeOut, 0.4)), 0.6 * ev(tLen, 0.4) * (1 - ev(tNgan + 1.0, 0.6)));
  cell({ labels: seg(TT, tHai - 0.05, tHai + 1.65), sepGlow: glow * (0.8 + 0.2 * Math.sin(TT * 5)), key: 'cgc' });
  // the charger pops on at "sạc"
  const cs = popS(tSac - 0.1);
  if (cs > 0.01) wireDevice({ kind: 'charger', s: cs, key: 'cgch' });
  // the loupe (membrane vs hair)
  const ls = (TT < loupeOut ? EZ.back(seg(TT, tMang, tMang + 0.35)) : 1 - EZ.io(seg(TT, loupeOut, loupeOut + 0.3)));
  CG_loupe(ls, seg(TT, tMong - 0.1, tMong + 0.6), seg(TT, tMong, tMong + 0.7));
  const S = CG_ions();
  const lead = CG_electrons();
  // ---- labels + arrows (charge)
  const hero = S[0];
  const ionLb = ev(tIon, 0.3) * (1 - ev(tIon + 2.1, 0.3));
  if (ionLb > 0.01) label('ion liti', 384, 1000, SLOT_CAT[7][0] + 30, SLOT_CAT[7][1] - 14, { size: 50, frac: ev(tIon, 0.4), al: clamp(ionLb * 1.2), key: 'cglion', lx: 40, ly: 14 });
  const ar = ev(tLen, 0.5) * (1 - ev(tLen + 1.8, 0.3));
  if (ar > 0.01) goArrow(400, 902, 680, 902, { frac: ev(tLen, 0.5), al: ar, key: 'cgai' });
  const elLb = ev(tEl, 0.3) * (1 - ev(tEl + 2.5, 0.3));
  if (elLb > 0.01) {
    label('electron', 640, 428, null, null, { size: 52, frac: ev(tEl, 0.45), al: clamp(elLb * 1.2), key: 'cglel' });
    goArrow(170, 500, 390, 500, { frac: ev(tEl, 0.5), al: elLb, key: 'cgae1' });
    goArrow(660, 500, 880, 500, { frac: ev(tEl + 0.3, 0.5), al: elLb, key: 'cgae2' });
  }
  // ---- park
  if (TT > tThan - 0.1) handText('than chì', 730, 512, 52, C.ink, { key: 'cgthan', frac: ev(tThan, 0.5) });
  CG_parkSign(seg(TT, tBai - 0.1, tBai + 0.6));
  return { lead };
}

SCENES.inside = function () { paperSheet('cgpaper', { ruled: false }); CG_scene(); inkTag('bên trong pin'); };
SCENES.charge = function () { paperSheet('cgpaper', { ruled: false }); CG_scene(); inkTag('đang sạc'); };
SCENES.park = function () { paperSheet('cgpaper', { ruled: false }); CG_scene(); inkTag('bãi đỗ than chì'); };
