// sc-home.js — owned by its animation agent (hook, end)
for (const id of IDS) if (!SCENES[id]) SCENES[id] = function () {
  if (['myth', 'truth'].includes(id)) { ctx.beginPath(); ctx.arc(CU.cx, CU.cy, CU.R, 0, TAU); hair(PAL.edge); ctx.stroke(); heroTowel({ ...HERO_CU, wet: WET(TT) }); return; }
  if (['hook', 'end'].includes(id)) { machineFront({ ang: DRUM_ANG(TT), display: String(RPM(TT)) }); return; }
  washerSection({ ang: DRUM_ANG(TT), water: WATER(TT), pump: PUMP(TT), speed: clamp(RATE(TT) / 0.6) });
  heroTowel({ ...HERO_SEC(TT), wet: WET(TT) });
};

// =====================================================================
//  SC-HOME — screen A: the washing machine from the front (hook, end).
//  hook: two big hands wring the hero towel (blue drops squeezed out fall DOWN) → crossed out → they let go, the towel
//        is tossed through the open door, the door closes, the drum gives one short clockwise turn ("chỉ quay").
//  end:  the drum slows (RPM → 0), the pump hose pours a short stream into a floor drain, the clothes slump, the door
//        opens, the towel hops out only damp, the hands come back and just HOLD it up, it waves goodbye.
// =====================================================================
const HM_BOT = { x: DRUM.cx, y: DRUM.cy + DRUM.r - 34 };          // the hero resting at the drum bottom (θ = π/2)
const HM_HIL = '#ececf0';                                         // caption highlight (neutral grey)
// a hop bump 0 → 1 → 0 starting at t0
const hm_bump = (t0, d) => Math.max(0, Math.sin(Math.PI * seg(TT, t0, t0 + d)));

// the drain hose on the right side of the cabinet + a small floor drain + a floor hairline. pour 0..1 = blue stream
function hm_hoseDrain(pour = 0) {
  const hx = 926, mouth = 1200;
  polyPath([[110, 1254], [990, 1254]], false); hair(PAL.inner); ctx.stroke();
  // floor drain: a small grate lying in the floor
  ctx.beginPath(); ctx.ellipse(hx, 1254, 36, 9, 0, 0, TAU); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke();
  for (const dx of [-16, 0, 16]) { polyPath([[hx + dx, 1249], [hx + dx, 1259]], false); hair(PAL.edge, 2); ctx.stroke(); }
  // the hose: out of the side wall, bends down, mouth facing the floor
  const P = [[904, 1076], [918, 1078], [hx, 1094], [hx, mouth]];
  polyPath(P.map(([x, y], i) => [x + (i > 1 ? -8 : 0), y - (i < 2 ? 8 : 0)]), false); hair(PAL.edge); ctx.stroke();
  polyPath(P.map(([x, y], i) => [x + (i > 1 ? 8 : 0), y + (i < 2 ? 8 : 0)]), false); ctx.stroke();
  polyPath([[hx - 10, mouth], [hx + 10, mouth]], false); ctx.stroke();
  const k = clamp(pour); if (k <= 0.01) return;
  ctx.save(); ctx.globalAlpha = k;
  polyPath([[hx, mouth + 2], [hx, 1250]], false); hair(COL.waterM, 8); ctx.stroke();
  for (let i = 0; i < 2; i++) { const f = mod(TT * 1.6 + i / 2, 1); waterDrop(hx, lerp(mouth + 10, 1244, f), 7, [0, 1]); }
  ctx.beginPath(); ctx.ellipse(hx, 1254, 26 * k, 5, 0, 0, TAU); ctx.fillStyle = COL.waterL; ctx.fill();
  ctx.restore();
}
// a hand that can "roll" about the towel's axis (sy squash) — for the wringing
function hm_hand(x, y, ang, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(1, o.sy ?? 1); hand(0, 0, ang, s, o); ctx.restore();
}
// a thin curved arrow around the towel axis at x: dir +1 = the front moves down, -1 = up (the twist of one hand)
function hm_twistArrow(x, y, ry, dir, al) {
  if (al <= 0.01) return;
  const rx = 26, a0 = -1.15, a1 = 1.15, P = [];
  for (let i = 0; i <= 16; i++) { const a = lerp(a0, a1, i / 16); P.push([x + rx * Math.cos(a), y + ry * Math.sin(a)]); }
  if (dir < 0) P.reverse();
  ctx.save(); ctx.globalAlpha = al;
  polyPath(P, false); hair(PAL.text, 5); ctx.stroke();
  const e = P[P.length - 1], p = P[P.length - 3], L = Math.hypot(e[0] - p[0], e[1] - p[1]), ux = (e[0] - p[0]) / L, uy = (e[1] - p[1]) / L;
  polyPath([[e[0] - ux * 18 - uy * 12, e[1] - uy * 18 + ux * 12], e, [e[0] - ux * 18 + uy * 12, e[1] - uy * 18 - ux * 12]], false); ctx.stroke();
  ctx.restore();
}
// moving helix folds over a wrung towel (they scroll along it: the cloth is being turned)
function hm_folds(T, phase, al) {
  if (al <= 0.01) return;
  ctx.save();
  for (let k = 0; k < 6; k++) {
    const u = mod(k / 6 + phase, 1) * 1.3 - 0.65, a = al * (1 - Math.abs(u) / 0.65);
    ctx.globalAlpha = clamp(a); polyPath([T.at(u - 0.13, -0.85), T.at(u + 0.13, 0.85)], false); hair(mixHex(COL.cloth, '#000000', 0.35), 3); ctx.stroke();
  }
  ctx.restore();
}
// a clockwise circular arrow inside the glass (centre of the drum), drawn in by k
function hm_spinArrow(k, al = 1) {
  k = clamp(k); if (k <= 0.01 || al <= 0.01) return;
  const r = 170, a0 = -2.5, a1 = lerp(a0, -0.15, k), P = arcPts(DRUM.cx, DRUM.cy, r, a0, a1, 30);
  ctx.save(); ctx.globalAlpha = al;
  polyPath(P, false); hair(PAL.text, 7); ctx.stroke();
  const e = P[P.length - 1], [tx, ty] = drumTan(a1), nx = -ty, ny = tx;
  polyPath([[e[0] - tx * 26 + nx * 16, e[1] - ty * 26 + ny * 16], e, [e[0] - tx * 26 - nx * 16, e[1] - ty * 26 - ny * 16]], false); ctx.stroke();
  ctx.restore();
}
// a scene tag (like viTagDraw) that springs in at t0 instead of at the era start
function hm_tagAt(num, label, t0) {
  const f = () => {
    const a = clamp(spring(TT, t0, { k: 140, damp: 0.85 })); if (a <= 0.001) return;
    ctx.save(); ctx.globalAlpha = a;
    ctx.font = `400 40px ${VFONT}`; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = PAL.textD; ctx.fillText(num, 70, 330); const w = ctx.measureText(num).width;
    polyPath([[70 + w + 16, 318], [70 + w + 16 + 50 * a, 318]], false); hair(PAL.edge); ctx.stroke();
    ctx.font = `400 54px ${VFONT}`; ctx.fillStyle = PAL.text; ctx.fillText(label, 70 + w + 84, 332);
    ctx.restore();
  };
  if (DEFER) DEFER.push(f); else f();
}
// water lying in the bottom of the glass (hook only)
function hm_glassWater(level) {
  if (level <= 0.01) return;
  const yl = DRUM.cy + DRUM.r - level, wv = 4 * Math.sin(TT * 3);
  ctx.beginPath(); ctx.moveTo(DRUM.cx - DRUM.r, yl);
  for (let x = -DRUM.r; x <= DRUM.r; x += 20) ctx.lineTo(DRUM.cx + x, yl + wv * Math.sin(x / 45 + TT * 2.5));
  ctx.lineTo(DRUM.cx + DRUM.r, DRUM.cy + DRUM.r + 10); ctx.lineTo(DRUM.cx - DRUM.r, DRUM.cy + DRUM.r + 10); ctx.closePath();
  ctx.fillStyle = COL.waterL; ctx.fill(); hair(COL.water, 3); ctx.stroke();
}

// ---- HOOK: "Máy giặt không hề vắt xoắn quần áo như đôi tay ta: nó chỉ quay."
SCENES.hook = function () {
  const END = EE('hook');
  const tNo = VW('hook', 'hề'), tNoE = VE('hook', 'xoắn'), tLet = VW('hook', 'tay'), tSpin = VW('hook', 'chỉ');
  const tToss = tLet + 0.15, tLand = tToss + 0.7, tShut = tLand + 0.1, tShutE = tShut + 0.42, tSpinE = tSpin + 0.62;
  const P = { x: 530, y: 720 }, S = 2.1;
  // ---- the machine slides up behind the hands (door open), then stays
  const mk = EZ.o3(seg(TT, 2.2, 3.0)), off = (1 - mk) * 1150;
  const open = 0.5 * (1 - EZ.io(seg(TT, tShut, tShutE)));   // 0.5 = swung wide open (machineFront's sx = 0)
  // the drum's short clockwise turn on "chỉ quay" (a third of a turn: the lifters end where they began)
  const sk = EZ.io(seg(TT, tSpin, tSpinE)), dang = sk * TAU / 3;
  const landed = TT >= tLand;
  // the hero at rest inside: tumbles a little to the LEFT with the turning bottom, back to θ = π/2 by tSpinE
  const th = Math.PI / 2 + 0.32 * Math.sin(Math.PI * sk);
  const settle = 1 - spring(TT, tLand, { k: 160, damp: 0.45 });
  const inside = () => {
    hm_glassWater(lerp(40, 58, mk));
    if (!landed) return;
    const p = drumPt(th, DRUM.r - 34);
    heroTowel({ x: p[0], y: p[1] + 10 * settle, ang: th - Math.PI / 2, s: 1, bend: 18 + 14 * settle, wet: WET(TT),
      mood: TT < tSpin - 0.1 ? 'wow' : 'calm', look: TT < tSpinE ? -0.6 * Math.sin(Math.PI * sk) : 0 });
  };
  if (mk > 0.001) {
    ctx.save(); ctx.translate(0, off);
    hm_hoseDrain(0);
    machineFront({ ang: dang, open, display: String(RPM(TT)), inside });
    ctx.restore();
  }
  // ---- the wringing (0 → tLet) and the toss (tToss → tLand)
  if (!landed) {
    const wr = TT < tToss;
    const pump = Math.sin(TAU * 1.5 * TT);                      // the wringing rhythm
    const twistIn = EZ.o2(seg(TT, 0, 0.9)), untw = 1 - EZ.o3(seg(TT, tLet, tLet + 0.35));
    const twist = (0.55 + 0.4 * twistIn + 0.05 * pump) * untw;
    let x = P.x, y = P.y, s = S, ang = 0, bend = 0;
    if (!wr) {
      const k = EZ.io(seg(TT, tToss, tLand));
      x = lerp(P.x, HM_BOT.x, k); y = lerp(P.y, HM_BOT.y, k) - 190 * Math.sin(Math.PI * k);
      s = lerp(S, 1, k); ang = -0.5 * Math.sin(Math.PI * k); bend = 18 * k;
    }
    const T = heroTowel({ x, y, s, ang, bend, twist, wet: WET(TT), mood: TT < tLet + 0.2 ? 'strain' : 'wow', look: wr ? 0.25 * pump : 0 });
    hm_folds(T, TT * 0.7, twist * (TT < tLet ? 1 : 0));
    // drops squeezed out of the waist, falling DOWN (gravity), ≤ 2 at once
    for (let i = 0; i < 8; i++) {
      const t0 = 0.3 + i * 0.36; if (t0 > tLet) break;
      const dt = TT - t0; if (dt < 0 || dt > 0.6) continue;
      const u = [-0.15, 0.2, -0.3, 0.05, 0.28, -0.08, 0.12, -0.22][i];
      const x0 = P.x + u * 160 * S / 2, y0 = P.y + 96 * S / 2 * (1 - 0.55 * Math.exp(-(u * u) / 0.25)) - 6;
      waterDrop(x0, y0 + 0.5 * 1900 * dt * dt, 13, [0, 1], { al: 1 - seg(dt, 0.45, 0.6) });
    }
    // the two hands at the ends, rolling in OPPOSITE directions (+ a twist arrow over each)
    const gone = EZ.i2(seg(TT, tLet, tLet + 0.5));
    const ha = 1 - seg(TT, tLet + 0.3, tLet + 0.55);
    if (ha > 0.01) {
      const hx = 160 * S / 2 - 6, slide = gone * 420, lift = gone * 60;
      hm_hand(P.x - hx - slide, P.y - lift, -0.08 * pump, 1.6, { grip: 1 - gone, al: ha, sy: 0.82 + 0.18 * pump });
      hm_hand(P.x + hx + slide, P.y - lift, Math.PI - 0.08 * pump, 1.6, { grip: 1 - gone, flip: true, al: ha, sy: 0.82 - 0.18 * pump });
      const aa = seg(TT, 0.2, 0.5) * (1 - seg(TT, tLet - 0.1, tLet + 0.1));
      hm_twistArrow(P.x - 118, P.y, 140, 1, aa);
      hm_twistArrow(P.x + 118, P.y, 140, -1, aa);
    }
    // "không hề vắt xoắn": a grey X over the wringing; it leaves with the hands
    crossOut(P.x, P.y, 230, 2 * EZ.io(seg(TT, tNo, tNoE)), { al: 1 - seg(TT, tLet, tLet + 0.3), w: 10 });
  }
  // ---- "chỉ quay": the clockwise arrow + its label inside the glass
  const la = 1 - seg(TT, END - 0.45, END - 0.2);
  hm_spinArrow(EZ.o3(seg(TT, tSpin, tSpin + 0.5)), la);
  vlabel('chỉ quay', DRUM.cx, DRUM.cy + 22, tSpin + 0.1, 64, { al: la });
  viTag('01', TITLES.hook);
  viCaption(['Không vắt — chỉ quay'], [0, 'chỉ quay'], { at: 2.2, col: HM_HIL });
};

// ---- END: "Bơm đẩy nước đi, đồ chỉ còn ẩm, chẳng cần bàn tay nào vắt."
SCENES.end = function () {
  const E = ET('end'), D = DURATION;
  const tFall = E + 1.7, tFallE = tFall + 0.5;                    // the clothes stop being pinned and slump
  const tOpen = VW('end', 'ẩm') - 0.2, tHop = tOpen + 0.3, tHopE = tHop + 0.55, tDamp = VW('end', 'ẩm');
  const tHands = VW('end', 'chẳng'), tGrip = tHands + 0.6, tLift = tGrip + 0.1, tLiftE = tLift + 0.75;
  const tWave = D - 1.5, tSpark = VW('end', 'vắt');
  const ang = DRUM_ANG(TT), open = 0.5 * EZ.io(seg(TT, tOpen, tOpen + 0.4));
  const fk = EZ.io(seg(TT, tFall, tFallE));
  // the hero on the wall (HERO_SEC) until the slump, then it drops / slides to the bottom
  const heroIn = () => {
    if (TT < tFall) return { ...HERO_SEC(TT) };
    const thf = HERO_TH(tFall), c = Math.cos(thf), sn = Math.sin(thf);
    let a = mod(thf, TAU); if (a > 1.5 * Math.PI) a -= TAU;   // in (−π/2, 3π/2]
    const k = seg(TT, tFall, tFallE);
    if (sn >= 0) { const t2 = lerp(a, Math.PI / 2, EZ.io(k)), p = drumPt(t2, DRUM.r - 34); return { x: p[0], y: p[1], ang: t2 - Math.PI / 2, s: 1, bend: 18 }; }
    const p0 = [DRUM.cx + (DRUM.r - 34) * c, DRUM.cy + (DRUM.r - 34) * sn], g = EZ.i2(k);
    return { x: lerp(p0[0], HM_BOT.x, g), y: lerp(p0[1], HM_BOT.y, g), ang: lerp(a - Math.PI / 2, 0, EZ.io(k)), s: 1, bend: 18 };
  };
  const hopping = TT >= tHop;
  const inside = () => {
    // clothes: a ring around the wall while spinning → slumped into a pile at the bottom
    const thh = HERO_TH(Math.min(TT, tFall));
    if (fk < 0.999) clothBand(thh, thh + TAU, 40, { al: 1 - fk });
    if (fk > 0.001) clothBand(Math.PI / 2 - 0.85, Math.PI / 2 + 0.85, lerp(30, 66, fk), { al: fk });
    if (!hopping) heroTowel({ ...heroIn(), wet: WET(TT), mood: 'happy', look: TT > tOpen - 0.4 ? 0.5 : 0 });
  };
  const dim = lerp(1, 0.5, EZ.io(seg(TT, tHands, tHands + 0.6)));
  ctx.save(); ctx.globalAlpha = dim;
  hm_hoseDrain(PUMP(TT));
  machineFront({ ang, open, display: String(RPM(TT)), inside });
  ctx.restore();
  // "Bơm đẩy nước đi": name what the stream is (review 6b)
  { const tb = VW('end', 'bơm'), ao = 1 - seg(TT, VW('end', 'ẩm') + 0.6, VW('end', 'ẩm') + 1.0); if (TT >= tb && ao > 0) { vlabel('bơm xả nước ra', 680, 1205, tb, 52, { al: ao }); simpleArrow(845, 1190, 900, 1190, { part: EZ.o2(seg(TT, tb + 0.2, tb + 0.6)), w: 5, head: 14, al: ao }); } }
  // ---- the hop out, the hands, the wave
  if (hopping) {
    const k = seg(TT, tHop, tHopE), ke = EZ.io(k), land = [DRUM.cx, 1165];
    let x = lerp(HM_BOT.x, land[0], ke), y = lerp(HM_BOT.y, land[1], ke) - 200 * Math.sin(Math.PI * k), s = lerp(1, 1.25, ke);
    let a = 0, bend = lerp(18, 8, ke) + 14 * (1 - spring(TT, tHopE, { k: 170, damp: 0.4 })) * (TT > tHopE ? 1 : 0);
    // lifted by the hands
    const lk = EZ.io(seg(TT, tLift, tLiftE));
    y = lerp(y, 790, lk); s = lerp(s, 1.6, lk);
    // the last 1.5 s: a gentle wave
    const wv = seg(TT, tWave, tWave + 0.3), ph = TAU * 1.2 * (TT - tWave);
    bend += wv * 16 * Math.sin(ph); a += wv * 0.07 * Math.sin(ph + 0.8); y += wv * 10 * Math.sin(ph + 1.6);
    const look = TT < tHands ? 0 : TT < tLift ? -0.5 * Math.sin(Math.PI * seg(TT, tHands, tLift)) : 0.2 * Math.sin((TT - tLift) * 2);
    const T = heroTowel({ x, y, s, ang: a, bend, wet: WET(TT), mood: TT < tHop + 0.2 ? 'wow' : 'happy', look });
    // the hands come in from the sides and just HOLD the ends (no twist)
    const hk = EZ.o3(seg(TT, tHands, tGrip));
    if (hk > 0.001) {
      const L = T.at(-0.93, 0), R = T.at(0.93, 0);
      hand(L[0] - (1 - hk) * 520, L[1], a, 1.2, { grip: seg(TT, tGrip - 0.15, tGrip + 0.1) });
      hand(R[0] + (1 - hk) * 520, R[1], Math.PI + a, 1.2, { grip: seg(TT, tGrip - 0.15, tGrip + 0.1), flip: true });
    }
    // one small sparkle
    const sp = hm_bump(tSpark, 0.6);
    if (sp > 0.01) { ctx.save(); ctx.globalAlpha = sp; star4(x + 150 * s / 1.6, y - 110, 30 * sp, PAL.edge); ctx.restore(); }
  }
  hm_tagAt('10', 'chỉ còn ẩm', tDamp);
  viCaption(['Không cần ai vắt'], [0, 'ai vắt'], { at: tHands - E, col: HM_HIL });
};
