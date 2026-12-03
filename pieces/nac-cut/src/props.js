// =====================================================================
//  PROPS — nấc cụt (director's shared helpers; scene agents use them, never edit them)
//  Style: cut-paper (torn shapes, soft shadows) — KHUNG HÌNH GỌN: flat fills, very light grain (grainIn is overridden
//  below: no stipple dots), no dotted patterns (pat.dots banned), ≤ 12 small objects per frame, each r ≥ 18,
//  ≤ 1 small-particle effect per scene. Text: Pangolin only (Vietnamese glyphs), never boils.
//  Colour = one meaning:  CORAL (COL.dia*)   = the diaphragm (cơ hoành) = the HERO only
//                         BLUE (COL.air*)    = air (breathed in, rushing in) only
//                         YELLOW (COL.nerve*) = nerves + nerve signals (dây thần kinh, the reflex arc) only
//                         PURPLE (COL.glot*) = the glottis / vocal folds (thanh môn) and the "hức" sound only
//                         MUSTARD (COL.stom*) = the stomach (dạ dày) + food/drink inside it only
//                         neutrals (cream, wood, pale rose lungs/body, navy text, PAL.ink lines) = everything else
// =====================================================================
const COL = {
  dia: '#e8705e', diaD: '#b9483a', diaL: '#f6b7a9',
  air: '#4c8fd0', airD: '#2f6aa8', airL: '#d4e7f6',
  nerve: '#f2c230', nerveD: '#c99a1c', nerveL: '#fbe7a2',
  glot: '#8c6fd6', glotD: '#634aa8', glotL: '#d9cff4',
  stom: '#d9a441', stomD: '#a97a22', stomL: '#f1d79a',
  lung: '#f1d6d0', lungD: '#d9aaa2', body: '#f7e4d6', bodyD: '#e2c2ad', brain: '#efe0ea', brainD: '#cdb6c6',
  text: '#2a1d18', textD: '#6a5a50', mouth: '#5a1f26', tongue: '#e8707a',
};
const VFONT = HAND;

// ---- KHUNG HÌNH GỌN: replace the kit's grain (thousands of stipple dots per shape) with a few soft fibres only
function grainIn(bb, key, k = 1) {
  pencil(bb, { key: key + 'fb', c: '#ffffff', al: 0.08, per: 1400, len: 30, w: 1, a: -0.35, max: 260 });
}
STYLE.post = () => grain({ n: 220, dark: 'rgba(70,45,25,0.06)', light: 'rgba(255,250,236,0.08)' });

// a spring-in 0..1 from time t0 (overshoots a hair), 0 before t0
const pop = (t0, p = SPRING.playful) => (TT < t0 ? 0 : springEase(TT - t0, p.k, p.d));

// ---- screen/world text (Pangolin, no boil). o: { col, align, al, weight }
function vtext(str, x, y, size = 54, o = {}) {
  ctx.save(); ctx.globalAlpha = clamp(o.al ?? 1);
  ctx.font = `${o.weight ?? 400} ${size}px ${VFONT}`; ctx.fillStyle = o.col ?? COL.text;
  ctx.textAlign = o.align ?? 'center'; ctx.textBaseline = 'alphabetic';
  ctx.fillText(str, x, y); const w = ctx.measureText(str).width; ctx.restore(); return w;
}
// a label that springs in at t0 (rises 14 px, fades in). Text must be ≥ 50 px and inside x 60–940.
function vlabel(str, x, y, t0, size = 54, o = {}) {
  const a = clamp(pop(t0, SPRING.smooth)); if (a <= 0.001) return;
  vtext(str, x, y + (1 - a) * 14, size, { ...o, al: a * (o.al ?? 1) });
}
// a torn paper tag with text that pops in at t0 (kit tag); o: { fill, color, rot, tape }
function ptag(str, x, y, t0, size = 54, o = {}) {
  const s = pop(t0); if (s <= 0.01) return;
  tag(str, x, y, size, { ...o, s });
}

// ---- the scene tag top-left (number + rule + label), drawn at screen size after the camera
function viTagDraw(num, label, now) {
  const a = now ? 1 : clamp(pop(E0 + 0.15, SPRING.smooth));
  if (a <= 0.001) return;
  ctx.save(); ctx.globalAlpha = a;
  ctx.font = `400 40px ${VFONT}`; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = COL.textD; ctx.fillText(num, 70, 330); const w = ctx.measureText(num).width;
  ctx.strokeStyle = COL.textD; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(70 + w + 16, 318); ctx.lineTo(70 + w + 16 + 50 * a, 318); ctx.stroke();
  ctx.font = `400 54px ${VFONT}`; ctx.fillStyle = COL.text; ctx.fillText(label, 70 + w + 84, 332);
  ctx.restore();
}
const viTag = (num, label) => { const f = () => viTagDraw(num, label, false); if (DEFER) DEFER.push(f); else f(); };
const viTagNow = (num, label) => { const f = () => viTagDraw(num, label, true); if (DEFER) DEFER.push(f); else f(); };
// ---- the caption on a cream paper strip (≤ 2 short lines, y ≈ 1300–1450; one highlighted word optional)
// lines: ['dòng 1', 'dòng 2'], hi: [lineIndex, 'word'], o: { at (s after era start), col (highlight colour), now }
function viCaptionDraw(lines, hi, o) {
  const a = o.now ? 1 : clamp(pop(E0 + (o.at ?? 0.5), SPRING.smooth));
  if (a <= 0.001) return;
  ctx.save(); ctx.globalAlpha = a; ctx.font = `400 60px ${VFONT}`; ctx.textBaseline = 'alphabetic';
  const wmax = Math.max(...lines.map((s) => ctx.measureText(s).width));
  const y0 = 1300 + (1 - a) * 16, h = 40 + lines.length * 72;
  ctx.save(); ctx.shadowColor = 'rgba(35,20,10,0.22)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 5;
  trace(torn(rect(CX - wmax / 2 - 34, y0, wmax + 68, h, 4), 'capstrip' + lines.length, 1.4), true); ctx.fillStyle = '#fbf6ea'; ctx.fill(); ctx.restore();
  lines.forEach((s, i) => {
    const y = y0 + 76 + i * 72, w = ctx.measureText(s).width, x = CX - w / 2;
    if (hi && hi[0] === i && s.includes(hi[1])) {
      const k = s.indexOf(hi[1]), pre = ctx.measureText(s.slice(0, k)).width, hw = ctx.measureText(hi[1]).width;
      ctx.fillStyle = o.col ?? COL.heatL; ctx.fillRect(x + pre - 8, y - 48, hw + 16, 62);
    }
    ctx.fillStyle = COL.text; ctx.textAlign = 'left'; ctx.fillText(s, x, y);
  });
  ctx.restore();
}
const viCaption = (lines, hi, o = {}) => { const f = () => viCaptionDraw(lines, hi, o); if (DEFER) DEFER.push(f); else f(); };
// =====================================================================
//  THE HERO — the diaphragm ("cơ hoành"): a CORAL paper dome (a wide arch-shaped band of muscle) with a face.
//  heroDia(x, y, r, { pull 0..1, jolt 0..1, mood: 'calm'|'wow'|'happy'|'focus'|'sad'|'shock', look -1..1, key })
//  (x, y) = centre of the face (on the top of the dome); r = scale: the dome spans x ± 1.6 r, its top is ≈ y − 0.45 r,
//  its feet ≈ y + 0.55 r. pull 0 = relaxed (high dome, breath out); pull 1 = contracted (FLATTER and lower by ≈ 0.3 r —
//  this is what pulls air into the lungs). jolt 0..1 = a sudden spasm: the dome snaps flat AND shudders (2 quick
//  shakes), the face goes 'shock' when jolt > 0.5. Use joltCurve(t, t0) for one hiccup spasm (snap ≈ 0.12 s, recover
//  ≈ 0.6 s). The face moves with the dome top.
// =====================================================================
function diaPts(x, y, r, pull = 0, n = 40) {
  const P = [], top = -0.45 + 0.32 * pull, w = 1.6 + 0.06 * pull, th = 0.6 - 0.1 * pull;
  for (let i = 0; i <= n; i++) {                       // the upper (outer) edge, left -> right
    const u = i / n, xx = lerp(-w, w, u), k = 1 - Math.pow(Math.abs(xx / w), 2.2);
    P.push([x + xx * r, y + (0.55 + (top - 0.55) * k) * r]);
  }
  for (let i = n; i >= 0; i--) {                       // the lower (inner) edge, right -> left
    const u = i / n, xx = lerp(-w + 0.12, w - 0.12, u), k = 1 - Math.pow(Math.abs(xx / (w - 0.12)), 2.2);
    P.push([x + xx * r, y + (0.55 + 0.02 + (top + th - 0.55) * k) * r]);
  }
  return P;
}
function joltCurve(t, t0, snap = 0.12, rec = 0.6) {
  const u = t - t0; if (u <= 0 || u >= snap + rec) return 0;
  return u < snap ? EZ.o2(u / snap) : 1 - EZ.io((u - snap) / rec);
}
function heroDia(x, y, r = 70, o = {}) {
  const jolt = clamp(o.jolt ?? 0), pull = clamp(Math.max(o.pull ?? 0, jolt)), key = o.key ?? 'dia';
  const sh = jolt > 0.05 ? Math.sin(TT * TAU * 11) * r * 0.05 * jolt : 0;   // shudder during a spasm
  y += Math.sin(TT * TAU * 0.5 + (o.ph ?? 0)) * r * 0.03 * (1 - jolt);      // idle bob
  x += sh;
  const P = diaPts(x, y, r, pull);
  cut(P, COL.dia, { key: key + 'b', tear: 0.6, sb: 9, sy: 5, grain: 0.5, crayon: COL.diaD, crAl: 0.16, crPer: 70 });
  // muscle fibres: 4 soft curved strokes along the band
  for (let i = -2; i <= 2; i++) if (i) {
    const xx = i * 0.55, k = 1 - Math.pow(Math.abs(xx / 1.6), 2.2), yy = y + (0.55 + (-0.45 + 0.32 * pull - 0.55) * k) * r + 0.3 * r;
    ink([[x + (xx - 0.12) * r, yy + 0.04 * r * Math.sign(i)], [x + (xx + 0.12) * r, yy - 0.04 * r * Math.sign(i)]], { w: Math.max(2.5, r * 0.04), color: COL.diaD, amt: 0.2, key: key + 'fb' + i });
  }
  // face on the top of the dome
  const fy = y + (-0.45 + 0.32 * pull) * r + 0.26 * r, s = r / 52, lk = (o.look ?? 0) * r * 0.12, I = PAL.ink;
  const mood = jolt > 0.5 ? 'shock' : (o.mood ?? 'calm');
  const blink = mod(TT + (o.ph ?? 0) * 0.3, 3.3) < 0.1;
  for (const ex of [-0.36, 0.36]) {
    const cx = x + ex * r + lk;
    if (mood === 'happy') ink(arcPts(cx, fy + 5 * s, 8 * s, Math.PI * 1.15, Math.PI * 1.85, 8), { w: 3.6 * s, color: I, amt: 0.2, key: key + 'e' + ex });
    else if (mood === 'shock') { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, fy, 9 * s, 0, TAU); ctx.fill(); dot(cx, fy, 4.5 * s, I); }
    else if (blink) ink([[cx - 7 * s, fy], [cx + 7 * s, fy]], { w: 3.6 * s, color: I, amt: 0.2, key: key + 'bl' + ex });
    else { dot(cx, fy, (mood === 'wow' ? 7.5 : 6.2) * s, I); dot(cx + 2.2 * s, fy - 2.4 * s, 2.2 * s, '#fff'); }
  }
  ctx.fillStyle = 'rgba(255,240,235,0.45)'; ctx.beginPath(); ctx.ellipse(x - r * 0.62, fy + 10 * s, 8 * s, 4.5 * s, 0, 0, TAU); ctx.ellipse(x + r * 0.62, fy + 10 * s, 8 * s, 4.5 * s, 0, 0, TAU); ctx.fill();
  const my = fy + 16 * s;
  if (mood === 'shock' || mood === 'wow') { ctx.fillStyle = COL.mouth; ctx.beginPath(); ctx.ellipse(x + lk, my + 2 * s, 6 * s, 8 * s, 0, 0, TAU); ctx.fill(); }
  else if (mood === 'sad') ink(arcPts(x + lk, my + 9 * s, 9 * s, Math.PI * 1.2, Math.PI * 1.8, 8), { w: 3.4 * s, color: I, amt: 0.2, key: key + 'ms' });
  else if (mood === 'focus') ink([[x - 8 * s + lk, my], [x + 8 * s + lk, my]], { w: 3.4 * s, color: I, amt: 0.2, key: key + 'mf' });
  else ink(arcPts(x + lk, my - 7 * s, 9 * s, Math.PI * 0.2, Math.PI * 0.8, 8), { w: 3.4 * s, color: I, amt: 0.2, key: key + 'mc' });
  SPARK_AT = toScreen(x, y);
}
STYLE.hero = (x, y, r, o = {}) => heroDia(x, y, r, { mood: 'calm', key: 'hero' + (o.key ?? '') });
STYLE.heroPts = (x, y, r, n = 96) => { const P = diaPts(x, y, r, 0, Math.floor(n / 2) - 1); return P; };
STYLE.heroColor = COL.dia;

// =====================================================================
//  THE STAGE — torsoSide(o): a cut-away SIDE VIEW of a person's head, neck and chest, FACING RIGHT, on whatever wall
//  the scene painted first. Fixed anatomy (all scenes share it — never redraw these parts yourself):
//    head centre TS.head = [520, 470] (face to the right, mouth TS.mouth = [672, 560]); the brain (pale lilac) with the
//    BRAINSTEM TS.stem = [462, 585] (a stalk at the base of the brain, label "thân não")
//    the airway: from the back of the mouth down the throat to the lungs; the GLOTTIS (vocal folds, PURPLE) at
//    TS.glot = [560, 690] (label "thanh môn"); glot 1 = open (two folds apart), 0 = snapped shut
//    the lung (pale rose) x 380–700, y 760–1010, inflates with `breath`
//    the HERO diaphragm under the lung: heroDia at TS.dia = [540, 1050, 105] (pull = breath unless given)
//    the stomach (MUSTARD) under the diaphragm, front: TS.stom = [650, 1150] (rx 112, ry 66); `full` 0..1 swells it
//    the nerves (YELLOW): the phrenic (dây thần kinh hoành) from the neck TS.neckN = [470, 660] down the BACK (left) of the chest
//    to the diaphragm TS.diaN = [420, 1030]; the vagus (dây phế vị) from the brainstem down the FRONT (right) of the chest to the stomach TS.stomN = [600, 1100].
//  o: { breath 0..1, pull (default breath), jolt 0..1, glot 0..1 (default 1 = open), full 0..1, fizz 0..1 (3–5 big
//       bubbles in the stomach), up 0..1 (a signal travelling UP the vagus: stomach -> brainstem), down 0..1 (a signal
//       travelling DOWN the phrenic: brainstem -> diaphragm), airIn 0..1 (BLUE air arrows rushing in through the mouth
//       and down the throat: 0..1 = how far the stream has reached), hic 0..1 (the "hức": purple burst at the glottis),
//       mood (the HERO's face), look, face: 'calm'|'hic'|'happy'|'hold' (the PERSON's face), cheeks 0..1 (puffed:
//       holding breath), nerves 0..1 (draw the two nerve lines; default 1), labels: false to hide the built-in tiny
//       labels (scenes add their own vlabel/ptag instead), key }
//  Content stays inside y 360–1240. Drawn in world space; scenes may wrap it in their own camera.
// =====================================================================
const TS = {
  head: [520, 470], mouth: [672, 560], stem: [462, 585], glot: [560, 690],
  dia: [540, 1050, 105], stom: [650, 1150], neckN: [470, 660], diaN: [420, 1030], stomN: [600, 1100],
};
// a path as a polyline; returns the point at fraction u along it
function polyAt(P, u) {
  let L = 0; const seg_ = []; for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); seg_.push(l); L += l; }
  let d = clamp(u) * L; for (let i = 1; i < P.length; i++) { if (d <= seg_[i - 1]) { const k = d / seg_[i - 1]; return [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]; } d -= seg_[i - 1]; }
  return P[P.length - 1];
}
function polyPart(P, u0, u1, n = 24) { const Q = []; for (let i = 0; i <= n; i++) Q.push(polyAt(P, lerp(u0, u1, i / n))); return Q; }
// the nerve paths (start -> end)
const NERVE_UP = [[600, 1100], [712, 1010], [728, 900], [700, 790], [610, 715], [520, 650], [470, 600]];   // vagus: stomach -> brainstem
const NERVE_DOWN = [[462, 600], [470, 660], [420, 740], [352, 820], [338, 920], [362, 1000], [420, 1030]]; // phrenic: brainstem -> diaphragm
const AIRWAY = [[652, 566], [625, 590], [590, 610], [565, 660], [560, 720], [555, 790], [545, 860]];       // mouth -> lungs
// a travelling nerve signal: a bright yellow spark (r 20) with a short glowing tail along path P at fraction u
function nerveSpark(P, u, key = 'ns') {
  if (u <= 0.001 || u >= 0.999) return;
  const tail = polyPart(P, Math.max(0, u - 0.18), u, 10);
  ink(tail, { w: 14, color: COL.nerve, amt: 0.2, key: key + 't' });
  const [x, y] = polyAt(P, u);
  ctx.save(); ctx.shadowColor = 'rgba(242,194,48,0.9)'; ctx.shadowBlur = 24; dot(x, y, 20, COL.nerve); ctx.restore();
  dot(x, y, 9, '#fffbe6');
}
function torsoSide(o = {}) {
  const key = o.key ?? 'ts', br = clamp(o.breath ?? 0), glot = clamp(o.glot ?? 1), full = clamp(o.full ?? 0);
  const I = PAL.ink, lab = o.labels !== false;
  // body: shoulders/chest silhouette (cream skin paper) + neck + head
  cut([[300, 1260], [292, 960], [318, 800], [380, 735], [470, 712], [475, 640], [600, 640], [610, 712], [700, 735], [760, 800], [790, 960], [800, 1260]], COL.body, { key: key + 'tor', tear: 0.8, sb: 10, sy: 6, grain: 0.4 });
  cut(ellipsePts(520, 470, 150, 160, 0, 40), COL.body, { key: key + 'hd', tear: 0.6, sb: 8, sy: 5, grain: 0.4 });
  cut([[630, 400], [700, 468], [694, 525], [684, 572], [660, 615], [600, 650], [560, 560]], COL.body, { key: key + 'fc', shadow: false, tear: 0.4 });   // nose + chin profile
  cut([[372, 380], [420, 318], [520, 300], [610, 322], [650, 380], [600, 360], [500, 352], [420, 380]], '#3a2a24', { key: key + 'hr', sb: 4 });        // hair
  // the brain (pale lilac, neutral) + the brainstem stalk
  cut(ellipsePts(495, 455, 105, 78, -0.1, 30), COL.brain, { key: key + 'br', shadow: false, tear: 0.5, grain: 0.3 });
  cut(capsulePts(470, 520, 462, 600, 34, 8), COL.brainD, { key: key + 'st', shadow: false, tear: 0.3 });
  // the airway (cream tube with a pale-rose wall) from the mouth to the lung
  ink(AIRWAY, { w: 46, color: COL.lungD, amt: 0.15, key: key + 'aw0' });
  ink(AIRWAY, { w: 34, color: '#fbf2ea', amt: 0.15, key: key + 'aw1' });
  // eye + ear + mouth of the person
  const face = o.face ?? 'calm';
  dot(612, 450, 8, I); dot(614, 447, 2.6, '#fff');
  cut(ellipsePts(470, 488, 20, 30, 0, 14), COL.bodyD, { key: key + 'ear', shadow: false, tear: 0.3 });
  const mo = face === 'hic' ? 1 : face === 'happy' ? 0.35 : 0;
  if (face === 'hold') { cut(ellipsePts(648, 566, 34 + 10 * clamp(o.cheeks ?? 1), 26, 0, 16), '#f3c2b5', { key: key + 'ck', shadow: false, tear: 0.3 }); ink([[662, 560], [684, 560]], { w: 5, color: I, amt: 0.2, key: key + 'mh' }); }
  else if (mo > 0.5) { ctx.fillStyle = COL.mouth; ctx.beginPath(); ctx.ellipse(676, 560, 12, 14, 0, 0, TAU); ctx.fill(); }
  else ink(arcPts(670, 545, 14, Math.PI * 0.3, Math.PI * 0.75, 8), { w: 5, color: I, amt: 0.2, key: key + 'mc' });
  // the lung: inflates with breath (and with a jolt, a quick gulp)
  const inf = Math.max(br, clamp(o.jolt ?? 0) * 0.8), sx = 1 + 0.07 * inf, sy = 1 + 0.1 * inf;
  const LP = ellipsePts(0, 0, 160, 120, -0.05, 36).map(([px, py]) => [540 + px * sx, 885 + py * sy - (py < 0 ? 0 : 0)]);
  cut(LP, COL.lung, { key: key + 'lu', tear: 0.6, sb: 6, sy: 4, grain: 0.3, line: COL.lungD, lw: 3 });
  ink([[545, 790], [545, 840], [500, 900], [470, 950]], { w: 9, color: COL.lungD, amt: 0.2, key: key + 'bz0' });
  ink([[545, 840], [590, 905], [620, 950]], { w: 9, color: COL.lungD, amt: 0.2, key: key + 'bz1' });
  // the stomach (MUSTARD), swells with `full`
  const [sxx, syy] = TS.stom, rx = 112 * (1 + 0.16 * full), ry = 66 * (1 + 0.22 * full);
  cut(ellipsePts(sxx, syy - 8 * full, rx, ry, -0.15, 30), COL.stom, { key: key + 'sto', tear: 0.6, sb: 6, sy: 4, grain: 0.4, line: COL.stomD, lw: 3 });
  const fz = clamp(o.fizz ?? 0);
  if (fz > 0.01) {                                  // 4 big soft bubbles rising inside the stomach (one particle effect)
    for (let i = 0; i < 4; i++) {
      const ph = mod(TT * 0.45 + i * 0.25, 1), bx = sxx - 60 + i * 40 + Math.sin(TT * 3 + i) * 6, by = syy + 40 - ph * 80;
      ctx.save(); ctx.globalAlpha = fz * Math.sin(Math.PI * ph); ctx.strokeStyle = '#fff8e6'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(bx, by, 18 + 4 * (i % 2), 0, TAU); ctx.stroke(); ctx.restore();
    }
  }
  // the HERO diaphragm under the lung, above the stomach (pushed up a little by a full stomach)
  heroDia(TS.dia[0], TS.dia[1] - 10 * full, TS.dia[2], { pull: o.pull ?? br, jolt: o.jolt ?? 0, mood: o.mood ?? 'calm', look: o.look ?? 0, key: key + 'hero' });
  // the nerves (YELLOW lines), drawn on top
  const nv = clamp(o.nerves ?? 1);
  if (nv > 0.01) {
    ctx.save(); ctx.globalAlpha = nv;
    ink(NERVE_UP, { w: 6, color: COL.nerveD, amt: 0.2, key: key + 'nu' });
    ink(NERVE_DOWN, { w: 6, color: COL.nerveD, amt: 0.2, key: key + 'nd' });
    ctx.restore();
  }
  if (o.up != null) nerveSpark(NERVE_UP, o.up, key + 'su');
  if (o.down != null) nerveSpark(NERVE_DOWN, o.down, key + 'sd');
  // the glottis (PURPLE): two vocal folds across the airway at TS.glot; open = a gap between them
  const [gx, gy] = TS.glot, gap = 4 + 14 * glot;
  cut([[gx - 26, gy - 8], [gx - gap / 2, gy - 4], [gx - gap / 2, gy + 4], [gx - 26, gy + 10]], COL.glot, { key: key + 'g0', shadow: false, tear: 0.2, amt: 0.3 });
  cut([[gx + 26, gy - 8], [gx + gap / 2, gy - 4], [gx + gap / 2, gy + 4], [gx + 26, gy + 10]], COL.glot, { key: key + 'g1', shadow: false, tear: 0.2, amt: 0.3 });
  // air rushing in (BLUE): a wavy arrow from outside the mouth down the airway, reaching fraction airIn
  const ai = clamp(o.airIn ?? 0);
  if (ai > 0.01) {
    const PATH = [[840, 520], [740, 545], ...AIRWAY];
    const P = polyPart(PATH, 0, ai, 30), ph = TT * 8;
    const Q = P.map(([px, py], i) => { const j = P[Math.min(P.length - 1, i + 1)], h = P[Math.max(0, i - 1)], dx = j[0] - h[0], dy = j[1] - h[1], l = Math.hypot(dx, dy) || 1; const w = Math.sin(i * 0.9 - ph) * 7; return [px - dy / l * w, py + dx / l * w]; });
    ink(Q, { w: 12, color: COL.air, amt: 0.2, key: key + 'ai' });
    const e = Q[Q.length - 1], f = Q[Math.max(0, Q.length - 4)], ux = e[0] - f[0], uy = e[1] - f[1], l = Math.hypot(ux, uy) || 1, nx = -uy / l, ny = ux / l, hl = 26;
    ink([[e[0] - ux / l * hl + nx * hl * 0.6, e[1] - uy / l * hl + ny * hl * 0.6], e, [e[0] - ux / l * hl - nx * hl * 0.6, e[1] - uy / l * hl - ny * hl * 0.6]], { w: 12, color: COL.air, amt: 0.2, key: key + 'aih' });
  }
  // the "hức": a purple burst at the glottis (3 short strokes radiating + a soft ring)
  const hc = clamp(o.hic ?? 0);
  if (hc > 0.01) {
    ctx.save(); ctx.globalAlpha = hc;
    for (let i = 0; i < 5; i++) { const a = -Math.PI * 0.1 + i * Math.PI * 0.3, r0 = 40, r1 = 40 + 46 * hc; ink([[gx + Math.cos(a) * r0, gy + Math.sin(a) * r0 * 0.8], [gx + Math.cos(a) * r1, gy + Math.sin(a) * r1 * 0.8]], { w: 8, color: COL.glot, amt: 0.2, key: key + 'hb' + i }); }
    ctx.restore();
  }
  if (lab) { /* tiny built-in labels are off by default: scenes place their own vlabel/ptag (≥ 50 px) */ }
}

// =====================================================================
//  PEOPLE — busts that can hiccup. Minh (blue shirt, left/centre) and others.
//  bust(x, y, s, { who: 'minh'|'lan'|'mom'|'baby', hic 0..1, hold 0..1 (holding breath: puffed cheeks, closed mouth),
//                  look -1..1, tilt (rad), mood: 'calm'|'wow'|'happy'|'sad'|'sleepy', key })
//  (x, y) = the shoulders' top centre; head centre ≈ (x, y − 118 s); the mouth ≈ (x, y − 86 s).
//  hic: the whole bust JUMPS up (≈ 22 s px) and the shoulders lift, eyes go wide, mouth a small round "o"; drive it with
//  joltCurve(TT, tHic) (snap 0.12 s, recover 0.6 s). hicMark(x, y, t0) = a purple "hức!" word that pops at the mouth.
// =====================================================================
const WHO = {
  minh: { skin: PAL.skin1, hair: '#2b211d', shirt: PAL.blue, style: 'short' },
  lan: { skin: PAL.skin2, hair: '#3a2420', shirt: PAL.teal, style: 'long' },
  mom: { skin: PAL.skin2, hair: '#4a3028', shirt: PAL.green, style: 'bun' },
};
function bust(x, y, s, o = {}) {
  const who = WHO[o.who ?? 'minh'], key = o.key ?? ('bs' + (o.who ?? 'minh')), hc = clamp(o.hic ?? 0), hold = clamp(o.hold ?? 0);
  const skin = who.skin, hair = who.hair;
  y -= 22 * s * hc;                                   // the jump
  cut(rect(x - 125 * s, y - 8 * s * hc, 250 * s, 330 * s, 80 * s), who.shirt, { key: key + 't' });
  cut(rect(x - 24 * s, y - 46 * s, 48 * s, 66 * s, 12 * s), skin, { key: key + 'n', shadow: false });
  ctx.save();
  const tilt = o.tilt ?? 0;
  ctx.translate(x, y - 30 * s); ctx.rotate(tilt); ctx.translate(-x, -(y - 30 * s));
  if (who.style === 'long') cut(rect(x - 92 * s, y - 200 * s, 184 * s, 230 * s, 70 * s), hair, { key: key + 'hb', sb: 6 });
  cut(ellipsePts(x - 74 * s, y - 112 * s, 14 * s, 20 * s, 0, 14), skin, { key: key + 'el' });
  cut(ellipsePts(x + 74 * s, y - 112 * s, 14 * s, 20 * s, 0, 14), skin, { key: key + 'er' });
  cut(ellipsePts(x, y - 116 * s, 76 * s, 86 * s, 0, 30), skin, { key: key + 'h' });
  cut([[x - 80 * s, y - 120 * s], [x - 82 * s, y - 170 * s], [x - 40 * s, y - 214 * s], [x + 40 * s, y - 214 * s], [x + 84 * s, y - 168 * s], [x + 80 * s, y - 122 * s], [x + 60 * s, y - 160 * s], [x - 50 * s, y - 166 * s]], hair, { key: key + 'hr', sb: 4 });
  if (who.style === 'bun') cut(ellipsePts(x, y - 222 * s, 34 * s, 28 * s, 0, 18), hair, { key: key + 'bun', sb: 4 });
  const fy = y - 122 * s, lk = (o.look ?? 0) * 10 * s, I = PAL.ink;
  const blink = mod(TT + key.length * 0.37, 3.3) < 0.1;
  for (const ex of [-22, 22]) {
    const cx = x + ex * s + lk;
    if (o.mood === 'happy' && hc < 0.3) ink(arcPts(cx, fy + 4 * s, 10 * s, Math.PI * 1.1, Math.PI * 1.9, 8), { w: 4.2 * s, color: I, amt: 0.2, key: key + 'ey' + ex });
    else if (hc > 0.3) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, fy, 11 * s, 0, TAU); ctx.fill(); dot(cx, fy, 5 * s, I); }
    else if (hold > 0.5) ink([[cx - 9 * s, fy - 2 * s], [cx, fy + 3 * s], [cx + 9 * s, fy - 2 * s]], { w: 4.2 * s, color: I, amt: 0.2, key: key + 'eh' + ex });
    else if (blink || o.mood === 'sleepy') ink([[cx - 9 * s, fy], [cx + 9 * s, fy]], { w: 4.2 * s, color: I, amt: 0.2, key: key + 'eb' + ex });
    else { dot(cx, fy, (o.mood === 'wow' ? 9 : 7.5) * s, I); dot(cx + 2.5 * s, fy - 3 * s, 2.5 * s, '#fff'); }
  }
  ctx.fillStyle = 'rgba(240,110,120,0.4)'; ctx.beginPath(); ctx.ellipse(x - 40 * s, fy + 20 * s, (10 + 8 * hold) * s, (6 + 5 * hold) * s, 0, 0, TAU); ctx.ellipse(x + 40 * s, fy + 20 * s, (10 + 8 * hold) * s, (6 + 5 * hold) * s, 0, 0, TAU); ctx.fill();
  const my = y - 86 * s;
  if (hold > 0.3) { cut(ellipsePts(x - 34 * s, my - 4 * s, 18 * s * hold, 15 * s * hold, 0, 12), skin, { key: key + 'cl', sb: 3, sy: 2, tear: 0.2 }); cut(ellipsePts(x + 34 * s, my - 4 * s, 18 * s * hold, 15 * s * hold, 0, 12), skin, { key: key + 'cr', sb: 3, sy: 2, tear: 0.2 }); ink([[x - 10 * s, my], [x + 10 * s, my]], { w: 4 * s, color: I, amt: 0.2, key: key + 'mh' }); }
  else if (hc > 0.2 || o.mood === 'wow') { ctx.fillStyle = COL.mouth; ctx.beginPath(); ctx.ellipse(x + lk * 0.5, my, 8 * s, 10 * s, 0, 0, TAU); ctx.fill(); }
  else if (o.mood === 'sad') ink(arcPts(x + lk, my + 10 * s, 11 * s, Math.PI * 1.2, Math.PI * 1.8, 8), { w: 3.8 * s, color: I, amt: 0.2, key: key + 'ms' });
  else ink(arcPts(x + lk, my - 10 * s, 12 * s, Math.PI * 0.2, Math.PI * 0.8, 8), { w: 3.8 * s, color: I, amt: 0.2, key: key + 'm' });
  ctx.restore();
}
// "hức!" in PURPLE popping out of a mouth at (x, y) at t0, drifting up-right and fading over 1.1 s
function hicMark(x, y, t0, size = 64) {
  const u = TT - t0; if (u < 0 || u > 1.1) return;
  const a = u < 0.12 ? u / 0.12 : 1 - clamp((u - 0.7) / 0.4), sc = 0.7 + 0.3 * EZ.o2(clamp(u / 0.2));
  ctx.save(); ctx.translate(x + 40 * u, y - 50 * u); ctx.scale(sc, sc); ctx.rotate(-0.08);
  vtext('hức!', 0, 0, size, { col: COL.glot, al: a, align: 'left' }); ctx.restore();
}
// =====================================================================
//  SMALL PIECES
// =====================================================================
// a paper thermometer: bulb at (x, y), tube up to y - h. v 0..1 fill; col: COL.heat (hot) or COL.cool (cool)
function thermo(x, y, h, v, o = {}) {
  const c = o.col ?? COL.heat, key = o.key ?? 'th';
  cut(capsulePts(x, y - h, x, y, 44, 6), '#fbf6ea', { key: key + 'tb', sb: 6, sy: 4 });
  cut(ellipsePts(x, y + 6, 36, 36, 0, 22), c, { key: key + 'bu', sb: 6, sy: 4 });
  const top = y - (h - 18) * clamp(v);
  if (v > 0.01) cut(capsulePts(x, top, x, y, 20, 4), c, { key: key + 'fl', shadow: false, tear: 0.4 });
  for (let i = 1; i <= 4; i++) ink([[x + 24, y - h * i / 5], [x + 36, y - h * i / 5]], { w: 3, color: COL.textD, amt: 0.2, key: key + 'tk' + i });
}
// a wavy arrow from (x0, y0) to (x1, y1); part 0..1 grows from the tail; col COL.heat / COL.cool / COL.blood
function waveArrow(x0, y0, x1, y1, o = {}) {
  const k = clamp(o.part ?? 1); if (k <= 0.01) return;
  const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy, ny = ux;
  const P = [], amp = o.amp ?? 10, ph = (o.ph ?? 0) + TT * 6;
  for (let i = 0; i <= 26; i++) { const sx = (i / 26) * L * k; const w = Math.sin(sx / 24 - ph) * amp * Math.min(1, sx / 30, (L * k - sx) / 30 + 0.2); P.push([x0 + ux * sx + nx * w, y0 + uy * sx + ny * w]); }
  ctx.save(); ctx.globalAlpha = clamp(o.al ?? 1);
  const col = o.col ?? COL.heat, lw = o.w ?? 9;
  ink(P, { w: lw, color: col, amt: 0.3, key: (o.key ?? 'wa') + 'l' });
  const e = P[P.length - 1], hl = o.head ?? 26;
  ink([[e[0] - ux * hl + nx * hl * 0.6, e[1] - uy * hl + ny * hl * 0.6], e, [e[0] - ux * hl - nx * hl * 0.6, e[1] - uy * hl - ny * hl * 0.6]], { w: lw, color: col, amt: 0.3, key: (o.key ?? 'wa') + 'h' });
  ctx.restore();
}
// a straight arrow (ink by default)
function simpleArrow(x0, y0, x1, y1, o = {}) {
  const k = clamp(o.part ?? 1); if (k <= 0.01) return;
  const ex = lerp(x0, x1, k), ey = lerp(y0, y1, k), L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy, ny = ux, hl = o.head ?? 24;
  ctx.save(); ctx.globalAlpha = clamp(o.al ?? 1);
  const col = o.col ?? COL.textD, lw = o.w ?? 7;
  ink([[x0, y0], [ex, ey]], { w: lw, color: col, amt: 0.3, key: (o.key ?? 'sa') + 'l' });
  ink([[ex - ux * hl + nx * hl * 0.6, ey - uy * hl + ny * hl * 0.6], [ex, ey], [ex - ux * hl - nx * hl * 0.6, ey - uy * hl - ny * hl * 0.6]], { w: lw, color: col, amt: 0.3, key: (o.key ?? 'sa') + 'h' });
  ctx.restore();
}
// a full-bleed wall + floor/table for a scene (one dominant wall colour per scene; flat, no dotted pattern)
function room(wall, floorY = 1180, floor = PAL.wood, key = 'room') {
  cut(rect(-40, -40, W + 80, floorY + 40, 0), wall, { key: key + 'w', shadow: false, tear: 0, grain: 0.4 });
  cut(rect(-40, floorY, W + 80, H - floorY + 40, 0), floor, { key: key + 'f', tear: 0.6, sy: -4, grain: 0.4 });
}
