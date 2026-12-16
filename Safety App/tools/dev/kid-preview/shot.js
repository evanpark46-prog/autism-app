// usage: node shot.js [lesson-ids comma list | grid | big | fly] [out.png]
const path0 = require('path'), root = path0.resolve(__dirname, '../../..'), ids = process.argv[2] || 'stranger-safety', out = process.argv[3] || path0.resolve(__dirname, '../out/kid-' + ids.replace(/[^a-z0-9-]/gi, '_').slice(0, 40) + '.png');
const { chromium } = require(root + '/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  const f = p === '/__preview' ? path.join(__dirname, 'preview.html') : p === '/__fly' ? path.join(__dirname, 'fly.html') : p === '/__grid' ? path.join(__dirname, (ids === 'big' ? 'grid-big.html' : ids === 'animals' ? 'grid-animals.html' : 'grid.html')) : path.join(root, p);
  fs.readFile(f, (err, data) => { if (err) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'text/html' }); res.end(data); });
});
server.listen(0, async () => {
  const browser = await chromium.launch();
  const page = await (await browser.newContext({ viewport: { width: 1100, height: 600 }, deviceScaleFactor: 1 })).newPage();
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`http://localhost:${server.address().port}/${ids === 'fly' ? '__fly' : (ids === 'grid' || ids === 'big' || ids === 'animals') ? '__grid' : '__preview?ids=' + ids}`);
  await page.waitForTimeout(500);
  await page.screenshot({ path: out, fullPage: true });
  console.log('errors:', errs);
  await browser.close(); server.close();
});
