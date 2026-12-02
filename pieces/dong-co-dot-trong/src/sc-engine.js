// =====================================================================
//  SCENES — parts, intake, compress, spark, power, exhaust, crank, cam: ONE engine section on ONE stage.
//  The machine itself (props.engine) is driven only by PHI(TT): piston, rod, crank, cam, rockers, valves, gas and flame
//  are always physically consistent. This file only adds what the narration names: labels (written on the word that
//  names them, faded out before the next beat so nothing pops at a boundary), direction arrows (ink) for the piston,
//  RED arrows for forces (gas pressure on the crown, the push on the crank pin), and soft highlights.
// =====================================================================

const EN_FADE = (id) => 1 - EZ.io(seg(TT, EE(id) - 0.45, EE(id) - 0.05));   // every overlay fades out before its era ends
// a label in SCREEN space (readable and inside the safe area at any zoom), with a leader to a WORLD point (px, py).
// sx: a screen x, or 'R' = right-aligned to x 930; sy: a screen y, or null = level with the target (kept in y 470..1330)
function EN_lab(id, str, sx, sy, px, py, t0, o = {}) {
  const a = ev(t0, 0.15) * EN_FADE(id) * (o.al ?? 1); if (a <= 0) return;
  const size = o.size ?? 60, tp = px != null ? toScreen(px, py) : null;
  const x = sx === 'R' ? 930 - handW(str, size) : sx, y = sy ?? clamp(tp[1] + size * 0.3, 470, 1330);
  const lx = sx === 'R' ? -12 : handW(str, size) + 12;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  // a paper backing so the words stay readable over fins / hatching
  paint(rrectPts(x - 12, y - size * 0.95, handW(str, size) * clamp(ev(t0, 0.45) * 1.2) + 24, size * 1.25, 12), { fill: C.paper, fillAl: a * 0.92, line: false, key: 'enbk' + id + str, amt: 0.5 });
  label(str, x, y, tp ? tp[0] : null, tp ? tp[1] : null, { size, frac: ev(t0, 0.45), al: a, key: 'en' + id + str, color: o.color, lx, ly: -size * 0.3 });
  ctx.restore();
}
// an ink direction arrow (NOT a force) beside the cylinder, showing which way the piston travels
function EN_dir(id, up, t0) {
  const a = ev(t0, 0.3) * EN_FADE(id); if (a <= 0) return;
  const x = ENG.EX + ENG.BORE / 2 + 140, y0 = 700, y1 = 860, [s, e] = up ? [y1, y0] : [y0, y1];
  ctx.save(); ctx.globalAlpha = a;
  ink([[x, s], [x, lerp(s, e, ev(t0, 0.4))]], { w: 9, color: C.ink, key: 'endir' + id, amt: 0.6, alpha: a });
  const ty = lerp(s, e, ev(t0, 0.4)), d = up ? -1 : 1;
  ink([[x - 22, ty - d * 26], [x, ty], [x + 22, ty - d * 26]], { w: 9, color: C.ink, key: 'endirh' + id, amt: 0.6, alpha: a });
  ctx.restore();
}
// gas-pressure arrows on the crown (red = force), size ~ pressure
function EN_pressure(g, k) {
  if (k <= 0.02) return;
  for (const dx of [-70, 0, 70]) {
    // inside the gas only: from just under the roof down onto the crown
    const y1 = g.crown - 8, len = clamp(Math.min(50 + 90 * k, g.crown - (ENG.DECK - ENG.ROOF * 0.4) - 22), 26, 140);
    forceArrow(ENG.EX + dx, y1 - len, ENG.EX + dx, y1, { w: 6 + 10 * k, head: 22 + 14 * k, key: 'enpr' + dx, al: clamp(k * 1.6) });
  }
}
const EN_base = (id, o = {}) => { paperSheet('eng' + id, { ruled: false }); return engine(PHI(TT), { key: 'eng', ...o }); };

// ---- parts: the machine, slowly turning (gas not coloured yet); name the three parts the line names
SCENES.parts = function () {
  const tX = VW('parts', 'xi'), tP = VW('parts', 'pít-tông'), tK = VW('parts', 'trục');
  const hi = { cyl: ev(tX, 0.3) * (1 - ev(tX + 1.4, 0.4)), piston: ev(tP, 0.3) * (1 - ev(tP + 1.6, 0.4)), crank: ev(tK, 0.3) * (1 - ev(tK + 1.6, 0.4)) };
  const g = EN_base('parts', { gas: 0, hi });
  EN_lab('parts', 'xi lanh', 60, null, g.x0 - 40, 660, tX);
  EN_lab('parts', 'pít-tông', 'R', null, g.x1 - 30, g.crown + 90, tP);
  EN_lab('parts', 'trục khuỷu', 'R', null, ENG.EX + 120, ENG.CY + 60, tK);
  EN_lab('parts', 'thanh truyền', 60, null, g.pin[0] - 14, (g.pin[1] + g.cpin[1]) / 2, tP + 0.9, { size: 52 });
  inkTag(TITLES.parts);
};

// ---- intake: piston down, intake valve open, fresh mixture flows in (blue)
SCENES.intake = function () {
  const tV = VW('intake', 'xu'), tD = VW('intake', 'đi'), tH = VW('intake', 'hỗn');
  const g = EN_base('intake', { gas: ev(ET('intake'), 0.6), hi: { valveI: ev(tV, 0.3) * (1 - ev(tV + 1.8, 0.4)) } });
  EN_dir('intake', false, tD);
  EN_lab('intake', 'xu páp nạp', 60, 500, g.valveI[0] - 20, g.valveI[1] - 60, tV);
  EN_lab('intake', 'xăng + không khí', 60, 680, g.portI[2][0] + 20, g.portI[2][1] + 20, tH, { color: '#2f6d93', size: 56 });
  inkTag(TITLES.intake);
};

// ---- compression: both valves shut, piston up, the charge squeezed ~9x (blue darkens by itself with density)
SCENES.compress = function () {
  const tC = VW('compress', 'đóng'), tU = VW('compress', 'đi'), tN = VW('compress', 'chín');
  const both = ev(tC, 0.3) * (1 - ev(tC + 1.6, 0.4));
  const g = EN_base('compress', { hi: { valveI: both, valveE: both } });
  EN_dir('compress', true, tU);
  EN_lab('compress', 'đóng kín', 'R', 500, g.valveE[0] + 20, g.valveE[1] - 60, tC);
  // "nhỏ lại ~9 lần": a bracket from the BDC crown height to the current crown, then "÷ 9"
  const a = ev(tN, 0.3) * EN_FADE('compress');
  if (a > 0) {
    const xb = ENG.EX - ENG.BORE / 2 - 150, yT = ENG.DECK - ENG.ROOF, yB = CROWN_BDC;
    ctx.save(); ctx.globalAlpha = a;
    ink([[xb + 20, yT], [xb, yT], [xb, yB], [xb + 20, yB]], { w: 4, color: 'rgba(47,109,147,0.9)', key: 'enbr1', amt: 0.6, alpha: a, frac: ev(tN, 0.5) });
    ink([[xb + 60, yT], [xb + 40, yT], [xb + 40, g.crown], [xb + 60, g.crown]], { w: 6, color: '#2f6d93', key: 'enbr2', amt: 0.6, alpha: a, frac: ev(tN + 0.3, 0.5) });
    ctx.restore();
    EN_lab('compress', '÷ 9', 60, 1250, null, null, tN + 0.4, { size: 72, color: '#2f6d93' });
  }
  inkTag(TITLES.compress);
};

// ---- spark: close on the chamber; the plug fires 10° before TDC (props draws the spark at PHI = 350)
SCENES.spark = function () {
  const tB = VW('spark', 'bugi');
  const g = EN_base('spark', { hi: { plug: ev(tB, 0.3) * (1 - ev(tB + 1.5, 0.4)) } });
  EN_lab('spark', 'bugi', 'R', 470, g.plugTip[0] + 0.56 * 150, g.plugTip[1] - 0.83 * 150, tB);
  EN_lab('spark', '10° trước điểm chết trên', 60, 1330, null, null, VW('spark', 'trước'), { size: 50 });
  inkTag(TITLES.spark);
};

// ---- power (SLAM): complete on the first frame — flame filling the chamber, big pressure arrows on the crown;
// the arrows shrink as the hot gas expands and cools; "~2500 °C" on the hot gas
SCENES.power = function () {
  const g = EN_base('power');
  const p = mod(PHI(TT), 720), k = p < 360 ? 1 : clamp(1 - (p - 375) / 170);
  EN_pressure(g, k * EN_FADE('power'));
  const tH = VW('power', 'khí');
  EN_lab('power', '~2500 °C', 'R', null, ENG.EX + 70, Math.min(g.crown - 30, ENG.DECK + 40), tH, { color: '#b5481e' });
  inkTag(TITLES.power);
};

// ---- exhaust: the exhaust valve opens, piston up, burnt gas pushed out of the port (grey)
SCENES.exhaust = function () {
  const tV = VW('exhaust', 'xu'), tU = VW('exhaust', 'đi'), tO = VW('exhaust', 'ống');
  const g = EN_base('exhaust', { hi: { valveE: ev(tV, 0.3) * (1 - ev(tV + 1.8, 0.4)) } });
  EN_dir('exhaust', true, tU);
  EN_lab('exhaust', 'xu páp xả', 'R', 500, g.valveE[0] + 20, g.valveE[1] - 60, tV);
  EN_lab('exhaust', 'khí thải', 'R', 640, g.portE[2][0] - 10, g.portE[2][1] + 30, tO, { color: '#6d645c' });
  inkTag(TITLES.exhaust);
};

// ---- crank: the rod turns the push into rotation; at every power stroke a red push on the crank pin; the flywheel
SCENES.crank = function () {
  const tV = VW('crank', 'vòng'), tF = VW('crank', 'bánh');
  const g = EN_base('crank', { fly: ev(tF, 0.6), hi: { rod: ev(ET('crank') + 0.3, 0.3) * (1 - ev(tV, 0.4)) } });
  const p = mod(PHI(TT), 720);
  // the push along the rod on the crank pin, only while the gas is pushing (power stroke)
  if (p > 375 && p < 500) {
    const k = Math.sin(Math.PI * (p - 375) / 125) * EN_FADE('crank'), [ax, ay] = g.pin, [bx, by] = g.cpin, L = Math.hypot(bx - ax, by - ay);
    forceArrow(bx - (bx - ax) / L * 120, by - (by - ay) / L * 120, bx, by, { w: 8 + 6 * k, key: 'encp', al: clamp(k * 2) });
  }
  // a curved ink arrow around the crank: the rotation (clockwise)
  const a = ev(tV, 0.3) * EN_FADE('crank');
  if (a > 0) {
    const r = ENG.R * 1.62, A0 = -2.2, A1 = A0 + 1.5 * ev(tV, 0.6), P = arcPts(ENG.EX, ENG.CY, r, A0, A1, 20);
    ink(P, { w: 9, color: C.ink, key: 'enrot', amt: 0.6, alpha: a });
    const e = P[P.length - 1], ang = A1 + Math.PI / 2;
    ink([[e[0] - Math.cos(ang - 0.5) * 30, e[1] - Math.sin(ang - 0.5) * 30], e, [e[0] - Math.cos(ang + 0.5) * 30, e[1] - Math.sin(ang + 0.5) * 30]], { w: 9, color: C.ink, key: 'enroth', amt: 0.6, alpha: a });
  }
  EN_lab('crank', 'thanh truyền', 60, null, g.pin[0] - 10, (g.pin[1] * 0.4 + g.cpin[1] * 0.6), ET('crank') + 0.3);
  EN_lab('crank', 'bánh đà', 'R', null, ENG.EX + ENG.R * 1.38, ENG.CY + ENG.R * 1.38, tF);
  inkTag(TITLES.crank);
};

// ---- cam: the chain drive appears; the cam sprocket is twice the crank's, so its red mark turns once per two
// crank turns (props draws both marks); turn counters make the 2 : 1 readable
SCENES.cam = function () {
  const tC = VW('cam', 'trục'), tX = VW('cam', 'xu'), chain = ev(ET('cam') + 0.2, 0.6) * EN_FADE('cam');
  const g = EN_base('cam', { chain, hi: { cam: ev(tC, 0.3) * (1 - ev(tC + 1.8, 0.4)) } });
  EN_lab('cam', 'trục cam', 'R', 520, ENG.CAM[0] + 40, ENG.CAM[1], tC);
  EN_lab('cam', 'xích cam', 60, null, ENG.EX - 50, 760, ET('cam') + 0.5, { size: 52 });
  EN_lab('cam', 'cò mổ', 60, 520, ROCK.I.piv[0] - 10, ROCK.I.piv[1], tX, { size: 56 });
  // turn counters (since the start of this beat): crank turns vs cam turns
  const a = ev(VW('cam', 'nửa'), 0.3) * EN_FADE('cam');
  if (a > 0) {
    const t0 = VW('cam', 'nửa'), dk = Math.round((PHI(TT) - PHI(t0)) / 36) / 10, dc = dk / 2, f = (v, n) => v.toFixed(n).replace('.', ',');
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);           // screen space: readable at any zoom
    paint(rrectPts(70, 1290, 560, 150, 18), { fill: C.paper, fillAl: a, lineAl: a, key: 'encard', w: 3, amt: 0.6 });
    label(`trục khuỷu: ${f(dk, 1)} vòng`, 95, 1352, null, null, { size: 50, al: a, key: 'encnt1' });
    label(`trục cam: ${f(dc, 2)} vòng`, 95, 1418, null, null, { size: 50, al: a, key: 'encnt2', color: C.red });
    ctx.restore();
  }
  inkTag(TITLES.cam);
};
