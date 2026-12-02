// =====================================================================
//  SC-FACTORY — fill, nozzle, slices, seal: ONE continuous filling machine (no bridges between these four eras).
//  Everything is drawn by fc_factory() from the absolute time TT, so the picture at the end of one era is exactly the
//  picture at the start of the next; each SCENE only adds its own era tag.
//  The tube stands upside down at TUBE_V (open end up y≈450, cap down y≈1155–1235) with TUBE(TT) state.
//  Machine: an iso base slab (conveyor lines) + a round puck gripping the cap; a sectioned nozzle hangs from above.
// =====================================================================

const fc_TIPMAX = 1100;          // the nozzle's deepest tip (just above the shoulder: it cannot enter the neck)
const fc_TIPUP = 380;            // retracted tip (above the open end)
const fc_PIPE = 760;             // pipe length (tip → pump block)
const fc_HW = 42;                // nozzle half-width (inside the body's 120)

// the paste's free surface on screen (centre of the bulge) for a given fill (heroTube: xf = lerp(neck end, x0, fill))
function fc_surfY(fill) {
  const nx1 = TUBE_V.L / 2 + TBG.SH + TBG.NK;
  return TUBE_V.cy + lerp(nx1, -TUBE_V.L / 2, clamp(fill)) - 14;
}
// the nozzle tip over time: retracted → descends on "vòi bơm" → eases a little up on "rút" → rides the paste surface
// (never below it) → leaves upward once the tube is full
function fc_tip(t) {
  const tDown = VW('nozzle', 'vòi') + 0.05, tRut = VW('nozzle', 'rút');
  const tFull = ET('seal') + 0.6;
  const down = spring(t, tDown, { k: 38, damp: 0.78 });
  let y = lerp(fc_TIPUP, fc_TIPMAX, down);
  if (t < ET('fill') + 0.4) y = fc_TIPUP - 700;                                  // not there yet
  else if (t < tDown) y = lerp(fc_TIPUP - 700, fc_TIPUP, spring(t, ET('fill') + 0.6, { k: 60, damp: 0.75 })) + 14 * Math.sin((t - 7.6) * 2.6) * seg(t, 7.6, 8.3) * (1 - seg(t, tDown - 0.7, tDown));
  const pre = 46 * EZ.io(seg(t, tRut, tRut + 1.3));
  const fill = TUBE(t).fill;
  if (t >= tDown) y = Math.min(y, fc_TIPMAX - pre, fc_surfY(fill) - 8);
  if (t > tFull - 0.05) y -= 1500 * EZ.i2(seg(t, tFull - 0.05, tFull + 1.2));    // out of frame, upward
  return y;
}

// ---- machine parts -------------------------------------------------------------------------------------------
const fc_ISO = { ox: 540, oy: 1246, u: 0.75 };
function fc_base(lift, shift, al) {
  if (al <= 0.01) return;
  const keep = ISO; ctx.save(); ctx.globalAlpha = al;
  setIso({ ...fc_ISO, oy: fc_ISO.oy + lift });
  isoBox(-105, -105, -26, 210, 210, 26, { r: 22 });
  const fp = faceOf([-105, -105, 0], [1, 0, 0], [0, 1, 0]);
  for (let k = 0; k < 4; k++) { const v = mod(28 + k * 52 + shift, 208); if (v > 10 && v < 200) faceLine(fp, [[14, v], [196, v]], PAL.inner); }
  ctx.restore(); ISO = keep;
}
// the puck: back part (full cylinder) and the front lip drawn after the tube, so the cap sits INSIDE it
function fc_puckPts(lift) {
  const keep = ISO; setIso({ ...fc_ISO, oy: fc_ISO.oy + lift });
  const top = isoP([0, 0, 56]), bot = isoP([0, 0, 0]); ISO = keep;
  return { cx: top[0], yT: top[1], yB: bot[1], rx: 70 * Math.SQRT2 * 0.75, ry: 70 * Math.SQRT2 * 0.75 * 0.5 };
}
function fc_puck(lift, al, front) {
  if (al <= 0.01) return;
  const p = fc_puckPts(lift); ctx.save(); ctx.globalAlpha = al;
  if (!front) {
    ctx.beginPath(); ctx.ellipse(p.cx, p.yB, p.rx, p.ry, 0, 0, Math.PI); ctx.lineTo(p.cx - p.rx, p.yT); ctx.ellipse(p.cx, p.yT, p.rx, p.ry, 0, Math.PI, TAU); ctx.closePath();
    ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(p.cx, p.yT, p.rx - 14, p.ry - 7, 0, 0, TAU); hair(PAL.inner); ctx.stroke();
  } else {
    const A = ellipsePts(p.cx, p.yT, p.rx, p.ry, 0, 24, 0, Math.PI), Bp = ellipsePts(p.cx, p.yB, p.rx, p.ry, 0, 24, 0, Math.PI).reverse();
    polyPath([...A, ...Bp], true); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke();
    // two grip ridges on the lip
    for (const q of [0.38, 0.62]) { const P = ellipsePts(p.cx, lerp(p.yT, p.yB, q), p.rx, p.ry, 0, 20, 0.15 * Math.PI, 0.85 * Math.PI); polyPath(P, false); hair(PAL.inner); ctx.stroke(); }
  }
  ctx.restore();
}
// the nozzle: a pump block on a rod from above, the sectioned pipe below it
function fc_nozzle(tip, flow) {
  if (tip < -60) return;
  const top = tip - fc_PIPE, keep = ISO;
  setIso({ ox: 540, oy: top - 10, u: 1 });
  polyPath([[528, -40], [528, top - 60]], false); hair(PAL.edge); ctx.stroke();
  polyPath([[552, -40], [552, top - 60]], false); ctx.stroke();
  isoBox(-38, -38, 0, 76, 76, 40, { r: 10 });
  ISO = keep;
  fillNozzle(540, top, tip, { hw: fc_HW, flow });
}
// redraw the open end's front rim over the nozzle (the nozzle goes INTO the tube)
function fc_rimFront(open) {
  if (open < 0.05) return;
  const x0 = -TUBE_V.L / 2, hb = tubeHB({ ...TUBE_V, open }, x0), cy = TUBE_V.cy + x0, ry = 26 * open + 4;
  ctx.save(); ctx.globalAlpha = open;
  polyPath(ellipsePts(TUBE_V.cx, cy, hb, ry, 0, 24, 0.04 * Math.PI, 0.96 * Math.PI), false); hair(PAL.edge); ctx.stroke();
  ctx.restore();
}
// the hero's face redrawn on top (the tube's front wall is in front of the nozzle); same drawing as heroTube's
function fc_face(eye, mood) {
  const r = TUBE_V.R * 0.62, [x, y] = eye, blink = mod(TT + 0.7, 2.9) < 0.09;
  ctx.save();
  ctx.beginPath(); ctx.ellipse(x, y + r * 0.12, r * 0.62, r * 0.52, 0, 0, TAU); ctx.fillStyle = PAL.face; ctx.fill();
  for (const ex of [-0.3, 0.3]) {
    ctx.beginPath();
    if (mood === 'strain') { const ox = x + ex * r, sg = ex < 0 ? 1 : -1; polyPath([[ox - sg * r * 0.1, y - r * 0.08], [ox + sg * r * 0.08, y + r * 0.02], [ox - sg * r * 0.1, y + r * 0.12]], false); hair(PAL.accent, 5); ctx.stroke(); continue; }
    if (mood === 'wow') ctx.ellipse(x + ex * r, y, r * 0.1, blink ? r * 0.02 : r * 0.17, 0, 0, TAU);
    else ctx.ellipse(x + ex * r, y + r * 0.02, r * 0.085, blink ? r * 0.02 : r * 0.14, 0, 0, TAU);
    ctx.fillStyle = PAL.accent; ctx.fill();
  }
  ctx.beginPath();
  if (mood === 'wow') ctx.ellipse(x, y + r * 0.36, r * 0.09, r * 0.11, 0, 0, TAU);
  else if (mood === 'strain') { ctx.moveTo(x - r * 0.16, y + r * 0.36); ctx.lineTo(x + r * 0.16, y + r * 0.36); }
  else if (mood === 'happy') ctx.arc(x, y + r * 0.2, r * 0.2, 0.15 * Math.PI, 0.85 * Math.PI);
  else ctx.arc(x, y + r * 0.24, r * 0.15, 0.2 * Math.PI, 0.8 * Math.PI);
  hair(PAL.accent, 4); ctx.stroke();
  ctx.restore();
}
// press jaws: two iso blocks sliding toward the open end from left and right (gap = screen px from the tube axis)
function fc_jaw(cxs, cy) {
  const keep = ISO; setIso({ ox: cxs, oy: cy, u: 1 });
  isoBox(-32, -32, -44, 64, 64, 88, { r: 10 });
  const fp = faceOf([32, -32, 40], [0, 1, 0], [0, 0, -1]);
  for (const v of [22, 40, 58]) faceLine(fp, [[12, v], [52, v]], PAL.inner);
  ISO = keep;
}

// ---- small graphics -----------------------------------------------------------------------------------------
function fc_alpha(t0, t1) { return clamp(spring(TT, t0, { k: 140, damp: 0.8 })) * (t1 ? 1 - seg(TT, t1, t1 + 0.35) : 1); }
function fc_arc(cx, cy, r, a0, a1, k, al, col = PAL.edge) {   // a curved arrow drawn along k 0..1
  if (k <= 0.01 || al <= 0.01) return;
  const a = lerp(a0, a1, k), P = arcPts(cx, cy, r, a0, a, 28);
  ctx.save(); ctx.globalAlpha = al; polyPath(P, false); hair(col, 5); ctx.stroke();
  const e = P[P.length - 1], d = Math.sign(a1 - a0), tx = -Math.sin(a) * d, ty = Math.cos(a) * d, nx = -ty, ny = tx, h = 20;
  polyPath([[e[0] - tx * h + nx * h * 0.6, e[1] - ty * h + ny * h * 0.6], e, [e[0] - tx * h - nx * h * 0.6, e[1] - ty * h - ny * h * 0.6]], false); ctx.stroke();
  ctx.restore();
}
function fc_dashed(P, al, k = 1) {
  if (al <= 0.01 || k <= 0.01) return;
  ctx.save(); ctx.globalAlpha = al; ctx.setLineDash([12, 10]);
  polyPath([P[0], [lerp(P[0][0], P[1][0], k), lerp(P[0][1], P[1][1], k)]], false); hair(PAL.edge, 3); ctx.stroke(); ctx.restore();
}
// the pizza (top view) with slices that can pop apart (e px); red slice toward +x (right), blue opposite
function fc_pizza(cx, cy, r, k, e, al) {
  if (k <= 0.01 || al <= 0.01) return;
  const rr = r * k;
  ctx.save(); ctx.globalAlpha = al;
  ctx.beginPath(); ctx.arc(cx, cy, rr + 12, 0, TAU); hair(PAL.edge); ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a0 = -Math.PI / 6 + i * Math.PI / 3, a1 = a0 + Math.PI / 3, am = (a0 + a1) / 2, ox = cx + Math.cos(am) * e, oy = cy + Math.sin(am) * e;
    ctx.beginPath(); ctx.moveTo(ox, oy); ctx.arc(ox, oy, rr, a0, a1); ctx.closePath();
    ctx.fillStyle = i === 0 ? COL.red : i === 3 ? COL.blue : PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(cx, cy, 10 * k, 0, TAU); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke();   // the nozzle's hole
  ctx.restore();
}
function fc_eye(x, y, s, al) {   // an eye icon looking down
  if (s <= 0.01 || al <= 0.01) return;
  ctx.save(); ctx.globalAlpha = al; ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-52, 0); ctx.quadraticCurveTo(0, -40, 52, 0); ctx.quadraticCurveTo(0, 40, -52, 0); ctx.closePath();
  ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge, 4); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 8, 14, 0, TAU); ctx.fillStyle = PAL.accent; ctx.fill();
  ctx.restore();
}
function fc_wedge(x, y, s, al) {   // a tiny pizza-wedge doodle
  if (al <= 0.01) return;
  ctx.save(); ctx.globalAlpha = al;
  polyPath([[x, y + 22 * s], [x - 24 * s, y - 22 * s], [x + 24 * s, y - 22 * s]], true); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge, 3); ctx.stroke();
  polyPath(arcPts(x, y + 22 * s, 50 * s, -Math.PI * 0.64, -Math.PI * 0.36, 8), false); hair(PAL.edge, 3); ctx.stroke();
  ctx.beginPath(); ctx.arc(x - 5 * s, y - 8 * s, 5 * s, 0, TAU); ctx.fillStyle = COL.redM; ctx.fill();
  ctx.restore();
}
// a vertical double-headed arrow growing from its middle (k 0..1)
function fc_span(x, y0, y1, k, col, al) {
  if (k <= 0.01 || al <= 0.01) return;
  const m = (y0 + y1) / 2;
  simpleArrow(x, m, x, y0, { part: k, col, al, w: 6 });
  simpleArrow(x, m, x, y1, { part: k, col, al, w: 6 });
}

// ---- the whole machine at time TT -------------------------------------------------------------------------
function fc_factory() {
  const t = TT, st = TUBE(t);
  const tMay = VW('fill', 'máy'), tFlip = VW('fill', 'dựng'), tCap = VW('fill', 'nắp'), tDay = VW('fill', 'đáy');
  const tVoi = VW('nozzle', 'vòi'), tChia = VW('nozzle', 'chia'), tMoi = VW('nozzle', 'mỗi'), tRut = VW('nozzle', 'rút');
  const tNhin = VW('slices', 'từ'), tXuong = VW('slices', 'xuống'), tMau = VW('slices', 'màu'), tNhu = VW('slices', 'như'), tPizza = VW('slices', 'pizza');
  const tEp = VW('seal', 'ép'), tKin = VE('seal', 'kín'), tDai = VW('seal', 'dải'), tChay = VW('seal', 'chạy');
  const tDay2 = VW('seal', 'đáy'), tSealEnd = EE('seal');
  // machine in from below (after the morph), out softly just before the next morph
  const mIn = spring(t, ET('fill') + 0.35, { k: 70, damp: 0.72 }), lift = (1 - mIn) * 420;
  const mAl = clamp(mIn * 3) * (1 - seg(t, tSealEnd - 0.95, tSealEnd - 0.6));
  const shift = 52 * spring(t, tMay, { k: 60, damp: 0.8 });                     // the conveyor moves one notch
  const tip = fc_tip(t), flow = seg(t, tRut - 0.2, tRut + 0.4) * (1 - seg(t, ET('seal') + 0.5, ET('seal') + 0.9));
  let mood = 'calm';
  if (t > tVoi + 0.2 && t < tVoi + 1.3) mood = 'wow';
  else if (t > tRut + 0.4 && t < tEp - 0.1) mood = 'happy';
  else if (t >= tEp - 0.1 && t < tKin + 0.3) mood = 'strain';
  else if (t >= tKin + 0.3 && t < tSealEnd - 0.6) mood = 'happy';

  fc_base(lift, shift, mAl);
  fc_puck(lift, mAl, false);
  const T = heroTube({ ...TUBE_V, ...st, mood });
  fc_nozzle(tip, flow);
  fc_rimFront(st.open);
  if (tip > 560) fc_face(T.eye, mood);
  fc_puck(lift, mAl, true);

  // ===== fill: "dựng ngược" flip arrow + tag, "nắp ↓", "đáy (để hở)" ===== (they leave as the nozzle comes down)
  const fOut = tVoi + 0.1;
  const aFlip = fc_alpha(tFlip, fOut);
  fc_arc(300, 770, 120, -Math.PI / 2, -Math.PI * 1.5, EZ.o2(seg(t, tFlip, tFlip + 0.6)), aFlip);
  vlabel('dựng ngược', 255, 610, tFlip + 0.1, 54, { al: aFlip > 0 ? 1 - seg(t, fOut, fOut + 0.35) : 0 });
  const aCap = fc_alpha(tCap, fOut);
  if (aCap > 0.01) {
    vlabel('nắp', 300, 1215, tCap, 56, { al: 1 - seg(t, fOut, fOut + 0.35) });
    simpleArrow(380, 1130, 380, 1215, { part: EZ.o2(seg(t, tCap + 0.1, tCap + 0.5)), al: aCap });
  }
  const aDay = fc_alpha(tDay, fOut);
  if (aDay > 0.01) {
    vlabel('đáy (để hở)', 790, 405, tDay, 54, { al: 1 - seg(t, fOut, fOut + 0.35) });
    fc_dashed([[700, 418], [672, 446]], aDay);
    // the open mouth: a dashed ring that grows once around the rim
    const g = seg(t, tDay + 0.1, tDay + 1.1);
    ctx.save(); ctx.globalAlpha = aDay * (1 - 0.6 * g); ctx.setLineDash([10, 9]);
    ctx.beginPath(); ctx.ellipse(540, 450, 150 + 16 * g, 44 + 6 * g, 0, 0, TAU); hair(PAL.edge, 3); ctx.stroke(); ctx.restore();
  }

  // ===== nozzle: "3 ngăn" inset (channels light up on "mỗi ngăn một màu"), ↑ arrows while it rises =====
  const aIn = fc_alpha(tChia, tRut + 1.4);
  if (aIn > 0.01) {
    card(95, 470, 290, 250, { al: aIn });
    const cols = [[COL.blueL, COL.blue], [PAL.face, PAL.face], [COL.redL, COL.red]];
    for (let i = 0; i < 3; i++) {
      const lit = EZ.o2(seg(t, tMoi + i * 0.35, tMoi + i * 0.35 + 0.4)), x = 135 + i * 72;
      ctx.save(); ctx.globalAlpha = aIn;
      polyPath(rrectPts(x, 500, 62, 130, 10, 3), true); ctx.fillStyle = mixHex(cols[i][0], cols[i][1], lit); ctx.fill(); hair(PAL.edge); ctx.stroke();
      ctx.restore();
    }
    vlabel('3 ngăn', 240, 695, tChia + 0.15, 56, { al: aIn });
    fc_dashed([[385, 560], [540 - fc_HW, 560]], aIn, EZ.o2(seg(t, tChia, tChia + 0.5)));
  }
  const aUp = seg(t, tRut, tRut + 0.4) * (1 - seg(t, ET('seal') + 0.5, ET('seal') + 0.9));
  if (aUp > 0.01 && tip > 300) {
    for (const [x, ph] of [[715, 0], [770, 0.5]]) {
      const c = mod(t * 0.8 + ph, 1), y0 = tip + 40 - 40 * c;
      simpleArrow(x, y0, x, y0 - 110, { part: 1, al: aUp * Math.sin(Math.PI * c) });
    }
  }

  // ===== slices: eye + round card with the pizza, dashed leader to the open top; "như pizza", slices pop =====
  const sOut = ET('seal') + 0.6;
  const aEye = fc_alpha(tNhin, sOut);
  fc_eye(225, 430, clamp(spring(t, tNhin, { k: 120, damp: 0.6 })), aEye);
  const aCard = fc_alpha(tXuong, sOut);
  if (aCard > 0.01) {
    const cx = 225, cy = 640, r = 140;
    fc_dashed([[cx + r * 0.75, cy - r * 0.66], [478, 452]], aCard, EZ.o2(seg(t, tXuong, tXuong + 0.6)));
    ctx.save(); ctx.globalAlpha = aCard; ctx.beginPath(); ctx.arc(cx, cy, r * aCard, 0, TAU); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke(); ctx.restore();
    const pop = Math.max(0, kick(t, tPizza + 0.05, { k: 40, damp: 0.35 })) * 22 + 3 * Math.sin(t * 2.2) * seg(t, tPizza + 1.5, tPizza + 2.5);
    fc_pizza(cx, cy, 96, EZ.o3(seg(t, tMau - 0.3, tMau + 0.5)), Math.max(0, pop), aCard);
  }
  const aNhu = fc_alpha(tNhu, sOut);
  vlabel('như pizza', 268, 850, tNhu, 56, { al: aNhu > 0 ? 1 - seg(t, sOut, sOut + 0.35) : 0 });
  fc_wedge(108, 830, 1 + 0.12 * Math.max(0, kick(t, tPizza, { k: 60, damp: 0.4 })), aNhu);

  // ===== seal: jaws close on the open end on "ép kín", "ép kín" tag, then three long arrows "suốt chiều dài" =====
  const jIn = spring(t, tDay2, { k: 70, damp: 0.8 }), jOut = EZ.io(seg(t, tKin + 0.5, tKin + 1.1));
  const close = EZ.io(seg(t, tEp - 0.15, tKin + 0.3));
  const gap = 199 + 130 * (1 - close) + 420 * (1 - jIn) + 420 * jOut, jy = 467 - 3 * Math.max(0, kick(t, tKin + 0.3, { k: 200, damp: 0.4 }));
  if (jIn > 0.01 && jOut < 0.99) {
    ctx.save(); ctx.globalAlpha = clamp(jIn * 2) * (1 - jOut);
    fc_jaw(540 - gap, jy); fc_jaw(540 + gap, jy);
    ctx.restore();
  }
  const aEp = fc_alpha(tKin, tSealEnd - 0.55);
  vlabel('ép kín', 540, 392, tKin, 56, { al: aEp > 0 ? 1 - seg(t, tSealEnd - 0.55, tSealEnd - 0.2) : 0 });
  const aSpan = 1 - seg(t, tSealEnd - 0.6, tSealEnd - 0.3);
  const t0s = tDai - 0.3;
  fc_span(732, 470, 1070, EZ.o2(seg(t, t0s, t0s + 0.6)), COL.blue, aSpan);
  fc_span(782, 470, 1070, EZ.o2(seg(t, t0s + 0.25, t0s + 0.85)), PAL.edge, aSpan);
  fc_span(832, 470, 1070, EZ.o2(seg(t, t0s + 0.5, t0s + 1.1)), COL.red, aSpan);
  const aSu = fc_alpha(t0s + 0.1, tSealEnd - 0.55);
  if (aSu > 0.01) { vlabel('suốt', 255, 720, t0s + 0.1, 56, { al: 1 - seg(t, tSealEnd - 0.55, tSealEnd - 0.2) }); vlabel('chiều dài', 255, 790, t0s + 0.1, 56, { al: 1 - seg(t, tSealEnd - 0.55, tSealEnd - 0.2) }); }
  void tChay;
  return T;
}

SCENES.fill = function () { fc_factory(); viTag('02', 'nhà máy'); };
SCENES.nozzle = function () { fc_factory(); viTag('03', 'vòi bơm'); };
SCENES.slices = function () { fc_factory(); viTag('04', 'nhìn từ trên'); };
SCENES.seal = function () { fc_factory(); viTag('05', 'bơm đầy'); };
