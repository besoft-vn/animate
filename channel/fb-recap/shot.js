// Chụp một trang HTML thành PNG: node shot.js <in.html> <out.png> [rộng] [cao]
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const [inp, out, w = '1080', h = '1350'] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.resolve(inp));
  await p.waitForTimeout(400);
  await p.screenshot({ path: out });
  await b.close();
})();
