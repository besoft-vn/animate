// =====================================================================
//  SC-FLOW — the FLOW LAB (screen C): myth → thick → plug, ONE continuous lab (no bridges between them).
//  Everything is drawn by absolute time in fl_lab(); the three scenes only change the tag. The x-rayed full tube
//  lies at TUBE_H on a slim bench slab. myth: a dashed thought bubble (mini tube → MIXED swirl, then a coffee cup
//  being stirred). thick: the bubble pops; a card "nước vs kem"; a swirl crossed out. plug: a paddle pushes the crimp
//  end, small push → nothing, strong push → the paste slides as ONE block (equal arrows, tracers, wall-only shear),
//  the cap comes off and the paste peeks out of the nozzle; the push keeps creeping through the pause.
// =====================================================================

// ---- a front-on solid in the piece's elevation view: x screen-right, depth straight down (top face visible).
// (sx, sy) = screen point of the back-bottom-left corner; w, d, h in screen px.
function fl_box(sx, sy, w, d, h, o = {}) {
  const keep = ISO; setIso({ ox: sx, oy: sy, u: 1 });
  isoSlab([0, 0, 0], [0.5, -0.5, 0], [1, 1, 0], [0, 0, 1 / ZK], w, d, h, { r: o.r ?? 8, ...o });
  ISO = keep;
}
// a spiral (centre, outer radius, turns, rotation, y squash, part 0..1 drawn from the centre)
function fl_spiral(cx, cy, r, turns, rot, sy = 1, part = 1, n = 60) {
  const P = [], m = Math.max(2, Math.round(n * clamp(part)));
  for (let i = 0; i <= m; i++) { const q = i / n, a = rot + q * turns * TAU, rr = r * (0.12 + 0.88 * q); P.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * sy]); }
  return P;
}
// a label that springs in at t0 and fades out over [t1, t1 + 0.3] (t1 = 0: stays)
function fl_label(str, x, y, t0, t1, size = 56, o = {}) {
  const fo = t1 ? 1 - seg(TT, t1, t1 + 0.3) : 1;
  if (fo <= 0.001) return;
  vlabel(str, x, y, t0, size, { ...o, al: fo * (o.al ?? 1) });
}
const fl_stroke = (P, col, w, al = 1, closed = false) => { ctx.save(); ctx.globalAlpha = clamp(al); polyPath(P, closed); hair(col, w); ctx.stroke(); ctx.restore(); };

// ---- the thought bubble (myth): dashed cloud, mini tube + mixed swirl, then the coffee cup
const FL_BUB = { cx: 535, cy: 486, rx: 400, ry: 98 };
function fl_bubble(t) {
  const tB = VW('myth', 'tưởng'), tPop = VW('thick', 'nhưng');
  const g = spring(t, tB + 0.2, { k: 120, damp: 0.7 }), pop = seg(t, tPop, tPop + 0.28);
  if (g <= 0.001 || pop >= 1) return;
  const al = 1 - pop, s = g * (1 + 0.12 * EZ.o2(pop)), { cx, cy, rx, ry } = FL_BUB;
  // two small trail circles from the hero's eyes up to the bubble
  const d1 = spring(t, tB, { k: 160, damp: 0.7 }), d2 = spring(t, tB + 0.1, { k: 160, damp: 0.7 });
  ctx.save(); ctx.globalAlpha = al;
  void d1; void d2;
  for (const [x, y, r, k] of []) { if (k <= 0) continue; ctx.beginPath(); ctx.arc(x, y, r * k, 0, TAU); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke(); }
  ctx.translate(cx, cy); ctx.scale(s, s); ctx.translate(-cx, -cy);
  const C = []; for (let i = 0; i < 160; i++) { const a = i / 160 * TAU, b = 12 * Math.abs(Math.sin(a * 7)); C.push([cx + Math.cos(a) * (rx - 10 + b * 1.2), cy + Math.sin(a) * (ry - 10 + b)]); }
  polyPath(C, true); ctx.fillStyle = PAL.face; ctx.fill();
  ctx.setLineDash([16, 11]); hair(PAL.edge, 3); ctx.stroke(); ctx.setLineDash([]);
  // the mini tube being squeezed (the same x-rayed tube, small, cap off)
  const tSq = VW('myth', 'bóp'), tMix = VW('myth', 'trộn');
  const mk = spring(t, tSq, { k: 140, damp: 0.75 });
  if (mk > 0.001) {
    const sq = 0.5 - 0.5 * Math.cos(Math.max(0, t - tSq - 0.25) * 4.2);
    ctx.save(); ctx.translate(300, 486); ctx.scale(0.36 * mk, 0.36 * mk);
    heroTube({ cx: 0, cy: 0, L: 620, R: 120, rot: 0, fill: 1, open: 0, xray: 1, cap: 0, roll: 0, eyes: false, pinch: { u: -0.1, k: 0.45 * sq } });
    ctx.restore();
    // the WRONG picture: a pink-violet mixed swirl coming out of the mini nozzle
    const mixC = mixHex(COL.red, COL.blue, 0.5), pm = EZ.o2(seg(t, tMix - 0.15, tMix + 0.7));
    if (pm > 0.01) {
      const tip = [300 + 394 * 0.36, 486];
      fl_stroke([tip, [tip[0] + 30 * Math.min(1, pm * 3), 486]], mixC, 18);
      fl_stroke(fl_spiral(510, 484, 60, 2.2, -t * 2.2, 0.9, pm), mixC, 13);
    }
  }
  // the coffee cup: a spoon stirs a milk swirl
  const tCup = VW('myth', 'như'), tStir = VW('myth', 'khuấy');
  const ck = spring(t, tCup, { k: 130, damp: 0.7 });
  if (ck > 0.001) {
    const x = 762, y = 454;
    ctx.save(); ctx.translate(x, y + 50); ctx.scale(ck * 1.3, ck * 1.3); ctx.translate(-x, -y - 50);
    // handle (behind), body, coffee surface
    polyPath(arcPts(x + 66, y + 42, 26, -Math.PI / 2, Math.PI / 2, 14), false); hair(PAL.edge, 4); ctx.stroke();
    const body = [[x - 76, y], ...arcPts(x, y + 70, 56, Math.PI, 0, 18, -0.6).map(([a, b]) => [a, b]), [x + 76, y]];
    const B2 = [[x - 76, y], [x - 58, y + 82], ...arcPts(x, y + 82, 58, Math.PI, 0, 14, -0.4).reverse(), [x + 58, y + 82], [x + 76, y]];
    void body;
    polyPath(B2, true); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x, y, 76, 22, 0, 0, TAU); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x, y + 1, 68, 17, 0, 0, TAU); ctx.fillStyle = COL.coffee; ctx.fill();
    const st = Math.max(0, t - tStir), ms = EZ.o2(seg(t, tStir, tStir + 0.8));
    if (ms > 0.01) { ctx.save(); ctx.beginPath(); ctx.ellipse(x, y + 1, 66, 16, 0, 0, TAU); ctx.clip(); fl_stroke(fl_spiral(x, y + 1, 58, 1.8, -st * 5, 0.26, ms), COL.milk, 8); ctx.restore(); }
    // the spoon: its bowl circles in the coffee, the handle leans up-right
    const a = st * 5 + 0.8, bx = x + Math.cos(a) * 30, by = y + 1 + Math.sin(a) * 5;
    fl_stroke([[bx, by], [bx + 34, by - 22]], PAL.edge, 5);
    ctx.restore();
  }
  ctx.restore();
  // the small pop: 6 short dashes flying out once
  if (pop > 0 && pop < 1) for (let i = 0; i < 6; i++) {
    const a = i / 6 * TAU + 0.3, r0 = 60 + 140 * EZ.o2(pop);
    fl_stroke([[cx + Math.cos(a) * r0 * 2.2, cy + Math.sin(a) * r0 * 0.6], [cx + Math.cos(a) * (r0 + 24) * 2.2, cy + Math.sin(a) * (r0 + 24) * 0.6]], PAL.edge, 3, 1 - pop);
  }
}

// ---- the comparison card (thick): water splashes freely vs a dollop of paste that holds its shape
function fl_card(t) {
  const tD = VW('thick', 'đặc'), out = ET('plug') + 0.3;
  const k = spring(t, tD - 0.05, { k: 130, damp: 0.75 }), fo = 1 - seg(t, out, out + 0.35);
  if (k <= 0.001 || fo <= 0.001) return;
  ctx.save(); ctx.globalAlpha = fo; ctx.translate(0, (1 - k) * 40); ctx.globalAlpha = fo * clamp(k * 1.4);
  card(90, 905, 820, 350, { r: 26 });
  polyPath([[500, 932], [500, 1160]]); hair(PAL.inner); ctx.stroke();
  polyPath([[140, 1178], [860, 1178]], false); hair(PAL.inner); ctx.stroke();
  fl_box(180, 1066, 220, 28, 16); fl_box(600, 1066, 220, 28, 16);
  const yS = 1064;                             // top surface of the little slabs (front-ish)
  // water: a drop falls, splashes into a spreading puddle; loops
  const WC = '#9fb3c8', P = 1.3, ph = mod(t - tD, P) / P, wx = 290;
  if (t > tD) {
    if (ph < 0.42) {
      const q = EZ.i2(ph / 0.42), y = lerp(945, yS - 30, q);
      const D = []; for (let i = 0; i <= 24; i++) { const a = i / 24 * TAU; const r = 26, tipk = Math.max(0, -Math.sin(a)); D.push([wx + Math.cos(a) * r * (1 - 0.7 * tipk), y + Math.sin(a) * r - tipk * 24]); }
      polyPath(D, true); ctx.fillStyle = PAL.face; ctx.fill(); hair(WC, 4); ctx.stroke();
    } else {
      const q = EZ.o2((ph - 0.42) / 0.58), fa = 1 - seg(ph, 0.82, 1);
      ctx.save(); ctx.globalAlpha *= fa;
      ctx.beginPath(); ctx.ellipse(wx, yS, 24 + 90 * q, 6 + 4 * q, 0, 0, TAU); ctx.fillStyle = PAL.face; ctx.fill(); hair(WC, 4); ctx.stroke();
      for (const sg of [-1, 1]) { const dx = sg * (28 + 76 * q), dy = -60 * Math.sin(Math.PI * q); ctx.beginPath(); ctx.arc(wx + dx, yS - 10 + dy, 9 * (1 - q * 0.5), 0, TAU); hair(WC, 4); ctx.stroke(); }
      ctx.restore();
    }
  }
  // paste: a dollop drops once, squashes a little and then HOLDS its shape
  const tP = tD + 0.25, dk = spring(t, tP, { k: 90, damp: 0.6 }), sq = kick(t, tP + 0.33, { k: 200, damp: 0.35 }) * 0.12;
  if (t > tP) {
    const px = 710, base = yS + 2, fall = (1 - clamp(dk * 1.25)) * 110;
    const sx = 1 + sq, sy = 1 - sq;
    const blob = []; for (let i = 0; i <= 30; i++) { const q = i / 30, x = lerp(-88, 88, q), h = 92 * Math.pow(Math.sin(Math.PI * q), 0.7) + 14 * Math.exp(-(((q - 0.55) / 0.1) ** 2)); blob.push([px + x * sx, base - fall - h * sy]); }
    blob.push([px + 88 * sx, base - fall]); blob.unshift([px - 88 * sx, base - fall]);
    polyPath(blob, true); ctx.fillStyle = PAL.face; ctx.fill();
    ctx.save(); polyPath(blob, true); ctx.clip();
    const band = (y0, col) => { const Q = blob.slice(1, -1).map(([x, y]) => [x, y + y0]); fl_stroke(Q, col, 22); };
    band(14, COL.red); band(58, COL.blue);
    ctx.restore();
    polyPath(blob, true); hair(PAL.edge); ctx.stroke();
  }
  ctx.restore();
  fl_label('nước', 290, 1152, tD + 0.1, out, 52, { al: fo });
  fl_label('kem', 710, 1152, tD + 0.35, out, 52, { al: fo });
  fl_label('kem đặc gấp ~10 000 lần nước', 500, 1238, VW('thick', 'gấp') + 0.1, out, 54, { al: fo });
}

// ---- "không xoáy": a grey swirl drawn, then crossed out (thick → early plug)
function fl_noSwirl(t) {
  const t0 = VW('thick', 'cuộn') - 0.05, tX = VW('thick', 'xoáy') + 0.05, out = t0 + 2.6;
  const pk = EZ.o2(seg(t, t0, t0 + 0.4)), fo = 1 - seg(t, out, out + 0.35);
  if (pk <= 0.001 || fo <= 0.001) return;
  fl_stroke(fl_spiral(806, 470, 58, 2.3, t0 * 0 + 0.4 - 1.2 * EZ.o2(seg(t, t0, t0 + 1.2)), 1, pk), PAL.text, 6, fo);
  crossOut(806, 470, 62, 2 * EZ.io(seg(t, tX, tX + 0.45)), { al: fo });
  fl_label('không xoáy', 712, 490, tX + 0.05, out, 56, { align: 'right', al: fo, col: PAL.text });
}

// ---- the plug beat: timing
const FL_T = () => ({ tSmall: VW('plug', 'chỉ'), tStrong: VW('plug', 'đủ'), tSlide: VW('plug', 'trượt'), tBlock: VW('plug', 'cả'),
  tCap: 40.9 });
function fl_shift(t) {   // how far the paste has slid toward the cap (px): a smooth start, then a steady creep
  const d = t - (VW('plug', 'đủ') + 0.2); if (d <= 0) return 0;
  return 20 * (d - 0.3 * (1 - Math.exp(-d / 0.3)));
}
function fl_push(t) {    // the paddle's right face (screen x) and the squeeze depth
  const T = FL_T(), E = ET('plug');
  if (t < E) return null;
  const inK = spring(t, E + 0.02, { k: 120, damp: 0.8 });
  let px = lerp(-60, 138, inK), pk = 0;
  const sb = seg(t, T.tSmall + 0.05, T.tSmall + 0.95), small = Math.sin(Math.PI * sb);
  px += 10 * small; pk += 0.07 * small;
  const big = spring(t, T.tStrong, { k: 110, damp: 0.8 });
  px += 24 * big + 0.22 * fl_shift(t);
  pk += 0.42 * big * (1 - EZ.io(seg(t, SIL - 0.15, SLAM - 0.55)));
  return { px, pk };
}
function fl_pusher(px, al = 1) {
  if (al <= 0.001) return;
  ctx.save(); ctx.globalAlpha = al;
  fl_box(px - 84, 752, 44, 18, 22, { r: 6 });    // the rod (behind the plate's left side)
  fl_box(px - 108, 800, 28, 34, 130, { r: 8 });  // the grip
  fl_box(px - 46, 824, 46, 40, 262, { r: 10 });  // the plate (front face y ≈ 602..864)
  ctx.restore();
}

// ---- the whole lab at time t (era-independent). Returns nothing.
function fl_lab() {
  const t = TT, T = FL_T();
  // bench slab under the tube (drops in a little at the start of the lab)
  const bk = spring(t, ET('myth') + 0.25, { k: 120, damp: 0.8 });
  if (bk > 0.001) { ctx.save(); ctx.globalAlpha = clamp(bk * 1.5); fl_box(120, 844 + (1 - bk) * 30, 810, 44, 22, { r: 14 }); ctx.restore(); }
  fl_card(t);
  // ---- the hero
  const st = TUBE(t), P = fl_push(t);
  const capK = 1 - EZ.io(seg(t, T.tCap, T.tCap + 0.5));
  let mood = 'calm', look = 0;
  if (t < ET('thick')) { if (t > VW('myth', 'tưởng') + 0.2) { mood = 'wow'; look = -0.45; } }
  else if (t < ET('plug')) { look = t > VW('thick', 'đặc') ? -0.2 : 0; }
  else { look = -0.6; if (t > T.tStrong && t < VW('plug', 'như')) mood = 'strain'; else if (t >= VW('plug', 'như') && t < SIL) mood = 'wow'; else if (t >= SIL) mood = 'happy'; }
  const g = { ...TUBE_H, ...st, cap: t >= ET('plug') ? capK : st.cap, mood, look };
  if (P && P.pk > 0.001) g.pinch = { u: -0.78, k: P.pk };
  // the paste peeking out of the nozzle once the cap is off (moving RIGHT: red on top)
  const peek = 1.15 * fl_shift(t);
  const H = heroTube(g);
  if (peek > 1) { const [x, y] = H.tip; pasteRibbon([[x - 6, y], [x + peek, y]], 64, {}); }
  // ---- plug: tracers (3 vertical lines that slide together), equal flow arrows, wall-only shear ticks
  if (t > ET('plug')) {
    const sh = fl_shift(t), ta = EZ.o2(seg(t, T.tStrong, T.tStrong + 0.4));
    if (ta > 0.01) for (const x0 of [232, 330, 428]) {
      const x = x0 + sh, lx = x - TUBE_H.cx, hb = tubeHB(g, lx);
      fl_stroke([[x, TUBE_H.cy - hb + 5], [x, TUBE_H.cy + hb - 5]], PAL.text, 3.5, ta * 0.85);
    }
    const ak = EZ.o3(seg(t, T.tSlide, T.tSlide + 0.45));
    if (ak > 0.01) for (const v of [-0.6, -0.3, 0, 0.3, 0.6]) {
      const y = TUBE_H.cy + v * TUBE_H.R, x0 = 262 + sh * 0.25;
      simpleArrow(x0, y, x0 + 210, y, { part: ak, col: PAL.accent, w: 5, head: 18 });
    }
    const wk = EZ.o2(seg(t, T.tBlock - 0.2, T.tBlock + 0.3));
    if (wk > 0.01) for (const sg of [-1, 1]) {
      // the thin shear layer along the wall: a light band, with short tapering arrows (slow at the wall)
      const A = [], B2 = [], xa = 200, xb = 760;
      for (let i = 0; i <= 30; i++) { const x = lerp(xa, xb, i / 30), hb = tubeHB(g, x - TUBE_H.cx); A.push([x, TUBE_H.cy + sg * (hb - 2)]); B2.push([x, TUBE_H.cy + sg * (hb - 16)]); }
      ctx.save(); ctx.globalAlpha = wk; polyPath([...A, ...B2.reverse()], true); ctx.fillStyle = '#d6d6dc'; ctx.fill(); ctx.restore();
      fl_stroke(B2, PAL.edge, 2, wk);
      for (let i = 0; i < 5; i++) {
        const x = 240 + mod(i * 104 + (t - T.tBlock) * 26, 500), hb = tubeHB(g, x - TUBE_H.cx), y = TUBE_H.cy + sg * (hb - 9);
        const P2 = [[x - 14, y + sg * 4], [x + 4, y - sg * 1]];
        fl_stroke(P2, PAL.text, 3, wk); fl_stroke([[x - 2, y - sg * 6], [x + 6, y - sg * 1], [x - 4, y + sg * 4]], PAL.text, 3, wk);
      }
    }
  }
  // the paddle presses the crimp end from the LEFT, moving RIGHT
  if (P) fl_pusher(P.px);
  // ---- overlays above the tube
  fl_bubble(t);
  if (t < ET('thick') + 0.5 && t > VW('myth', 'trộn')) { const q = spring(t, VW('myth', 'trộn') + 0.1, { k: 150, damp: 0.6 }), fo = 1 - seg(t, VW('thick', 'nhưng'), VW('thick', 'nhưng') + 0.28); vtext('?', 627, 522, 100, { col: PAL.text, al: clamp(q) * fo }); }
  fl_noSwirl(t);
  if (P) {
    // the force arrow above the paddle: short (not enough), then long (strong enough)
    const big = spring(t, T.tStrong, { k: 110, damp: 0.8 }), sm = spring(t, T.tSmall + 0.05, { k: 140, damp: 0.8 });
    const len = 56 * sm + 104 * big;
    if (len > 4) simpleArrow(P.px - 23, 540, P.px - 23 + len, 540, { part: 1, w: 7 + 1 * big, head: 22, col: PAL.text, al: 1 - seg(t, SIL, SLAM - 0.2) * 0.4 });
    fl_label('chưa đủ', 172, 502, T.tSmall + 0.3, T.tSmall + 2.4, 54);
    fl_label('cả khối', 470, 566, T.tBlock - 0.05, 0, 56);
    const lk = EZ.o2(seg(t, T.tBlock + 0.2, T.tBlock + 0.6));
    if (lk > 0.01) fl_stroke([[560, TUBE_H.cy + 118], [560, TUBE_H.cy + 118 + 64 * lk]], PAL.edge, HAIR);
    fl_label('chỉ lớp mỏng sát thành', 560, 958, T.tBlock + 0.3, 0, 54);
    fl_label('bị cắt trượt', 560, 1020, T.tBlock + 0.45, 0, 54);
  }
}

SCENES.myth = function () { fl_lab(); viTag('06', TITLES.myth); };
SCENES.thick = function () { fl_lab(); viTag('07', 'đặc gấp chục nghìn lần'); };
SCENES.plug = function () { fl_lab(); viTag('08', TITLES.plug); };
