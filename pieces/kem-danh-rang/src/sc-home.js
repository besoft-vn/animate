// sc-home.js — owned by its animation agent
// TEMP stubs so the piece builds until the other agents register their eras (later files overwrite these)
for (const id of IDS) if (!SCENES[id]) SCENES[id] = function () { const g = ['fill','nozzle','slices','seal'].includes(id) ? TUBE_V : TUBE_H; heroTube({ ...g, ...TUBE(TT) }); };

// =====================================================================
//  SC-HOME — screen A: the bathroom shelf (hook, reveal, end). The same shelf + toothbrush layout in all three eras:
//  an iso slab shelf under the lying tube (TUBE_H), a toothbrush lying in front of it with its head under the nozzle
//  (head right, bristles up). The slabs are seen "corner-on" (their long edge runs along the iso x−y diagonal, which is
//  screen-horizontal) so the shelf lines up with the front-on tube.
// =====================================================================
const HM_A = [Math.SQRT1_2, -Math.SQRT1_2, 0], HM_B = [Math.SQRT1_2, Math.SQRT1_2, 0];
// a slab whose back-bottom-left corner sits at screen (sx, yb); w px wide (screen x), d px deep (screen y), h px high
function hm_box(sx, yb, w, d, h, o = {}) {
  const keep = ISO; setIso({ ox: sx, oy: yb, u: 1 });
  const S = isoSlab([0, 0, 0], HM_A, HM_B, [0, 0, 1], w / Math.SQRT2, d / Math.SQRT1_2, h / ZK, o);
  ISO = keep; return S;
}
// the shelf: a thick top plate + a thinner inset plate under it (top face y 770–1010, front face to ~1054)
function hm_shelf() {
  hm_box(112, 848, 856, 220, 14, { r: 14 });
  hm_box(90, 814, 900, 240, 44, { r: 18 });
}
// the toothbrush lying on the shelf: a slim handle, a head under the nozzle, a row of bristle tufts on top
function hm_brush() {
  hm_box(250, 934, 470, 26, 16, { r: 8 });
  hm_box(700, 926, 200, 36, 18, { r: 10 });
  // a grip groove on the handle's top face
  polyPath([[300, 928], [640, 928]], false); hair(PAL.inner); ctx.stroke();
  for (let i = 0; i < 8; i++) hm_box(710 + i * 22, 917, 16, 18, 34, { r: 4 });
}
// the cap lying on its side on the shelf (left front corner)
function hm_capLying() {
  const x = 116, y = 944, w = 86, h = 58;
  polyPath(rrectPts(x, y, w, h, 10, 4), true); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke();
  for (let i = 1; i <= 5; i++) { const xx = x + 8 + i * 11; polyPath([[xx, y + 10], [xx, y + h - 10]], false); hair(PAL.inner); ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(x + w, y + h / 2, 10, h / 2 - 2, 0, 0, TAU); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke();
}
// a quick hop bump 0 → 1 → 0 starting at t0 (duration d)
const hm_hop = (t0, d = 0.4) => Math.max(0, Math.sin(Math.PI * seg(TT, t0, t0 + d)));
const hm_tube = (ex = {}) => heroTube({ ...TUBE_H, ...TUBE(TT), ...ex });
// a hairline leader that grows from (x0, y0) to (x1, y1) and ends on a small white dot
function hm_leader(x0, y0, x1, y1, k, al = 1) {
  k = clamp(k); if (k <= 0.01 || al <= 0.01) return;
  const ex = lerp(x0, x1, k), ey = lerp(y0, y1, k);
  ctx.save(); ctx.globalAlpha = clamp(al);
  polyPath([[x0, y0], [ex, ey]], false); hair(PAL.edge, 3); ctx.stroke();
  if (k > 0.95) { ctx.beginPath(); ctx.arc(x1, y1, 7, 0, TAU); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.text, 3); ctx.stroke(); }
  ctx.restore();
}
// a label with a leader to a point, written in on t0; al fades it
function hm_tag(str, x, y, tx, ty, t0, o = {}) {
  const al = o.al ?? 1; if (TT < t0 || al <= 0.01) return;
  vlabel(str, x, y, t0, o.size ?? 54, { al });
  hm_leader(o.lx ?? x, o.ly ?? y + 16, tx, ty, o.now ? 1 : EZ.o3(seg(TT, t0 + 0.1, t0 + 0.5)), al);
}
// the caption (screen space, after the camera)
const hm_cap = (lines, hi, o = {}) => { const f = () => viCaptionDraw(lines, hi, o); if (DEFER) DEFER.push(f); else f(); };
// the reveal's legend: a small card with a cut piece of the ribbon (red / white / blue bands) and their names,
// linked by a dashed hairline to the ribbon's outer (red) band on its arc
function hm_legend(t0) {
  const a = clamp(spring(TT, t0, { k: 140, damp: 0.8 })); if (a <= 0.001) return;
  const x = 600, y = 1060 + (1 - a) * 16, w = 300, h = 196;
  ctx.save(); ctx.globalAlpha = a;
  ctx.setLineDash([10, 9]); polyPath([[880, y], [lerp(880, 930, a), lerp(y, 792, a)]], false); hair(PAL.edge, 3); ctx.stroke(); ctx.setLineDash([]);
  ctx.beginPath(); ctx.arc(930, 792, 7, 0, TAU); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.text, 3); ctx.stroke();
  card(x, y, w, h, { r: 20 });
  const bx = x + 22, bw = 100, by = y + 14, bh = 56;
  [COL.red, PAL.face, COL.blue].forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(bx, by + i * bh, bw, bh); });
  polyPath(rrectPts(bx, by, bw, 3 * bh, 6, 3), true); hair(PAL.edge); ctx.stroke();
  ctx.restore();
  ['đỏ', 'trắng', 'xanh'].forEach((str, i) => vlabel(str, bx + bw + 22, by + i * bh + 45, t0 + 0.1 + i * 0.12, 52, { align: 'left', al: a }));
}
// a wink over the left eye (heroTube returns the face centre)
function hm_wink(T, look, k, R = TUBE_H.R) {
  if (k <= 0.01) return;
  const r = R * 0.62, lk = look * r * 0.16, x = T.eye[0] - 0.3 * r + lk, y = T.eye[1] + r * 0.02;
  ctx.beginPath(); ctx.ellipse(x, y, r * 0.13, r * 0.2, 0, 0, TAU); ctx.fillStyle = PAL.face; ctx.fill();
  polyPath(arcPts(x, y - r * 0.02, r * 0.11, 0.15 * Math.PI, 0.85 * Math.PI, 10), false); hair(PAL.accent, 5); ctx.stroke();
}
// the ribbon's path: from the nozzle mouth it bulges right, arcs down and lies LEFT along the bristles (y ≈ 870)
function hm_ribbonPath(tip, x1) {
  const [x, y] = [854, 720];
  return [tip, [tip[0] + 26, tip[1] + 2], [x + 50, y + 18], [x + 62, y + 46], [x + 60, y + 80], [x + 48, y + 110], [x + 28, y + 132], [x, y + 146], [x - 34, y + 151], [x1, y + 151]];
}

// ---- HOOK: "Hầu hết ống kem có sọc không hề có vách ngăn: các màu nằm sát nhau suốt cả ống."
SCENES.hook = function () {
  const END = EE('hook'), tNo = VW('hook', 'không'), tWall = VW('hook', 'vách'), tWallE = VE('hook', 'ngăn');
  const tLie = VW('hook', 'nằm'), tAll = VW('hook', 'suốt'), tOff = tLie + 0.4;
  const st = TUBE(TT), xr = st.xray;
  hm_shelf();
  // the question, written in big under the shelf while "ống kem có sọc" is spoken (gone before the morph)
  { const a = clamp(spring(TT, 0.9, { k: 110, damp: 0.75 })) * (1 - seg(TT, VW('hook', 'suốt') - 0.35, VW('hook', 'suốt') - 0.05));
    if (a > 0.01) { const f = () => { vtext('Sọc từ đâu ra?', 500, 1212 + (1 - a) * 30, 72, { al: a, col: PAL.text });
      ctx.save(); ctx.globalAlpha = a; polyPath([[300, 1234], [300 + 400 * clamp(seg(TT, 1.2, 2.2)), 1210]], false); hair(COL.red, 8); ctx.stroke();
      polyPath([[300, 1250], [300 + 400 * clamp(seg(TT, 1.5, 2.5)), 1226]], false); hair(COL.blue, 8); ctx.stroke(); ctx.restore(); };
      if (DEFER) DEFER.push(f); else f(); } }
  // a small "hello" hop at the start (settled long before the morph), eyes wander, then still for the bridge
  const tSoc = VW('hook', 'sọc'), tKem = VW('hook', 'kem');
  const hop = TT < END - 0.6 ? (1 - spring(TT, 0, { k: 90, damp: 0.5 })) * 260 + 40 * hm_hop(tKem - 0.1) + 46 * hm_hop(tSoc) : 0;
  const look = (0.45 * Math.sin(TT * 1.3 + 0.4)) * (1 - seg(TT, END - 1.0, END - 0.55));
  const mood = TT > tNo && TT < tWallE + 0.3 ? 'wow' : 'happy';
  hm_tube({ cy: TUBE_H.cy - hop, mood, look });
  hm_brush();
  // "không hề": an x-ray scanner frame; its scan line sweeps along the tube with TUBE(t).xray
  const fa = seg(TT, tNo - 0.25, tNo + 0.05) * (1 - seg(TT, tWall + 0.35, tWall + 0.75));
  if (fa > 0.01) {
    ctx.save(); ctx.globalAlpha = fa;
    const x0 = 122, x1 = 962, y0 = 566, y1 = 872, c = 34;
    for (const [px, py, sx, sy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) {
      polyPath([[px + sx * c, py], [px, py], [px, py + sy * c]], false); hair(PAL.text, 5); ctx.stroke();
    }
    const sx = lerp(x0 + 8, x1 - 8, xr);
    if (xr > 0.001 && xr < 0.999) { polyPath([[sx, y0 - 6], [sx, y1 + 6]], false); hair(PAL.text, 5); ctx.stroke(); }
    ctx.restore();
  }
  // "vách ngăn": a ghost dashed divider wall along the middle of the paste, a tag "vách ngăn?" that is crossed out
  const ga = 1 - seg(TT, tOff + 0.9, tOff + 1.3);
  const dk = EZ.o3(seg(TT, tWall, tWall + 0.4));
  if (dk > 0.01 && ga > 0.01) {
    ctx.save(); ctx.globalAlpha = ga; ctx.setLineDash([18, 14]);
    polyPath([[190, 720], [lerp(190, 560, dk), 720]], false); hair(PAL.text, 5); ctx.stroke();
    ctx.setLineDash([]); ctx.restore();
  }
  hm_tag('vách ngăn?', 340, 520, 340, 712, tWall, { al: ga });
  const sk = EZ.o3(seg(TT, tWallE, tWallE + 0.3));
  if (sk > 0.01 && ga > 0.01) { ctx.save(); ctx.globalAlpha = ga; polyPath([[205, 502], [lerp(205, 475, sk), 502]], false); hair(PAL.text, 6); ctx.stroke(); ctx.restore(); }
  crossOut(512, 500, 18, seg(TT, tWallE + 0.25, tWallE + 0.55) * 2, { al: ga, w: 6 });
  // "nằm sát nhau": the three bands get their names
  hm_tag('đỏ', 540, 540, 540, 636, tLie);
  hm_tag('trắng', 660, 540, 700, 722, tLie + 0.12);
  hm_tag('xanh', 800, 540, 760, 806, tLie + 0.24);
  // "suốt cả ống": a double arrow along the whole tube, under the shelf
  const ak = EZ.o3(seg(TT, tAll, tAll + 0.5)), mx = 542;
  if (ak > 0.01) {
    simpleArrow(mx, 1112, 150, 1112, { part: ak }); simpleArrow(mx, 1112, 935, 1112, { part: ak });
    for (const x of [150, 935]) { ctx.save(); ctx.globalAlpha = ak; polyPath([[x, 1090], [x, 1134]], false); hair(PAL.edge, 3); ctx.stroke(); ctx.restore(); }
  }
  vlabel('suốt cả ống', mx, 1196, tAll + 0.1, 58);
  viTag('01', TITLES.hook);
};

// ---- REVEAL (SLAM): "Thế là mỗi dải giữ nguyên chỗ, ra khỏi miệng ống thành sọc."
SCENES.reveal = function () {
  const E = ET('reveal'), END = EE('reveal'), tKeep = VW('reveal', 'giữ'), tOut = VW('reveal', 'ra'), tStr = VW('reveal', 'thành');
  hm_shelf();
  // squeezed near the crimp end (a slow pulsing push), released before the dissolve to "end"
  const rel = EZ.io(seg(TT, END - 1.0, END - 0.55));
  const pumps = [VW('reveal', 'mỗi'), tKeep + 0.3, tOut, VW('reveal', 'miệng'), tStr];
  const pump = Math.max(...pumps.map((t) => hm_hop(t, 0.45)));
  const pk = (0.4 + 0.25 * pump) * (1 - rel);
  const look = 0.55 + 0.25 * Math.sin((TT - E) * 2.3);
  const T = hm_tube({ xray: 1 - EZ.io(seg(TT, E + 0.05, E + 0.45)), cy: TUBE_H.cy - 28 * hm_hop(VW('reveal', 'ra'), 0.4) - 40 * hm_hop(tStr + 0.25, 0.45), pinch: { u: -0.62, k: pk }, mood: 'happy', look: look * (1 - rel) });
  hm_brush(); hm_capLying();
  // the striped ribbon: already emerging on the cut, grows over the era along the bristles (going LEFT)
  const part = 0.2 + 0.6 * EZ.o2(seg(TT, E, tKeep)) + 0.2 * seg(TT, tKeep, tStr + 0.2);
  pasteRibbon(hm_ribbonPath(T.tip, 700), 44, { part });
  // "giữ nguyên chỗ": the ribbon's bands get the tube's names (red = front/below as it travels left, blue = back)
  hm_legend(tKeep);
  // "thành sọc": the hook's scanner corners come back and frame the striped ribbon on the brush
  const fk = spring(TT, tStr - 0.1, { k: 120, damp: 0.7 });
  if (fk > 0.01) {
    const g = (1 - fk) * 60, x0 = 680 - g, x1 = 966 + g, y0 = 826 - g * 0.5, y1 = 920 + g * 0.5, c = 30;
    ctx.save(); ctx.globalAlpha = clamp(fk);
    for (const [px, py, sx, sy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) {
      polyPath([[px + sx * c, py], [px, py], [px, py + sy * c]], false); hair(PAL.text, 6); ctx.stroke();
    }
    ctx.restore();
  }
  // one soft sparkle by the ribbon on "thành sọc"
  const sp = seg(TT, tStr, tStr + 0.25) * (1 - seg(TT, tStr + 0.45, tStr + 0.8));
  if (sp > 0.01) { ctx.save(); ctx.globalAlpha = sp; star4(T.tip[0] + 100, T.tip[1] - 30, 40 * sp, PAL.edge); ctx.restore(); }
  viTagNow('09', TITLES.reveal);
  hm_cap(['mỗi dải giữ nguyên chỗ'], [0, 'giữ nguyên chỗ'], { now: true });
  hm_cap(['', 'ra thành sọc'], [1, 'sọc'], { at: tOut - E });
};

// ---- END: "Đến lần bóp cuối cùng, sọc vẫn đều như lần đầu, vì các màu chưa từng bị khuấy."
SCENES.end = function () {
  const E = ET('end'), D = DURATION, tSq = VW('end', 'bóp'), tStripe = VW('end', 'sọc'), tWhy = VW('end', 'chưa');
  const tRel = VW('end', 'như'), tDrop = tRel + 0.05;
  hm_shelf();
  // the last squeeze: a hard pinch right where the rolled-up part ends, then released
  const pin = EZ.o3(seg(TT, tSq - 0.05, tSq + 0.3)) * (1 - EZ.io(seg(TT, tRel, tRel + 0.4)));
  const pump = Math.max(...[tSq + 0.5, tStripe + 0.2, VW('end', 'đều')].map((t) => hm_hop(t, 0.45)));
  const pk = pin * (0.5 + 0.25 * pump);
  // the final happy hops + a wink
  const hop = (h0) => Math.max(0, Math.sin(Math.PI * seg(TT, h0, h0 + 0.5)));
  const dy = 50 * hm_hop(VW('end', 'đầu') + 0.4, 0.5) + 44 * hm_hop(VW('end', 'từng')) + 90 * hop(D - 1.5) + 70 * hop(D - 0.95);
  // the goodbye wiggle: a happy tilt while hopping
  const tilt = 0.12 * Math.sin(Math.PI * 2 * seg(TT, D - 1.5, D - 0.45)) * (1 - seg(TT, D - 0.45, D - 0.3));
  const look = TT < tRel ? 0.3 * seg(TT, E + 0.5, tSq) : 0.6 + 0.2 * Math.sin((TT - tRel) * 1.4) * (1 - seg(TT, D - 1.6, D - 1.3));
  const mood = pk > 0.25 ? 'strain' : 'happy';
  // "chưa từng bị khuấy": one last x-ray look inside — the paste that is left still lies in clean bands
  const xr = EZ.io(seg(TT, VW('end', 'các'), VW('end', 'các') + 0.6)) * (1 - EZ.io(seg(TT, D - 0.85, D - 0.4)));
  // the last squeeze leaves it visibly flatter and rolled further (only after the dissolve: TUBE_H + TUBE(TT) before)
  const fl = EZ.io(seg(TT, tSq - 0.1, tSq + 0.5)), Rn = lerp(TUBE_H.R, 96, fl), roll = lerp(0.55, 0.7, fl);
  const T = hm_tube({ R: Rn, roll, xray: xr, cy: TUBE_H.cy + (TUBE_H.R - Rn) * 1.05 - dy, rot: tilt, pinch: { u: -0.05, k: pk }, mood, look });
  hm_wink(T, look, seg(TT, D - 0.7, D - 0.62) * (1 - seg(TT, D - 0.25, D - 0.17)), Rn);
  hm_brush(); hm_capLying();
  // a SHORT ribbon, still perfectly striped, onto the clean brush; the hanging part drops onto the brush after
  const part = EZ.o2(seg(TT, tSq + 0.15, tRel - 0.1));
  if (part > 0.01) {
    const P = resample(hm_ribbonPath([854, 720], 730), false, 4);
    let iH = P.findIndex(([x, y]) => y > 868); if (iH < 0) iH = P.length - 2;
    const P2 = subPath(P, part), i0 = Math.min(P2.length - 2, Math.floor(iH * EZ.io(seg(TT, tDrop, tDrop + 0.45))));
    pasteRibbon(P2.slice(i0), 44, {});
  }
  hm_tag('vẫn sọc!', 640, 1170, 714, 873, tStripe + 0.3, { ly: 1118, size: 62 });
  viTag('10', TITLES.end);
  hm_cap(['các màu chưa từng bị khuấy'], [0, 'chưa từng'], { at: tWhy - E });
};
