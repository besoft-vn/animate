// THUMBNAIL (director): a big airliner climbing, a huge green LIFT arrow from the wing, blue air thrown down behind the
// wing, the hero riding the downwash. Big hand letters: "575 tấn" (highlight) / "SAO BAY ĐƯỢC?"
for (const id of IDS) SCENES[id] = (id) => {
  sketchPage({ grid: 'dots' });
  gpencil([[100, 1000], [1820, 1000]], { w: 3, key: 'hz', a: 0.6 });
  planeSide(1180, 430, 1.05, { rot: 0.14, gear: 0, exhaust: 1 });
  const w = planePt(20, 30, 1180, 430, 1.05, 0.14);
  for (let i = 0; i < 3; i++) { const x0 = w[0] + 40 + i * 70, y0 = w[1] + 60;
    arrow([x0, y0], [x0 + 200 + i * 40, y0 + 300 + i * 30], { col: COL.air, w: 9, key: 'dw' + i, head: 30, bend: [-60, 0] }); }
  forceArrow(w[0] - 20, w[1] - 10, w[0] - 20, 110, { col: COL.lift, w: 80, key: 'lift' });
  heroAir(1640, 900, 70, { wind: 1, dir: 1.0, mood: 'wow' });
  highlight(126, 140 + letterW('575 tấn', 170, 'hand') + 14, 270, 140, 1);
  handLetter('575 tấn', 140, 330, 170, { face: 'hand', align: 'left', key: 'tt1' });
  handLetter('SAO BAY', 140, 560, 150, { face: 'hand', align: 'left', key: 'tt2' });
  handLetter('ĐƯỢC?', 140, 730, 150, { face: 'hand', align: 'left', key: 'tt3' });
};
