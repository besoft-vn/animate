// =====================================================================
//  SC-CLOSE — the CLOSE-UP (screen C): myth → truth, ONE continuous picture drawn by absolute time in cu_scene().
//  The drum wall magnified: circle CU (inner face at R, a 22 px band with holes), the outer tub's arc at R + 120,
//  the hero towel (HERO_CU at 28.0–28.5) lying on the wall, a blue drop D sitting in a hole under the towel.
//  Slow motion: the wall turns CLOCKWISE (angle cu_phi grows → at the bottom it moves LEFT) and carries the towel.
//  myth: a dashed thought bubble shows the WRONG idea (grey dashed arrows pushing drops straight down, "lực ly tâm?").
//  truth: the bubble pops; red push wall → towel (toward the centre); the drop gets a red arrow that is crossed out;
//  at release time CU_TR the hole with D is exactly at the bottom: from then D keeps going STRAIGHT (tangent, LEFT)
//  at the speed it had, while the wall curves up and away → D ends up outside the wall, between wall and tub.
//  Time warp: the wall angle phi(t) speeds up after the release; D's travel is (R + 11)·(phi − phi_r), i.e. the
//  same "slow-motion clock", so D keeps exactly the speed of its release point (no fake curving or lagging).
// =====================================================================
const CU_BAND = 22, CU_TUBR = CU.R + 120, CU_HOLE = 0.235;
const CU_W0 = 0.022, CU_W1 = 0.14, CU_DD = 0.27;   // wall rad/s before / after release; CU_DD: towel centre → D's hole
const cu_TR = () => VW('truth', 'nước');                  // the drop leaves its circle here (wall keeps turning)
// the wall angle (clockwise, rad) — 0 during [ET(myth), ET(myth)+0.5] so the hero is exactly at HERO_CU
function cu_phi(t) {
  const a = ET('myth') + 0.5, b = a + 0.5, r = cu_TR(), r2 = r + 0.9;
  if (t <= a) return 0;
  if (t <= b) { const u = t - a; return CU_W0 * u * u / (2 * 0.5); }        // linear ramp 0 → W0 over [a, b]
  let p = CU_W0 * 0.25;
  p += CU_W0 * (Math.min(t, r) - b); if (t <= r) return p;
  const u = Math.min(t, r2) - r; p += CU_W0 * u + (CU_W1 - CU_W0) * u * u / (2 * 0.9); if (t <= r2) return p;
  return p + CU_W1 * (t - r2);
}
const cu_pt = (th, r) => [CU.cx + r * Math.cos(th), CU.cy + r * Math.sin(th)];
const cu_stroke = (P, col, w, al = 1, dash) => { ctx.save(); ctx.globalAlpha *= clamp(al); if (dash) ctx.setLineDash(dash); polyPath(P, false); hair(col, w); ctx.stroke(); ctx.restore(); };
function cu_arc(r, th0, th1, n = 80) { const P = []; for (let i = 0; i <= n; i++) { const th = lerp(th0, th1, i / n); P.push(cu_pt(th, r)); } return P; }
const CU_T0 = Math.PI / 2 - 0.66, CU_T1 = Math.PI / 2 + 0.66;   // the visible part of the circle (a bit wider)

// ---- the wall band + holes and the outer tub arc
function cu_wall(phi) {
  // outer tub (behind): a thin band at R + 120
  const T = cu_arc(CU_TUBR, CU_T0, CU_T1), T2 = cu_arc(CU_TUBR + 14, CU_T0, CU_T1);
  ctx.save(); polyPath([...T, ...T2.reverse()], true); ctx.fillStyle = PAL.face; ctx.fill(); ctx.restore();
  cu_stroke(cu_arc(CU_TUBR, CU_T0, CU_T1), PAL.inner, HAIR); cu_stroke(cu_arc(CU_TUBR + 14, CU_T0, CU_T1), PAL.edge, HAIR);
  // the drum wall band
  const A = cu_arc(CU.R, CU_T0, CU_T1), B = cu_arc(CU.R + CU_BAND, CU_T0, CU_T1);
  ctx.save(); polyPath([...A, ...B.slice().reverse()], true); ctx.fillStyle = PAL.face; ctx.fill(); ctx.restore();
  cu_stroke(A, PAL.edge, 3); cu_stroke(B, PAL.edge, 3);
  // holes: gaps through the band (they turn with the wall). Hole 0 carries the drop D (at the bottom at CU_TR).
  for (let k = -5; k <= 5; k++) {
    const th = Math.PI / 2 - CU_DD + phi + k * CU_HOLE; if (th < CU_T0 + 0.03 || th > CU_T1 - 0.03) continue;
    const hw = 15 / CU.R, P = [cu_pt(th - hw, CU.R - 3), cu_pt(th + hw, CU.R - 3), cu_pt(th + hw, CU.R + CU_BAND + 3), cu_pt(th - hw, CU.R + CU_BAND + 3)];
    polyPath(P, true); ctx.fillStyle = PAL.paper; ctx.fill();
    cu_stroke([cu_pt(th - hw, CU.R), cu_pt(th - hw, CU.R + CU_BAND)], PAL.edge, 2.5);
    cu_stroke([cu_pt(th + hw, CU.R), cu_pt(th + hw, CU.R + CU_BAND)], PAL.edge, 2.5);
  }
}

// ---- the thought bubble (myth): the WRONG idea — grey dashed arrows push drops straight DOWN, "lực ly tâm?"
const CU_BUB = { cx: 520, cy: 530, rx: 400, ry: 118 };
function cu_bubble(t, hero) {
  const tB = VW('myth', 'tưởng'), tPush = VW('myth', 'ném'), tPop = VW('truth', 'thật');
  const g = spring(t, tB + 0.15, { k: 120, damp: 0.72 }), pop = seg(t, tPop + 0.4, tPop + 0.65), kx = EZ.o2(seg(t, tPop, tPop + 0.35));
  if (g <= 0.001 || pop >= 1) return;
  const al = 1 - pop, { cx, cy, rx, ry } = CU_BUB;
  ctx.save(); ctx.globalAlpha = al;
  // two small trail circles from the hero's eyes up to the bubble
  const e = hero.eye;
  for (const [q, r, d] of [[0.35, 12, 0], [0.68, 18, 0.1]]) {
    const k = spring(t, tB + d, { k: 160, damp: 0.7 }); if (k <= 0) continue;
    const x = lerp(e[0], cx - 40, q), y = lerp(e[1] - 70, cy + ry, q);
    ctx.beginPath(); ctx.arc(x, y, r * k, 0, TAU); ctx.fillStyle = PAL.face; ctx.fill(); ctx.setLineDash([6, 5]); hair(PAL.edge, 2.5); ctx.stroke(); ctx.setLineDash([]);
  }
  const s = g * (1 + 0.12 * EZ.o2(pop));
  ctx.translate(cx, cy); ctx.scale(s, s); ctx.translate(-cx, -cy);
  const C = []; for (let i = 0; i < 160; i++) { const a = i / 160 * TAU, b = 12 * Math.abs(Math.sin(a * 7)); C.push([cx + Math.cos(a) * (rx - 10 + b * 1.2), cy + Math.sin(a) * (ry - 10 + b)]); }
  polyPath(C, true); ctx.fillStyle = PAL.face; ctx.fill();
  ctx.setLineDash([16, 11]); hair(PAL.edge, 3); ctx.stroke(); ctx.setLineDash([]);
  // inside (left): a mini wall arc (grey dashed) with 3 drops; grey dashed arrows push them straight down
  const mx = 300, my = 470, mr = 460;   // mini circle: centre (mx, my − mr + 80)… its bottom at my + 80
  const ccy = my + 80 - mr, mini = []; for (let i = 0; i <= 30; i++) { const th = Math.PI / 2 + lerp(-0.36, 0.36, i / 30); mini.push([mx + mr * Math.cos(th), ccy + mr * Math.sin(th)]); }
  cu_stroke(mini, PAL.edge, 3, 1, [10, 8]);
  const pk = EZ.io(seg(t, tPush, tPush + 0.6)), wob = Math.sin((t - tB) * 5) * 3;
  for (const [i, th] of [[0, Math.PI / 2 - 0.22], [1, Math.PI / 2], [2, Math.PI / 2 + 0.22]]) {
    const r0 = mr - 30, push = 40 * pk + (i === 1 ? wob : -wob) * pk, d = [Math.cos(th), Math.sin(th)];
    const x = mx + (r0 + push) * d[0], y = ccy + (r0 + push) * d[1];
    ctx.save(); ctx.globalAlpha *= 0.75; waterDrop(x, y, 16, d); ctx.restore();
    if (pk > 0.01) { ctx.save(); ctx.setLineDash([8, 6]); simpleArrow(x - d[0] * 110, y - d[1] * 110, x - d[0] * 30, y - d[1] * 30, { part: pk, col: PAL.textD, w: 5, head: 18 }); ctx.restore(); }
  }
  // the WRONG label + a big "?"
  vlabel('lực ly tâm?', 640, 548, tPush + 0.2, 56, { col: PAL.textD });
  vlabel('?', 848, 560, VW('myth', 'ngoài') - 0.2, 110, { col: PAL.textD });
  if (kx > 0) crossOut(cx, cy, 95, 2 * kx, { col: PAL.text, w: 10 });   // "Thật ra": the myth is crossed out, then pops
  ctx.restore();
  // the pop: 6 short dashes fly out once
  if (pop > 0 && pop < 1) for (let i = 0; i < 6; i++) {
    const a = i / 6 * TAU + 0.3, r0 = 60 + 140 * EZ.o2(pop);
    cu_stroke([[cx + Math.cos(a) * r0 * 2.2, cy + Math.sin(a) * r0 * 0.6], [cx + Math.cos(a) * (r0 + 24) * 2.2, cy + Math.sin(a) * (r0 + 24) * 0.6]], PAL.edge, 3, 1 - pop);
  }
}

// ---- a red arrow (the wall's push) with a thicker stroke
function cu_red(x0, y0, x1, y1, part, al = 1) { simpleArrow(x0, y0, x1, y1, { part, col: COL.force, w: 9, head: 28, al }); }

// ---- the whole close-up at absolute time t
function cu_scene() {
  const t = TT, phi = cu_phi(t), phR = cu_phi(cu_TR()), tTr = ET('truth');
  cu_wall(phi);
  // a small grey motion cue on the right: the wall comes down-left toward the bottom (clockwise)
  const mk = EZ.io(seg(t, ET('myth') + 0.6, ET('myth') + 1.4));
  if (mk > 0.01) {
    const a0 = Math.PI / 2 - 0.5, a1 = Math.PI / 2 - 0.34, P = cu_arc(CU.R + CU_BAND + 46, a0, lerp(a0, a1, mk), 20);
    cu_stroke(P, PAL.textD, 4, 0.8);
    const [ex, ey] = P[P.length - 1], [px, py] = P[P.length - 2], L = Math.hypot(ex - px, ey - py), ux = (ex - px) / L, uy = (ey - py) / L;
    cu_stroke([[ex - ux * 16 - uy * 10, ey - uy * 16 + ux * 10], [ex, ey], [ex - ux * 16 + uy * 10, ey - uy * 16 - ux * 10]], PAL.textD, 4, 0.8);
  }
  // the hero rides on the wall (angle π/2 + phi), lying on its inside
  const thH = Math.PI / 2 + phi, rH = CU.R - 60, hx = CU.cx + rH * Math.cos(thH), hy = CU.cy + rH * Math.sin(thH);
  const tB = VW('myth', 'tưởng'), tLeave = VW('truth', 'vòng');
  const mood = t < tB ? 'calm' : t < tTr + 0.4 ? 'wow' : t < tLeave ? 'calm' : 'wow';
  // the drop D: in hole 0 until the release, then straight LEFT along the tangent at the bottom
  // the release point is where the hole is at CU_TR (a little right of the bottom); after it D goes along the
  // tangent there, at the speed of the wall at release (same slow-motion clock: distance = rD·(phi − phR))
  const rD = CU.R + 11, thD = Math.PI / 2 - CU_DD + phi, thR = Math.PI / 2 - CU_DD + phR, tg = [-Math.sin(thR), Math.cos(thR)];
  let dx, dy;
  if (t < cu_TR()) { [dx, dy] = cu_pt(thD, rD); } else { const [x0, y0] = cu_pt(thR, rD), s = rD * (phi - phR); dx = x0 + tg[0] * s; dy = y0 + tg[1] * s; }
  const look = t < tB ? 0 : t < tTr + 0.4 ? -0.3 : clamp((dx - hx) / 160, -1, 1);
  ctx.save(); ctx.beginPath(); ctx.arc(CU.cx, CU.cy, CU.R - 1.5, 0, TAU); ctx.clip();    // the towel lies on the wall's inside
  const hero = heroTowel({ x: hx, y: hy, ang: phi, s: HERO_CU.s, bend: HERO_CU.bend, wet: 1, mood, look });
  ctx.restore();
  // D (drawn on top: it is in the hole, under the towel's edge, then outside the wall)
  waterDrop(dx, dy, 15, t < cu_TR() ? [-Math.sin(thD), Math.cos(thD)] : tg, { trail: t > cu_TR() ? 46 * clamp((t - cu_TR()) / 0.8) : 0 });
  // a third small drop sitting on the towel next to the hole
  { const p = hero.at(0.62, 0.55); waterDrop(p[0], p[1], 8 * HERO_CU.s / 2, [-Math.sin(phi), Math.cos(phi)]); }

  cu_bubble(t, hero);

  // ---- truth: the red push wall → towel (toward the centre)
  if (t >= tTr) {
    const tP = VW('truth', 'thật') + 0.55, k = EZ.o2(seg(t, tP, tP + 0.5)), din = [-Math.cos(thH), -Math.sin(thH)];
    const [bx, by] = cu_pt(thH + 0.07, CU.R), L = 320;
    cu_red(bx, by, bx + din[0] * L, by + din[1] * L, k);
    vlabel('thành lồng đẩy vải', clamp(bx + din[0] * L, 300, 520), by + din[1] * L - 30, tP + 0.3, 54, { col: PAL.text });
    // the drop: a red arrow drawn, then crossed out — nothing pushes the water
    const tA = VW('truth', 'chẳng'), tX = VW('truth', 'gì'), ka = EZ.o2(seg(t, tA, tA + 0.45));
    if (ka > 0.01) {
      const ax = dx + 8, a0 = dy - 30, a1 = dy - 200;
      ctx.save(); ctx.setLineDash([12, 9]); simpleArrow(ax, a0, ax, a1, { part: ka, col: PAL.textD, w: 7, head: 24, al: 0.9 }); ctx.restore();   // a GREY dashed ghost: no push on the water
      crossOut(ax, (a0 + a1) / 2 - 10, 44, 2 * EZ.o2(seg(t, tA + 0.25, tA + 0.7)), { col: PAL.text, w: 8 });
    }
    vlabel('nước ở lỗ:', 790, 690, tX + 0.1, 54, { col: PAL.text });
    vlabel('không ai đẩy', 760, 752, tX + 0.2, 54, { col: PAL.text });
    // on "vòng tròn": two dashed guides from the release point — the wall's arc curving UP vs the straight tangent
    const kg = EZ.io(seg(t, tLeave, tLeave + 0.8));
    if (kg > 0.01) {
      const [rx0, ry0] = cu_pt(thR, rD), Lg = 560 * kg;
      cu_stroke(cu_arc(rD, thR, thR + 0.6 * kg, 40), PAL.text, 5, 0.9, [14, 10]);
      cu_stroke([[rx0, ry0], [rx0 + tg[0] * Lg, ry0 + tg[1] * Lg]], COL.water, 5, 0.8, [14, 10]);
    }
  }
}

SCENES.myth = function () {
  cu_scene(); viTag('07', TITLES.myth);
  viCaption(['Có lực ném nước ra?'], null, { at: 0.9 });
};
SCENES.truth = function () {
  cu_scene(); viTagNow('08', TITLES.truth);
  viCaption(['Không gì giữ nước lại'], null, { at: 1.0 });
};
