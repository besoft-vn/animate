// =====================================================================
//  PROPS — máy giặt vắt khô (director's shared helpers; scene agents use them, never edit them)
//  Style: isometric line art (white ground, constant grey hairlines, white faces, springs). Text: Pangolin only.
//  Colour = one meaning:  BLUE (COL.water*)  = WATER only (drops, the water in the tub, the pumped stream)
//                         ORANGE (COL.cloth*) = CLOTHES only (the hero towel is the strong orange, the rest light)
//                         RED (COL.force)     = the PUSH of the drum wall on the clothes (force arrows) only
//                         ACCENT dark (PAL.accent) = the hero's eyes + ONE focus per frame
//                         grey hairlines (PAL.edge / PAL.inner) = the machine and everything else.
//  ROTATION RULE (whole film): the drum turns CLOCKWISE on screen. A point at screen angle θ (0 = right, π/2 =
//  bottom; y down) on the drum moves along drumTan(θ) = (−sin θ, cos θ): at the BOTTOM it moves LEFT, at the top
//  RIGHT, on the right side DOWN, on the left side UP. A drop that leaves the wall flies STRAIGHT along drumTan(θ) of
//  the point where it left (never radially outward, never curving).
// =====================================================================
const COL = {
  water: '#2f86d8', waterM: '#8dbbea', waterL: '#d6e7f8',
  cloth: '#f08a2c', clothM: '#f6b878', clothL: '#fbe3c8', clothW: '#c4661a',   // clothW = the same cloth soaked (darker)
  force: '#e0474c', redL: '#f8d3d4',
};
const VFONT = '"Pangolin", "DejaVu Sans", sans-serif';

// ---- screen-space text (Pangolin). o: { col, align, al, weight }
function vtext(str, x, y, size = 54, o = {}) {
  ctx.save(); ctx.globalAlpha = clamp(o.al ?? 1);
  ctx.font = `${o.weight ?? 400} ${size}px ${VFONT}`; ctx.fillStyle = o.col ?? PAL.text;
  ctx.textAlign = o.align ?? 'center'; ctx.textBaseline = 'alphabetic';
  ctx.fillText(str, x, y); const w = ctx.measureText(str).width; ctx.restore(); return w;
}
// a label that springs in at time t0 (rises 14px, fades in)
function vlabel(str, x, y, t0, size = 54, o = {}) {
  const a = clamp(spring(TT, t0, { k: 140, damp: 0.8 }));
  if (a <= 0.001) return;
  vtext(str, x, y + (1 - a) * 14, size, { ...o, al: a * (o.al ?? 1) });
}
// ---- the scene tag top-left (number + rule + label), drawn at screen size after the camera
function viTagDraw(num, label, now) {
  const a = now ? 1 : clamp(spring(TT, E0 + 0.15, { k: 140, damp: 0.85 }));
  if (a <= 0.001) return;
  ctx.save(); ctx.globalAlpha = a;
  ctx.font = `400 40px ${VFONT}`; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = PAL.textD; ctx.fillText(num, 70, 330); const w = ctx.measureText(num).width;
  polyPath([[70 + w + 16, 318], [70 + w + 16 + 50 * a, 318]], false); hair(PAL.edge); ctx.stroke();
  ctx.font = `400 54px ${VFONT}`; ctx.fillStyle = PAL.text; ctx.fillText(label, 70 + w + 84, 332);
  ctx.restore();
}
const viTag = (num, label) => { const f = () => viTagDraw(num, label, false); if (DEFER) DEFER.push(f); else f(); };
const viTagNow = (num, label) => { const f = () => viTagDraw(num, label, true); if (DEFER) DEFER.push(f); else f(); };
// ---- the caption (≤ 2 short lines, y ≈ 1330–1440 is reserved for it; one highlighted word optional)
// lines: ['dòng 1', 'dòng 2'], hi: [lineIndex, 'word'], o: { at (s after era start), col (highlight colour), now }
function viCaptionDraw(lines, hi, o) {
  const a = o.now ? 1 : clamp(spring(TT, E0 + (o.at ?? 0.5), { k: 120, damp: 0.8 }));
  if (a <= 0.001) return;
  ctx.save(); ctx.globalAlpha = a; ctx.font = `400 60px ${VFONT}`; ctx.textBaseline = 'alphabetic';
  lines.forEach((s, i) => {
    const y = 1360 + i * 72 + (1 - a) * 16, w = ctx.measureText(s).width;
    let x = CX - w / 2;
    if (hi && hi[0] === i && s.includes(hi[1])) {
      const k = s.indexOf(hi[1]), pre = ctx.measureText(s.slice(0, k)).width, hw = ctx.measureText(hi[1]).width;
      ctx.fillStyle = o.col ?? COL.redL; ctx.fillRect(x + pre - 8, y - 46, hw + 16, 60);
    }
    ctx.fillStyle = PAL.text; ctx.textAlign = 'left'; ctx.fillText(s, x, y);
  });
  ctx.restore();
}
const viCaption = (lines, hi, o = {}) => { const f = () => viCaptionDraw(lines, hi, o); if (DEFER) DEFER.push(f); else f(); };

// a straight arrow (hairline grey by default) — for "pushes", "rises", motion cues. o: { part, col, w, head, al }
function simpleArrow(x0, y0, x1, y1, o = {}) {
  const k = clamp(o.part ?? 1); if (k <= 0.01) return;
  const ex = lerp(x0, x1, k), ey = lerp(y0, y1, k), L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy, ny = ux, hl = o.head ?? 20;
  ctx.save(); ctx.globalAlpha = clamp(o.al ?? 1);
  polyPath([[x0, y0], [ex, ey]], false); hair(o.col ?? PAL.edge, o.w ?? 5); ctx.stroke();
  polyPath([[ex - ux * hl + nx * hl * 0.6, ey - uy * hl + ny * hl * 0.6], [ex, ey], [ex - ux * hl - nx * hl * 0.6, ey - uy * hl - ny * hl * 0.6]], false); ctx.stroke();
  ctx.restore();
}
// a grey X drawn stroke by stroke (k 0..2) over (x, y), half-size s — "no / not"
function crossOut(x, y, s, k, o = {}) {
  const a1 = clamp(k), a2 = clamp(k - 1); if (a1 <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(o.al ?? 1);
  polyPath([[x - s, y - s], [x - s + 2 * s * a1, y - s + 2 * s * a1]], false); hair(o.col ?? PAL.text, o.w ?? 8); ctx.stroke();
  if (a2 > 0) { polyPath([[x + s, y - s], [x + s - 2 * s * a2, y - s + 2 * s * a2]], false); ctx.stroke(); }
  ctx.restore();
}
// a rounded white card with a hairline border (for tags / insets). Returns nothing.
function card(x, y, w, h, o = {}) {
  ctx.save(); ctx.globalAlpha = clamp(o.al ?? 1);
  polyPath(rrectPts(x, y, w, h, o.r ?? 22, 5), true); ctx.fillStyle = o.fill ?? PAL.face; ctx.fill(); hair(o.stroke ?? PAL.edge, o.w ?? HAIR); ctx.stroke();
  ctx.restore();
}

// ---- drum geometry helpers (DRUM, TUB in head.html)
const drumPt = (th, r = DRUM.r) => [DRUM.cx + r * Math.cos(th), DRUM.cy + r * Math.sin(th)];
const drumTan = (th) => [-Math.sin(th), Math.cos(th)];          // direction of motion (clockwise)
const drumIn = (th) => [-Math.cos(th), -Math.sin(th)];          // toward the centre (the wall's push)

// =====================================================================
//  A WATER DROP: a blue teardrop at (x, y), radius r, its round end leading along dir [dx, dy] (the tail behind).
//  o: { al, trail (px: a faint straight streak behind it along -dir) }
// =====================================================================
function waterDrop(x, y, r, dir = [0, 1], o = {}) {
  const al = clamp(o.al ?? 1); if (al <= 0.01) return;
  const L = Math.hypot(dir[0], dir[1]) || 1, ux = dir[0] / L, uy = dir[1] / L;
  ctx.save(); ctx.globalAlpha = al;
  if (o.trail) { polyPath([[x - ux * r, y - uy * r], [x - ux * (r + o.trail), y - uy * (r + o.trail)]], false); hair(COL.waterM, 4); ctx.stroke(); }
  const a = Math.atan2(uy, ux); ctx.translate(x, y); ctx.rotate(a);
  ctx.beginPath(); ctx.arc(0, 0, r, -Math.PI / 2, Math.PI / 2, false);
  ctx.quadraticCurveTo(-r * 0.9, r * 0.75, -r * 2.0, 0); ctx.quadraticCurveTo(-r * 0.9, -r * 0.75, 0, -r);
  ctx.fillStyle = COL.water; ctx.fill();
  ctx.beginPath(); ctx.arc(r * 0.25, -r * 0.35, r * 0.22, 0, TAU); ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fill();
  ctx.restore();
}

// =====================================================================
//  THE HERO — one small orange towel with two dark eyes ("chiếc khăn"). heroTowel(o):
//   o = { x, y (centre), ang (rad, body rotation; eyes always stay upright), w (160), h (96), bend (px: + = the
//         ends curl UP, toward the drum centre when it lies at the bottom), wet 0..1 (a darker soaked patch + 2 blue drops on it),
//         twist 0..1 (wrung like a rope: waist pinched + diagonal folds), mood 'calm'|'happy'|'wow'|'strain',
//         look (-1..1), eyes (true), al, s (scale 1) }
//  Returns { eye: [x, y], at(u, v) → screen point (u -1..1 along, v -1..1 across) }
// =====================================================================
function heroTowel(o) {
  const s = o.s ?? 1, w = (o.w ?? 160) * s, h = (o.h ?? 96) * s, al = clamp(o.al ?? 1), tw = clamp(o.twist ?? 0), bend = (o.bend ?? 0) * s;
  const c = Math.cos(o.ang ?? 0), sn = Math.sin(o.ang ?? 0);
  const loc = (u, v) => { const x = u * w / 2, pinch = 1 - 0.55 * tw * Math.exp(-(u * u) / 0.25);
    const y = v * h / 2 * pinch - bend * u * u + tw * 10 * s * Math.sin(u * 3); return [o.x + c * x - sn * y, o.y + sn * x + c * y]; };
  const P = []; const N = 20;
  for (let i = 0; i <= N; i++) P.push(loc(-1 + 2 * i / N, -1));
  for (let i = 0; i <= 6; i++) P.push(loc(1, -1 + 2 * i / 6));
  for (let i = N; i >= 0; i--) P.push(loc(-1 + 2 * i / N, 1));
  for (let i = 6; i >= 0; i--) P.push(loc(-1, -1 + 2 * i / 6));
  ctx.save(); ctx.globalAlpha = al;
  polyPath(P, true); ctx.fillStyle = COL.cloth; ctx.fill(); hair(mixHex(COL.cloth, '#000000', 0.25), 2.5); ctx.stroke();
  // woven border stripes near both ends
  for (const u0 of [-0.78, 0.78]) { const Q = []; for (let i = 0; i <= 6; i++) Q.push(loc(u0, -0.92 + 1.84 * i / 6)); polyPath(Q, false); hair(COL.clothL, 4 * s); ctx.stroke(); }
  // wrung folds
  if (tw > 0.02) for (let k = -2; k <= 2; k++) { polyPath([loc(k * 0.22 - 0.12, -0.8), loc(k * 0.22 + 0.12, 0.8)], false); hair(mixHex(COL.cloth, '#000000', 0.3), 2.5); ctx.globalAlpha = al * tw; ctx.stroke(); ctx.globalAlpha = al; }
  // wet: a blue soak patch + 2 drops on the surface
  const wet = clamp(o.wet ?? 0);
  if (wet > 0.01) {
    ctx.save(); polyPath(P, true); ctx.clip(); ctx.globalAlpha = al * 0.8 * wet;
    const [px, py] = loc(-0.25, 0.25); ctx.beginPath(); ctx.ellipse(px, py, w * 0.42, h * 0.5, o.ang ?? 0, 0, TAU); ctx.fillStyle = COL.clothW; ctx.fill();
    ctx.restore();
    const d1 = loc(-0.6, 0.1), d2 = loc(-0.35, 0.55);
    waterDrop(d1[0], d1[1], 9 * s, [0, 1], { al: al * wet }); waterDrop(d2[0], d2[1], 7 * s, [0, 1], { al: al * wet });
  }
  // the face: eyes upright on screen
  const eye = loc(0.35, -0.1);
  if (o.eyes ?? true) {
    const r = h * 0.55, lk = (o.look ?? 0) * r * 0.16, mood = o.mood ?? 'calm', [x, y] = eye, blink = mod(TT + 0.4, 3.1) < 0.09;
    ctx.beginPath(); ctx.ellipse(x + lk * 0.5, y + r * 0.1, r * 0.55, r * 0.42, 0, 0, TAU); ctx.fillStyle = COL.clothL; ctx.fill();
    for (const ex of [-0.25, 0.25]) {
      if (mood === 'strain') { const ox = x + ex * r + lk, sg = ex < 0 ? 1 : -1; polyPath([[ox - sg * r * 0.09, y - r * 0.08], [ox + sg * r * 0.07, y + r * 0.01], [ox - sg * r * 0.09, y + r * 0.1]], false); hair(PAL.accent, 4.5); ctx.stroke(); continue; }
      ctx.beginPath();
      if (mood === 'wow') ctx.ellipse(x + ex * r + lk, y, r * 0.09, blink ? r * 0.02 : r * 0.15, 0, 0, TAU);
      else ctx.ellipse(x + ex * r + lk, y + r * 0.02, r * 0.075, blink ? r * 0.02 : r * 0.12, 0, 0, TAU);
      ctx.fillStyle = PAL.accent; ctx.fill();
    }
    ctx.beginPath();
    if (mood === 'wow') ctx.ellipse(x + lk, y + r * 0.3, r * 0.07, r * 0.09, 0, 0, TAU);
    else if (mood === 'strain') { ctx.moveTo(x - r * 0.14 + lk, y + r * 0.3); ctx.lineTo(x + r * 0.14 + lk, y + r * 0.3); }
    else if (mood === 'happy') ctx.arc(x + lk, y + r * 0.16, r * 0.17, 0.15 * Math.PI, 0.85 * Math.PI);
    else ctx.arc(x + lk, y + r * 0.2, r * 0.12, 0.2 * Math.PI, 0.8 * Math.PI);
    hair(PAL.accent, 4); ctx.stroke();
  }
  ctx.restore();
  SPARK_AT = toScreen(...eye);
  return { eye, at: loc };
}

// =====================================================================
//  OTHER CLOTHES lying on the drum wall: a light-orange band hugging the inside of the drum from angle th0 to th1
//  (clockwise), thickness t px. o: { al, lumps (default true: a soft wavy inner edge) }
// =====================================================================
function clothBand(th0, th1, t = 46, o = {}) {
  const al = clamp(o.al ?? 1); if (al <= 0.01 || th1 <= th0) return;
  const N = Math.max(6, Math.ceil((th1 - th0) / 0.06)), A = [], B = [];
  for (let i = 0; i <= N; i++) {
    const th = lerp(th0, th1, i / N), e = Math.sin(Math.PI * i / N) ** 0.4;
    const lump = (o.lumps ?? true) ? 6 * Math.sin(th * 9) : 0;
    A.push(drumPt(th, DRUM.r - 4)); B.push(drumPt(th, DRUM.r - 4 - (t + lump) * e));
  }
  ctx.save(); ctx.globalAlpha = al;
  polyPath([...A, ...B.reverse()], true); ctx.fillStyle = COL.clothL; ctx.fill(); hair(COL.clothM, 2.5); ctx.stroke();
  ctx.restore();
}

// =====================================================================
//  THE WASHER IN CROSS-SECTION (screen B, front view). Draws: the cabinet (rounded frame x 150–910, y 370–1240),
//  two hanging springs (top) and two dampers (bottom), a concrete counterweight block on top, the OUTER TUB (ring at
//  TUB.r), the water in the tub, the DRUM (circle DRUM.r, its holes and 3 lifters turn with `ang`), the drain pipe →
//  PUMP (bottom, under the tub) → hose out to the right.
//  o = { ang (drum angle, rad, = DRUM_ANG(TT)), water 0..1 (level of the water lying in the tub bottom), pump 0..1
//        (pump running: blue chevrons flow tub → pump → hose), speed 0..1 (motion streaks along the wall inside the
//        drum), shake (px: the tub+drum offset, for imbalance wobble), al, labels (false) }
//  Draw clothes / the hero / drops AFTER it. Returns nothing.
// =====================================================================
function washerSection(o = {}) {
  const al = clamp(o.al ?? 1), ang = o.ang ?? 0, sh = o.shake ?? 0, cx = DRUM.cx + sh, cy = DRUM.cy;
  ctx.save(); ctx.globalAlpha = al;
  // cabinet
  polyPath(rrectPts(150, 370, 760, 870, 34, 6), true); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke();
  polyPath(rrectPts(164, 384, 732, 842, 26, 6), true); hair(PAL.inner); ctx.stroke();
  // counterweight block on top of the tub
  polyPath(rrectPts(cx - 120, 392, 240, 46, 10, 4), true); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke();
  for (let i = 1; i < 6; i++) { polyPath([[cx - 120 + i * 40, 398], [cx - 120 + i * 40, 432]], false); hair(PAL.inner); ctx.stroke(); }
  // springs (top) and dampers (bottom)
  const spring2 = (x0, y0, x1, y1) => { const P = [], n = 9; for (let i = 0; i <= n * 2; i++) { const q = i / (n * 2), sx = (i % 2 ? 1 : -1) * (i === 0 || i === n * 2 ? 0 : 12); P.push([lerp(x0, x1, q) + sx, lerp(y0, y1, q)]); } polyPath(P, false); hair(PAL.edge); ctx.stroke(); };
  spring2(250, 392, cx - 250, cy - 250); spring2(810, 392, cx + 250, cy - 250);
  for (const sg of [-1, 1]) { const x0 = cx + sg * 230, y0 = cy + 270, x1 = 540 + sg * 290, y1 = 1226;
    polyPath([[x0, y0], [lerp(x0, x1, 0.55), lerp(y0, y1, 0.55)]], false); hair(PAL.edge, 7); ctx.stroke();
    polyPath([[lerp(x0, x1, 0.45), lerp(y0, y1, 0.45)], [x1, y1]], false); hair(PAL.edge, 3); ctx.stroke(); }
  // drain pipe → pump → hose
  const py = 1182, px = cx;
  polyPath([[px - 12, cy + TUB.r - 4], [px - 12, py - 18], [px + 12, py - 18], [px + 12, cy + TUB.r - 4]], false); hair(PAL.edge); ctx.stroke();
  polyPath(rrectPts(px - 46, py - 22, 92, 50, 14, 4), true); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke();
  ctx.beginPath(); ctx.arc(px, py + 3, 14, 0, TAU); hair(PAL.inner); ctx.stroke();
  const hose = [[px + 46, py], [760, py], [800, py - 30], [905, py - 30]];
  polyPath(hose.map(([x, y]) => [x, y - 10]), false); hair(PAL.edge); ctx.stroke();
  polyPath(hose.map(([x, y]) => [x, y + 10]), false); hair(PAL.edge); ctx.stroke();
  const pump = clamp(o.pump ?? 0);
  if (pump > 0.01) {
    ctx.save(); ctx.globalAlpha = al * pump;
    polyPath(hose, false); hair(COL.waterM, 10); ctx.stroke();
    polyPath([[px, cy + TUB.r], [px, py]], false); ctx.stroke();
    const all = [[px, cy + TUB.r], [px, py], ...hose], Lh = pathLen(all);
    for (let k = 0; k < 7; k++) { const f = mod(TT * 0.6 + k / 7, 1), P0 = pointAt(all, f), q = pointAt(all, Math.min(1, f + 0.01));
      const L = Math.hypot(q[0] - P0[0], q[1] - P0[1]) || 1, ux = (q[0] - P0[0]) / L, uy = (q[1] - P0[1]) / L, nx = -uy, ny = ux, c = 11;   // a chevron ">" pointing along the flow
      polyPath([[P0[0] - ux * c + nx * c, P0[1] - uy * c + ny * c], [P0[0], P0[1]], [P0[0] - ux * c - nx * c, P0[1] - uy * c - ny * c]], false); hair(COL.water, 5); ctx.stroke(); }
    ctx.restore();
  }
  // outer tub
  ctx.beginPath(); ctx.arc(cx, cy, TUB.r + 12, 0, TAU); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, TUB.r, 0, TAU); hair(PAL.inner); ctx.stroke();
  // water lying in the tub bottom (clipped to the tub)
  const wl = clamp(o.water ?? 0);
  if (wl > 0.005) {
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, TUB.r, 0, TAU); ctx.clip();
    const yl = cy + TUB.r - wl * 260, wv = 5 * Math.sin(TT * 4);
    ctx.beginPath(); ctx.moveTo(cx - TUB.r, yl + wv); for (let x = -TUB.r; x <= TUB.r; x += 20) ctx.lineTo(cx + x, yl + wv * Math.sin(x / 50 + TT * 3)); ctx.lineTo(cx + TUB.r, cy + TUB.r + 20); ctx.lineTo(cx - TUB.r, cy + TUB.r + 20); ctx.closePath();
    ctx.fillStyle = COL.waterL; ctx.fill(); hair(COL.water, 3); ctx.stroke();
    ctx.restore();
  }
  // drum: rim (double circle), holes and lifters turn with ang
  ctx.beginPath(); ctx.arc(cx, cy, DRUM.r + 8, 0, TAU); hair(PAL.edge); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, DRUM.r, 0, TAU); hair(PAL.edge); ctx.stroke();
  for (let k = 0; k < 20; k++) { const th = ang + k * TAU / 20 + 0.08, [hx, hy] = [cx + (DRUM.r + 4) * Math.cos(th), cy + (DRUM.r + 4) * Math.sin(th)];
    ctx.beginPath(); ctx.arc(hx, hy, 6, 0, TAU); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge, 2); ctx.stroke(); }
  for (let k = 0; k < 3; k++) { const th = ang + k * TAU / 3, d = [Math.cos(th), Math.sin(th)], t = [-d[1], d[0]];
    const P = [[-20, 0], [-12, 46], [12, 46], [20, 0]].map(([a, b]) => [cx + d[0] * (DRUM.r - b) + t[0] * a, cy + d[1] * (DRUM.r - b) + t[1] * a]);
    polyPath(P, true); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke(); }
  // the axle
  ctx.beginPath(); ctx.arc(cx, cy, 26, 0, TAU); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke();
  for (let k = 0; k < 3; k++) { const th = ang + k * TAU / 3; polyPath([[cx + 26 * Math.cos(th), cy + 26 * Math.sin(th)], [cx + (DRUM.r - 46) * Math.cos(th), cy + (DRUM.r - 46) * Math.sin(th)]], false); hair(PAL.inner); ctx.stroke(); }
  // speed streaks (clockwise arcs just inside the wall)
  const sp = clamp(o.speed ?? 0);
  if (sp > 0.01) { ctx.save(); ctx.globalAlpha = al * sp * 0.9;
    for (let k = 0; k < 4; k++) { const a0 = ang * 1.0 + k * TAU / 4 + 0.6; ctx.beginPath(); ctx.arc(cx, cy, DRUM.r - 70, a0, a0 + 0.7 * sp); hair(PAL.edge, 3); ctx.stroke(); } ctx.restore(); }
  ctx.restore();
}

// =====================================================================
//  THE MACHINE FROM THE FRONT (screen A, home): the same cabinet rectangle as washerSection (x 150–910, y 370–1240),
//  a control strip on top (a dial + a small display showing o.display), the DOOR: a ring (r DOOR.r) around a glass
//  window (r DRUM.r) through which the drum (holes, lifters turning with o.ang) shows. Door hinge on the LEFT.
//  o = { ang, open 0..1 (the door swings open toward the viewer-left: its ring squashes toward the hinge),
//        display (string, e.g. '1200'), al, inside (fn() drawn inside the glass, clipped — clothes, the hero) }
// =====================================================================
function machineFront(o = {}) {
  const al = clamp(o.al ?? 1), ang = o.ang ?? 0, cx = DRUM.cx, cy = DRUM.cy;
  ctx.save(); ctx.globalAlpha = al;
  polyPath(rrectPts(150, 370, 760, 870, 34, 6), true); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke();
  polyPath([[150, 470], [910, 470]], false); hair(PAL.inner); ctx.stroke();
  // control strip: detergent drawer (left), display, dial (right)
  polyPath(rrectPts(184, 396, 200, 52, 10, 4), true); hair(PAL.edge); ctx.stroke();
  polyPath(rrectPts(560, 398, 170, 48, 10, 4), true); hair(PAL.edge); ctx.stroke();
  if (o.display) vtext(o.display, 645, 437, 40, { col: PAL.text });
  ctx.beginPath(); ctx.arc(820, 421, 28, 0, TAU); hair(PAL.edge); ctx.stroke();
  polyPath([[820, 421], [820 + 20 * Math.cos(-1.2), 421 + 20 * Math.sin(-1.2)]], false); hair(PAL.edge); ctx.stroke();
  // feet
  for (const x of [210, 850]) { polyPath(rrectPts(x - 30, 1238, 60, 14, 5, 3), true); hair(PAL.edge); ctx.stroke(); }
  // the glass + the drum behind it
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, DRUM.r, 0, TAU); ctx.fillStyle = '#f4f7fb'; ctx.fill(); ctx.clip();
  for (let k = 0; k < 3; k++) { const th = ang + k * TAU / 3, d = [Math.cos(th), Math.sin(th)], t = [-d[1], d[0]];
    const P = [[-20, 0], [-12, 46], [12, 46], [20, 0]].map(([a, b]) => [cx + d[0] * (DRUM.r - 2 - b) + t[0] * a, cy + d[1] * (DRUM.r - 2 - b) + t[1] * a]);
    polyPath(P, true); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.inner); ctx.stroke(); }
  for (let k = 0; k < 14; k++) { const th = ang + k * TAU / 14; for (const rr of [DRUM.r - 80, DRUM.r - 150]) { ctx.beginPath(); ctx.arc(cx + rr * Math.cos(th + rr * 0.002), cy + rr * Math.sin(th + rr * 0.002), 5, 0, TAU); hair(PAL.inner); ctx.stroke(); } }
  if (o.inside) o.inside();
  ctx.restore();
  // the door ring (swings open about the left hinge)
  const op = clamp(o.open ?? 0), sx = Math.cos(op * 1.9 * Math.PI / 2), hx = cx - DOOR.r;
  ctx.save(); ctx.translate(hx, 0); ctx.scale(Math.max(0.05, Math.abs(sx)), 1); ctx.translate(-hx, 0);
  ctx.beginPath(); ctx.arc(cx, cy, DOOR.r, 0, TAU); ctx.arc(cx, cy, DRUM.r, 0, TAU, true); ctx.fillStyle = PAL.face; ctx.fill('evenodd');
  ctx.beginPath(); ctx.arc(cx, cy, DOOR.r, 0, TAU); hair(PAL.edge); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, DRUM.r, 0, TAU); hair(PAL.edge); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, DOOR.r - 14, 0, TAU); hair(PAL.inner); ctx.stroke();
  polyPath(rrectPts(cx + DOOR.r - 18, cy - 40, 22, 80, 8, 3), true); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke();
  ctx.restore();
  ctx.restore();
}

// =====================================================================
//  A HAND (mitten, front view): simple rounded palm + thumb, white face, edge hairline. (x, y) = palm centre,
//  ang = direction the fingers point, s = scale (1 ≈ 120 px long). o: { al, grip 0..1 (fingers curl), flip (mirror) }
// =====================================================================
function hand(x, y, ang, s = 1, o = {}) {
  ctx.save(); ctx.globalAlpha = clamp(o.al ?? 1); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s * (o.flip ? -1 : 1));
  const g = clamp(o.grip ?? 0);
  polyPath(rrectPts(-50, -38, 110 - 30 * g, 76, 34, 6), true); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke();
  polyPath(rrectPts(-10, -66, 52, 30, 14, 4), true); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke();
  for (const yy of [-14, 4, 22]) { polyPath([[40 - 30 * g, yy], [58 - 30 * g, yy]], false); hair(PAL.inner); ctx.stroke(); }
  polyPath(rrectPts(-110, -30, 64, 60, 12, 4), true); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke();   // sleeve cuff
  ctx.restore();
}
