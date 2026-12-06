// THUMBNAIL (one frame, rendered at t = 30): big tilted Earth near a yellow Sun, the hero sweating, hand lettering.
for (const id of IDS) SCENES[id] = () => {
  sketchPage({ grid: 'dots' });
  drawSun(330, 560, 190);
  beam([560, 560], [1010, 560], 70, { w2: 90 });
  drawEarth(1180, 560, 230, { tilt: -TILT });
  hero(1610, 760, 115, { mood: 'wow', legs: true, look: [-1, -0.3] }); sweat(1700, 650, 0.4, 'th1'); sweat(1520, 640, 0.7, 'th2');
  const [a0, a1] = handLetter('XA NHẤT', 960, 200, 150, { face: 'hand', key: 'tx1' });
  highlight(a0, a1, 160, 90, 1, { key: 'thh' });
  handLetter('mà NÓNG NHẤT?', 960, 1000, 130, { face: 'hand', key: 'tx2', col: SK.red });
};
