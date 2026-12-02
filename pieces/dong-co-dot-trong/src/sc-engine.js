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
// gas-pressure arrows on the crown (red = force): THICKNESS ~ pressure (the gas layer is thin near TDC, so length can't)
function EN_pressure(g, k, al = 1) {
  if (k <= 0.03 || al <= 0) return;
  for (const dx of [-70, 0, 70]) {
    const y1 = g.crown - 6, len = clamp(g.crown - (ENG.DECK - ENG.ROOF * 0.35) - 16, 26, 120);
    forceArrow(ENG.EX + dx, y1 - len, ENG.EX + dx, y1, { w: 4 + 16 * k, head: 18 + 16 * k, key: 'enpr' + dx, al: al * clamp(k * 3) });
  }
}
// the compression ratio, drawn: the charge's height at BDC (tall bracket, fixed) vs now (short bracket), "≈ 9 : 1"
function EN_ratio(g, t0, al) {
  if (al <= 0) return;
  const xb = ENG.EX - ENG.BORE / 2 - 160, yT = ENG.DECK - ENG.ROOF * 0.5;
  ink([[xb + 22, yT], [xb, yT], [xb, CROWN_BDC], [xb + 22, CROWN_BDC]], { w: 6, color: '#2f6d93', key: 'enbr1', amt: 0.5, alpha: al, frac: ev(t0, 0.5) });
  ink([[xb + 72, yT], [xb + 50, yT], [xb + 50, g.crown], [xb + 72, g.crown]], { w: 8, color: '#1f4f70', key: 'enbr2', amt: 0.5, alpha: al, frac: ev(t0 + 0.3, 0.5) });
  const tq = toScreen(xb - 10, (yT + CROWN_BDC) / 2), tp = [Math.max(tq[0], 320), tq[1]];   // keep the text inside the frame while the camera zooms
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  paint(rrectPts(tp[0] - 250, tp[1] - 62, 240, 84, 14), { fill: C.paper, fillAl: al * 0.92, line: false, key: 'enrbk', amt: 0.5 });
  handText('≈ 9 : 1', tp[0] - 238, tp[1], 64, '#1f4f70', { key: 'enr91', al: al * ev(t0 + 0.4, 0.3) });
  ctx.restore();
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
  EN_ratio(g, tN, ev(tN, 0.3) * EN_FADE('compress') + (1 - EN_FADE('compress')) * ev(tN, 0.3));
  inkTag(TITLES.compress);
};

// ---- spark: close on the chamber; the plug fires 10° before TDC (props draws the spark at PHI = 350)
SCENES.spark = function () {
  const tB = VW('spark', 'bugi');
  const g = EN_base('spark', { hi: { plug: ev(tB, 0.3) * (1 - ev(tB + 1.5, 0.4)) } });
  EN_ratio(g, VW('compress', 'chín'), 1 - EZ.io(seg(TT, ET('spark') + 1.2, ET('spark') + 1.7)));
  EN_lab('spark', 'bugi', 'R', 470, g.plugTip[0] + PLUG.ax[0] * 92, g.plugTip[1] + PLUG.ax[1] * 92, tB);
  EN_lab('spark', '10° trước điểm chết trên', 60, 1330, null, null, VW('spark', 'trước'), { size: 50 });
  inkTag(TITLES.spark);
};

// ---- power (SLAM): complete on the first frame — flame filling the chamber, big pressure arrows on the crown;
// the arrows shrink as the hot gas expands and cools; "~2500 °C" on the hot gas
SCENES.power = function () {
  const g = EN_base('power'), k = pressureK(PHI(TT));
  EN_pressure(g, k, EN_FADE('power'));
  // the temperature belongs to the burning gas: on from the slam, gone as the gas cools
  const hotA = clamp(1 - (g.gas.cool ?? 0) * 1.6) * (g.gas.kind === 'burn' || g.gas.kind === 'hot' ? 1 : 0);
  EN_lab('power', '~2500 °C', 'R', null, ENG.EX + 60, Math.min(g.crown - 26, ENG.DECK + 20), SLAM + 0.15, { color: '#b5481e', al: hotA });
  // the slam frame is complete: the tag is already there (no pop)
  const tg = () => inkCard(TITLES.power, 70 + (handW(TITLES.power, 80) + 72) / 2, 330, 80, { rot: -0.04, s: 1 }); if (DEFER) DEFER.push(tg); else tg();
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
  const tP = VW('crank', 'cú'), tV = VW('crank', 'vòng'), tF = VW('crank', 'bánh'), k = pressureK(PHI(TT));
  const g = EN_base('crank', { fly: ev(tF, 0.6), hi: { rod: clamp(k * 2) * EN_FADE('crank') } });
  EN_pressure(g, k, EN_FADE('crank'));
  // the gas pushes the piston; the rod carries the push to the crank pin (red, along the rod), and at the pin it
  // has a sideways part that TURNS the crank (small red arrow, perpendicular to the crank arm, clockwise)
  const p = mod(PHI(TT), 720);
  if (k > 0.05 && p > 362) {
    const [ax, ay] = g.pin, [bx, by] = g.cpin, L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L, al = clamp(k * 3) * EN_FADE('crank');
    forceArrow(bx - ux * 170, by - uy * 170, bx - ux * 30, by - uy * 30, { w: 6 + 10 * k, key: 'encp', al });
    const th = g.th, tx = Math.cos(th), ty = Math.sin(th);          // tangent of a clockwise turn at the pin
    const tq = Math.sin(th) * (1 + Math.cos(th) * ENG.R / ENG.L);    // turning share ~ sin(th) (+ rod angle)
    if (tq > 0.05) forceArrow(bx, by, bx + tx * 120 * tq, by + ty * 120 * tq, { w: 5 + 6 * k, key: 'encq', al: al * clamp(tq * 2) });
  }
  // a curved ink arrow around the crank: the rotation (clockwise)
  const a = ev(tV, 0.3) * EN_FADE('crank');
  if (a > 0) {
    const r = ENG.R * 1.62, A0 = -2.2, A1 = A0 + 1.5 * ev(tV, 0.6), P = arcPts(ENG.EX, ENG.CY, r, A0, A1, 20);
    ink(P, { w: 9, color: C.ink, key: 'enrot', amt: 0.6, alpha: a });
    const e = P[P.length - 1], ang = A1 + Math.PI / 2;
    ink([[e[0] - Math.cos(ang - 0.5) * 30, e[1] - Math.sin(ang - 0.5) * 30], e, [e[0] - Math.cos(ang + 0.5) * 30, e[1] - Math.sin(ang + 0.5) * 30]], { w: 9, color: C.ink, key: 'enroth', amt: 0.6, alpha: a });
  }
  EN_lab('crank', 'thanh truyền', 60, null, (g.pin[0] + g.cpin[0]) / 2 - 18, (g.pin[1] + g.cpin[1]) / 2, tP);
  EN_lab('crank', 'bánh đà', 'R', null, ENG.EX + ENG.R * 1.38, ENG.CY + ENG.R * 1.38, tF);
  inkTag(TITLES.crank);
};

// ---- cam: the chain drive appears; the cam sprocket is twice the crank's, so its red mark turns once per two
// crank turns (props draws both marks); turn counters make the 2 : 1 readable
// the cam drive, seen from the SIDE (where the chain really runs, in a tunnel beside the cylinder): a 2 : 1 inset
// (cam sprocket twice the crank sprocket) with the real marks + turn counters started at TDC
let _camT0 = null;
function CAM_t0() { if (_camT0 != null) return _camT0; const t1 = VW('cam', 'nửa'); let t = t1; const base = Math.floor(PHI(t1) / 720); while (Math.floor(PHI(t) / 720) === base && t < EE('cam')) t += 1 / 240; return (_camT0 = t); }
function EN_camInset(phi, al) {
  if (al <= 0) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const x0 = 640, y0 = 520, w = 300, h = 760, cx = x0 + w / 2, cy1 = y0 + 150, cy2 = y0 + 540, r1 = 92, r2 = 46;
  paint(rrectPts(x0, y0, w, h, 20), { fill: C.paper, fillAl: al, lineAl: al, w: 3, key: 'ciBox', amt: 0.6 });
  ctx.globalAlpha = al;
  handText('nhìn bên hông', x0 + 22, y0 + 46, 36, C.ink, { key: 'ciT', al });
  const th = phi * DEG, rho = th / 2;
  // chain: two straight runs + the wraps; links travel with the crank
  for (const s of [-1, 1]) CH_dash([[cx + s * r1, cy1], [cx + s * r2, cy2]], 'ciCh' + s, al);
  ink(ellipsePts(cx, cy1, r1, r1, 0, 48), { closed: true, w: 6, key: 'ciS1', amt: 0.4, alpha: al });
  ink(ellipsePts(cx, cy2, r2, r2, 0, 30), { closed: true, w: 6, key: 'ciS2', amt: 0.4, alpha: al });
  for (let i = 0; i < 16; i++) { const a = rho + i * TAU / 16; ink([[cx + Math.cos(a) * (r1 - 2), cy1 + Math.sin(a) * (r1 - 2)], [cx + Math.cos(a) * (r1 + 9), cy1 + Math.sin(a) * (r1 + 9)]], { w: 5, key: 'ciT1' + i, amt: 0.2, alpha: al }); }
  for (let i = 0; i < 8; i++) { const a = th + i * TAU / 8; ink([[cx + Math.cos(a) * (r2 - 2), cy2 + Math.sin(a) * (r2 - 2)], [cx + Math.cos(a) * (r2 + 9), cy2 + Math.sin(a) * (r2 + 9)]], { w: 5, key: 'ciT2' + i, amt: 0.2, alpha: al }); }
  ink([[cx, cy1], [cx + Math.sin(rho) * (r1 - 10), cy1 - Math.cos(rho) * (r1 - 10)]], { w: 8, color: C.red, key: 'ciM1', amt: 0.2, alpha: al });
  ink([[cx, cy2], [cx + Math.sin(th) * (r2 - 6), cy2 - Math.cos(th) * (r2 - 6)]], { w: 8, color: C.red, key: 'ciM2', amt: 0.2, alpha: al });
  handText('cam', cx - 32, cy1 + 10, 40, C.ink, { key: 'ciL1', al });
  handText('khuỷu', cx + r2 + 16, cy2 + 12, 36, C.ink, { key: 'ciL2', al });
  const t0 = CAM_t0(), ca = ev(t0, 0.3);
  if (ca > 0) {
    const dk = (PHI(TT) - PHI(t0)) / 360, f = (v) => v.toFixed(2).replace('.', ',');
    ctx.globalAlpha = al * ca;
    handText(`khuỷu ${f(dk)} vòng`, x0 + 22, y0 + h - 92, 40, C.ink, { key: 'ciC1', al: al * ca });
    handText(`cam ${f(dk / 2)} vòng`, x0 + 22, y0 + h - 40, 40, C.red, { key: 'ciC2', al: al * ca });
  }
  ctx.restore();
}
SCENES.cam = function () {
  const tC = VW('cam', 'trục'), tX = VW('cam', 'xu'), inA = ev(ET('cam') + 0.5, 0.5) * EN_FADE('cam');
  const g = EN_base('cam', { hi: { cam: ev(tC, 0.3) * (1 - ev(tC + 1.8, 0.4)) } });
  EN_camInset(PHI(TT), inA);
  EN_lab('cam', 'trục cam', 60, 470, ENG.CAM[0] - 30, ENG.CAM[1], tC);
  EN_lab('cam', 'cò mổ', 60, 600, ROCK.I.piv[0] - 10, ROCK.I.piv[1], tX, { size: 56 });
  inkTag(TITLES.cam);
};
