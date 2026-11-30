// Self-hosts the third-party files the theme loads from public CDNs (same versions, official builds), so pages
// stop waiting on extra origins: jQuery 3.2.1, jQuery UI 1.12.1 (official minified build of the same version),
// Masonry 4.2.2, imagesLoaded 4.1.4, and the Google Fonts stylesheets (Roboto, Poppins) with their WOFF2 files.
// Writes public/vendor/ext/** and content/vendor-map.json (original URL -> local URL); lib/media.ts applies the map.
// Usage: node scripts/vendor-thirdparty.mjs
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = process.cwd();
const OUT = path.join(ROOT, 'public/vendor/ext');
const CHROME_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
fs.mkdirSync(OUT, { recursive: true });

const SCRIPTS = {
  'https://ajax.googleapis.com/ajax/libs/jquery/3.2.1/jquery.min.js': ['https://ajax.googleapis.com/ajax/libs/jquery/3.2.1/jquery.min.js', 'jquery-3.2.1.min.js'],
  'https://code.jquery.com/ui/1.12.1/jquery-ui.js': ['https://code.jquery.com/ui/1.12.1/jquery-ui.min.js', 'jquery-ui-1.12.1.min.js'],
  'https://cdnjs.cloudflare.com/ajax/libs/masonry/4.2.2/masonry.pkgd.min.js': ['https://cdnjs.cloudflare.com/ajax/libs/masonry/4.2.2/masonry.pkgd.min.js', 'masonry-4.2.2.pkgd.min.js'],
  'https://cdnjs.cloudflare.com/ajax/libs/jquery.imagesloaded/4.1.4/imagesloaded.min.js': ['https://cdnjs.cloudflare.com/ajax/libs/jquery.imagesloaded/4.1.4/imagesloaded.min.js', 'imagesloaded-4.1.4.min.js'],
};
const FONTS = [
  'https://fonts.googleapis.com/css?family=Roboto:400,500,700&display=swap',
  'https://fonts.googleapis.com/css?family=Poppins:400,500,600,700,800,900&display=swap',
];

const map = {};
const get = async (url, binary = false) => {
  const r = await fetch(url, { headers: { 'user-agent': CHROME_UA } });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return binary ? Buffer.from(await r.arrayBuffer()) : r.text();
};

for (const [orig, [src, name]] of Object.entries(SCRIPTS)) {
  fs.writeFileSync(path.join(OUT, name), await get(src));
  map[orig] = `/vendor/ext/${name}`;
}
for (const url of FONTS) {
  let css = await get(url);
  const fam = /family=([A-Za-z]+)/.exec(url)[1].toLowerCase();
  fs.mkdirSync(path.join(OUT, 'fonts', fam), { recursive: true });
  for (const m of [...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g)]) {
    const f = m[1];
    const file = crypto.createHash('sha1').update(f).digest('hex').slice(0, 12) + path.extname(new URL(f).pathname);
    fs.writeFileSync(path.join(OUT, 'fonts', fam, file), await get(f, true));
    css = css.split(f).join(`/vendor/ext/fonts/${fam}/${file}`);
  }
  const cssName = `fonts-${fam}.css`;
  fs.writeFileSync(path.join(OUT, cssName), css);
  map[url] = `/vendor/ext/${cssName}`;
  map[url.replace(/&/g, '&amp;')] = `/vendor/ext/${cssName}`;
}
fs.writeFileSync(path.join(ROOT, 'content/vendor-map.json'), JSON.stringify(map, null, 1));
console.log(Object.keys(map).length, 'URLs self-hosted');
for (const [k, v] of Object.entries(map)) console.log(' ', k.slice(0, 80), '->', v);
