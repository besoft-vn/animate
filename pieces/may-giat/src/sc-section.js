// sc-section.js — owned by its animation agent (drain, spread, ramp, wall, force, reveal)
// =====================================================================
//  SC-SECTION — screen B: the washer cut open (washerSection). drain → spread → ramp → wall → force run as ONE
//  continuous picture (shared state: DRUM_ANG, WATER, PUMP, HERO_SEC, the clothes sc_clothes(t)); reveal opens on
//  the SLAM, complete on its first frame.
//  Clothes: 4 light-orange lumps (pile at the bottom in drain) → tumble (ride the wall up the LEFT side, since the
//  drum turns clockwise, drop back to the bottom) → on "trải đều" spread into an even ring that turns with the drum.
// =====================================================================
const SC_PI2 = Math.PI / 2;
const SC_A0 = [SC_PI2 - 0.85, SC_PI2 - 0.42, SC_PI2 + 0.42, SC_PI2 + 0.85];   // the pile (drain)
const SC_HW = 0.32, SC_TH = 44, SC_RING_T = 40;
// t at which DRUM_ANG reaches a (binary search; DRUM_ANG is non-decreasing)
function sc_angT(a, lo, hi) {
  if (DRUM_ANG(hi) < a) return Infinity;
  for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (DRUM_ANG(m) < a) lo = m; else hi = m; }
  return hi;
}
// one lump's tumble plan: [{type:'ride', t0, t1, th0} | {type:'fly', t0, t1, P0, P1, a0, a1}]
let SC_PLAN = null;
function sc_plan() {
  if (SC_PLAN) return SC_PLAN;
  const tA = ET('spread'), tS = VW('spread', 'trải'), FLY = 0.5;
  const plans = SC_A0.map((a0, i) => {
    const P = []; let t = tA, th = a0, n = 0;
    const thR = Math.PI - 0.1 + 0.12 * i, thL = SC_PI2 - 0.35 + 0.12 * i;
    while (n < 3) {
      const tr = sc_angT(DRUM_ANG(t) + (thR - th), t, EE('force'));
      if (tr + FLY > tS - 0.05) break;
      P.push({ type: 'ride', t0: t, t1: tr, th0: th, d0: DRUM_ANG(t) });
      P.push({ type: 'fly', t0: tr, t1: tr + FLY, th0: thR, th1: thL + 2 * Math.PI * Math.floor((thR - SC_PI2) / (2 * Math.PI)) });
      t = tr + FLY; th = P[P.length - 1].th1; n++;
    }
    P.push({ type: 'ride', t0: t, t1: Infinity, th0: th, d0: DRUM_ANG(t) });
    return P;
  });
  // slots of the even ring: keep the lumps' order around the wall at "trải"
  const rel = plans.map((P) => { const s = P[P.length - 1]; return s.th0 + DRUM_ANG(tS) - s.d0 - DRUM_ANG(tS); });
  const ord = rel.map((r, i) => [r, i]).sort((a, b) => a[0] - b[0]), mean = rel.reduce((a, b) => a + b, 0) / rel.length;
  const slot = []; ord.forEach(([, i], k) => { slot[i] = mean + (k - 1.5) * SC_PI2; });
  SC_PLAN = { plans, slot, tS, tE: tS + 0.9 };
  return SC_PLAN;
}
// a lump's pose at t: { th (angle on the wall) } or { P (centre), a (rotation from 'bottom') } while flying
function sc_lumpPose(i, t) {
  const { plans } = sc_plan();
  if (t < ET('spread')) return { th: SC_A0[i] };
  for (const s of plans[i]) {
    if (t >= s.t1) continue;
    if (s.type === 'ride') return { th: s.th0 + DRUM_ANG(t) - s.d0 };
    const u = seg(t, s.t0, s.t1), Pa = drumPt(s.th0, DRUM.r - 26), Pb = drumPt(s.th1, DRUM.r - 26), g = 2400, T = s.t1 - s.t0, tt = u * T;
    const vx = (Pb[0] - Pa[0]) / T, vy = (Pb[1] - Pa[1] - 0.5 * g * T * T) / T;
    return { P: [Pa[0] + vx * tt, Pa[1] + vy * tt + 0.5 * g * tt * tt], a: lerp(s.th0, s.th1, EZ.io(u)) - SC_PI2 };
  }
  return { th: SC_A0[i] };
}
// a band of cloth on the wall from th0 to th1 (taper 1 = soft ends, 0 = square ends), lumps turn with `ang`
function sc_bandPts(th0, th1, t, taper, ang) {
  const N = Math.max(6, Math.ceil((th1 - th0) / 0.05)), A = [], B = [];
  for (let i = 0; i <= N; i++) {
    const th = lerp(th0, th1, i / N), e = lerp(1, Math.sin(Math.PI * i / N) ** 0.4, taper), lump = 5 * Math.sin((th - ang) * 9);
    A.push(drumPt(th, DRUM.r - 4)); B.push(drumPt(th, DRUM.r - 4 - (t + lump) * e));
  }
  return [...A, ...B.reverse()];
}
function sc_fillCloth(P, al = 1) { ctx.save(); ctx.globalAlpha = clamp(al); polyPath(P, true); ctx.fillStyle = COL.clothL; ctx.fill(); hair(COL.clothM, 2.5); ctx.stroke(); ctx.restore(); }
// the full even ring of clothes (turns with the drum)
function sc_ring(ang, al = 1) {
  const N = 140, A = [], B = [];
  for (let i = 0; i <= N; i++) { const th = (i / N) * TAU, lump = 5 * Math.sin((th - ang) * 9); A.push(drumPt(th, DRUM.r - 4)); B.push(drumPt(th, DRUM.r - 4 - SC_RING_T - lump)); }
  ctx.save(); ctx.globalAlpha = clamp(al);
  ctx.beginPath(); A.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
  B.slice().reverse().forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
  ctx.fillStyle = COL.clothL; ctx.fill('evenodd');
  polyPath(B, true); hair(COL.clothM, 2.5); ctx.stroke();
  ctx.restore();
}
// all the clothes (except the hero) at time t: pile → tumble → even ring
function sc_clothes(t) {
  const ang = DRUM_ANG(t);
  if (t >= ET('ramp') || (t >= ET('spread') && t >= sc_plan().tE)) { sc_ring(ang); return; }
  const { slot, tS, tE } = sc_plan(), u = t < ET('spread') ? 0 : EZ.io(seg(t, tS, tE));
  for (let i = 0; i < 4; i++) {
    const p = sc_lumpPose(i, t);
    if (p.th == null) {   // flying: the bottom-shaped lump, moved rigidly
      const L = sc_bandPts(SC_PI2 - SC_HW, SC_PI2 + SC_HW, SC_TH, 1, 0), C0 = drumPt(SC_PI2, DRUM.r - 26), c = Math.cos(p.a), s = Math.sin(p.a);
      sc_fillCloth(L.map(([x, y]) => { const dx = x - C0[0], dy = y - C0[1]; return [p.P[0] + c * dx - s * dy, p.P[1] + s * dx + c * dy]; }));
      continue;
    }
    const cth = lerp(p.th, slot[i] + ang, u), hw = lerp(SC_HW, Math.PI / 4 + 0.005, u);
    sc_fillCloth(sc_bandPts(cth - hw, cth + hw, lerp(SC_TH, SC_RING_T, u), 1 - u, ang));
  }
}
// a label in world space with a white backing and a leader that grows to (tx, ty)
function sc_tag(str, x, y, tx, ty, t0, o = {}) {
  const al = o.al ?? 1; if (TT < t0 || al <= 0.01) return;
  const a = clamp(spring(TT, t0, { k: 140, damp: 0.8 })), sz = o.size ?? 52;
  ctx.save(); ctx.font = `400 ${sz}px ${VFONT}`; const w = ctx.measureText(str).width; ctx.restore();
  const k = EZ.o3(seg(TT, t0 + 0.1, t0 + 0.5)), lx = o.lx ?? x, ly = o.ly ?? y + 16;
  if (k > 0.01) {
    ctx.save(); ctx.globalAlpha = clamp(al);
    polyPath([[lx, ly], [lerp(lx, tx, k), lerp(ly, ty, k)]], false); hair(PAL.text, 3); ctx.stroke();
    if (k > 0.95) { ctx.beginPath(); ctx.arc(tx, ty, 7, 0, TAU); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.text, 3); ctx.stroke(); }
    ctx.restore();
  }
  card(x - w / 2 - 14, y - sz * 0.82 + (1 - a) * 14, w + 28, sz * 1.08, { al: a * al, r: 16 });
  vlabel(str, x, y, t0, sz, { al });
}
// a red push arrow: from the wall toward the centre at angle th, starting r0 from the centre, length L
function sc_push(th, r0, L, o = {}) {
  if (L < 4) return;
  const [x0, y0] = drumPt(th, r0), [x1, y1] = drumPt(th, r0 - L);
  simpleArrow(x0, y0, x1, y1, { col: COL.force, w: o.w ?? 7, head: o.head ?? 22, al: o.al ?? 1 });
}
// the hero at the section spot, pushed d px toward the centre; flat squashes it against the wall
function sc_hero(o = {}) {
  const H = HERO_SEC(TT), th = HERO_TH(TT), d = o.d ?? 0, f = o.flat ?? 0, n = drumIn(th);
  return heroTowel({ ...H, x: H.x + n[0] * (d - 12 * f), y: H.y + n[1] * (d - 12 * f), h: 96 * (1 - 0.25 * f), w: 160 * (1 + 0.08 * f), wet: WET(TT), mood: o.mood ?? 'calm', look: o.look ?? 0 });
}
const sc_section = (o = {}) => washerSection({ ang: DRUM_ANG(TT), water: WATER(TT), pump: PUMP(TT), speed: o.speed ?? 0, shake: o.shake ?? 0 });
const sc_speed = (t) => clamp((RATE(t) - 0.22) / 0.38);
// the rpm card (top-right): ramp, and fading early in wall
function sc_rpmCard(al) {
  if (al <= 0.01) return;
  const t1 = VW('ramp', 'vòng'), pop = 1 + 0.14 * Math.sin(Math.PI * seg(TT, t1, t1 + 0.35)) * (TT > t1 ? 1 : 0);
  const a = clamp(spring(TT, ET('ramp') + 0.2, { k: 140, damp: 0.8 })) * al, x = 660, y = 384, w = 262, h = 134;
  card(x, y + (1 - a) * 14, w, h, { al: a });
  ctx.save(); ctx.translate(x + w / 2, y + 62); ctx.scale(pop, pop);
  vtext(String(RPM(TT)), 0, 0, 72, { al: a, col: TT >= t1 ? PAL.accent : PAL.text }); ctx.restore();
  vtext('vòng/phút', x + w / 2, y + 116, 50, { al: a });
}

// ---- DRAIN: "Trước hết, bơm xả hút hết nước còn đọng dưới thùng."
SCENES.drain = function () {
  sc_section();
  sc_clothes(TT);
  const tP = VW('drain', 'bơm'), tH = VW('drain', 'hút');
  const look = 0.8 * EZ.io(seg(TT, tP + 0.1, tP + 0.5)) * (1 - EZ.io(seg(TT, tH + 0.6, tH + 1.0))) - 0.5 * EZ.io(seg(TT, tH + 0.6, tH + 1.0)) * (1 - EZ.io(seg(TT, EE('drain') - 1.0, EE('drain') - 0.6)));
  sc_hero({ mood: TT > tH && TT < tH + 1.2 ? 'wow' : 'calm', look });
  sc_drainTags();
  viTag('02', TITLES.drain);
  viCaption(['Xả hết nước trước'], null, { at: 0.4 });
};
function sc_drainTags() {
  const tP = VW('drain', 'bơm'), al = 1 - seg(TT, ET('spread') + 1.1, ET('spread') + 1.5);
  sc_tag('bơm xả', 690, 1118, 562, 1168, tP, { al, lx: 640, ly: 1128 });
  sc_tag('thùng ngoài', 610, 610, 772, 503, tP + 0.7, { al, lx: 700, ly: 590 });
  sc_tag('lồng giặt', 670, 900, 812, 850, tP + 1.3, { al, lx: 740, ly: 885 });
}

// ---- SPREAD: "Lồng quay chậm, đảo cho đồ trải đều quanh thành, để khỏi rung lắc."
SCENES.spread = function () {
  sc_section();
  sc_clothes(TT);
  const tS = VW('spread', 'trải');
  // the hero rides the wall; a small tumble lift (toward the centre) in the middle of the era, zero at both ends
  const d = 26 * Math.sin(Math.PI * seg(TT, ET('spread') + 0.6, tS + 0.4)) ** 2;
  sc_hero({ d, mood: TT > VW('spread', 'đảo') && TT < tS + 0.6 ? 'wow' : 'calm', look: 0.5 * Math.sin(TT * 1.4) * (1 - seg(TT, EE('spread') - 1.0, EE('spread') - 0.5)) });
  sc_drainTags();
  // "trải đều": a tag in the drum's middle, leader to the ring
  const tagAl = 1 - seg(TT, EE('spread') - 0.8, EE('spread') - 0.55);
  sc_tag('trải đều', 530, 680, 530 + (DRUM.r - 40) * Math.cos(-2.2), 780 + (DRUM.r - 40) * Math.sin(-2.2), tS + 0.2, { al: tagAl, lx: 470, ly: 670 });
  sc_inset();
  viTag('03', TITLES.spread);
  viCaption(['Đảo cho đều'], null, { at: 0.4 });
};
// "rung lắc": a round inset (top-right): an uneven load → the tub wobbles → crossed out
function sc_inset() {
  const t0 = VW('spread', 'để'), tR = VW('spread', 'rung'), al = clamp(spring(TT, t0, { k: 140, damp: 0.8 })) * (1 - seg(TT, EE('spread') - 0.4, EE('spread') - 0.2));
  if (al <= 0.01) return;
  const cx = 805, cy = 482, R = 98, wob = 9 * Math.sin(TT * 34) * seg(TT, t0 + 0.3, t0 + 0.6);
  ctx.save(); ctx.globalAlpha = al;
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge, 3); ctx.stroke();
  const mx = cx + wob, ang = DRUM_ANG(TT) * 2;
  ctx.beginPath(); ctx.arc(mx, cy, 70, 0, TAU); hair(PAL.edge); ctx.stroke();
  ctx.beginPath(); ctx.arc(mx, cy, 58, 0, TAU); hair(PAL.edge); ctx.stroke();
  // all the clothes bunched on one side (turning with the drum)
  const P = []; for (let i = 0; i <= 16; i++) P.push([mx + 56 * Math.cos(ang - 0.7 + 1.4 * i / 16), cy + 56 * Math.sin(ang - 0.7 + 1.4 * i / 16)]);
  for (let i = 16; i >= 0; i--) { const e = Math.sin(Math.PI * i / 16) ** 0.5; P.push([mx + (56 - 30 * e) * Math.cos(ang - 0.7 + 1.4 * i / 16), cy + (56 - 30 * e) * Math.sin(ang - 0.7 + 1.4 * i / 16)]); }
  polyPath(P, true); ctx.fillStyle = COL.clothM; ctx.fill(); hair(COL.cloth, 2); ctx.stroke();
  // wobble marks either side
  const wa = seg(TT, t0 + 0.3, t0 + 0.6);
  if (wa > 0.01) for (const sg of [-1, 1]) { ctx.globalAlpha = al * wa; for (const k of [0, 1]) { polyPath(arcPts(cx + sg * (78 + k * 10), cy, 26 + k * 8, sg > 0 ? -0.6 : Math.PI - 0.6, sg > 0 ? 0.6 : Math.PI + 0.6, 8), false); hair(PAL.text, 3); ctx.stroke(); } }
  ctx.restore();
  crossOut(cx, cy, 66, seg(TT, tR, tR + 0.45) * 2, { al, w: 8 });
}

// ---- RAMP: "Rồi lồng tăng tốc, tới một nghìn hai trăm vòng mỗi phút."
SCENES.ramp = function () {
  sc_section({ speed: sc_speed(TT) });
  sc_clothes(TT);
  sc_hero({ mood: TT > VW('ramp', 'tăng') ? 'wow' : 'calm', look: 0.4 * Math.sin(TT * 2) });
  sc_rpmCard(1);
  viTag('04', TITLES.ramp);
  viCaption(['1200 vòng mỗi phút'], null, { at: 0.4 });
};

// "chạy theo vòng tròn": the hero's path, a dashed clockwise circle traced behind it (head = an arrowhead ahead of it)
function sc_circlePath(al, head) {
  const tC = VW('wall', 'chạy'), ths = HERO_TH(tC), sw = clamp(HERO_TH(TT) - ths, 0, TAU), th = HERO_TH(TT);
  if (TT <= tC || sw <= 0.01 || al <= 0.01) return;
  ctx.save(); ctx.globalAlpha = al;
  if (!head) { ctx.setLineDash([16, 14]); polyPath(arcPts(DRUM.cx, DRUM.cy, DRUM.r - 34, ths, ths + sw, 90), false); hair(PAL.text, 4); ctx.stroke(); }
  else { const a = th + 0.42, [x, y] = drumPt(a, DRUM.r - 34), [tx, ty] = drumTan(a), [nx, ny] = [-ty, tx];
    polyPath([[x - tx * 22 + nx * 14, y - ty * 22 + ny * 14], [x, y], [x - tx * 22 - nx * 14, y - ty * 22 - ny * 14]], false); hair(PAL.text, 5); ctx.stroke(); }
  ctx.restore();
}
const sc_circleTag = (al) => sc_tag('đi vòng tròn', 530, 690, 530, 780 - (DRUM.r - 34) + 22, VW('wall', 'chạy'), { lx: 530, ly: 655, al });

// ---- WALL: "Thành lồng đẩy quần áo vào trong, bắt chúng chạy theo vòng tròn."
SCENES.wall = function () {
  sc_section({ speed: 1 });
  sc_clothes(TT);
  const tD = VW('wall', 'đẩy'), tC = VW('wall', 'chạy'), th = HERO_TH(TT);
  sc_circlePath(1, false);
  sc_hero({ mood: TT > tD + 0.3 ? 'strain' : 'wow' });
  sc_circlePath(1, true);
  // "đẩy … vào trong": red arrows from the wall toward the centre, on the hero + 3 spots of the ring
  const k = EZ.o3(seg(TT, tD, tD + 0.45));
  sc_push(th, DRUM.r - 86, 90 * k);
  for (let j = 1; j < 4; j++) sc_push(th + j * SC_PI2, DRUM.r - 46, 80 * EZ.o3(seg(TT, tD + 0.1 * j, tD + 0.1 * j + 0.45)));
  sc_rpmCard(1 - seg(TT, ET('wall') + 0.6, ET('wall') + 1.0));
  sc_circleTag(1);
  viTag('05', TITLES.wall);
  viCaption(['Thành lồng đẩy vào tâm'], null, { at: 0.4 });
};

// ---- FORCE: "Lực đẩy ấy mạnh gấp khoảng bốn trăm lần sức nặng của đồ."
SCENES.force = function () {
  sc_section({ speed: 1 });
  sc_clothes(TT);
  const tM = VW('force', 'mạnh'), tB = VW('force', 'bốn'), END = EE('force'), th = HERO_TH(TT);
  const out = 1 - seg(TT, END - 0.9, END - 0.55);
  const big = EZ.io(seg(TT, tM, tM + 0.6)) * out, flat = big;
  const cf = 1 - seg(TT, ET('force') + 0.6, ET('force') + 0.9);
  sc_circlePath(cf, false);
  sc_hero({ mood: out > 0.5 ? 'strain' : 'calm', flat });
  sc_circlePath(cf, true);
  sc_push(th, DRUM.r - 86 + 10 * flat, (90 + 90 * big) * (1 - seg(TT, END - 0.9, END - 0.6)), { w: 7 + 5 * big, head: 22 + 10 * big });
  for (let j = 1; j < 4; j++) sc_push(th + j * SC_PI2, DRUM.r - 46, 80 * out, { al: out });
  sc_circleTag(cf);
  // the comparison card (top-right): weight (short grey) vs the push (~400 ×, long red)
  const a = clamp(spring(TT, tM - 0.1, { k: 140, damp: 0.8 })) * (1 - seg(TT, END - 0.75, END - 0.5));
  if (a > 0.01) {
    const x = 640, y = 382 + (1 - a) * 14, w = 290, h = 168;
    card(x, y, w, h, { al: a });
    simpleArrow(664, y + 36, 700, y + 36, { w: 5, head: 14, al: a });
    vtext('sức nặng', 716, y + 54, 50, { align: 'left', al: a });
    simpleArrow(664, y + 88, lerp(700, 910, EZ.o3(seg(TT, tB, tB + 0.7))), y + 88, { col: COL.force, w: 9, head: 22, al: a });
    vtext('~400 lần', 664, y + 150, 50, { align: 'left', al: a, col: PAL.text });
  }
  viTag('06', TITLES.force);
  viCaption(['Mạnh gấp ~400 lần'], null, { at: 0.4 });
};

// ---- REVEAL (SLAM): "Nên từng giọt cứ lao thẳng, xuyên qua lỗ lồng, ra thùng ngoài."
// Drops: each leaves the wall at a fixed screen angle th0 and flies STRAIGHT along drumTan(th0) until it meets the
// outer tub, then slides down along the tub to the water at the bottom.
const SC_V = 720, SC_R0 = DRUM.r - 28, SC_RT = TUB.r - 13;
let SC_DROPS = null;
function sc_dropPath(th0, v) {
  const d = Math.sqrt(SC_RT * SC_RT - SC_R0 * SC_R0), tf = d / v;
  let thH = th0 + Math.atan2(d, SC_R0); thH = mod(thH + SC_PI2, TAU) - SC_PI2;   // in (−π/2, 3π/2)
  const sg = thH < SC_PI2 ? 1 : -1, span = Math.abs(SC_PI2 - thH);
  return { d, tf, thH, sg, span };
}
// slide: angle travelled after s seconds on the tub (accelerating)
const sc_slide = (s) => 1.4 * s + 3.0 * s * s;
function sc_drops() {
  if (SC_DROPS) return SC_DROPS;
  const tL = VW('reveal', 'lao'), ANG = [0.9, -0.5, 2.3, 1.5, 0.2, 2.8, -1.1, 1.2, 2.0, 0.5, -0.2, 2.6], out = [];
  let k = 0;
  for (let t = SLAM - 0.9; t < EE('reveal'); t += 0.2, k++) {
    const th0 = ANG[k % ANG.length], P = sc_dropPath(th0, SC_V);
    // life: fly, then slide until it reaches the water line (about 0.45 rad either side of the bottom)
    const need = Math.max(0, P.span - 0.45); let s = 0; while (sc_slide(s) < need) s += 0.01;
    const end = t + P.tf + s;
    if (Math.abs(t - tL) < 0.3) continue;              // leave room around the highlighted drop
    if (end > EE('reveal') - 0.55) continue;           // the tub ring is clean for the morph
    out.push({ t0: t, th0, v: SC_V, ...P, end });
  }
  out.push({ t0: tL, th0: -Math.PI / 4, v: 460, hi: true, ...sc_dropPath(-Math.PI / 4, 460), end: 0 });
  const H = out[out.length - 1]; { const need = Math.max(0, H.span - 0.45); let s = 0; while (sc_slide(s) < need) s += 0.01; H.end = H.t0 + H.tf + s; }
  SC_DROPS = out; return out;
}
function sc_dropAt(D, t) {
  const s = t - D.t0; if (s < 0 || t > D.end + 0.08) return null;
  const [px, py] = drumPt(D.th0, SC_R0), [tx, ty] = drumTan(D.th0);
  if (s < D.tf) { const l = s * D.v; return { x: px + tx * l, y: py + ty * l, dir: [tx, ty], trail: Math.min(l, 70), al: clamp(s / 0.05) }; }
  const ph = D.thH + D.sg * sc_slide(s - D.tf), [x, y] = drumPt(ph, SC_RT), dt = drumTan(ph);
  return { x, y, dir: [dt[0] * D.sg, dt[1] * D.sg], trail: 0, al: 1 - seg(t, D.end, D.end + 0.08) };
}
SCENES.reveal = function () {
  const tL = VW('reveal', 'lao'), tX = VW('reveal', 'xuyên'), tO = VW('reveal', 'ra'), END = EE('reveal');
  sc_section({ speed: 1 });
  sc_clothes(TT);
  const D = sc_drops(), H = D[D.length - 1];
  // the highlighted drop's straight path: a long dashed tangent line (drawn under the drops)
  const lk = EZ.o3(seg(TT, tL - 0.05, tL + 0.35)) * (1 - seg(TT, END - 0.8, END - 0.55));
  if (lk > 0.01) {
    const [px, py] = drumPt(H.th0, SC_R0), [tx, ty] = drumTan(H.th0), L0 = -120, L1 = lerp(L0, 250, lk);
    ctx.save(); ctx.setLineDash([14, 12]); polyPath([[px + tx * L0, py + ty * L0], [px + tx * L1, py + ty * L1]], false); hair(PAL.text, 4); ctx.stroke(); ctx.restore();
  }
  sc_hero({ mood: 'happy', look: 0.5 * Math.sin(TT * 1.8) });
  for (const d of D) { const p = sc_dropAt(d, TT); if (p) waterDrop(p.x, p.y, d.hi ? 15 : 12, p.dir, { al: p.al, trail: p.trail }); }
  // tags: the straight line, a hole, the outer tub
  const tagAl = 1 - seg(TT, END - 0.8, END - 0.55), [hx, hy] = drumPt(H.th0, SC_R0), [ttx, tty] = drumTan(H.th0);
  sc_tag('đi thẳng', 560, 640, hx + ttx * 60, hy + tty * 60, tL + 0.1, { al: tagAl, lx: 620, ly: 650 });
  const cross = drumPt(H.th0 + Math.atan2(Math.sqrt((DRUM.r + 4) ** 2 - SC_R0 ** 2), SC_R0), DRUM.r + 4);
  sc_tag('lỗ lồng', 800, 432, cross[0], cross[1], tX, { al: tagAl, lx: 790, ly: 448 });
  sc_tag('thùng ngoài', 330, 1110, 530 - (TUB.r + 6) * Math.cos(0.6), 780 + (TUB.r + 6) * Math.sin(0.6), tO, { al: tagAl, lx: 330, ly: 1078 });
  viTagNow('09', TITLES.reveal);
  viCaption(['Nước cứ đi thẳng'], null, { now: true });
};
