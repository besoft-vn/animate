// THUMBNAIL (director): room with cool hero on the left, a pipe carrying heat blobs through the wall, a big hot
// outdoor unit blowing orange air on the right. Big hand letters top: "Điều hoà KHÔNG làm lạnh?"
for (const id of IDS) SCENES[id] = (id) => {
  sketchPage({ grid: 'dots' });
  roomBox(110, 470, 760, 1000, {});
  indoorUnit(440, 560, 0.95, { blow: 1, flap: 1 });
  hero(565, 880, 72, { mood: 'happy', legs: false });
  outdoorUnit(1300, 700, 1.15, { spin: 0.4, blow: 1, hot: 1 });
  pipe([[690, 560], [900, 560], [1040, 520], [1200, 500]], { w: 20, dots: 0 });
  heatBlob(860, 560, 30, { key: 'tb1' }); heatBlob(1000, 530, 30, { key: 'tb2' });
  heatBlob(1700, 470, 34, { key: 'tb3' }); heatBlob(1780, 640, 28, { key: 'tb4' }); heatBlob(1720, 850, 32, { key: 'tb5' });
  drawSun(1760, 200, 70);
  const [x0, x1] = handLetter('Điều hoà', 120, 250, 150, { face: 'hand', align: 'left', key: 'tt1' });
  const k0 = x1 + 40, k1 = k0 + letterW('KHÔNG', 150, 'hand');
  highlight(k0 - 14, k1 + 14, 205, 120, 1);
  handLetter('KHÔNG', k0, 250, 150, { face: 'hand', align: 'left', key: 'tt2' });
  handLetter('làm lạnh?', 120, 400, 150, { face: 'hand', align: 'left', key: 'tt3' });
};
