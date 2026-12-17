#!/usr/bin/env node
/* Writes the link-preview tags (Open Graph + Twitter card) into every page, so a
   shared link shows the Safety Superheroes banner, the page title and its
   description in texts, email, Slack, Facebook, school newsletters, etc.

     node tools/set-share-tags.js

   Scrapers need FULL addresses, so the tags use SITE below. When the site
   moves (repo rename or a custom domain), change SITE and run this again.
   Each page keeps its own <title> and <meta name="description">; the tags are
   rebuilt between the <!-- share --> markers (added on the first run). */
const fs = require('fs');
const path = require('path');

const SITE = 'https://evanpark46-prog.github.io/autism-app/Safety%20App/';
const IMAGE = SITE + 'img/og-banner.png';
const SKIP = new Set(['404.html', 'demo-motion.html']);
const ROOT = path.join(__dirname, '..');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const unesc = s => String(s).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

let n = 0;
for (const f of fs.readdirSync(ROOT).filter(f => f.endsWith('.html') && !SKIP.has(f)).sort()){
  const file = path.join(ROOT, f);
  let html = fs.readFileSync(file, 'utf8');
  const title = unesc(((/<title>([^<]*)<\/title>/i.exec(html) || [])[1] || 'Safety Superheroes').trim());
  const desc = unesc(((/<meta name="description" content="([^"]*)"/i.exec(html) || [])[1] || '').trim());
  const url = SITE + (f === 'index.html' ? '' : f);
  const block = [
    '<!-- share -->',
    `<meta property="og:site_name" content="Safety Superheroes">`,
    `<meta property="og:title" content="${esc(title)}">`,
    desc ? `<meta property="og:description" content="${esc(desc)}">` : '',
    `<meta property="og:type" content="website">`,
    `<meta property="og:url" content="${esc(url)}">`,
    `<meta property="og:image" content="${IMAGE}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="Safety Superheroes: calm, free safety lessons for neurodivergent learners, with five friendly animal superheroes.">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    '<!-- /share -->',
  ].filter(Boolean).map(l => '  ' + l).join('\n');
  // drop any older hand-written preview tags, then (re)write our block
  html = html.replace(/\n?\s*<!-- share -->[\s\S]*?<!-- \/share -->/, '');
  html = html.replace(/\n\s*<meta (property="og:[^"]+"|name="twitter:[^"]+")[^>]*>/g, '');
  const anchor = /(\n\s*<meta name="description"[^>]*>)/i.test(html) ? /(\n\s*<meta name="description"[^>]*>)/i : /(\n\s*<title>[^<]*<\/title>)/i;
  if (!anchor.test(html)){ console.log('skipped (no <title>):', f); continue; }
  html = html.replace(anchor, `$1\n${block}`);
  fs.writeFileSync(file, html);
  n++;
}
console.log(`share tags written to ${n} pages (site ${SITE})`);
