// Renders the social-share banner (1200x630) from tools/dev/og-banner.html -> img/og-banner.png
// usage: node tools/dev/og-banner.js
const ROOT = require('path').resolve(__dirname, '../..');
const { chromium } = require(ROOT + '/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png' };
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(req.url.split('?')[0]);
  fs.readFile(path.join(ROOT, p), (err, buf) => { if (err) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' }); res.end(buf); });
});
server.listen(0, async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto(`http://localhost:${server.address().port}/tools/dev/og-banner.html`);
  await page.waitForSelector('body[data-ready]'); await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(ROOT, 'img/og-banner.png') });
  await browser.close(); server.close();
  console.log('wrote img/og-banner.png', errors.length ? 'errors: ' + errors.join('; ') : '(no errors)');
});
