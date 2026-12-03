// =====================================================================
//  sc-torso.js — the continuous torso stage, part 1 (owned by the sc-torso agent). Prefix TO_.
//  dome (02) -> full (03) -> up (04) -> down (05): ONE torso cut-away on a pale sky wall, no transitions.
//  All four scenes draw the SAME stage from one time-driven state (TO_stage), so the TORSO STATE CONTRACT holds at
//  every boundary: dome|full breath 0 full 0 · full|up breath 0 full 1 fizz 0 · up|down full 1, no sparks (stem glows)
//  · down|jolt full 1, no sparks, hero 'wow'. Labels sit on the wall (x 60–940), all gone ~0.5 s before ET('jolt').
//  room('#d6e8ee', 1300, PAL.wood) — the same wall sc-hic.js continues with.
// =====================================================================
const TO_WALL = '#d6e8ee';

// ---- cue times (from the voice)
const TO_T = {};
function TO_cues() {
  if (TO_T.ok) return TO_T;
  Object.assign(TO_T, {
    ok: true,
    phoi: VW('dome', 'phổi'), co: VW('dome', 'cơ'), vom: VW('dome', 'vòm'), ha: VW('dome', 'hạ'), hit: VW('dome', 'hít'),
    qua: VW('full', 'quá'), ga: VW('full', 'ga'), cang: VW('full', 'căng'), kich: VW('full', 'kích'),
    tin: VW('up', 'tín'), than: VW('up', 'thân'), trung: VW('up', 'trung'),
    ban: VW('down', 'bắn'), xuong: VW('down', 'xuống'), co2: VW('down', 'cơ'),
  });
  TO_T.upA = ET('up') + 0.06;                      // the up-signal leaves the stomach just after the boundary
  TO_T.out0 = ET('jolt') - 0.8; TO_T.out1 = ET('jolt') - 0.5;   // every label gone by ET('jolt') - 0.5
  return TO_T;
}

// ---- small helpers
const TO_out = (t0 = TO_T.out0, t1 = TO_T.out1) => 1 - EZ.io(seg(TT, t0, t1));
// a leader line from the label towards the thing (write-on from t0), alpha al
function TO_lead(x0, y0, x1, y1, t0, al = 1, key = 'tol') {
  const f = EZ.o2(seg(TT, t0 + 0.1, t0 + 0.45)); if (f <= 0.01 || al <= 0.01) return;
  ink([[x0, y0], [lerp(x0, x1, f), lerp(y0, y1, f)]], { w: 4, color: COL.textD, amt: 0.3, key, alpha: al * 0.8 });
  if (f > 0.98) { ctx.save(); ctx.globalAlpha = al; dot(x1, y1, 7, COL.textD); ctx.restore(); }
}
// a text label (vlabel) with an extra fade-out factor
function TO_lab(str, x, y, t0, size, col, al = 1, align = 'center') {
  if (al <= 0.01) return; vlabel(str, x, y, t0, size, { col, al, align });
}
// a torn paper card with 1–2 lines of text, popping in at t0; left edge at x (or centred if o.center); fades with al
function TO_card(lines, x, y, t0, size, fill, al = 1, o = {}) {
  const s = pop(t0); if (s <= 0.01 || al <= 0.01) return;
  const w = Math.max(...lines.map((l) => handW(l, size))) + size * 0.8, h = lines.length * size * 1.12 + size * 0.5;
  const x0 = o.center ? x - w / 2 : x;
  ctx.save(); ctx.globalAlpha = al;
  ctx.translate(x0 + w / 2, y + h / 2); ctx.rotate(o.rot ?? -0.025); ctx.scale(s, s); ctx.translate(-(x0 + w / 2), -(y + h / 2));
  cut(rect(x0, y, w, h, 4), fill, { key: o.key ?? ('tocard' + lines[0]), tear: 1.2, sb: 8, sy: 5, grain: 0.3 });
  ctx.globalAlpha = al;
  lines.forEach((l, i) => vtext(l, x0 + size * 0.4, y + size * 0.25 + (i + 1) * size * 1.12 - size * 0.22, size, { col: o.col ?? COL.text, align: 'left', al }));
  ctx.restore();
  return w;
}

// ---- the time-driven torso state (one function for all four eras -> continuous by construction)
function TO_state(t) {
  const C = TO_cues();
  // dome: one slow breath IN on "hạ xuống" (diaphragm flattens), hold, breath OUT; 0 again well before ET('full')
  const inh = EZ.io(seg(t, C.ha, C.ha + 1.45)), exh = EZ.io(seg(t, C.hit + 0.25, ET('full') - 0.25));
  const breath = inh * (1 - exh);
  // full: the stomach swells on "quá no"; bubbles on "ga", gone before the end of the era
  const full = EZ.io(seg(t, C.qua, C.qua + 1.1));
  const fizz = EZ.io(seg(t, C.ga, C.ga + 0.5)) * (1 - EZ.io(seg(t, EE('full') - 1.3, EE('full') - 0.6)));
  // up: a spark runs UP the vagus, arriving at the brainstem on "thân"
  const upU = t > C.upA && t < C.than + 0.05 ? EZ.io(seg(t, C.upA, C.than)) : null;
  // down: a spark runs DOWN the phrenic from "bắn", arriving at the diaphragm on the 2nd "cơ"
  const dnU = t > C.ban && t < C.co2 + 0.05 ? EZ.io(seg(t, C.ban, C.co2)) : null;
  // hero face
  let mood = 'calm', look = 0;
  if (t >= C.co && t < C.co + 1.6) { mood = 'happy'; look = 0.6 * Math.sin((t - C.co) * TAU * 1.4) * (1 - seg(t, C.co + 1.1, C.co + 1.6)); }   // "here I am": a wiggle
  if (t >= C.cang && t < ET('up')) mood = t >= C.kich ? 'sad' : 'focus';              // squeezed by the full stomach
  if (t >= ET('up') && t < ET('down')) {                                               // watches the signal go up
    mood = 'focus';
    const sx = upU != null ? polyAt(NERVE_UP, upU)[0] : t < C.upA ? 600 : 462;
    look = lerp(0, clamp((sx - 540) / 160, -1, 1) * 0.8, seg(t, ET('up'), ET('up') + 0.3));
  }
  if (t >= ET('down')) {                                                               // looks up/back at the order coming down
    mood = t >= C.co2 ? 'wow' : 'focus';
    const sx = dnU != null ? polyAt(NERVE_DOWN, dnU)[0] : t < C.ban ? 462 : 420;
    look = clamp((sx - 540) / 160, -1, 1) * 0.8 * (1 - EZ.io(seg(t, C.co2, C.co2 + 0.45)));
  }
  return { breath, full, fizz, up: upU, down: dnU, mood, look, glot: 1, airIn: 0 };
}

// ---- BLUE air: in through the mouth, down the airway (head grows from C.ha; tail follows on the out-breath)
function TO_air(t) {
  const C = TO_T;
  const u1 = EZ.io(seg(t, C.ha + 0.05, C.ha + 1.35)), u0 = EZ.i2(seg(t, C.hit + 0.3, C.hit + 0.95));
  const al = 1 - seg(t, C.hit + 0.55, C.hit + 0.95);
  if (u1 <= 0.01 || al <= 0.01 || u1 - u0 < 0.02) return;
  const PATH = [[840, 520], [740, 545], ...AIRWAY];
  const P = polyPart(PATH, u0, u1, 30), ph = TT * 8;
  const Q = P.map(([px, py], i) => { const j = P[Math.min(P.length - 1, i + 1)], h = P[Math.max(0, i - 1)], dx = j[0] - h[0], dy = j[1] - h[1], l = Math.hypot(dx, dy) || 1; const w = Math.sin(i * 0.9 - ph) * 7; return [px - dy / l * w, py + dx / l * w]; });
  ink(Q, { w: 12, color: COL.air, amt: 0.2, key: 'toai', alpha: al });
  const e = Q[Q.length - 1], f = Q[Math.max(0, Q.length - 4)], ux = e[0] - f[0], uy = e[1] - f[1], l = Math.hypot(ux, uy) || 1, nx = -uy / l, ny = ux / l, hl = 26;
  ink([[e[0] - ux / l * hl + nx * hl * 0.6, e[1] - uy / l * hl + ny * hl * 0.6], e, [e[0] - ux / l * hl - nx * hl * 0.6, e[1] - uy / l * hl - ny * hl * 0.6]], { w: 12, color: COL.air, amt: 0.2, key: 'toaih', alpha: al });
}

// ---- the whole stage at time TT (all four scenes call this)
function TO_stage() {
  const C = TO_cues(), t = TT, S = TO_state(t);
  room(TO_WALL, 1300, PAL.wood);
  torsoSide({ breath: S.breath, full: S.full, fizz: S.fizz, up: S.up, down: S.down, glot: 1, airIn: 0, mood: S.mood, look: S.look, labels: false });

  // ---------------- dome extras
  // "cơ hoành": the hero glows — two coral rings ripple out from it
  for (let k = 0; k < 2; k++) {
    const u = seg(t, C.co + 0.1 + k * 0.55, C.co + 1.1 + k * 0.55); if (u <= 0 || u >= 1) continue;
    ctx.save(); ctx.globalAlpha = 0.75 * (1 - u); ctx.strokeStyle = COL.dia; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.ellipse(540, 1050, 190 + 70 * u, 70 + 40 * u, 0, 0, TAU); ctx.stroke(); ctx.restore();
  }
  // "vòm": a coral outline traces the dome shape just above the hero, then fades
  {
    const f = EZ.io(seg(t, C.vom - 0.05, C.vom + 0.7)), al = 1 - seg(t, C.ha - 0.5, C.ha);
    if (f > 0.01 && al > 0.01) {
      const P = diaPts(540, 1050, 105, 0).slice(0, 41).map(([x, y]) => [x, y - 26]);
      ink(P, { w: 7, color: COL.diaD, amt: 0.3, key: 'tovom', frac: f, alpha: al * 0.85 });
    }
  }
  // "hạ xuống": a small coral arrow pointing DOWN beside the hero (left wall), while it flattens
  {
    const f = EZ.o2(seg(t, C.ha, C.ha + 0.6)), al = 1 - seg(t, C.hit + 0.2, C.hit + 0.7);
    if (f > 0.01 && al > 0.01) {
      const bob = 6 * Math.sin((t - C.ha) * TAU * 0.9);
      simpleArrow(232, 975 + bob, 232, 1085 + bob, { part: f, col: COL.diaD, w: 10, head: 28, al, key: 'todn' });
    }
  }
  TO_air(t);

  // ---------------- full extras: the vagus near the stomach flickers + a yellow zap at TS.stomN on "kích thích"
  if (t >= C.kich && t < ET('up') - 0.25) {
    const fl = 0.55 + 0.45 * Math.sin((t - C.kich) * TAU * 3.2), fade = 1 - seg(t, ET('up') - 0.7, ET('up') - 0.25);
    ink(polyPart(NERVE_UP, 0, 0.32, 12), { w: 12, color: COL.nerve, amt: 0.2, key: 'tovf', alpha: fl * fade });
    // a zap that re-fires every 0.8 s: 4 short rays around TS.stomN
    const u = mod(t - C.kich, 0.8) / 0.8, [zx, zy] = TS.stomN;
    if (u < 0.55) {
      const g = EZ.o2(u / 0.55), a = (1 - u / 0.55) * fade;
      for (let i = 0; i < 4; i++) {
        const an = -Math.PI * 0.95 + i * Math.PI * 0.32, r0 = 26 + 14 * g, r1 = r0 + 34;
        ink([[zx + Math.cos(an) * r0, zy + Math.sin(an) * r0], [zx + Math.cos(an) * (r0 + r1) / 2 + 6, zy + Math.sin(an) * (r0 + r1) / 2], [zx + Math.cos(an) * r1, zy + Math.sin(an) * r1]], { w: 8, color: COL.nerve, amt: 0.2, key: 'tozp' + i, alpha: a });
      }
    }
  }

  // ---------------- up/down extras: the brainstem lights up (yellow ring) when the signal arrives; dims as the order leaves
  {
    const on = pop(C.than, SPRING.smooth), off = 1 - EZ.io(seg(t, C.ban + 0.6, C.ban + 1.6));
    const g = clamp(on) * off;
    if (g > 0.01) {
      const pu = 1 + 0.06 * Math.sin((t - C.than) * TAU * 0.9);
      ctx.save(); ctx.globalAlpha = g; ctx.shadowColor = 'rgba(242,194,48,0.9)'; ctx.shadowBlur = 22;
      ctx.strokeStyle = COL.nerve; ctx.lineWidth = 9; ctx.beginPath(); ctx.ellipse(464, 562, 46 * pu, 62 * pu, 0, 0, TAU); ctx.stroke(); ctx.restore();
    }
  }
  // the order arrives: a yellow flash where the phrenic meets the diaphragm
  {
    const u = seg(t, C.co2, C.co2 + 0.5);
    if (u > 0 && u < 1) {
      const [dx, dy] = TS.diaN;
      ctx.save(); ctx.globalAlpha = 1 - u; ctx.strokeStyle = COL.nerve; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.arc(dx, dy, 24 + 40 * EZ.o2(u), 0, TAU); ctx.stroke(); ctx.restore();
    }
  }

  // ---------------- labels (on the wall)
  const out = TO_out();
  const domeOut = 1 - EZ.io(seg(t, ET('full') - 0.55, ET('full') - 0.3));
  // "phổi" (left) -> lung
  TO_lab('phổi', 92, 862, C.phoi, 58, COL.text, domeOut, 'left');
  TO_lead(212, 846, 392, 872, C.phoi, domeOut * clamp(pop(C.phoi, SPRING.smooth)), 'tolphoi');
  // "cơ hoành" (coral, bottom-left) -> the hero; stays until the jolt clean-up
  TO_lab('cơ hoành', 70, 1196, C.co, 58, COL.diaD, out, 'left');
  TO_lead(270, 1150, 392, 1094, C.co, out * clamp(pop(C.co, SPRING.smooth)), 'tolco');
  // "hít vào" (blue, top-right, next to the air coming in)
  TO_lab('hít vào', 935, 470, C.ha + 0.25, 58, COL.airD, domeOut, 'right');
  // "dạ dày" (mustard, right of the stomach) — fades once the order heads down
  const midOut = 1 - EZ.io(seg(t, C.xuong, C.xuong + 0.4));
  TO_lab('dạ dày', 935, 1238, C.qua + 0.2, 56, COL.stomD, Math.min(out, midOut), 'right');
  // "dây thần kinh" (yellow card, right, above the shoulder) -> the vagus
  {
    const al = Math.min(out, midOut), w = handW('dây thần kinh', 50) + 50 * 0.8, x0 = 936 - w;
    TO_card(['dây thần kinh'], x0, 628, C.kich, 50, COL.nerveL, al, { key: 'tocvg' });
    TO_lead(x0 + w * 0.6, 712, 716, 808, C.kich, al * clamp(pop(C.kich, SPRING.smooth)), 'tolvg');
  }
  // "thân não" (left of the head) -> brainstem
  TO_lab('thân não', 70, 548, C.than, 56, COL.text, out, 'left');
  TO_lead(278, 532, 412, 566, C.than, out * clamp(pop(C.than, SPRING.smooth)), 'tolst');
  // "trung tâm nấc" (paper tag under it)
  TO_card(['trung tâm nấc'], 64, 586, C.trung, 52, '#fbf6ea', out, { key: 'toctt', rot: 0.02 });
  // "dây thần kinh hoành" (yellow card, 2 lines, left of the phrenic nerve)
  TO_card(['dây thần', 'kinh hoành'], 64, 860, C.xuong, 52, COL.nerveL, out, { key: 'tocph', rot: -0.02 });
}

// ---------------------------------------------------------------------
SCENES.dome = function () {
  TO_stage();
  const C = TO_T;
  viTag('02', 'hít vào');
  if (TT < C.ha - 0.1) viCaption(['cơ hoành: tấm cơ hình vòm'], [0, 'cơ hoành'], { at: C.co - E0, col: COL.diaL });
  else viCaption(['hạ xuống → hít vào'], [0, 'hít vào'], { at: C.ha - 0.05 - E0, col: COL.airL });
};
SCENES.full = function () {
  TO_stage();
  viTag('03', 'dạ dày');
  viCaption(['dạ dày căng → kích thích'], [0, 'dạ dày'], { at: 0.6, col: COL.stomL });
};
SCENES.up = function () {
  TO_stage();
  viTag('04', 'đi lên');
  viCaption(['tín hiệu → thân não'], [0, 'thân não'], { at: 0.6, col: COL.nerveL });
};
SCENES.down = function () {
  TO_stage();
  viTag('05', 'xuống');
  viCaption(['lệnh → cơ hoành'], [0, 'cơ hoành'], { at: 0.6, col: COL.diaL });
};
