import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import { optimizeHtml } from '@/lib/media';
import { allProducts } from './booking';
import { dbConfigured } from './db';
import { getSetting } from './settings';

const dir = () => path.join(process.cwd(), 'content', 'recommendations');
const LI = /<li\b[^>]*class="grid__item[\s\S]*?(?=<li\b[^>]*class="grid__item|<\/ul>)/g;

/** Card markup per product handle for a language, from every captured "You may also like" section. */
let pools: Record<string, Map<string, string>> = {};
function pool(lang: string) {
  if (pools[lang]) return pools[lang];
  const m = new Map<string, string>();
  for (const f of fs.existsSync(dir()) ? fs.readdirSync(dir()) : []) {
    if (!f.startsWith(lang + '-')) continue;
    for (const li of fs.readFileSync(path.join(dir(), f), 'utf8').match(LI) || []) {
      const h = /href="(?:\/es)?\/products\/([^"?#/]+)/.exec(li)?.[1];
      if (h && !m.has(h)) m.set(h, li);
    }
  }
  return (pools[lang] = m);
}

/** The related-products section for a product, with the admin's chosen services (else the original cards). */
export async function recommendationsHtml(productId: string, lang: 'en' | 'es'): Promise<string | null> {
  const file = path.join(dir(), `${lang}-${productId}.html`);
  if (!fs.existsSync(file)) return null;
  let html = fs.readFileSync(file, 'utf8');
  if (dbConfigured()) {
    try {
      const related = (await getSetting<Record<string, string[]>>('related')) || {};
      const handle = allProducts().find((p) => String(p.id) === productId)?.handle;
      const want = handle ? related[handle] : undefined;
      if (want?.length) {
        const cards = want.map((h) => pool(lang).get(h)).filter(Boolean).join('');
        const first = html.search(/<li\b[^>]*class="grid__item/);
        const end = html.indexOf('</ul>', first);
        if (first > 0 && end > first && cards) html = html.slice(0, first) + cards + html.slice(end);
      }
    } catch (e) { console.error('[cms] related', (e as Error).message); }
  }
  return optimizeHtml(html);
}
export function resetRelatedCache() { pools = {}; }
