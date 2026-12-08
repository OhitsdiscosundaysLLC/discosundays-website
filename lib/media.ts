import fs from 'node:fs';
import path from 'node:path';

// Swaps original media URLs for their optimized copies (built by scripts/optimize-media.mjs) and lets the
// browser defer offscreen images. Runs at build time on the stored theme HTML; the markup structure is unchanged.
let replacer: ((html: string) => string) | null = null;

function build(): (html: string) => string {
  const file = path.join(process.cwd(), 'content', 'media-map.json');
  const map: Record<string, string> = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
  // Self-hosted copies of CDN scripts and Google Fonts (scripts/vendor-thirdparty.mjs)
  const vfile = path.join(process.cwd(), 'content', 'vendor-map.json');
  if (fs.existsSync(vfile)) Object.assign(map, JSON.parse(fs.readFileSync(vfile, 'utf8')));
  const videos = map as unknown as Record<string, { mp4: string; poster: string }>;
  const keys = Object.keys(map).filter((k) => !k.startsWith('gifvideo:')).sort((a, b) => b.length - a.length);
  // Each optimized URL contains its original ("/opt" + original + ".webp"), so the pattern must not match an original that
  // is already part of an optimized URL — otherwise HTML that passes through twice (e.g. CMS-saved product pages) gets
  // "/opt/opt/…​.webp.webp" addresses that do not exist.
  const re = keys.length ? new RegExp('(?<!/opt)(?:' + keys.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?!\\.webp)', 'g') : null;
  // Theme hero slides: <div class="slide-bg" data-src="X.gif"><img src="Y.gif" alt="bg"></div>. When X has a video
  // rendition, show it as a muted looping inline video covering the slide (one small download instead of two big GIFs).
  const slide = /<div class="slide-bg" data-src="([^"]+\.gif)">\s*<img src="[^"]+\.gif"([^>]*)>\s*<\/div>/gi;
  return (h) => {
    // repair addresses already corrupted by earlier double processing
    h = h.replace(/\/opt(?:\/opt)+\//g, '/opt/').replace(/(\.webp)(?:\.webp)+/g, '$1');
    h = h.replace(slide, (m, gif: string, imgAttrs: string) => {
      const v = videos['gifvideo:' + gif];
      if (!v) return m;
      const alt = /alt="([^"]*)"/.exec(imgAttrs)?.[1] ?? '';
      return `<div class="slide-bg" data-src="${v.poster}" style="background-image:url('${v.poster}');background-size:cover;background-position:center;overflow:hidden">` +
        `<video class="ds-slide-video" autoplay muted loop playsinline preload="auto" poster="${v.poster}" aria-label="${alt}" ` +
        `style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"><source src="${v.mp4}" type="video/mp4"></video></div>`;
    });
    return re ? h.replace(re, (m) => map[m] ?? m) : h;
  };
}

const EAGER_IMAGES = 6; // header logo and the first visible images load immediately

export function optimizeHtml(html: string): string {
  replacer ??= build();
  let out = replacer(html);
  let n = 0;
  out = out.replace(/<img\b([^>]*)>/gi, (tag, attrs: string) => {
    n++;
    if (n <= EAGER_IMAGES || /\sloading=/i.test(attrs)) return tag;
    return `<img loading="lazy" decoding="async"${attrs}>`;
  });
  return out;
}
