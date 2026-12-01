import { adminRoute, audit, bad, body, HttpError } from '@/lib/cms/api';
import { can } from '@/lib/cms/auth';
import { one, q } from '@/lib/cms/db';
import { discardGlobal, getGlobal, menusIn, publishGlobal, saveGlobalDraft, setMenu, type MenuItem } from '@/lib/cms/nav';

const langOf = (v: string | null | undefined) => (v === 'es' ? 'es' : 'en');

export const GET = adminRoute('content.edit', async ({ req }) => {
  const u = new URL(req.url);
  const lang = langOf(u.searchParams.get('lang'));
  const out: Record<string, unknown> = { lang };
  for (const kind of ['header', 'footer'] as const) {
    const g = await getGlobal(kind, lang);
    const versions = await q(`select v.id, v.note, v.created_at, u.email from page_versions v left join users u on u.id = v.created_by where v.path = $1 order by v.created_at desc limit 30`, [`global:${kind}:${lang}`]);
    out[kind] = { hasDraft: g.draft != null, isOriginal: g.isOriginal, menus: menusIn(g.current, kind).map((m) => m.items), versions };
  }
  return out;
});

type B = { action: 'menu' | 'html' | 'publish' | 'discard' | 'restore'; kind: 'header' | 'footer'; lang: string; index?: number; items?: MenuItem[]; html?: string; note?: string; version?: number };
const clean = (items: MenuItem[], depth = 0): MenuItem[] => items.map((i) => {
  const href = String(i.href || '').trim(), label = String(i.label || '').trim();
  if (!label) throw bad('Every menu item needs a label.');
  if (!href || /^javascript:/i.test(href)) throw bad(`“${label}” needs a destination.`);
  return { label: label.slice(0, 80), href, children: depth === 0 ? clean(i.children || [], 1) : [] };
});

export const POST = adminRoute('nav.edit', async ({ user, req }) => {
  const b = await body<B>(req);
  const kind = b.kind === 'footer' ? 'footer' : 'header';
  const lang = langOf(b.lang);
  const g = await getGlobal(kind, lang);
  if (b.action === 'menu') {
    const html = setMenu(g.current, kind, Number(b.index || 0), clean(b.items || []));
    await saveGlobalDraft(kind, lang, html, user);
  } else if (b.action === 'html') {
    if (!b.html?.trim()) throw bad('Empty content.');
    await saveGlobalDraft(kind, lang, b.html, user);
  } else if (b.action === 'publish') {
    if (!can(user.role, 'content.publish')) throw new HttpError(403, 'Your role cannot publish.');
    await publishGlobal(kind, lang, user, b.note || 'Published');
  } else if (b.action === 'discard') {
    await discardGlobal(kind, lang, user);
  } else if (b.action === 'restore') {
    const v = await one<{ doc: { html: string } }>(`select doc from page_versions where id = $1 and path = $2`, [b.version, `global:${kind}:${lang}`]);
    if (!v) throw new HttpError(404, 'Version not found.');
    await saveGlobalDraft(kind, lang, v.doc.html, user);
  } else throw bad('Unknown action.');
  await audit(user, `nav.${b.action}`, kind, lang, b.action === 'menu' ? { index: b.index, items: b.items } : b.version ? { version: b.version } : undefined);
  return { ok: true };
});
