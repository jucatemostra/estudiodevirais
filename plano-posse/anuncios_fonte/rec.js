const { chromium } = require('playwright');
(async () => {
  const v = process.argv[2];
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 720, height: 1280 }, recordVideo: { dir: '/tmp/rec_' + v, size: { width: 720, height: 1280 } } });
  const t0 = Date.now();
  const p = await ctx.newPage(); p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => console.log('LOG', m.text()));
  await p.goto('http://127.0.0.1:8766/ads/ad.html?v=' + v);
  await p.waitForFunction('window.START');
  const start = await p.evaluate('START');
  await p.waitForFunction('window.DONE', null, { timeout: 90000 });
  const done = await p.evaluate('DONE');
  const vid = p.video(); await ctx.close(); const path = await vid.path(); await b.close();
  console.log(JSON.stringify({ path, off: (start - t0) / 1000, dur: (done - start) / 1000 }));
})();
