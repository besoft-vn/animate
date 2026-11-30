// =====================================================================
//  PROPS — kem đánh răng (director's shared helpers; scene agents use them, never edit them)
//  Style: isometric line art (white ground, constant hairlines, white faces, springs). Text: Pangolin only (Vietnamese).
//  Colour = one meaning:  RED (COL.red*)  = the red stripe paste only
//                         BLUE (COL.blue*) = the blue stripe paste only
//                         WHITE + grey hairline = the white paste (and every object face)
//                         COFFEE / MILK = the "myth" coffee cup only
//                         ACCENT dark (PAL.accent) = the hero's eyes + ONE focus per frame
//                         grey hairlines (PAL.edge / PAL.inner) = everything else.
//  THE STRIPE LAYOUT (one rule for the whole film, keep it consistent):
//    seen from outside / in an x-ray along the tube: RED band on the tube's "top" side (v = -1), WHITE middle, BLUE band
//    on the "bottom" side (v = +1). Lying (rot 0): red on top, blue below. Standing cap-down (rot π/2): red on the
//    RIGHT, blue on the LEFT. Top-down (pizzaSlices): a red slice toward the red side, a blue slice opposite, white
//    slices between. The ribbon: red edge on its left-hand side as it travels (= on top when it moves right).
// =====================================================================
const COL = {
  red: '#e0474c', redL: '#f8d3d4', redM: '#ee9194',
  blue: '#2f80d8', blueL: '#d3e5f8', blueM: '#86b6ea',
  glass: '#f1f4f9',                    // the tube's body tint while x-rayed
  coffee: '#8a5a3c', milk: '#f1e3cf',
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
  polyPath([[CX - 22, 1290], [CX + 22, 1290]], false); hair(PAL.edge); ctx.stroke();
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

// =====================================================================
//  THE HERO — one toothpaste tube with two dark eyes. Drawn front-on (a flat elevation in hairlines, white faces).
//  heroTube(o) with o = { ...TUBE_H or TUBE_V (cx, cy, L, R, rot), ...TUBE(TT) (fill, open, xray, cap, roll),
//    pinch: { u, k } (a squeeze dent at body position u ∈ -1..1, depth k 0..1), shift (px: the paste pattern slides
//    toward the cap — plug flow), eyes (default true), look (-1..1 along screen x), mood: 'calm'|'happy'|'wow'|'strain',
//    al, label (the brand print on the outside, default true) }
//  Local frame: x along the tube (crimp end at -L/2, shoulder at +L/2, then shoulder 48 px, neck 36 px, cap 80 px),
//  y across (−R = the "top"/RED side). Lying (rot 0): cap at x ≈ cx + L/2 + 160. Standing (rot π/2): cap DOWN.
//  Returns { at(u, v) → screen point on the body (u -1 crimp … +1 shoulder, v -1 red side … +1 blue side),
//            tip (screen point of the nozzle mouth), dir (unit screen vector toward the cap), eye (screen) }
// =====================================================================
const TBG = { SH: 48, NK: 36, CP: 80 };
function tubeHB(o, x) {   // half-height of the body at local x
  const L = o.L, R = o.R, u = clamp((x + L / 2) / L), open = clamp(o.open ?? 0), roll = clamp(o.roll ?? 0);
  let hb = R * (1 + 0.05 * Math.sin(Math.PI * u)) * lerp(1.06, 1, u * (1 - open) + open);
  hb *= 1 - roll * 0.35 * (1 - u);
  const p = o.pinch; if (p && p.k > 0) hb *= 1 - p.k * 0.42 * Math.exp(-((((u * 2 - 1) - p.u) / 0.22) ** 2));
  return hb;
}
const tubeX0 = (o) => -o.L / 2 + clamp(o.roll ?? 0) * o.L * 0.5;        // where the body starts (after the rolled part)
function tubeLocalOutline(o, withCap = true) {
  const L = o.L, R = o.R, RN = R * 0.3, RC = R * 0.5, x0 = tubeX0(o), top = [], bot = [];
  for (let i = 0; i <= 24; i++) { const x = lerp(x0, L / 2, i / 24), hb = tubeHB(o, x); top.push([x, -hb]); bot.push([x, hb]); }
  const sh = []; for (let i = 1; i <= 8; i++) { const q = i / 8, x = L / 2 + TBG.SH * q, h = lerp(tubeHB(o, L / 2), RN, EZ.io(q)); sh.push([x, h]); }
  const nx1 = L / 2 + TBG.SH + TBG.NK;
  const capOn = withCap && clamp(o.cap ?? 1) > 0.5;
  const front = capOn
    ? [[nx1 - 6, -RC], [nx1 + TBG.CP - 10, -RC], [nx1 + TBG.CP, -RC + 10], [nx1 + TBG.CP, RC - 10], [nx1 + TBG.CP - 10, RC], [nx1 - 6, RC]]
    : [[nx1, -RN], [nx1, RN]];
  const P = [...top, ...sh.map(([x, h]) => [x, -h]), [L / 2 + TBG.SH, -RN], ...(capOn ? [[nx1 - 6, -RN]] : []), ...front,
    ...(capOn ? [[nx1 - 6, RN]] : []), [L / 2 + TBG.SH, RN], ...sh.slice().reverse().map(([x, h]) => [x, h]), ...bot.slice().reverse()];
  return P;
}
function tubeXf(o) { const c = Math.cos(o.rot ?? 0), s = Math.sin(o.rot ?? 0); return ([x, y]) => [o.cx + c * x - s * y, o.cy + s * x + c * y]; }
function tubeOutline(o) { const f = tubeXf(o); return tubeLocalOutline(o).map(f); }
function heroTube(o) {
  const L = o.L, R = o.R, RN = R * 0.3, RC = R * 0.5, x0 = tubeX0(o), al = clamp(o.al ?? 1);
  const fill = clamp(o.fill ?? 1), open = clamp(o.open ?? 0), xray = clamp(o.xray ?? 0), capK = clamp(o.cap ?? 1), roll = clamp(o.roll ?? 0);
  const nx1 = L / 2 + TBG.SH + TBG.NK, f = tubeXf(o);
  ctx.save(); ctx.globalAlpha = al;
  ctx.translate(o.cx, o.cy); ctx.rotate(o.rot ?? 0);
  // ---- the cap (behind the neck's mouth so the outline stays clean); it slides off along +x and fades when cap < 1
  if (capK > 0.01) {
    const off = (1 - capK) * 120;
    ctx.save(); ctx.globalAlpha = al * clamp(capK * 1.5);
    polyPath(rrectPts(nx1 - 8 + off, -RC, TBG.CP + 8, 2 * RC, 10, 4), true); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke();
    for (let i = 1; i <= 5; i++) { const x = nx1 + 6 + off + i * 11; polyPath([[x, -RC + 10], [x, RC - 10]], false); hair(PAL.inner); ctx.stroke(); }
    ctx.restore();
  }
  // ---- body + shoulder + neck (no cap)
  const P = tubeLocalOutline(o, false);
  polyPath(P, true); ctx.fillStyle = xray > 0.01 ? mixHex(PAL.face, COL.glass, xray) : PAL.face; ctx.fill();
  // ---- the paste inside (x-ray): from the cap end back to the fill line; red band top, white middle, blue band bottom
  if (xray > 0.01 && fill > 0.01) {
    ctx.save(); polyPath(P, true); ctx.clip();
    const xf = lerp(nx1, x0, fill), shift = o.shift ?? 0;
    // the paste's free surface toward the crimp end: a soft bulge
    const S = []; for (let i = 0; i <= 20; i++) { const v = -1 + 2 * i / 20; S.push([xf - 14 * (1 - v * v), v * R * 1.2]); }
    // region polygon: from the cap end top, along the free surface top→bottom, back along the bottom
    const reg = [[nx1 + 4, -R * 1.3], [S[0][0], -R * 1.3], ...S, [S[S.length - 1][0], R * 1.3], [nx1 + 4, R * 1.3]];
    ctx.save(); ctx.globalAlpha = al * xray;
    polyPath(reg, true); ctx.fillStyle = PAL.face; ctx.fill(); ctx.clip();
    // bands follow the wall: red from the top wall to 42% in, blue from the bottom wall to 42% in (in the neck too)
    const band = (sgn, col) => {
      const A = [], B = [];
      for (let i = 0; i <= 40; i++) {
        const x = lerp(x0 - 10, nx1 + 4, i / 40);
        const h = x <= L / 2 ? tubeHB(o, x) : x <= L / 2 + TBG.SH ? lerp(tubeHB(o, L / 2), RN, EZ.io((x - L / 2) / TBG.SH)) : RN;
        A.push([x, sgn * (h - 2)]); B.push([x, sgn * h * 0.42]);
      }
      polyPath([...A, ...B.reverse()], true); ctx.fillStyle = col; ctx.fill();
    };
    band(-1, COL.red); band(1, COL.blue);
    // the band edges (hairlines) and a few tracer ticks that ride with the paste (plug flow: they all move together)
    for (const sgn of [-1, 1]) { const Q = []; for (let i = 0; i <= 30; i++) { const x = lerp(x0, L / 2, i / 30); Q.push([x, sgn * tubeHB(o, x) * 0.42]); } polyPath(Q, false); hair(PAL.inner); ctx.stroke(); }
    ctx.restore();
    // the free surface line
    ctx.save(); ctx.globalAlpha = al * xray; polyPath(S, false); hair(PAL.edge); ctx.stroke(); ctx.restore();
    ctx.restore();
    void shift;
  }
  // ---- outline + details
  polyPath(P, true); hair(PAL.edge); ctx.stroke();
  // shoulder seam + neck threads
  polyPath([[L / 2, -tubeHB(o, L / 2)], [L / 2, tubeHB(o, L / 2)]], false); hair(PAL.inner); ctx.stroke();
  for (let i = 1; i <= 2; i++) { const x = L / 2 + TBG.SH + i * 11; polyPath([[x, -RN], [x, RN]], false); hair(PAL.inner); ctx.stroke(); }
  // the crimp (sealed end) or the open end
  const hbE = tubeHB(o, x0);
  if (open < 0.99) {
    const cw = 34 * (1 - open);
    ctx.save(); ctx.globalAlpha = al * (1 - open);
    polyPath(rrectPts(x0 - 4, -hbE * 1.04, cw + 4, hbE * 2.08, 6, 3), true); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke();
    for (let y = -hbE + 14; y < hbE - 8; y += 14) { polyPath([[x0 + 3, y], [x0 + cw - 6, y]], false); hair(PAL.inner); ctx.stroke(); }
    ctx.restore();
  }
  if (open > 0.01) {
    ctx.save(); ctx.globalAlpha = al * open;
    ctx.beginPath(); ctx.ellipse(x0, 0, 26 * open + 4, hbE, 0, 0, TAU); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x0 + 3, 0, 16 * open + 2, hbE - 12, 0, 0, TAU); hair(PAL.inner); ctx.stroke();
    ctx.restore();
  }
  // the rolled-up end (a small spiral roll)
  if (roll > 0.01) {
    const rr = hbE * 0.42 * roll + 8;
    ctx.beginPath(); ctx.ellipse(x0 - rr * 0.6, 0, rr * 0.8, hbE * 1.02, 0, 0, TAU); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x0 - rr * 0.6, 0, rr * 0.45, hbE * 0.7, 0, 0, TAU); hair(PAL.inner); ctx.stroke();
  }
  // the printed label on the outside (fades while x-rayed): a rounded band + a wave + "KEM" (inner hairlines only)
  if ((o.label ?? true) && xray < 0.99) {
    ctx.save(); ctx.globalAlpha = al * (1 - xray);
    const lx = lerp(x0, L / 2, 0.22), lw = (L / 2 - lx) * 0.62;
    polyPath(rrectPts(lx, -R * 0.62, lw, R * 1.24, 18, 4), true); hair(PAL.inner); ctx.stroke();
    const Wv = []; for (let i = 0; i <= 24; i++) { const q = i / 24; Wv.push([lx + 20 + q * (lw - 40), R * 0.32 + Math.sin(q * 3 * TAU) * 8]); }
    polyPath(Wv, false); hair(PAL.inner); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
  const at = (u, v) => f([lerp(x0, L / 2, (u + 1) / 2), v * tubeHB(o, lerp(x0, L / 2, (u + 1) / 2))]);
  const tip = f([nx1, 0]), c = Math.cos(o.rot ?? 0), s = Math.sin(o.rot ?? 0);
  // ---- the eyes (upright on screen, whatever the rotation), near the cap end of the body
  const eye = at(0.55, (o.rot ?? 0) ? 0 : -0.05);
  if (o.eyes ?? true) {
    ctx.save(); ctx.globalAlpha = al;
    const r = R * 0.62, lk = (o.look ?? 0) * r * 0.16, mood = o.mood ?? 'calm';
    const blink = mod(TT + 0.7, 2.9) < 0.09, [x, y] = eye;
    // a white disc behind the face so the eyes read over the x-ray bands
    ctx.beginPath(); ctx.ellipse(x + lk * 0.5, y + r * 0.12, r * 0.62, r * 0.52, 0, 0, TAU); ctx.fillStyle = PAL.face; ctx.fill();
    for (const ex of [-0.3, 0.3]) {
      ctx.beginPath();
      if (mood === 'strain') { const ox = x + ex * r + lk, sg = ex < 0 ? 1 : -1; polyPath([[ox - sg * r * 0.1, y - r * 0.08], [ox + sg * r * 0.08, y + r * 0.02], [ox - sg * r * 0.1, y + r * 0.12]], false); hair(PAL.accent, 5); ctx.stroke(); continue; }
      if (mood === 'wow') ctx.ellipse(x + ex * r + lk, y, r * 0.1, blink ? r * 0.02 : r * 0.17, 0, 0, TAU);
      else ctx.ellipse(x + ex * r + lk, y + r * 0.02, r * 0.085, blink ? r * 0.02 : r * 0.14, 0, 0, TAU);
      ctx.fillStyle = PAL.accent; ctx.fill();
    }
    ctx.beginPath();
    if (mood === 'wow') ctx.ellipse(x + lk, y + r * 0.36, r * 0.09, r * 0.11, 0, 0, TAU);
    else if (mood === 'strain') { ctx.moveTo(x - r * 0.16 + lk, y + r * 0.36); ctx.lineTo(x + r * 0.16 + lk, y + r * 0.36); }
    else if (mood === 'happy') ctx.arc(x + lk, y + r * 0.2, r * 0.2, 0.15 * Math.PI, 0.85 * Math.PI);
    else ctx.arc(x + lk, y + r * 0.24, r * 0.15, 0.2 * Math.PI, 0.8 * Math.PI);
    hair(PAL.accent, 4); ctx.stroke();
    ctx.restore();
  }
  SPARK_AT = toScreen(...eye);
  return { at, tip, dir: [c, s], eye };
}

// =====================================================================
//  THE RIBBON — the paste that comes out of the nozzle: a white ribbon (width w) with a RED edge band on its
//  left-hand side (as it travels) and a BLUE band on its right-hand side. P = the centre path in screen px, starting
//  at the nozzle mouth. o: { part 0..1 (how much of P is drawn, from the start), al }
//  ribbonMixed(P, w, o): the WRONG picture for the myth (pink-violet swirls): o.swirl 0..1
// =====================================================================
function ribbonPath(P, part = 1) {
  const Q = resample(P, false, 4); let total = 0; for (let i = 1; i < Q.length; i++) total += Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1]);
  const out = [Q[0]]; let acc = 0;
  for (let i = 1; i < Q.length; i++) { const d = Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1]); if (acc + d > total * part) { const k = (total * part - acc) / d; out.push([lerp(Q[i - 1][0], Q[i][0], k), lerp(Q[i - 1][1], Q[i][1], k)]); break; } acc += d; out.push(Q[i]); }
  return out;
}
function offsetPath(P, d) {
  return P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; const nx = (b[1] - a[1]) / L, ny = -(b[0] - a[0]) / L; return [p[0] + nx * d, p[1] + ny * d]; });
}
function pasteRibbon(P, w, o = {}) {
  const Q = ribbonPath(P, clamp(o.part ?? 1)); if (Q.length < 2) return;
  ctx.save(); ctx.globalAlpha = clamp(o.al ?? 1);
  const A = offsetPath(Q, w / 2), B = offsetPath(Q, -w / 2), e = Q[Q.length - 1], e0 = Q[Q.length - 2];
  const ang = Math.atan2(e[1] - e0[1], e[0] - e0[0]);
  const cap = arcPts(e[0], e[1], w / 2, ang - Math.PI / 2, ang + Math.PI / 2, 10);
  const outline = [...A, ...cap, ...B.reverse()];
  polyPath(outline, true); ctx.fillStyle = PAL.face; ctx.fill();
  ctx.save(); polyPath(outline, true); ctx.clip();
  const band = (d0, d1, col) => { const X = offsetPath(Q, d0), Y = offsetPath(Q, d1); polyPath([...X, ...Y.reverse()], true); ctx.fillStyle = col; ctx.fill(); };
  band(w / 2 + 4, w * 0.16, COL.red); band(-w * 0.16, -w / 2 - 4, COL.blue);
  ctx.restore();
  polyPath(outline, true); hair(PAL.edge); ctx.stroke();
  ctx.restore();
}

// =====================================================================
//  TOP-DOWN "PIZZA": the tube's opening seen from above while it fills. 6 slices; the RED slice centred on angle
//  o.red (radians, screen; default 0 = toward +x / right), the BLUE slice opposite, 4 white slices between.
//  pizzaSlices(cx, cy, r, { k (grow 0..1), spin (rad), al })
// =====================================================================
function pizzaSlices(cx, cy, r, o = {}) {
  const k = clamp(o.k ?? 1); if (k <= 0.01) return;
  const red = (o.red ?? 0) + (o.spin ?? 0), rr = r * k;
  ctx.save(); ctx.globalAlpha = clamp(o.al ?? 1);
  ctx.beginPath(); ctx.arc(cx, cy, rr + 10, 0, TAU); ctx.fillStyle = PAL.face; ctx.fill(); hair(PAL.edge); ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a0 = red - Math.PI / 6 + i * Math.PI / 3, a1 = a0 + Math.PI / 3;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, rr, a0, a1); ctx.closePath();
    ctx.fillStyle = i === 0 ? COL.red : i === 3 ? COL.blue : PAL.face; ctx.fill(); hair(PAL.inner); ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(cx, cy, rr, 0, TAU); hair(PAL.edge); ctx.stroke();
  ctx.restore();
}

// =====================================================================
//  THE FILLING NOZZLE (factory): a vertical pipe (half-width hw) from yTop down to yTip at x, with THREE channels
//  side by side: BLUE (left) · WHITE (middle) · RED (right) — matching the standing tube (red on its right).
//  o: { flow 0..1 (paste moving down the channels: little chevrons travel down), al }. Returns the tip point.
// =====================================================================
function fillNozzle(x, yTop, yTip, o = {}) {
  const hw = o.hw ?? 52, al = clamp(o.al ?? 1), flow = clamp(o.flow ?? 0);
  ctx.save(); ctx.globalAlpha = al;
  // the pump body above (an iso-ish block) and the pipe
  polyPath(rrectPts(x - hw, yTop, 2 * hw, yTip - yTop, 10, 3), true); ctx.fillStyle = PAL.face; ctx.fill();
  const third = (2 * hw - 12) / 3;
  const ch = (i, col) => { const x0 = x - hw + 6 + i * third; ctx.fillStyle = col; ctx.fillRect(x0 + 3, yTop + 6, third - 6, yTip - yTop - 10); };
  ch(0, COL.blueL); ch(2, COL.redL);
  // chevrons travelling down each channel while it pumps
  if (flow > 0.01) for (let i = 0; i < 3; i++) {
    const cxh = x - hw + 6 + (i + 0.5) * third, col = [COL.blue, PAL.edge, COL.red][i];
    for (let j = 0; j < 3; j++) {
      const y = yTop + 30 + mod(TT * 120 + j * 70 + i * 20, Math.max(60, yTip - yTop - 50));
      ctx.save(); ctx.globalAlpha = al * flow; polyPath([[cxh - 12, y - 8], [cxh, y + 4], [cxh + 12, y - 8]], false); hair(col, 4); ctx.stroke(); ctx.restore();
    }
  }
  for (let i = 1; i < 3; i++) { const xx = x - hw + 6 + i * third; polyPath([[xx, yTop + 4], [xx, yTip - 4]], false); hair(PAL.inner); ctx.stroke(); }
  polyPath(rrectPts(x - hw, yTop, 2 * hw, yTip - yTop, 10, 3), true); hair(PAL.edge); ctx.stroke();
  ctx.restore();
  return [x, yTip];
}
