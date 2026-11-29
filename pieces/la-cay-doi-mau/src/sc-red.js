// =====================================================================
//  sc-red.js — the red / weather / end scenes (owned by the sc-red agent; prefix RD_).
//  red     (40.0–46.75)  warm cream wall, the hero (yellow) at HOME on a short twig. "đỏ = mới làm" on "mới"; a maple
//                        card top-right on "phong" ("cây phong"); 5 white sugar cubes inside the blade on "đường", they
//                        turn crimson one by one on "hóa thành" while the leaf's red panels grow; "an-tô-xi-a-nin".
//  weather (46.75–51.75) day wall + sun; on "đêm" the night wipes in from the right (moon). "se lạnh": a cool
//                        thermometer + "trên 0°C"; "chưa đóng băng": a crossed snowflake + "✕ băng giá"; on "đỏ rực
//                        nhất" a warm halo brightens behind the red hero + "đỏ rực!".
//  end     (51.75–60.0)  the hook's branch (later). "tầng rời": the cork band grows (LEAF.seal) + label; the leaf
//                        sways, lets go on "rơi", falls with gravity (sway + rocking, never rising) and lands tilted on
//                        the grass; a bud waits on the branch where the petiole was; "chồi xuân"; the leaf waves at it.
// =====================================================================
const RD_HOMEA = [HOME[0], HOME[1] + 1.32 * HOME[2]];     // the petiole tip at HOME (= BW.attach)

// a gentle sway of the hero about its own centre, zero within 0.5 s of both era boundaries
function RD_sway(amp = 0.035) {
  const u = seg(TT, E0 + 0.5, RD_eraEnd() - 0.5);
  return amp * Math.sin(Math.PI * u) * Math.sin(TT * 1.7);
}
const RD_eraEnd = () => ERA_LIST.find((e) => e[0] === E0)[1];

// the short branch the leaf hangs from (red + weather) + a khaki ground strip at the very bottom
function RD_stage(key) {
  cut(rect(-40, 1236, W + 80, H - 1196, 0), '#b9a35a', { key: key + 'gr', tear: 0.8, sy: -4, grain: 0.3 });
  twig(-60, 1150, 610, 1102, 62, { key: key + 'tw' });
}

// a crimson 5-lobed maple leaf silhouette centred at (x, y), size R (top lobe tip at y - R)
function RD_maplePts(x, y, R, a = 0) {
  const lobes = [[-Math.PI / 2, 1.0], [-Math.PI / 2 - 1.08, 0.92], [-Math.PI / 2 + 1.08, 0.92], [-Math.PI / 2 - 2.1, 0.62], [-Math.PI / 2 + 2.1, 0.62]];
  const P = [], n = 120;
  for (let i = 0; i < n; i++) {
    const th = -Math.PI / 2 + i / n * TAU;
    let r = 0.3;
    for (const [phi, L] of lobes) {
      let d = Math.atan2(Math.sin(th - phi), Math.cos(th - phi));
      const b = Math.max(0, Math.cos(clamp(Math.abs(d) * 2.1, 0, Math.PI / 2))) ** 2.2;
      r = Math.max(r, 0.3 + (L - 0.3) * b + 0.05 * b * Math.abs(Math.sin(th * 9)));
    }
    P.push([r * Math.cos(th), r * Math.sin(th)]);
  }
  const c = Math.cos(a), s = Math.sin(a);
  return P.map(([u, v]) => [x + (u * c - v * s) * R, y + (u * s + v * c) * R]);
}

// ---------------------------------------------------------------------
//  RED (40.0–46.75) — "Còn màu đỏ là mới: ở những cây như phong, đường còn trong lá hóa thành sắc tố đỏ."
// ---------------------------------------------------------------------
const RD_CUBES = [[-0.32, -0.22, 4], [-0.41, 0.34, 2], [0.2, -0.56, 7], [-0.21, 0.6, 0], [0.32, -0.2, 5]];   // unit leaf coords + the red panel under each (in the order the panels grow)
SCENES.red = function () {
  const tMoi = VW('red', 'mới'), tPhong = VW('red', 'phong'), tDuong = VW('red', 'đường'), tHoa = VW('red', 'hóa');
  const tSac = VW('red', 'sắc'), tDo2 = VW('red', 'đỏ', 2);
  // warm cream wall with two pale paper clouds drifting
  cut(rect(-40, -40, W + 80, H + 80, 0), '#f2e4cc', { key: 'rdwall', shadow: false, tear: 0, grain: 0.4 });
  for (const [i, cy, sp, ph] of [[0, 1010, 10, 200], [1, 470, 7, 900]]) {
    const cx = -180 + mod(ph + TT * sp, 1440);
    cut(ellipsePts(cx, cy, 90, 30, 0, 20), '#fbf3e2', { key: 'rdcl' + i, sb: 5, sy: 3, grain: false });
  }
  RD_stage('rd');
  // the hero
  const a = RD_sway(0.035), [x, y, r] = HOME, X = leafXf(x, y, r, a);
  const lookCard = EZ.io(seg(TT, tPhong, tPhong + 0.4)) * (1 - EZ.io(seg(TT, tDuong, tDuong + 0.4)));
  const mood = TT >= tHoa && TT < tDo2 + 0.2 ? 'wow' : TT >= tMoi && TT < tPhong ? 'wow' : 'happy';
  heroLeaf(x, y, r, { ...LEAF(TT), a, mood, look: lookCard * 0.9 });
  // sugar cubes inside the blade: pop in on "đường"; from "hóa" each one turns crimson (colour morph + a small pop)
  // just as the red panel under it starts to grow, then shrinks into that panel
  const redAt = (t) => LEAF(t).red, tEnd = VE('red', 'đỏ', 2) + 0.4;
  const when = (lv) => { for (let t = tHoa; t < tEnd; t += 0.02) if (redAt(t) >= lv) return t; return tEnd; };
  RD_CUBES.forEach(([u, v, pi], i) => {
    const orr = LF_PANELS[pi].or, tc = Math.max(tHoa + 0.05 + i * 0.12, when(0.5 * orr + 0.04)), tm = when(0.5 * orr + 0.3);
    const s0 = pop(tDuong + i * 0.12, SPRING.playful);
    const m0 = Math.min(Math.max(tm, tc + 0.5), 45.8), melt = EZ.io(seg(TT, m0, m0 + 0.3));
    const cc = EZ.io(seg(TT, tc, tc + 0.3)), bump = 1 + 0.3 * Math.sin(Math.PI * seg(TT, tc, tc + 0.35));
    const s = s0 * (1 - melt) * bump;
    if (s < 0.05) return;
    const P = X([u, v]);
    sugarCube(P[0], P[1] + 3 * Math.sin(TT * 3 + i), 24 * s, { c: mixC(COL.sugar, COL.ant, cc), a: 0.15 + a + 0.08 * Math.sin(TT * 2 + i), key: 'rdsug' + i });
  });
  // "đường → đỏ" at the left on "hóa": a white sugar word, an arrow, a crimson word
  const dt = pop(tHoa, SPRING.smooth);
  if (dt > 0.01) {
    ctx.save(); ctx.translate(220, 770); ctx.scale(dt, dt); ctx.rotate(-0.03);
    cut(rect(-150, -50, 300, 100, 4), '#fbf6ea', { key: 'rddtag', tear: 1.4, sb: 6, sy: 4, grain: 0.2 });
    vtext('đường', -62, 18, 52);
    simpleArrow(14, 2, 62, 2, { col: COL.textD, w: 5, head: 14, key: 'rddta', part: EZ.o2(seg(TT, tHoa + 0.2, tHoa + 0.5)) });
    if (TT > tHoa + 0.4) vtext('đỏ', 104, 18, 52, { col: COL.ant, weight: 700 });
    ctx.restore();
  }
  // "đỏ = mới làm" (crimson underline) top-left
  ptag('đỏ = mới làm', 300, 452, tMoi, 56, { rot: -0.04 });
  if (TT > tMoi + 0.3) ink([[150, 488], [452, 482]], { w: 7, color: COL.ant, amt: 0.4, key: 'rdmoiu', frac: seg(TT, tMoi + 0.3, tMoi + 0.7) });
  // the maple card top-right
  const cs = pop(tPhong, SPRING.playful);
  if (cs > 0.01) {
    const cx = 808, cy = 598, rot = 0.04 + 0.015 * Math.sin(TT * 1.3);
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.scale(cs, cs);
    cut(rect(-118, -150, 236, 300, 6), '#fbf6ea', { key: 'rdcard', tear: 1.2, sb: 10, sy: 6, grain: 0.3 });
    cut(rect(-34, -166, 68, 30, 2), 'rgba(240,230,190,0.75)', { key: 'rdcardtp', shadow: false, grain: 0.3, shade: false });
    const ma = 0.08 * Math.sin(TT * 1.6);
    ctx.save(); ctx.translate(0, -30); ctx.rotate(ma);
    cut(capsulePts(0, 20, 10, 92, 10, 6), COL.antD, { key: 'rdmst', tear: 0.2, sb: 3, sy: 2, grain: false });
    cut(RD_maplePts(0, 0, 92), COL.ant, { key: 'rdmaple', tear: 0.5, sb: 5, sy: 3, grain: 0.3, crayon: COL.antD, crAl: 0.18, crPer: 60 });
    for (const ang of [-Math.PI / 2, -Math.PI / 2 - 1.08, -Math.PI / 2 + 1.08, -Math.PI / 2 - 2.1, -Math.PI / 2 + 2.1]) ink([[0, 14], [Math.cos(ang) * 60, 14 + Math.sin(ang) * 60]], { w: 3, color: COL.antL, amt: 0.2, key: 'rdmv' + ang.toFixed(2) });
    ctx.restore();
    vtext('cây phong', 0, 122, 52);
    ctx.restore();
  }
  // "an-tô-xi-a-nin" (crimson tag) under the leaf, an arrow up into the blade
  ptag('an-tô-xi-a-nin', 540, 1196, tSac, 56, { fill: COL.ant, color: '#fff8f0', rot: 0.02, tape: false });
  if (TT > tSac + 0.25) simpleArrow(330, 1150, 432, 960, { col: COL.antD, w: 6, head: 20, key: 'rdana', part: EZ.o2(seg(TT, tSac + 0.25, tSac + 0.6)) });
  viTag('08', TITLES.red);
};

// ---------------------------------------------------------------------
//  WEATHER (46.75–51.75) — "Ngày nắng, đêm se lạnh mà chưa đóng băng thì lá đỏ rực nhất."
// ---------------------------------------------------------------------
function RD_snowflake(x, y, R, key) {
  for (let k = 0; k < 3; k++) {
    const ang = k * Math.PI / 3 + 0.2 * Math.sin(TT * 0.8);
    const dx = Math.cos(ang) * R, dy = Math.sin(ang) * R;
    ink([[x - dx, y - dy], [x + dx, y + dy]], { w: 10, color: '#5d82a8', amt: 0.2, key: key + 'a' + k });
    for (const sg of [-1, 1]) {
      const ex = x + sg * dx * 0.62, ey = y + sg * dy * 0.62, b = ang + (sg > 0 ? 0 : Math.PI);
      ink([[ex + Math.cos(b + 2.4) * R * 0.3, ey + Math.sin(b + 2.4) * R * 0.3], [ex, ey], [ex + Math.cos(b - 2.4) * R * 0.3, ey + Math.sin(b - 2.4) * R * 0.3]], { w: 8, color: '#5d82a8', amt: 0.2, key: key + 'v' + k + sg });
    }
  }
}
SCENES.weather = function () {
  const tDem = VW('weather', 'đêm'), tSe = VW('weather', 'se'), tChua = VW('weather', 'chưa'), tDo = VW('weather', 'đỏ');
  const tRuc = VW('weather', 'rực');
  // the day wall, then the night wipes in from the right on "đêm" (to just right of the leaf's middle)
  cut(rect(-40, -40, W + 80, H + 80, 0), '#f6e0b6', { key: 'rdday', shadow: false, tear: 0, grain: 0.4 });
  const nx = lerp(W + 60, 560, EZ.io(seg(TT, tDem - 0.1, tDem + 0.8)));
  if (nx < W + 40) {
    const P = []; for (let i = 0; i <= 14; i++) { const yy = -40 + i * 1340 / 14; P.push([nx + 140 * clamp((720 - yy) / 400) + 14 * Math.sin(i * 1.3 + TT * 0.8), yy]); }
    P.push([W + 60, 1300], [W + 60, -40]);
    cut(P, COL.night, { key: 'rdnight', tear: 0.6, sb: 10, sy: 0, grain: 0.3 });
  }
  // sun top-left (rays turn), moon top-right on the night
  sunDisc(190, 488, 66, { key: 'rdsun', k: 0.8 + 0.2 * Math.sin(TT * 2) });
  const ms = pop(tDem + 0.4, SPRING.smooth);
  if (ms > 0.02) moon(880, 488 + 6 * Math.sin(TT * 1.2), 56 * ms, { key: 'rdmoon' });
  RD_stage('rw');
  // the warm halo behind the leaf (the one effect): brightens on "đỏ rực nhất"
  const hk = 0.25 + 0.75 * EZ.io(seg(TT, tDo, tRuc + 0.4)) + 0.06 * Math.sin(TT * 3);
  {
    const [x, y] = HOME, R = 360 + 30 * hk;
    const g = ctx.createRadialGradient(x, y, 40, x, y, R);
    g.addColorStop(0, `rgba(255,244,214,${0.75 * hk})`); g.addColorStop(0.55, `rgba(255,236,200,${0.35 * hk})`); g.addColorStop(1, 'rgba(255,236,200,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.fill();
  }
  const a = RD_sway(0.03);
  const mood = TT >= tDo ? 'happy' : TT >= tChua ? 'calm' : TT >= tSe ? 'wow' : 'happy';
  const look = 0.8 * EZ.io(seg(TT, tSe, tSe + 0.4)) * (1 - EZ.io(seg(TT, tChua, tChua + 0.4))) - 0.8 * EZ.io(seg(TT, tChua, tChua + 0.4)) * (1 - EZ.io(seg(TT, tDo - 0.3, tDo)));
  heroLeaf(...HOME, { ...LEAF(TT), a, mood, look });
  // the cool thermometer at the right (on the night) + "trên 0°C"
  const th = pop(tSe, SPRING.smooth);
  if (th > 0.01) {
    ctx.save(); ctx.translate(852, 1090); ctx.scale(th, th); ctx.translate(-852, -1090);
    thermo(852, 1090, 290, 0.42 + 0.03 * Math.sin(TT * 2.4) - 0.1 * (1 - EZ.io(seg(TT, tSe, tSe + 0.8))), { col: '#8fa7bd', key: 'rdth' });
    ctx.restore();
  }
  ptag('trên 0°C', 775, 650, tSe + 0.35, 52, { rot: 0.03 });
  // a snowflake crossed out on the left + "✕ băng giá"
  const sf = pop(tChua, SPRING.smooth);
  if (sf > 0.01) {
    ctx.save(); ctx.translate(240, 850); ctx.scale(sf, sf); ctx.translate(-240, -850);
    RD_snowflake(240, 850, 72, 'rdsf');
    ctx.restore();
    if (TT > tChua + 0.3) ink([[160, 770], [320, 930]], { w: 10, color: COL.text, amt: 0.3, key: 'rdsfx1', frac: seg(TT, tChua + 0.3, tChua + 0.5) });
    if (TT > tChua + 0.45) ink([[320, 770], [160, 930]], { w: 10, color: COL.text, amt: 0.3, key: 'rdsfx2', frac: seg(TT, tChua + 0.45, tChua + 0.65) });
  }
  ptag('✕ băng giá', 245, 1012, tChua + 0.5, 50, { rot: -0.03 });
  // "đỏ rực!" above the leaf on "rực"
  ptag('đỏ rực!', 540, 436, tRuc - 0.1, 60, { fill: COL.ant, color: '#fff8f0', rot: -0.03 });
  viTag('09', TITLES.weather);
};

// ---------------------------------------------------------------------
//  END (51.75–60.0) — "Cuối cùng, tầng rời bịt kín cuống lá; lá rơi, còn chồi non đã chờ sẵn mùa xuân."
// ---------------------------------------------------------------------
const RD_LAND = [765, 1202, 96, -1.48];      // where the leaf comes to rest on the grass right of the branch tip: x, y, r, a (lying, tip to the left)
// the falling leaf: [x, y, r, a] at time t (t0 = let go, d = fall time)
function RD_fall(t, t0, d) {
  const u = clamp((t - t0) / d);
  // gravity then drag: starts at rest, speeds up, then drifts down at a steady pace and eases onto the grass.
  // fy is monotonic (never rises): smoothstep-like with an accelerating start.
  const fy = u < 0.3 ? 0.5 * (u / 0.3) ** 2 * 0.3 / 0.65 : lerp(0.15 / 0.65, 1, EZ.o2((u - 0.3) / 0.7));
  const [lx, ly, lr, la] = RD_LAND, [hx, hy, hr] = HOME;
  const sw = Math.sin(Math.PI * u);                     // sway envelope (none at the start and on landing)
  const x = lerp(hx, lx, EZ.io(seg(u, 0.12, 0.72))) + 65 * Math.sin(u * TAU * 1.5) * Math.sin(Math.PI * seg(u, 0, 0.75));   // mostly down first, then drifts right
  const y = lerp(hy, ly, fy);
  const r = lerp(hr, lr, EZ.io(u));                    // it falls away from us onto the grass behind the branch
  const rock = 0.38 * Math.cos(u * TAU * 1.5) * sw;    // rocks with the sway: leans into each swing
  const a = lerp(0, la, EZ.io(seg(u, 0.25, 1))) + rock;
  return [x, y, r, a];
}
SCENES.end = function () {
  const tTang = VW('end', 'tầng'), tLa = VW('end', 'lá', 1), tRoi = VW('end', 'rơi'), tChoi = VW('end', 'chồi');
  const tGo = tRoi + 0.05, FD = 2.3, tLand = tGo + FD;
  branchWorld({ later: true });
  // the bud on the branch tip where the petiole is attached (already there, waiting; it swells on "chồi")
  const sw = 1 + 0.18 * EZ.io(seg(TT, tChoi, tChoi + 0.6)) + 0.03 * Math.sin(TT * 2.2) * seg(TT, tChoi, tChoi + 0.6);
  bud(RD_HOMEA[0], RD_HOMEA[1] - 8, 58 * sw, 0.04 * Math.sin(TT * 1.4), { key: 'rdbud' });
  // the leaf: at HOME, the cork band grows; it sways on its stalk (pivot = the attach point), then lets go
  let x, y, r, a, mood = 'calm', wave = 0, look = 0;
  if (TT < tGo) {
    const pre = seg(TT, tLa - 0.2, tGo);
    a = (0.05 * Math.sin(TT * 2.2) + 0.05 * pre * Math.sin(TT * 9)) * seg(TT, ET('end') + 0.5, ET('end') + 1.2);
    // rotate about the petiole tip (pivot): the centre swings on a 1.32 r arm
    const L = 1.32 * HOME[2];
    x = RD_HOMEA[0] + Math.sin(a) * L; y = RD_HOMEA[1] - Math.cos(a) * L; r = HOME[2];
    mood = TT > tTang + 0.2 ? (TT > tLa ? 'wow' : 'focus') : 'calm';
    look = -0.6 * EZ.io(seg(TT, tTang + 0.2, tTang + 0.6)) * (1 - EZ.io(seg(TT, tLa, tLa + 0.3)));
  } else {
    [x, y, r, a] = RD_fall(TT, tGo, FD);
    const landed = TT >= tLand;
    mood = landed || TT > tGo + 0.6 ? 'happy' : 'wow';
    wave = landed ? EZ.o2(seg(TT, tLand + 0.2, tLand + 0.6)) : 0.6 * EZ.io(seg(TT, tGo + 0.5, tGo + 0.9));
    look = 0.8 * EZ.io(seg(TT, tLand, tLand + 0.4));
    if (landed) a += 0.03 * Math.sin((TT - tLand) * 2.4) * seg(TT, tLand + 0.3, tLand + 1.0);   // a tiny rock on the grass
  }
  heroLeaf(x, y, r, { ...LEAF(TT), a, mood, wave, look });
  // "tầng rời" label (cork) with an arrow to the band, gone once the leaf falls
  const lt = pop(tTang, SPRING.playful) * (1 - EZ.io(seg(TT, tGo + 0.3, tGo + 0.6)));
  if (lt > 0.01) {
    tag('tầng rời', 800, 990, 56, { s: lt, fill: COL.corkL, rot: -0.03 });
    if (TT > tTang + 0.3 && TT < tGo + 0.3) simpleArrow(700, 1012, 586, 1064, { col: COL.cork, w: 7, head: 20, key: 'rdtra', part: EZ.o2(seg(TT, tTang + 0.3, tTang + 0.6)) });
  }
  // "chồi xuân" on "chồi" with an arrow to the bud; a few sparkles on the bud (the one effect)
  ptag('chồi xuân', 770, 790, tChoi, 58, { rot: 0.03 });
  if (TT > tChoi + 0.25) simpleArrow(690, 836, 578, 1006, { col: PAL.ink, w: 6, head: 20, key: 'rdcha', part: EZ.o2(seg(TT, tChoi + 0.25, tChoi + 0.55)) });
  const sp = seg(TT, tChoi, tChoi + 1.2);
  if (sp > 0 && sp < 1) for (let i = 0; i < 3; i++) { const ang = -2.4 + i * 0.9, d = 70 + 40 * sp, s = 22 * Math.sin(Math.PI * sp); sparkle(RD_HOMEA[0] + Math.cos(ang) * d, RD_HOMEA[1] - 40 + Math.sin(ang) * d, s, '#fff4c8'); }
  viTag('10', TITLES.end);
};
