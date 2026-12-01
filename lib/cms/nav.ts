import 'server-only';
import { parseDocument } from 'htmlparser2';
import type { ChildNode, Element } from 'domhandler';
import type { AdminUser } from './auth';
import { json, q } from './db';
import { defaultGlobal, revalidate } from './pages';
import { getSetting, globalKey, setSetting, type GlobalBlock } from './settings';

export type MenuItem = { label: string; href: string; children: MenuItem[] };
const isEl = (n: ChildNode): n is Element => n.type === 'tag';
const kids = (e: Element, name: string) => e.children.filter((c): c is Element => isEl(c) && c.name === name);
const text = (e: ChildNode): string => (e.type === 'text' ? (e as unknown as { data: string }).data : isEl(e) ? e.children.map(text).join('') : '');
const decode = (s: string) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ');
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s: string) => esc(s).replace(/"/g, '&quot;');

function findAll(nodes: ChildNode[], pred: (e: Element) => boolean, out: Element[] = []): Element[] {
  for (const n of nodes) if (isEl(n)) { if (pred(n)) out.push(n); findAll(n.children, pred, out); }
  return out;
}
function itemsOf(ul: Element): MenuItem[] {
  return kids(ul, 'li').map((li) => {
    const a = kids(li, 'a')[0];
    const sub = kids(li, 'ul')[0];
    return { label: decode(a ? text(a) : '').replace(/\s+/g, ' ').trim(), href: a?.attribs.href || '', children: sub ? itemsOf(sub) : [] };
  });
}

/** The header's main menu and the footer's plain menu lists, with their positions in the HTML. */
export function menusIn(html: string, kind: 'header' | 'footer') {
  const doc = parseDocument(html, { withStartIndices: true, withEndIndices: true, decodeEntities: false });
  const uls = kind === 'header'
    ? findAll(doc.children, (e) => e.name === 'ul' && /\bmenu\b/.test(e.attribs.class || '') && !/sub-menu/.test(e.attribs.class || ''))
    : findAll(doc.children, (e) => e.name === 'ul' && !e.attribs.class && kids(e, 'li').length > 1 && kids(e, 'li').every((li) => kids(li, 'a').length === 1));
  return uls.map((ul) => ({ start: ul.startIndex!, end: ul.endIndex!, open: html.slice(ul.startIndex!, html.indexOf('>', ul.startIndex!) + 1), items: itemsOf(ul) }));
}

function headerItems(items: MenuItem[]) {
  return items.map((i) => `\n            <li class="">\n              <a href="${escAttr(i.href)}">\n                ${esc(i.label)}\n                </a>\n               \n                <ul class="sub-menu">${i.children.map((c) => `\n                  <li class=""><a href="${escAttr(c.href)}">${esc(c.label)}</a></li>`).join('')}\n                </ul>\n              \n            </li>`).join('') + '\n          \n        ';
}
function footerItems(items: MenuItem[]) {
  return items.map((i) => `\n<li><a href="${escAttr(i.href)}"> ${esc(i.label)}</a></li>`).join('') + '\n';
}

export function setMenu(html: string, kind: 'header' | 'footer', index: number, items: MenuItem[]): string {
  const m = menusIn(html, kind)[index];
  if (!m) throw new Error('Menu not found');
  const inner = kind === 'header' ? headerItems(items) : footerItems(items.map((i) => ({ ...i, children: [] })));
  return html.slice(0, m.start) + m.open + inner + '</ul>' + html.slice(m.end + 1);
}

export async function getGlobal(kind: 'header' | 'footer', lang: string) {
  const g = await getSetting<GlobalBlock>(globalKey(kind, lang));
  const original = defaultGlobal(kind, lang);
  return { draft: g?.draft ?? null, published: g?.published ?? null, original, current: g?.draft ?? g?.published ?? original, isOriginal: !g?.published };
}

export async function saveGlobalDraft(kind: 'header' | 'footer', lang: string, html: string, user: AdminUser) {
  const key = globalKey(kind, lang);
  const g = (await getSetting<GlobalBlock>(key)) || { draft: null, published: null };
  if (!html.trim()) throw new Error('Empty');
  await setSetting(key, { ...g, draft: html }, user.id);
}

export async function publishGlobal(kind: 'header' | 'footer', lang: string, user: AdminUser, note = 'Published') {
  const key = globalKey(kind, lang);
  const g = await getGlobal(kind, lang);
  const html = g.draft ?? g.published ?? g.original;
  if (g.isOriginal) await q(`insert into page_versions(path, doc, note, created_by) values ($1, $2::jsonb, 'Original (before first edit)', $3)`, [`global:${kind}:${lang}`, json({ html: g.original }), user.id]);
  await setSetting(key, { draft: null, published: html }, user.id);
  await q(`insert into page_versions(path, doc, note, created_by) values ($1, $2::jsonb, $3, $4)`, [`global:${kind}:${lang}`, json({ html }), note, user.id]);
  revalidate([], true);
}

export async function discardGlobal(kind: 'header' | 'footer', lang: string, user: AdminUser) {
  const key = globalKey(kind, lang);
  const g = (await getSetting<GlobalBlock>(key)) || { draft: null, published: null };
  await setSetting(key, { ...g, draft: null }, user.id);
}
