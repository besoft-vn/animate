// =====================================================================
//  SCENES — hook + end: the street. A Honda Wave-class underbone motorbike, side view (we see its RIGHT side:
//  muffler, brake pedal, rear brake rod; the chain runs on the far/left side, seen faintly through the cast wheel).
//  The bike faces RIGHT and rides RIGHT; it stays put in the frame and the world slides LEFT around it:
//  road dashes + houses move left, the wheels turn CLOCKWISE with angle = distance / tyre radius (no slip).
//  ONE scale for the whole bike: RD_S px per mm (Wave 110: wheelbase 1227 mm, 70/90-17 front, 80/90-17 rear,
//  length 1919 mm, seat 760 mm, ground clearance ~135 mm). The ENGINE (crankcase + forward-inclined finned cylinder,
//  80° from vertical) is centred on the bridge circle BR.hookParts.a = BR.camEnd.b = [470, 1050, 110].
//  Sprung parts (frame, body, engine, rider) bob a couple of px on the suspension; the wheels follow the road.
//  Speed is kept low enough that the 5-spoke wheel never strobes backwards on 2s (< 0.5 rad per boil step).
// =====================================================================

const RD_S = 0.37;                                   // px per mm
const RD_EC = [670, 300];                            // the engine's visual centre (mm: x forward of the rear axle, y up)
const RD_OX = BR.hookParts.a[0] - RD_EC[0] * RD_S;   // world x of the rear axle
const RD_GY = BR.hookParts.a[1] + RD_EC[1] * RD_S;   // world y of the ground line
const RD_V = 600;                                    // road speed, px/s
const RD_FA = [1227, 279], RD_RA = [0, 288];         // axles (mm); tyre radii 279 / 288 mm
const RD_RT = { f: 279 * RD_S, r: 288 * RD_S }, RD_RIM = 216 * RD_S;   // 17-inch rim = 432 mm
const RD_CYL = { c: [580, 285], a: 10 * DEG };       // crank centre (mm) + cylinder axis 10° above horizontal (80° from vertical)
const RD_COL = {
  body: '#b9463c', bodyD: '#8e3029', tyre: '#3d3834', black: '#433d38', seat: '#4a3e37', cyl: '#5b5650', finC: '#8a847c',
  shirt: '#8fb6cc', pants: '#56606c', helmet: '#e9c35c', shoe: '#3e352f', chrome: '#e2e0da',
};
const RD_LIGHT = (x0, y0, w, h) => (px, py) => clamp(((px - x0) / w) * 0.55 + ((py - y0) / h) * 0.65 - 0.15);

// ---- small geometry helpers (mm space, y up) ------------------------------------
function RD_ik(A, Bp, l1, l2, side) {
  const dx = Bp[0] - A[0], dy = Bp[1] - A[1], d = Math.min(Math.hypot(dx, dy), l1 + l2 - 1);
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const ux = dx / Math.hypot(dx, dy), uy = dy / Math.hypot(dx, dy);
  return [A[0] + ux * a - uy * h * side, A[1] + uy * a + ux * h * side];
}
// a capsule polygon from A to B (world px) with half-widths w0, w1
function RD_cap(A, Bp, w0, w1, n = 8) {
  const dx = Bp[0] - A[0], dy = Bp[1] - A[1], l = Math.hypot(dx, dy) || 1, ang = Math.atan2(dy, dx), P = [];
  for (let i = 0; i <= n; i++) { const t = ang + Math.PI / 2 - (Math.PI * i) / n; P.push([Bp[0] + Math.cos(t) * w1, Bp[1] + Math.sin(t) * w1]); }
  for (let i = 0; i <= n; i++) { const t = ang - Math.PI / 2 - (Math.PI * i) / n; P.push([A[0] + Math.cos(t) * w0, A[1] + Math.sin(t) * w0]); }
  void l; return P;
}
// a filled ring (annulus) with hatch, outlines inked separately
function RD_ring(cx, cy, r0, r1, o) {
  const outer = ellipsePts(cx, cy, r1, r1, 0, 56), inner = ellipsePts(cx, cy, r0, r0, 0, 48).reverse();
  paint([...outer, outer[0], inner[inner.length - 1], ...inner], { raw: true, line: false, fill: o.fill, key: o.key, tex: o.tex });
}

// ---- the street backdrop: Vietnamese shophouses (nhà ống) far behind, a sidewalk, the road -----------------
const RD_SW = 1000, RD_CURB = 1040;                  // sidewalk top, curb (world y)
const RD_PER = 1700;
const RD_HOUSES = [
  { x: 0, w: 270, fl: 3, fill: '#eadfc6' }, { x: 290, w: 240, fl: 4, fill: '#e3d6bb' }, { x: 545, w: 300, fl: 2, fill: '#ece2cd' },
  { x: 860, w: 250, fl: 3, fill: '#dfd3b8' }, { x: 1125, w: 280, fl: 4, fill: '#e8dcc3' }, { x: 1420, w: 260, fl: 3, fill: '#e2d8c0' },
];
function RD_backdrop(off, key) {
  const sh = off * 0.22, X = (bx) => mod(bx - sh, RD_PER) - 320, line = 'rgba(58,36,23,0.36)', FL = 205;
  for (let i = 0; i < RD_HOUSES.length; i++) {
    const h = RD_HOUSES[i], x = X(h.x), top = RD_SW - h.fl * FL - 40;
    if (x > W + 40 || x + h.w < -40) continue;
    paint(box(x, top, h.w, RD_SW - top), { fill: h.fill, line, w: 2.4, amt: 0.7, key: key + 'h' + i, tex: [{ k: 'hatch', a: 0.8, gap: 10, al: 0.16, dens: RD_LIGHT(x, top, h.w, RD_SW - top) }] });
    ink([[x - 10, top], [x + h.w + 10, top]], { w: 5, color: line, key: key + 'hr' + i, amt: 0.5 });
    // ground floor: a rolled-up shop shutter (dark opening); upper floors: a balcony rail + one tall window/door
    paint(box(x + h.w * 0.14, RD_SW - FL + 40, h.w * 0.72, FL - 40), { fill: '#cdbfa3', line, w: 2, amt: 0.5, key: key + 'hs' + i, tex: [{ k: 'hatch', a: 0, gap: 12, al: 0.22 }] });
    for (let f = 1; f < h.fl; f++) {
      const fy = RD_SW - f * FL - 40;
      paint(box(x + h.w * 0.3, fy - FL + 70, h.w * 0.4, FL - 80), { fill: '#f1e9d8', line: 'rgba(58,36,23,0.26)', w: 2, amt: 0.5, key: key + 'hw' + i + f });
      ink([[x + h.w * 0.08, fy - 4], [x + h.w * 0.92, fy - 4]], { w: 3, color: line, key: key + 'hb' + i + f, amt: 0.5 });
      ink([[x + h.w * 0.08, fy - 44], [x + h.w * 0.92, fy - 44]], { w: 2, color: line, key: key + 'hb2' + i + f, amt: 0.5 });
    }
  }
  // one street tree on the sidewalk
  const tx = mod(820 - sh * 1.6, RD_PER + 600) - 300;
  if (tx > -260 && tx < W + 260) {
    ink([[tx, RD_SW + 6], [tx + 6, 640]], { w: 20, color: '#9c8669', key: key + 'tt', amt: 0.6 });
    paint(ellipsePts(tx, 560, 170, 140, 0, 34), { fill: '#cdd5b0', line, w: 2.4, key: key + 'tc', tex: [{ k: 'hatch', a: 0.8, gap: 9, al: 0.2, dens: RD_LIGHT(tx - 170, 420, 340, 280) }] });
  }
  // sidewalk + curb
  paint(box(-60, RD_SW, W + 120, RD_CURB - RD_SW), { fill: '#ded4c0', line, w: 2.4, amt: 0.5, key: key + 'sw', tex: [{ k: 'hatch', a: 0.15, gap: 10, al: 0.15 }] });
}
function RD_road(scroll, key) {
  paint(box(-60, RD_CURB, W + 120, H - RD_CURB + 60), { fill: '#cbc3b4', key: key + 'rd', w: 3.5, amt: 0.6, tex: [{ k: 'hatch', a: 0.12, gap: 9, al: 0.22, dens: (px, py) => clamp((py - RD_CURB) / 320 + 0.15) }] });
  const gap = 300, len = 150, y = 1212;
  for (let i = -1; i < Math.ceil(W / gap) + 2; i++) {
    const x = mod(i * gap - scroll, gap * (Math.ceil(W / gap) + 3)) - gap;
    paint(box(x, y, len, 14), { fill: '#f4ecd9', key: key + 'd' + i, w: 2.2, amt: 0.5 });
  }
}

// ---- the bike ---------------------------------------------------------------
// o: { d (distance ridden, px; drives the wheels), dx (bike shift in frame, px), dy (sprung bounce, px), glow 0..1, key }
function RD_bike(o) {
  const key = o.key || 'rdb', S = RD_S, dx = o.dx || 0, dy = o.dy || 0, ry = o.rdy ?? dy;
  const P = (x, y) => [RD_OX + dx + x * S, RD_GY - y * S + dy];            // sprung (frame, body, engine)
  const Pu = (x, y) => [RD_OX + dx + x * S, RD_GY - y * S];                // unsprung (wheels, fork sliders)
  const Pr = (x, y) => [RD_OX + dx + x * S, RD_GY - y * S + ry];           // the rider (rides the seat, a hair softer)
  const M = (A, f = P) => A.map((p) => f(p[0], p[1]));
  const fA = Pu(...RD_FA), rA = Pu(...RD_RA);
  const spin = (o.d + dx);                                                // distance the tyres have rolled (px)

  // ground shadow under the bike
  paint(ellipsePts(RD_OX + dx + 610 * S, RD_GY + 4, 760 * S, 12, 0, 40), { fill: 'rgba(58,36,23,0.22)', line: false, key: key + 'sh', tex: [{ k: 'hatch', a: 0.8, gap: 4, al: 0.45 }] });

  // --- far side: the drive chain (left side of the bike), faint, seen through the cast wheel
  {
    const sF = P(505, 300), rF = 32 * S, sR = rA, rR = 86 * S;
    ctx.save(); ctx.globalAlpha = 0.4;
    ink([[sF[0], sF[1] - rF], [sR[0], sR[1] - rR]], { w: 5, color: C.ink, key: key + 'ch1', amt: 0.4 });
    ink([[sF[0], sF[1] + rF], [sR[0], sR[1] + rR]], { w: 5, color: C.ink, key: key + 'ch2', amt: 0.4 });
    ink(ellipsePts(sR[0], sR[1], rR, rR, 0, 30), { closed: true, w: 4, color: C.ink, key: key + 'chs', amt: 0.4 });
    ctx.restore();
  }

  // --- wheels (cast, 5 split spokes; front disc brake, rear drum)
  const wheel = (c, rT, front, k) => {
    const ang = spin / rT, rR = RD_RIM, hub = (front ? 52 : 64) * S;
    RD_ring(c[0], c[1], rR, rT, { fill: RD_COL.tyre, key: key + k + 'ty', tex: [{ k: 'hatch', a: 0.8, gap: 5, al: 0.35, c: '#000' }] });
    ink(ellipsePts(c[0], c[1], rT, rT, 0, 56), { closed: true, w: 3.6, key: key + k + 'tyo', amt: 0.6 });
    ink(ellipsePts(c[0], c[1], rR - 3, rR - 3, 0, 48), { closed: true, w: 7, color: RD_COL.chrome, key: key + k + 'rim', amt: 0.4 });
    ink(ellipsePts(c[0], c[1], rR + 0.5, rR + 0.5, 0, 48), { closed: true, w: 2.4, key: key + k + 'rimo', amt: 0.4 });
    ink(ellipsePts(c[0], c[1], rR - 7, rR - 7, 0, 48), { closed: true, w: 2, key: key + k + 'rimi', amt: 0.4 });
    // spokes: a faint trailing copy first (reads the direction on 2s), then the spokes
    for (const [lag, al] of [[-0.16, 0.25], [0, 1]]) {
      ctx.save(); ctx.globalAlpha = al;
      for (let i = 0; i < 5; i++) {
        const a = ang + lag + i * TAU / 5;
        for (const s of [-1, 1]) {
          const p0 = [c[0] + Math.cos(a) * hub, c[1] + Math.sin(a) * hub], p1 = [c[0] + Math.cos(a + s * 0.15) * (rR - 6), c[1] + Math.sin(a + s * 0.15) * (rR - 6)];
          if (al === 1) ink([p0, p1], { w: 8.5, color: C.ink, key: key + k + 'so' + i + s, amt: 0.3 });
          ink([p0, p1], { w: al === 1 ? 4.5 : 6, color: al === 1 ? '#6c665f' : '#6c665f', key: key + k + 'sp' + i + s, amt: 0.3 });
        }
      }
      ctx.restore();
    }
    // the tyre valve: one asymmetric mark that rolls with the rim
    const va = ang + 0.63; paint(ellipsePts(c[0] + Math.cos(va) * (rR - 4), c[1] + Math.sin(va) * (rR - 4), 3.4, 3.4, 0, 8), { fill: COL.steelD, key: key + k + 'va', w: 1.6, amt: 0.2 });
    if (front) {
      const rd = 110 * S;                                                    // 220 mm disc, 6 vent holes
      RD_ring(c[0], c[1], rd * 0.62, rd, { fill: COL.steel, key: key + k + 'dc', tex: [{ k: 'hatch', a: -0.7, gap: 5, al: 0.3 }] });
      ink(ellipsePts(c[0], c[1], rd, rd, 0, 36), { closed: true, w: 2.6, key: key + k + 'dco', amt: 0.3 });
      for (let i = 0; i < 6; i++) { const a = ang + i * TAU / 6; ink(ellipsePts(c[0] + Math.cos(a) * rd * 0.8, c[1] + Math.sin(a) * rd * 0.8, 2.6, 2.6, 0, 8), { closed: true, w: 2, key: key + k + 'dh' + i, amt: 0.1 }); }
    }
    paint(ellipsePts(c[0], c[1], hub, hub, 0, 28), { fill: front ? COL.steelL : COL.alu, key: key + k + 'hub', w: 2.6, amt: 0.3, tex: [{ k: 'hatch', a: 0.7, gap: 5, al: 0.3, dens: RD_LIGHT(c[0] - hub, c[1] - hub, 2 * hub, 2 * hub) }] });
    paint(ellipsePts(c[0], c[1], 6, 6, 0, 12), { fill: COL.steelD, key: key + k + 'ax', w: 2, amt: 0.1 });
  };
  wheel(rA, RD_RT.r, false, 'rw');
  wheel(fA, RD_RT.f, true, 'fw');

  // --- rear fender (black, inside the body's tail) and swingarm, shock
  {
    const c = [rA[0], rA[1] + dy], r = RD_RT.r + 7;
    ink(arcPts(c[0], c[1], r, -Math.PI * 0.98, -Math.PI * 0.45, 20), { w: 14, color: C.ink, key: key + 'rf0', amt: 0.4 });
    ink(arcPts(c[0], c[1], r, -Math.PI * 0.98, -Math.PI * 0.45, 20), { w: 8, color: RD_COL.black, key: key + 'rf', amt: 0.4 });
  }
  // rear brake rod: from the drum's arm (top of the hub) forward to the brake pedal
  const arm = [rA[0] + 6, rA[1] - 44 * S], pedalPiv = P(470, 255);
  ink([[rA[0], rA[1] - 20 * S], arm], { w: 6, color: C.ink, key: key + 'bra', amt: 0.2 });
  ink([arm, pedalPiv], { w: 3, color: COL.dark, key: key + 'brr', amt: 0.3 });
  const piv = P(420, 318);
  {
    const ax = rA[0] - piv[0], ay = rA[1] - piv[1], l = Math.hypot(ax, ay), nx = -ay / l, ny = ax / l, w0 = 24 * S, w1 = 17 * S;
    paint([[piv[0] + nx * w0, piv[1] + ny * w0], [rA[0] + nx * w1, rA[1] + ny * w1], [rA[0] - nx * w1, rA[1] - ny * w1], [piv[0] - nx * w0, piv[1] - ny * w0]],
      { fill: RD_COL.black, key: key + 'sa', w: 3, amt: 0.4, tex: [{ k: 'hatch', a: 0.9, gap: 5, al: 0.3, c: '#000' }] });
    paint(ellipsePts(piv[0], piv[1], 9, 9, 0, 12), { fill: COL.steel, key: key + 'sap', w: 2, amt: 0.2 });
  }
  // rear shock: lower eye on the swingarm near the axle, top under the seat; the spring coils follow the bounce
  {
    const lo = [lerp(rA[0], piv[0], 0.1), lerp(rA[1], piv[1], 0.1) - 4], hi = P(95, 640);
    const ux = hi[0] - lo[0], uy = hi[1] - lo[1], l = Math.hypot(ux, uy), tx = ux / l, ty = uy / l, nx = -ty, ny = tx;
    const pt = (s, n) => [lo[0] + tx * s + nx * n, lo[1] + ty * s + ny * n];
    paint([pt(0, -6), pt(l * 0.55, -6), pt(l * 0.55, 6), pt(0, 6)], { fill: COL.steelD, key: key + 'shd', w: 2.4, amt: 0.2 });
    ink([pt(l * 0.4, 0), pt(l, 0)], { w: 5, color: RD_COL.chrome, key: key + 'shr', amt: 0.2 });
    const sp = [], n = 9;
    for (let i = 0; i <= n * 2; i++) sp.push(pt(lerp(l * 0.18, l * 0.88, i / (n * 2)), i % 2 ? 11 : -11));
    ink(sp, { w: 4.2, color: '#9a3a30', key: key + 'shs', amt: 0.2 });
    paint(ellipsePts(lo[0], lo[1], 7, 7, 0, 10), { fill: COL.steel, key: key + 'she', w: 2, amt: 0.1 });
  }

  // --- the ENGINE (sprung): right crankcase cover + clutch dome, finned cylinder pointing forward, head, plug cap
  const cy = RD_CYL, ca = Math.cos(cy.a), sa = Math.sin(cy.a);
  const Cm = (s, n) => [cy.c[0] + ca * s - sa * n, cy.c[1] + sa * s + ca * n];                    // cylinder frame -> mm
  const CP = (s, n) => P(...Cm(s, n));
  {
    // crankcase (right side cover), aluminium
    const cc = [[430, 300], [445, 380], [520, 420], [640, 410], [720, 360], [735, 280], [700, 195], [600, 160], [480, 172], [432, 230]];
    const ccW = M(cc), bb = bbox(ccW);
    paint(ccW, { fill: COL.alu, key: key + 'cc', w: 3.4, amt: 0.6, tex: [{ k: 'hatch', a: 0.8, gap: 6, al: 0.32, dens: RD_LIGHT(bb.x0, bb.y0, bb.x1 - bb.x0, bb.y1 - bb.y0) }] });
    const dm = P(610, 282);
    paint(ellipsePts(dm[0], dm[1], 78 * S, 74 * S, 0, 30), { fill: COL.steelL, key: key + 'cd', w: 2.8, amt: 0.4, tex: [{ k: 'hatch', a: 0.8, gap: 5, al: 0.3, dens: RD_LIGHT(dm[0] - 29, dm[1] - 27, 58, 54) }] });
    for (let i = 0; i < 4; i++) { const a = 0.4 + i * TAU / 4, bp = [dm[0] + Math.cos(a) * 21, dm[1] + Math.sin(a) * 20]; paint(ellipsePts(bp[0], bp[1], 2.6, 2.6, 0, 8), { fill: COL.dark, key: key + 'cb' + i, line: false }); }
    const fc = P(500, 360);                                                    // oil filler cap
    paint(ellipsePts(fc[0], fc[1], 8, 8, 0, 12), { fill: COL.dark, key: key + 'fc', w: 2, amt: 0.2 });
    // kick-start lever folded back along the crankcase top
    ink([P(470, 345), P(395, 392), P(375, 392)], { w: 7, color: COL.dark, key: key + 'ks', amt: 0.3 });
    // cylinder barrel + head (dark), fins perpendicular to the axis (they look almost vertical: the cylinder lies down)
    const barrel = [Cm(105, -70), Cm(258, -70), Cm(258, 70), Cm(105, 70)];
    paint(M(barrel), { fill: RD_COL.cyl, key: key + 'cyb', w: 3, amt: 0.4, tex: [{ k: 'hatch', a: 0.9, gap: 5, al: 0.35, c: '#000' }] });
    for (let k = 0; k < 10; k++) {
      const s = 116 + k * 17.5, half = k < 8 ? 96 : 104;
      paint(M([Cm(s - 4, -half), Cm(s + 4, -half), Cm(s + 4, half), Cm(s - 4, half)]), { fill: RD_COL.finC, key: key + 'fin' + k, w: 2, amt: 0.25, tex: [{ k: 'hatch', a: 0.1, gap: 4, al: 0.25 }] });
    }
    paint(M([Cm(258, -84), Cm(318, -84), Cm(330, -66), Cm(330, 66), Cm(318, 84), Cm(258, 84)]), { fill: COL.aluD, key: key + 'hd', w: 3, amt: 0.4, tex: [{ k: 'hatch', a: 0.9, gap: 5, al: 0.3, dens: RD_LIGHT(...CP(258, 84), 40, 70) }] });
    for (let k = 0; k < 2; k++) { const s = 270 + k * 20; paint(M([Cm(s - 4, -98), Cm(s + 4, -98), Cm(s + 4, 98), Cm(s - 4, 98)]), { fill: RD_COL.finC, key: key + 'hfn' + k, w: 2, amt: 0.25, tex: [{ k: 'hatch', a: 0.1, gap: 4, al: 0.25 }] }); }
    paint(M([Cm(330, -58), Cm(348, -48), Cm(348, 48), Cm(330, 58)]), { fill: COL.steelL, key: key + 'vcov', w: 2.6, amt: 0.3, tex: [{ k: 'hatch', a: 0.9, gap: 5, al: 0.25 }] });
    // the combustion glow inside the head (a hint of the burns; the label carries the true rate)
    const g = o.glow || 0;
    if (g > 0.01) {
      const gc = CP(292, 0);
      paint(M([Cm(262, -62), Cm(318, -62), Cm(318, 62), Cm(262, 62)]), { fill: `rgba(250,190,80,${0.6 * g})`, line: false, key: key + 'gl', raw: true });
      paint(ellipsePts(gc[0], gc[1], 12, 10, 0, 16), { fill: `rgba(255,236,160,${0.8 * g})`, line: false, key: key + 'gl2', raw: true });
    }
    // spark-plug cap on top of the head, HT lead running back up into the body
    const pc0 = CP(292, 84), pc1 = CP(286, 135);
    ink([pc0, pc1], { w: 15, color: C.ink, key: key + 'pc0', amt: 0.2 });
    ink([pc0, pc1], { w: 10, color: RD_COL.black, key: key + 'pc', amt: 0.2 });
    ink([pc1, P(800, 470), P(735, 500)], { w: 4, color: RD_COL.black, key: key + 'ht', amt: 0.4 });
  }

  // --- exhaust: down from the head's underside, under the engine, back up into the muffler on the right side
  {
    const ex = [Cm(292, -84), [884, 205], [858, 162], [790, 140], [600, 134], [440, 146], [350, 178]];
    const exW = M(ex);
    ink(exW, { w: 40 * S + 6, color: C.ink, key: key + 'ex0', amt: 0.5 });
    ink(exW, { w: 40 * S, color: '#7d766e', key: key + 'ex', amt: 0.5 });
    // muffler: a tapered can from (360,175) to (-70,312), chrome heat shield on its front-top
    const a0 = [372, 172], a1 = [-70, 314], L = Math.hypot(a1[0] - a0[0], a1[1] - a0[1]), tx = (a1[0] - a0[0]) / L, ty = (a1[1] - a0[1]) / L, nx = -ty, ny = tx;
    const mp = (s, n) => [a0[0] + tx * s + nx * n, a0[1] + ty * s + ny * n];
    const half = (s) => (s < 70 ? lerp(22, 60, s / 70) : s > L - 30 ? lerp(60, 46, (s - L + 30) / 30) : 60);
    const top = [], bot = [];
    for (let i = 0; i <= 12; i++) { const s = (L * i) / 12; top.push(mp(s, half(s))); bot.push(mp(s, -half(s))); }
    const can = M([...top, ...bot.reverse()]), bb = bbox(can);
    paint(can, { fill: '#6a645d', key: key + 'mf', w: 3.2, amt: 0.4, tex: [{ k: 'hatch', a: 0.75, gap: 5, al: 0.35, c: '#000', dens: (px, py) => clamp((py - bb.y0) / (bb.y1 - bb.y0) + 0.25) }] });
    const shield = [mp(40, 66), mp(L * 0.62, 66), mp(L * 0.6, 18), mp(60, 10)];
    paint(M(shield), { fill: RD_COL.chrome, key: key + 'mfs', w: 2.6, amt: 0.4, tex: [{ k: 'hatch', a: 0.75, gap: 7, al: 0.2 }] });
    for (let i = 0; i < 4; i++) { const h0 = mp(80 + i * 34, 52), h1 = mp(92 + i * 34, 26); ink(M([h0, h1]), { w: 4, color: COL.steelD, key: key + 'mfh' + i, amt: 0.2 }); }
    const tip = mp(L + 26, 4), tb = mp(L - 2, 4);
    ink(M([tb, tip]), { w: 9, color: C.ink, key: key + 'mft0', amt: 0.2 });
    ink(M([tb, tip]), { w: 5, color: COL.steelD, key: key + 'mft', amt: 0.2 });
    RD_TIP = P(...tip);
  }

  // --- footpeg + brake pedal (right side)
  ink([P(470, 252), P(650, 262)], { w: 7, color: C.ink, key: key + 'bp0', amt: 0.3 });
  ink([P(470, 252), P(650, 262)], { w: 3.5, color: COL.steelD, key: key + 'bp', amt: 0.3 });
  ink([P(470, 228), P(575, 228)], { w: 13, color: C.ink, key: key + 'fp0', amt: 0.3 });
  ink([P(470, 228), P(575, 228)], { w: 8, color: RD_COL.black, key: key + 'fp', amt: 0.3 });

  // --- body: one plastic shell — front panel, step-through floor, side cover under the seat, tail
  const body = [
    [915, 928], [928, 862], [958, 782], [993, 702], [1027, 625], [1048, 566], [1008, 520], [952, 482], [890, 448],
    [800, 430], [700, 434], [640, 452], [540, 470], [420, 474], [330, 482], [232, 540], [152, 606], [40, 652], [-120, 662], [-300, 668], [-392, 690],
    [-428, 722], [-418, 760], [-360, 772], [-250, 760], [300, 758], [650, 758], [702, 742],
    [732, 680], [762, 602], [802, 560], [846, 560], [872, 622], [884, 722], [888, 832], [898, 902],
  ];
  {
    const bw = M(body), bb = bbox(bw);
    paint(bw, { fill: RD_COL.body, key: key + 'bd', w: 3.6, amt: 0.7, tex: [{ k: 'hatch', a: 0.8, gap: 6, al: 0.3, dens: RD_LIGHT(bb.x0, bb.y0, bb.x1 - bb.x0, bb.y1 - bb.y0) }, { k: 'pencil', c: '#e47a6a', al: 0.3, per: 160 }] });
    // a dark trim band along the lower edge of the side cover + the floor (the Wave's two-tone body)
    paint(M([[848, 470], [890, 448], [800, 430], [700, 434], [640, 452], [540, 470], [420, 474], [330, 482], [262, 518], [300, 540], [420, 520], [560, 512], [700, 486], [800, 470]]),
      { fill: RD_COL.black, key: key + 'bt', w: 2.6, amt: 0.6, tex: [{ k: 'hatch', a: 0.8, gap: 5, al: 0.3, c: '#000' }] });
    // panel seam + side-cover line
    ink(M([[640, 742], [600, 640], [470, 560], [300, 560]]), { w: 2.4, color: 'rgba(58,36,23,0.55)', key: key + 'bs', amt: 0.6 });
    // tail light
    paint(M([[-428, 722], [-418, 760], [-382, 762], [-392, 720]]), { fill: C.red, key: key + 'tl', w: 2.6, amt: 0.3, tex: [{ k: 'hatch', a: 0.5, gap: 5, al: 0.3 }] });
  }
  // seat
  {
    const st = M([[-262, 760], [-246, 800], [0, 824], [300, 832], [560, 830], [676, 812], [712, 778], [700, 752], [300, 752], [-250, 752]]), bb = bbox(st);
    paint(st, { fill: RD_COL.seat, key: key + 'st', w: 3.4, amt: 0.6, tex: [{ k: 'hatch', a: 0.8, gap: 5, al: 0.35, c: '#000', dens: RD_LIGHT(bb.x0, bb.y0, bb.x1 - bb.x0, bb.y1 - bb.y0) }] });
  }

  // --- front fork (telescopic): chrome stanchion (sprung, top) slides into the slider (unsprung, bottom)
  const fd = [-Math.sin(26.5 * DEG), Math.cos(26.5 * DEG)];                // rake 26.5°
  const F = (s) => [RD_FA[0] + fd[0] * s, RD_FA[1] + fd[1] * s];
  {
    const st0 = P(...F(250)), st1 = P(...F(700));
    ink([st0, st1], { w: 34 * S + 6, color: C.ink, key: key + 'fk0', amt: 0.3 });
    ink([st0, st1], { w: 34 * S, color: RD_COL.chrome, key: key + 'fk', amt: 0.3 });
    const sl0 = Pu(...F(-30)), sl1 = Pu(...F(330));
    ink([sl0, sl1], { w: 48 * S + 6, color: C.ink, key: key + 'fs0', amt: 0.3 });
    ink([sl0, sl1], { w: 48 * S, color: COL.alu, key: key + 'fs', amt: 0.3 });
    // brake caliper on the slider, gripping the disc's rear edge
    const cpC = [fA[0] + Math.cos(-2.45) * 92 * S, fA[1] + Math.sin(-2.45) * 92 * S];
    ctx.save(); ctx.translate(cpC[0], cpC[1]); ctx.rotate(-2.45 + Math.PI / 2);
    paint(rrectPts(-15, -9, 30, 18, 6), { fill: COL.steelD, key: key + 'cal', w: 2.4, amt: 0.2, tex: [{ k: 'hatch', a: 0.8, gap: 4, al: 0.3 }] });
    ctx.restore();
  }
  // front fender, carried by the sliders (unsprung)
  {
    const r = RD_RT.f + 9;
    ink(arcPts(fA[0], fA[1], r, -Math.PI * 0.86, -Math.PI * 0.18, 22), { w: 15, color: C.ink, key: key + 'ff0', amt: 0.4 });
    ink(arcPts(fA[0], fA[1], r, -Math.PI * 0.86, -Math.PI * 0.18, 22), { w: 9, color: RD_COL.body, key: key + 'ff', amt: 0.4 });
  }
  // handlebar cover with the headlight, mirror
  {
    const hc = M([[848, 1000], [878, 1052], [960, 1062], [1030, 1022], [1044, 962], [996, 932], [900, 936]]), bb = bbox(hc);
    paint(hc, { fill: RD_COL.body, key: key + 'hc', w: 3.4, amt: 0.5, tex: [{ k: 'hatch', a: 0.8, gap: 6, al: 0.3, dens: RD_LIGHT(bb.x0, bb.y0, bb.x1 - bb.x0, bb.y1 - bb.y0) }] });
    paint(M([[1022, 1018], [1046, 990], [1046, 960], [1026, 950], [1016, 985]]), { fill: '#f3eedc', key: key + 'hl', w: 2.6, amt: 0.3, tex: [{ k: 'hatch', a: 0.3, gap: 6, al: 0.2 }] });
    ink([P(905, 1040), P(888, 1110)], { w: 4, color: COL.dark, key: key + 'mrs', amt: 0.3 });
    const mc = P(884, 1132);
    paint(ellipsePts(mc[0], mc[1], 7, 16, 0.15, 16), { fill: COL.steelD, key: key + 'mr', w: 2.4, amt: 0.2 });
  }

  // --- the rider (right side): helmet, shirt, trousers; hands on the grips, feet on the pegs
  {
    const hip = [430, 900], ank = [498, 300], sho = [516, 1340], grip = [872, 998];
    const knee = RD_ik(hip, ank, 440, 470, 1), elb = RD_ik(sho, grip, 300, 285, -1);
    const RW = (p) => Pr(p[0], p[1]), PrH = (x, y) => Pr(x, y - 58), RWH = (p) => PrH(p[0], p[1]);
    // far arm (left), just visible behind the torso and handlebar
    {
      const sh2 = RW([544, 1330]), el2 = RW(RD_ik([544, 1330], [900, 1010], 300, 285, -1)), gr2 = RW([900, 1010]);
      ink([sh2, el2, gr2], { w: 30, color: C.ink, key: key + 'fa0', amt: 0.4 }); ink([sh2, el2, gr2], { w: 23, color: '#7aa0b6', key: key + 'fa', amt: 0.4 });
    }
    // thigh + shin (trousers), shoe on the peg
    const H = RW(hip), K = RW(knee), A = RW(ank);
    paint(RD_cap(H, K, 64 * S, 58 * S), { fill: RD_COL.pants, key: key + 'th', w: 3, amt: 0.5, tex: [{ k: 'hatch', a: 0.8, gap: 5, al: 0.3 }] });
    paint(RD_cap(K, A, 55 * S, 44 * S), { fill: RD_COL.pants, key: key + 'sn', w: 3, amt: 0.5, tex: [{ k: 'hatch', a: 0.8, gap: 5, al: 0.32 }] });
    paint(M([[452, 252], [455, 300], [520, 312], [600, 268], [650, 252], [652, 236], [460, 236]], Pr), { fill: RD_COL.shoe, key: key + 'sho', w: 3, amt: 0.4, tex: [{ k: 'hatch', a: 0.8, gap: 4, al: 0.35, c: '#000' }] });
    // torso
    const tor = RD_cap(RW([425, 905]), RW(sho), 150 * S, 125 * S, 10);
    const tb = bbox(tor);
    paint(tor, { fill: RD_COL.shirt, key: key + 'to', w: 3.2, amt: 0.6, tex: [{ k: 'hatch', a: 0.8, gap: 6, al: 0.3, dens: RD_LIGHT(tb.x0, tb.y0, tb.x1 - tb.x0, tb.y1 - tb.y0) }, { k: 'pencil', c: '#c9e1ea', al: 0.35, per: 120 }] });
    // neck + head (face looking ahead) + open-face helmet with a short visor
    const nk = RWH([548, 1468]), hc = RW([560, 1552]);
    ink([RW(sho), nk], { w: 32, color: C.ink, key: key + 'nk0', amt: 0.2 }); ink([RW(sho), nk], { w: 25, color: C.skin, key: key + 'nk', amt: 0.2 });
    const face = M([[548, 1460], [600, 1462], [636, 1490], [648, 1530], [664, 1552], [650, 1566], [652, 1600], [600, 1620], [520, 1600], [500, 1520]], PrH);
    paint(face, { fill: C.skin, key: key + 'fc', w: 3, amt: 0.4, tex: [{ k: 'hatch', a: 0.8, gap: 5, al: 0.22, c: C.skinD }] });
    const hm = M([[470, 1520], [462, 1600], [500, 1672], [570, 1700], [636, 1680], [660, 1630], [700, 1618], [702, 1604], [640, 1596], [560, 1590], [520, 1560], [500, 1500]], PrH), hb = bbox(hm);
    paint(hm, { fill: RD_COL.helmet, key: key + 'hm', w: 3.4, amt: 0.5, tex: [{ k: 'hatch', a: 0.8, gap: 5, al: 0.3, dens: RD_LIGHT(hb.x0, hb.y0, hb.x1 - hb.x0, hb.y1 - hb.y0) }] });
    ink([RWH([600, 1594]), RWH([560, 1470])], { w: 3, color: C.ink, key: key + 'hst', amt: 0.3 });   // chin strap
    const ey = RWH([628, 1568]); paint(ellipsePts(ey[0], ey[1], 2.6, 2.6, 0, 8), { fill: C.ink, line: false, key: key + 'ey' });
    void hc;
    // near arm (right): upper arm, forearm, hand on the grip
    const SH = RW(sho), EL = RW(elb), GR = RW(grip);
    ink([SH, EL, GR], { w: 36, color: C.ink, key: key + 'ar0', amt: 0.4 });
    ink([SH, EL, GR], { w: 28, color: RD_COL.shirt, key: key + 'ar', amt: 0.4 });
    ink([[lerp(EL[0], GR[0], 0.55), lerp(EL[1], GR[1], 0.55)], GR], { w: 21, color: C.skin, key: key + 'fo', amt: 0.3 });   // rolled sleeve: bare forearm
    paint(ellipsePts(GR[0] + 2, GR[1], 12, 11, 0, 14), { fill: C.skin, key: key + 'hn', w: 3, amt: 0.3 });
  }
}
let RD_TIP = [0, 0];

// exhaust shimmer at the muffler tip: ≤ 3 short wavy wisps trailing back (left), fading
function RD_wisps(key) {
  const [x, y] = RD_TIP;
  for (let i = 0; i < 3; i++) {
    const u = mod(TT * 1.6 + i / 3, 1), al = 0.34 * Math.sin(Math.PI * u);
    if (al < 0.02) continue;
    const P = [], len = 26 + 40 * u, x0 = x - 8 - u * 120, y0 = y - u * 16;
    for (let k = 0; k <= 6; k++) P.push([x0 - (len * k) / 6, y0 + Math.sin(k * 1.2 + TT * 7 + i * 2) * (2 + 4 * u)]);
    ink(P, { w: 3, color: `rgba(120,110,100,${al})`, key: key + 'w' + i, amt: 0.6 });
  }
}
// the suspension's small, smooth bob (px): a soft mix of body pitch/heave modes, never above ~2.5 px
const RD_bob = (t) => 1.1 * Math.sin(TAU * 1.45 * t) + 0.7 * Math.sin(TAU * 2.35 * t + 1.3) + 0.4 * Math.sin(TAU * 0.6 * t + 0.4);
// combustion glow: soft pulses (≈ 3 Hz on screen, a hint only) between t0 and t1
const RD_glowAt = (t, t0, t1) => { const a = seg(t, t0, t0 + 0.3) * (1 - seg(t, t1 - 0.3, t1)); const p = 0.5 + 0.5 * Math.sin(TAU * 3 * t); return a * (0.35 + 0.65 * p * p); };

function RD_street(d, o) {
  paperSheet(o.key + 'p', { ruled: false });
  RD_backdrop(d, 'rdbg');
  RD_road(d, 'rdrd');
  RD_bike({ d, dx: o.dx || 0, dy: RD_bob(TT), rdy: RD_bob(TT - 0.06) * 0.9, glow: o.glow || 0, key: 'rdbk' });
  RD_wisps(o.key + 'ws');
}

// =====================================================================
//  1 HOOK — "Động cơ xe máy không đốt xăng liên tục: nó tạo ra hàng chục vụ cháy nhỏ mỗi giây."
//  The bike cruises right. On "nó tạo ra" a label "≈ 25 lần/giây" (single cylinder at 3000 vòng/phút: rpm ÷ 120,
//  research.md) is written on with a leader to the cylinder head; a soft warm glow pulses in the head on
//  "hàng chục vụ cháy". Label + glow gone ≥ 0.25 s before the morph at ET('parts') (circle on the engine).
// =====================================================================
SCENES.hook = function () {
  const d = RD_V * TT;
  const tNo = VW('hook', 'nó'), tHang = VW('hook', 'hàng'), out = ET('parts') - 0.5;
  RD_street(d, { key: 'hk', glow: RD_glowAt(TT, tHang - 0.2, out) });
  const aL = 1 - seg(TT, out - 0.25, out);
  if (TT >= tNo - 0.05 && aL > 0) {
    const tgt = [RD_OX + 846 * RD_S, RD_GY - 432 * RD_S + RD_bob(TT)];   // the plug cap on the head
    label('≈ 25 lần/giây', 560, 860, tgt[0] + 6, tgt[1] - 4, { size: 58, frac: ev(tNo - 0.05, 0.5), al: aL, key: 'hk25', lx: 30, ly: 16 });
  }
  inkTag(TITLES.hook);
};

// =====================================================================
//  10 END — "Bốn kỳ ấy lặp lại hàng chục lần mỗi giây, và chiếc xe lăn bánh."
//  Back on the same street (a later moment); the engine sits on the circle through the morph, the head glows softly on
//  "hàng chục lần", and on "lăn bánh" the bike pulls ahead in the frame (it speeds up: the wheels spin faster too).
// =====================================================================
SCENES.end = function () {
  const d = RD_V * TT + 1300;
  const tLan = VW('end', 'lặp'), tXe = VW('end', 'chiếc');
  const dx = 150 * EZ.io(seg(TT, tXe, DURATION + 0.4));
  RD_street(d, { key: 'en', dx, glow: RD_glowAt(TT, tLan, tXe + 0.3) });
  inkTag(TITLES.end);
};
