// =====================================================================
//  sc-people.js — the people scenes (owned by the sc-people agent; prefix PP_).
//  hook (0–6.75)       dinner table: Minh hiccups ("hức"); "từ dạ dày?" crossed out; a zoom bubble at his throat
//                      shows the PURPLE vocal folds snapping shut ("dây thanh"). Hero beside his head [790,560,60].
//  baby (44.5–51.5)    lavender/mint nursery wall: mom (left) with a round belly, a cut-away window shows a curled
//                      fetus hiccuping; "giả thuyết"; a small card right: a tadpole with gills, its throat shutting.
//  end  (51.5–58.75)   the hook's dinner table again (bowl empty, can open): Minh hiccups and smiles; the hero jolts
//                      on "cơ hoành"; the bubble's folds snap HALF A BEAT later: "lệch nhịp!".
//  Colour: coral = hero only, purple = folds / "hức" only; props are neutrals (wood, cream, teal can, charcoal).
// =====================================================================
const PP_WALL = '#f3dcc0', PP_TABLE_Y = 1085;
const PP_MINH = { x: 470, y: 900, s: 1.5 };
const PP_HERO = [790, 560, 60], PP_HERO_BABY = [800, 520, 60];
const PP_BUB = [790, 830, 130];                     // the zoom bubble (throat close-up), x 660–920, y 700–960
const PP_NECK = [505, 868];

// ---- the dinner set ------------------------------------------------------------------------------------------
function PP_dinnerBack(minute) {
  cut(rect(-40, -40, W + 80, PP_TABLE_Y + 40, 0), PP_WALL, { key: 'ppwall', shadow: false, tear: 0, grain: 0.4 });
  // a quiet darker skirting band low on the wall
  cut(rect(-40, 960, W + 80, 140, 0), '#ead0b0', { key: 'ppskirt', shadow: false, tear: 0.4, grain: 0.3 });
  clock(165, 500, 66, Math.floor(minute / 60) + 7, minute % 60, 'ppck');
}
function PP_can(x, y, open) {                         // a fizzy-drink can (teal, neutral prop); y = its bottom
  cut(rect(x - 42, y - 150, 84, 150, 12), PAL.teal, { key: 'ppcan', sb: 8, sy: 5, pat: pat.stripes('rgba(255,255,255,0.28)', 14, 1000) });
  cut(ellipsePts(x, y - 150, 40, 12, 0, 20), '#c9c6c0', { key: 'ppcant', shadow: false, tear: 0.2 });
  if (open) {
    cut(ellipsePts(x + 8, y - 151, 12, 6, 0, 12), PAL.charcoal, { key: 'ppcanh', shadow: false, tear: 0.1, grain: false });
    cut(capsulePts(x - 14, y - 150, x - 30, y - 176, 18, 6), '#b4b0aa', { key: 'ppcantab', sb: 3, sy: 2, tear: 0.2 });
  } else cut(capsulePts(x - 12, y - 152, x + 12, y - 152, 14, 6), '#b4b0aa', { key: 'ppcantab0', shadow: false, tear: 0.2 });
}
function PP_dinnerFront(full) {
  cut(rect(-40, PP_TABLE_Y, W + 80, 900, 6), PAL.wood, { key: 'pptable', tear: 0.6, sy: -6, pat: pat.grainWood('rgba(120,70,30,0.16)') });
  cut(rect(-40, PP_TABLE_Y - 6, W + 80, 24, 6), PAL.woodL, { key: 'pptedge', tear: 0.5, sb: 6, sy: 4 });
  PP_can(130, 1150, !full);
  // the rice bowl (cream with an ink band) + chopsticks
  const bx = 655, by = 1150;
  if (full) {
    cut(ellipsePts(bx, by - 8, 82, 44, 0, 28), '#fffdf6', { key: 'pprice', sb: 4, sy: 2, tear: 0.6, grain: 0.3 });
    for (let i = 0; i < 3; i++) {                     // steam
      const P = []; for (let k = 0; k <= 10; k++) P.push([bx - 34 + i * 34 + Math.sin(k * 0.8 + i * 1.7 + TT * 3.6) * 9, by - 54 - k * 10]);
      ink(P, { w: 5, color: 'rgba(255,255,255,0.8)', amt: 0.6, key: 'ppsteam' + i });
    }
  }
  const bowl = [...ellipsePts(bx, by, 100, 92, 0, 24, 0, Math.PI)];
  cut(bowl, PAL.paper, { key: 'ppbowl', sb: 8, sy: 5, pat: pat.stripes('rgba(42,29,24,0.75)', 10, 1000, Math.PI / 2) });
  cut(ellipsePts(bx, by, 100, 20, 0, 28), full ? '#fffdf6' : '#e9dcc4', { key: full ? 'ppbrim1' : 'ppbrim0', shadow: false, tear: 0.4, line: '#d8c8a8', lw: 4 });
  if (full) cut(ellipsePts(bx, by - 6, 86, 30, 0, 28), '#fffdf6', { key: 'pprice2', shadow: false, tear: 0.6, grain: 0.3 });
  if (full) {                                         // chopsticks beside the bowl
    cut(capsulePts(790, 1215, 960, 1150, 14, 4), PAL.woodD, { key: 'ppch1', sb: 3, sy: 2, tear: 0.3 });
    cut(capsulePts(800, 1232, 968, 1172, 14, 4), PAL.woodD, { key: 'ppch2', sb: 3, sy: 2, tear: 0.3 });
  } else {                                            // chopsticks laid across the empty bowl
    cut(capsulePts(560, 1132, 820, 1098, 14, 4), PAL.woodD, { key: 'ppch3', sb: 3, sy: 2, tear: 0.3 });
    cut(capsulePts(566, 1150, 828, 1118, 14, 4), PAL.woodD, { key: 'ppch4', sb: 3, sy: 2, tear: 0.3 });
  }
}

// ---- the zoom bubble: a close-up of the two vocal folds (seen from above); open 0..1, hic 0..1 (burst), k (pop scale)
function PP_bubble(open, hic, k, key) {
  if (k <= 0.01) return;
  const [cx, cy, R] = PP_BUB;
  // the magnifier cone from the neck
  const d = Math.hypot(cx - PP_NECK[0], cy - PP_NECK[1]), a0 = Math.atan2(cy - PP_NECK[1], cx - PP_NECK[0]), da = Math.asin(Math.min(0.99, R * k / d));
  const T1 = [PP_NECK[0] + Math.cos(a0 - da) * d * Math.cos(da), PP_NECK[1] + Math.sin(a0 - da) * d * Math.cos(da)];
  const T2 = [PP_NECK[0] + Math.cos(a0 + da) * d * Math.cos(da), PP_NECK[1] + Math.sin(a0 + da) * d * Math.cos(da)];
  ctx.save(); ctx.globalAlpha = 0.55; trace([PP_NECK, T1, T2], true); ctx.fillStyle = '#fbf6ea'; ctx.fill(); ctx.restore();
  ink([PP_NECK, T1], { w: 4, color: COL.textD, amt: 0.3, key: key + 'c1' });
  ink([PP_NECK, T2], { w: 4, color: COL.textD, amt: 0.3, key: key + 'c2' });
  dot(PP_NECK[0], PP_NECK[1], 9, COL.textD);
  ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k); ctx.translate(-cx, -cy);
  cut(ellipsePts(cx, cy, R + 12, R + 12, 0, 40), '#fbf6ea', { key: key + 'rim', sb: 12, sy: 6, tear: 0.8 });
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip();
  ctx.fillStyle = COL.lung; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
  cut(ellipsePts(cx, cy, R * 0.86, R * 0.86, 0, 32), COL.lungD, { key: key + 'th', shadow: false, tear: 0.6, grain: 0.3 });
  // the dark gap (a V: narrow at the front/top, wider at the back/bottom)
  const yt = cy - 0.62 * R, yb = cy + 0.62 * R, gt = 0.05 * R * open, gb = 0.36 * R * open;
  if (open > 0.02) { trace([[cx - gt, yt], [cx + gt, yt], [cx + gb, yb], [cx - gb, yb]], true); ctx.fillStyle = COL.mouth; ctx.fill(); }
  for (const sd of [-1, 1]) {
    const P = [[cx + sd * (gt + 1), yt], [cx + sd * 0.42 * R, yt - 0.04 * R], [cx + sd * 0.6 * R, cy], [cx + sd * 0.5 * R, yb + 0.04 * R], [cx + sd * (gb + 1), yb]];
    cut(P, COL.glot, { key: key + 'f' + sd, sb: 5, sy: 3, tear: 0.4, crayon: COL.glotD, crAl: 0.25, crPer: 60, grain: 0.3 });
    ink([[cx + sd * (gt + 6), yt + 10], [cx + sd * (gb + 6), yb - 10]], { w: 5, color: COL.glotL, amt: 0.2, key: key + 'fe' + sd });
  }
  ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.lineWidth = 6; ctx.strokeStyle = COL.textD; ctx.stroke(); ctx.restore();
  if (hic > 0.02) {                                   // the "hức" burst: purple strokes off the rim
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI * 0.95 + i * Math.PI * 0.22, r0 = R + 22, r1 = R + 22 + 46 * hic;
      ink([[cx + Math.cos(a) * r0, cy + Math.sin(a) * r0], [cx + Math.cos(a) * r1, cy + Math.sin(a) * r1]], { w: 8, color: COL.glot, amt: 0.2, key: key + 'hb' + i });
    }
  }
  ctx.restore();
}
// a fold close: open -> shut fast at t0, hold, then reopen slowly. Returns the openness 0..1.
const PP_shut = (t, t0, hold = 0.35) => 1 - (t < t0 ? 0 : t < t0 + 0.06 ? (t - t0) / 0.06 : t < t0 + 0.06 + hold ? 1 : 1 - EZ.io((t - t0 - 0.06 - hold) / 0.5));

// ---------------------------------------------------------------------
//  HOOK (0–6.75) — "Tiếng hức khi nấc không phát ra từ dạ dày, mà từ hai dây thanh đóng sập trong cổ."
// ---------------------------------------------------------------------
SCENES.hook = function () {
  const tHuc = VW('hook', 'hức'), tDa = VW('hook', 'dạ'), tMa = VW('hook', 'mà'), tDay = VW('hook', 'dây'), tDong = VW('hook', 'đóng');
  const tEnd = EE('hook');
  PP_dinnerBack(TT * 2);
  // Minh: breathing, a hiccup on "hức", a second one as the folds snap shut on "đóng"
  const hic = Math.max(joltCurve(TT, tHuc), 0.7 * joltCurve(TT, tDong));
  const breath = Math.sin(TT * TAU * 0.4) * 4;
  const look = TT < tDa ? 0.15 * Math.sin(TT * 2) : TT < tMa + 0.4 ? -0.7 : TT < tDay ? 0 : 0.6;
  bust(PP_MINH.x, PP_MINH.y + breath, PP_MINH.s, { who: 'minh', hic, look, mood: TT > tHuc + 0.7 && TT < tDa ? 'wow' : undefined, key: 'ppminh' });
  PP_dinnerFront(true);
  hicMark(590, 770, tHuc, 72);
  // the question tag on "dạ dày", pointing at his belly; crossed out (dark ink) as the sentence turns ("mà")
  ptag('từ dạ dày?', 250, 1190, tDa, 56, { rot: -0.05 });
  if (TT > tDa + 0.15) simpleArrow(330, 1135, 425, 1060, { part: seg(TT, tDa + 0.15, tDa + 0.45), col: COL.textD, w: 6, key: 'ppar' });
  if (TT > tMa) {
    const w = handW('từ dạ dày?', 56) + 56;
    ink([[250 - w / 2 - 6, 1155], [250 + w / 2 + 6, 1222]], { w: 11, color: PAL.ink, amt: 0.5, key: 'ppx1', frac: seg(TT, tMa, tMa + 0.22) });
    ink([[250 - w / 2 - 6, 1225], [250 + w / 2 + 6, 1152]], { w: 11, color: PAL.ink, amt: 0.5, key: 'ppx2', frac: seg(TT, tMa + 0.16, tMa + 0.38) });
  }
  // the zoom bubble on "dây thanh": the two purple folds snap shut on "đóng"
  const bk = pop(tDay, SPRING.smooth);
  const open = Math.min(1, PP_shut(TT, tDong, 0.4)) * (0.85 + 0.15 * Math.sin(TT * 5));
  PP_bubble(open, joltCurve(TT, tDong, 0.06, 0.5), bk, 'ppbh');
  if (bk > 0.3) vlabel('dây thanh', PP_BUB[0], 1040, tDay + 0.15, 56, { col: COL.glotD });
  // the hero beside his head: hiccups along, then holds exactly [790,560,60] for the morph
  const free = 1 - EZ.io(seg(TT, 5.5, tEnd - 0.55));
  const hj = 0.6 * joltCurve(TT, tHuc + 0.04) + 0.6 * joltCurve(TT, tDong + 0.02);
  const hx = PP_HERO[0] + 16 * Math.sin(TT * 1.5) * free, hy = PP_HERO[1] - 10 * Math.sin(TT * 1.1) * free;
  const hlook = (TT < tDay ? -0.7 : 0.3) * free;
  heroDia(hx, hy, PP_HERO[2], { jolt: hj, look: hlook, mood: TT > tHuc + 0.7 && TT < tDa + 0.5 ? 'wow' : 'calm', key: 'hero' });
  viTag('01', TITLES.hook);
  viCaption(['hức! — từ cổ, không từ bụng'], [0, 'từ cổ'], { at: tMa - E0, col: COL.glotL });
};

// ---------------------------------------------------------------------
//  BABY (44.5–51.5) — "Thai nhi đã nấc từ trong bụng mẹ; có giả thuyết cho rằng đó là dấu vết thời tổ tiên còn thở
//  bằng mang."
// ---------------------------------------------------------------------
const PP_MOM = { x: 330, y: 960, s: 1.45 }, PP_WOMB = [330, 1112, 98];
const PP_CARD = [630, 800, 290, 310];                 // x, y, w, h — the tadpole card (x ≤ 920, y ≤ 1110)
function PP_fetus(cx, cy, hop) {
  cy -= 12 * hop;
  cut(rot(ellipsePts(cx + 14, cy + 22, 52, 38, 0, 24), cx + 14, cy + 22, -0.5), PAL.skin1, { key: 'ppfb', sb: 4, sy: 2, tear: 0.4 });
  cut(capsulePts(cx + 40, cy + 50, cx - 6, cy + 60, 22, 6), PAL.skin1, { key: 'ppfl', sb: 3, sy: 2, tear: 0.3 });   // the curled leg
  cut(ellipsePts(cx - 22, cy - 22, 40, 38, 0, 24), PAL.skin1, { key: 'ppfh', sb: 4, sy: 2, tear: 0.3 });
  cut(capsulePts(cx - 8, cy + 6, cx - 30, cy + 20, 18, 6), '#e6b08c', { key: 'ppfa', shadow: false, tear: 0.2 });      // the little arm
  ink(arcPts(cx - 34, cy - 24, 7, Math.PI * 0.15, Math.PI * 0.85, 6), { w: 3.5, color: PAL.ink, amt: 0.2, key: 'ppfe' });
  ink(arcPts(cx - 14, cy - 2, 6, Math.PI * 0.2, Math.PI * 0.8, 6), { w: 3, color: PAL.ink, amt: 0.2, key: 'ppfm' });
}
function PP_tadpole(shut, t) {
  const [x0, y0, w, h] = PP_CARD;
  cut(rect(x0, y0, w, h, 8), PAL.paper, { key: 'ppcard', sb: 12, sy: 6, tear: 1.2 });
  ctx.save(); const wx = x0 + 16, wy = y0 + 16, ww = w - 32, wh = 205; trace(rect(wx, wy, ww, wh, 6), true); ctx.clip();
  ctx.fillStyle = '#cfe7e3'; ctx.fillRect(wx, wy, ww, wh);
  ink([[wx, wy + 18 + 4 * Math.sin(t * 2)], [wx + ww, wy + 14 + 4 * Math.sin(t * 2 + 1)]], { w: 5, color: 'rgba(255,255,255,0.8)', amt: 0.4, key: 'ppwl' });
  // the tadpole: head left, tail wiggling right
  const bx = x0 + 118, by = y0 + 120 + 5 * Math.sin(t * 1.6);
  const T = []; for (let i = 0; i <= 12; i++) { const u = i / 12, xx = bx + 30 + u * 120, ww2 = 26 * (1 - u) + 3; const yy = by + Math.sin(u * 5 - t * 9) * 12 * u; T.push([xx, yy - ww2]); }
  for (let i = 12; i >= 0; i--) { const u = i / 12, xx = bx + 30 + u * 120, ww2 = 26 * (1 - u) + 3; const yy = by + Math.sin(u * 5 - t * 9) * 12 * u; T.push([xx, yy + ww2]); }
  cut(T, PAL.charcoal, { key: 'pptail', sb: 4, sy: 2, tear: 0.4 });
  for (let i = 0; i < 3; i++)                         // the little gills (frills behind the head)
    cut(capsulePts(bx + 20, by - 18 + i * 18, bx + 44 + 4 * Math.sin(t * 4 + i), by - 34 + i * 24, 18, 6), PAL.pinkL, { key: 'ppgill' + i, sb: 3, sy: 2, tear: 0.3 });
  cut(ellipsePts(bx, by, 54, 42, 0, 26), PAL.charcoal, { key: 'pptbody', sb: 5, sy: 3, tear: 0.4 });
  dot(bx - 26, by - 12, 9, '#fff'); dot(bx - 28, by - 12, 4.5, PAL.ink);
  // the throat (under the head): two small PURPLE flaps that shut to keep water out of the lungs
  const gx = bx - 6, gy = by + 30, g = 10 * (1 - shut);
  cut([[gx - 26, gy - 6], [gx - g, gy - 2], [gx - g, gy + 8], [gx - 24, gy + 12]], COL.glot, { key: 'pptg0', shadow: false, tear: 0.2, amt: 0.3 });
  cut([[gx + 26, gy - 6], [gx + g, gy - 2], [gx + g, gy + 8], [gx + 24, gy + 12]], COL.glot, { key: 'pptg1', shadow: false, tear: 0.2, amt: 0.3 });
  ctx.restore();
  // water arrow towards the throat, stopped at the closed flaps
  if (shut > 0.05) simpleArrow(x0 + 40, y0 + 190, bx - 18, by + 44, { part: clamp(shut * 1.2), col: PAL.teal, w: 6, head: 18, key: 'ppwa' });
  vtext('nòng nọc', x0 + w / 2, y0 + h - 30, 52, { col: COL.text });
}
SCENES.baby = function () {
  const t0 = ET('baby'), t1 = EE('baby');
  const tNac = VW('baby', 'nấc'), tGia = VW('baby', 'giả'), tTo = VW('baby', 'tổ'), tTho = VW('baby', 'thở');
  // lavender wall, mint wainscot
  cut(rect(-40, -40, W + 80, 1040, 0), '#ebe3f3', { key: 'ppbw', shadow: false, tear: 0, grain: 0.4 });
  cut(rect(-40, 1000, W + 80, 940, 0), '#cfe9dc', { key: 'ppbm', tear: 0.5, sy: -4, grain: 0.4 });
  // a window with a drifting cloud (background life)
  cut(rect(80, 410, 210, 200, 6), PAL.paper, { key: 'ppbwin', sb: 8 });
  ctx.save(); trace(rect(96, 426, 178, 168, 3), true); ctx.clip(); ctx.fillStyle = PAL.sky; ctx.fillRect(90, 420, 190, 180);
  const clx = 60 + mod((TT - t0) * 26, 260);
  cut(ellipsePts(clx, 500, 44, 20, 0, 18), PAL.paper, { key: 'ppbcl', shadow: false, grain: false });
  ctx.restore();
  ink([[185, 426], [185, 594]], { w: 7, color: PAL.paper, amt: 0.2, key: 'ppbwb' });
  // mom: calm, smiling, looks down at the belly; a slow sway
  const sway = Math.sin((TT - t0) * 1.3) * 0.035;
  bust(PP_MOM.x, PP_MOM.y + Math.sin(TT * TAU * 0.35) * 3, PP_MOM.s, { who: 'mom', mood: 'happy', tilt: sway, look: 0.2, key: 'ppmom' });
  // the round belly (green shirt) + a cut-away window into the womb
  const [wx, wy, wr] = PP_WOMB;
  cut(ellipsePts(wx, wy, 178, 136, 0, 34), PAL.green, { key: 'ppbelly', sb: 12, sy: 6, tear: 0.7, crayon: PAL.greenD, crAl: 0.2, crPer: 80 });
  cut(ellipsePts(wx, wy, wr + 10, wr + 10, 0, 34), '#fbf6ea', { key: 'ppwrim', sb: 6, sy: 3, tear: 1.0 });
  ctx.save(); ctx.beginPath(); ctx.arc(wx, wy, wr, 0, TAU); ctx.clip();
  ctx.fillStyle = '#f4d3cc'; ctx.fillRect(wx - wr, wy - wr, 2 * wr, 2 * wr);
  const hops = [0, 1.2, 2.3, 3.6, 4.8].map((d) => tNac + d);
  const hop = Math.max(...hops.map((h) => joltCurve(TT, h, 0.08, 0.35)));
  PP_fetus(wx + 6, wy + 2, hop);
  ctx.restore();
  hicMark(wx + 90, wy - 70, tNac, 54);
  // the hero: exact [800,520,60] in the first and last 0.5 s; a small hop in place between
  const mid = seg(TT, t0 + 0.5, t1 - 0.5), bob = Math.sin(Math.PI * mid) * Math.sin(mid * Math.PI * 6);
  heroDia(PP_HERO_BABY[0], PP_HERO_BABY[1] - 12 * bob, PP_HERO_BABY[2], { look: -0.7 * Math.sin(Math.PI * mid), mood: TT > tNac && TT < tGia ? 'happy' : 'calm', key: 'hero' });
  // the hypothesis tag, then the tadpole card
  ptag('giả thuyết', 735, 690, tGia, 58, { rot: 0.04, fill: '#fff7d6' });
  const ck = pop(tTo, SPRING.smooth);
  if (ck > 0.01) {
    const [x0, y0, w] = PP_CARD;
    ctx.save(); ctx.translate(x0 + w / 2, y0); ctx.scale(ck, ck); ctx.translate(-(x0 + w / 2), -y0);
    const shut = EZ.o2(seg(TT, tTho, tTho + 0.15));
    PP_tadpole(clamp(shut), TT);
    ctx.restore();
  }
  viTag('09', TITLES.baby);
  viCaption(['thai nhi cũng nấc'], [0, 'nấc'], { at: 0.6, col: COL.glotL });
};

// ---------------------------------------------------------------------
//  END (51.5–58.75) — "Vậy đấy: lần tới nghe tiếng hức, đó là cơ hoành và dây thanh đang lệch nhịp nhau một chút."
// ---------------------------------------------------------------------
SCENES.end = function () {
  const t0 = ET('end'), tHuc = VW('end', 'hức'), tCo = VW('end', 'cơ'), tDay = VW('end', 'dây'), tLech = VW('end', 'lệch');
  const LAG = E8 / 1;                                 // half a beat (0.25 s at 120 BPM): the folds snap after the jolt
  const jolts = [tCo, tDay + 0.5, tDay + 2.0, tDay + 3.1];
  PP_dinnerBack(25 + (TT - t0) * 2);
  // Minh: hiccups on "hức", then with each fold snap (softer), smiling knowingly
  const snaps = jolts.map((j) => j + LAG);
  const hic = Math.max(joltCurve(TT, tHuc), ...snaps.map((s) => 0.45 * joltCurve(TT, s)));
  const breath = Math.sin(TT * TAU * 0.4) * 4;
  bust(PP_MINH.x, PP_MINH.y + breath, PP_MINH.s, { who: 'minh', hic, look: TT > tDay ? 0.5 : 0.1 * Math.sin(TT * 2), mood: TT > tHuc + 0.6 ? 'happy' : undefined, key: 'ppminh' });
  PP_dinnerFront(false);
  hicMark(590, 770, tHuc, 72);
  // the bubble on "dây thanh": the folds snap shut half a beat AFTER each jolt of the hero
  const bk = pop(tDay, SPRING.smooth);
  const open = Math.min(...snaps.map((s) => PP_shut(TT, s, 0.3))) * (0.85 + 0.15 * Math.sin(TT * 5));
  PP_bubble(open, Math.max(...snaps.map((s) => joltCurve(TT, s, 0.06, 0.45))), bk, 'ppbe');
  if (bk > 0.3) vlabel('dây thanh', PP_BUB[0], 1040, tDay + 0.15, 56, { col: COL.glotD });
  ptag('lệch nhịp!', 250, 1190, tLech, 60, { rot: -0.05, fill: '#fff7d6' });
  // the hero: exact [790,560,60] for the first 0.5 s, then sways a little; jolts on "cơ hoành" (and before each snap)
  const free = EZ.io(seg(TT, t0 + 0.5, t0 + 1.3));
  const hj = Math.max(...jolts.map((j) => joltCurve(TT, j)));
  heroDia(PP_HERO[0] + 14 * Math.sin((TT - t0) * 1.4) * free, PP_HERO[1] - 8 * Math.sin((TT - t0) * 1.1) * free, PP_HERO[2], { jolt: hj, look: -0.6 * free, mood: 'happy', key: 'hero' });
  viTag('10', TITLES.end);
  viCaption(['lệch nhịp một chút'], [0, 'lệch nhịp'], { at: 0.6, col: COL.glotL });
};
