// props test still (director) — every shared helper at once
for (const id of IDS) SCENES[id] = (id) => {
  sketchPage({ grid: 'dots' }); chTag();
  const R = roomBox(200, 200, 1100, 800, {});
  indoorUnit(650, 300, 1, { open: seg(TT, 1, 3), blow: 1, flap: 1 });
  hero(450, 640, 75, { mood: 'happy', arms: true, legs: true });
  outdoorUnit(1450, 450, 0.9, { open: seg(TT, 3, 5), spin: TT * 6, blow: 1, hot: 1 });
  pipe([[920, 300], [1180, 300], [1300, 360]], { dots: 6, flow: TT * 0.2, state: (u) => (u < 0.5 ? 'cold' : 'hot') });
  heatBlob(1700, 250, 26, { key: 'h1' }); heatBlob(1760, 330, 20, { key: 'h2' });
  waterDrop(700, 420, 18); airArrow([300, 900], [600, 900], { hot: true, part: 1 });
  valve(1250, 1500, 800, {}); sponge(1650, 820, 200, 120, { soak: 0.8, squeeze: 0.5 });
  remote(1100, 860, 0.6, '26°C'); bolt(900, 880, 40); thermo(250, 760, 200, 0.8);
  drawSun(1750, 160, 50); compressor(1250, 650, 0.6, { hot: 1, squeeze: 0.5 });
  const f = hill(200, 150, 500, 250, {}); label('dàn lạnh', 650, 420 + 60, 48); highlight && 0;
};
