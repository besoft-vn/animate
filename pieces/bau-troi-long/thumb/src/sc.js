// THUMBNAIL (director): one page, two skies side by side — noon blue (left) and sunset red (right), the hero between,
// looking up. Big hand letters: "XANH" over blue / "SAO ĐỎ?" over red (highlight).
for (const id of IDS) SCENES[id] = (id) => {
  sketchPage({ grid: 'dots' });
  const L = sketchBox(90, 90, 860, 820, 20), R = sketchBox(970, 90, 860, 820, 20);
  gfill(L, COL.blueL, { key: 'lf', a: 0.55 }); scribbleFill(L, COL.blue, { key: 'ls', gap: 26, w: 8, base: 0.3, a: 0.5 });
  gfill(R, COL.orangeL, { key: 'rf', a: 0.6 });
  scribbleFill(sketchBox(970, 520, 860, 390, 6), COL.orange, { key: 'rs1', gap: 20, w: 9, base: 0.3, a: 0.9 });
  scribbleFill(sketchBox(970, 720, 860, 190, 6), COL.red, { key: 'rs2', gap: 18, w: 9, base: 0.3, a: 0.75 });
  drawSun(640, 620, 115, {});
  drawSun(1560, 900, 130, { col: COL.red, clipY: 905, rays: 1 });
  for (const P of [L, R]) gline(P, { w: 6, key: 'o' + P[0][0] });
  gline([[90, 905], [1830, 905]], { w: 5, key: 'hz' });
  scribbleFill([[90, 905], [1830, 905], [1830, 1010], [90, 1010]], COL.seaL, { key: 'sea', gap: 16, w: 6, base: 0.4 });
  for (let i = 0; i < 5; i++) { const yy = 930 + i * 16, w = 60 + i * 40; gline([[1560 - w / 2, yy], [1560 + w / 2, yy]], { w: 7, col: COL.orange, key: 'gl' + i }); }
  heroFeet(960, 930, 105, { look: [0.4, -0.9], mood: 'wow', arms: [1.9, 1.9] });
  handLetter('XANH', 150, 320, 190, { face: 'hand', align: 'left', key: 'tt1', col: SK.ink });
  const w2 = letterW('SAO ĐỎ?', 170, 'hand');
  highlight(1010, 1030 + w2 + 10, 260, 150, 1);
  handLetter('SAO ĐỎ?', 1030, 320, 170, { face: 'hand', align: 'left', key: 'tt2' });
};
