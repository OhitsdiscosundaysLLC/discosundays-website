import { adminRoute, bad, body, HttpError } from '@/lib/cms/api';
import { snapshot } from '@/lib/cms/public';
import { DEFAULT_BOOKING } from '@/lib/square';
import { builderEnabled } from '@/lib/builder/flag';
import { bindBooking, cleanTree, renderSection } from '@/lib/builder/render';
import { newBuilderSegId } from '@/lib/builder/schema';
import { TEMPLATES, TPL } from '@/lib/builder/templates';
import { ELEMENTS } from '@/lib/builder/elements';

export const dynamic = 'force-dynamic';

async function booking() { return (await snapshot())?.booking || DEFAULT_BOOKING; }

/** Builder status, starter templates and the bookable services (names only — destinations stay server-side config). */
export const GET = adminRoute('content.edit', async () => {
  const b = await booking();
  return {
    enabled: builderEnabled(),
    elements: ELEMENTS.map((e) => ({ id: e.id, label: e.label, cat: e.cat, container: !!e.container, parents: e.parents || null })),
    templates: TEMPLATES.map(({ id, family, label, desc }) => ({ id, family, label, desc })),
    services: Object.entries(b.services).map(([key, s]) => ({ key, name: s.name, price: s.price })).sort((a, z) => a.name.localeCompare(z.name)),
  };
});

/**
 * render:   { segId, tree, lang } → cleaned tree, HTML for the editor preview, and validation messages
 * template: { id, lang }          → a new builder segment made from a starter template
 * Nothing is saved here; saving goes through the page draft (lib/cms/pages.ts re-renders on the server).
 */
export const POST = adminRoute('content.edit', async ({ req }) => {
  if (!builderEnabled()) throw new HttpError(403, 'The visual builder is not enabled on this environment.');
  const b = await body<{ action: string; segId?: string; tree?: unknown; lang?: string; id?: string }>(req);
  const lang = b.lang === 'es' ? 'es' : 'en';
  const bk = await booking();
  if (b.action === 'render') {
    if (!b.segId || !/^shopify-section-b_[a-z0-9]{6,16}$/.test(b.segId)) throw bad('Invalid section id.');
    const { tree, issues } = cleanTree(b.tree, { services: new Set(Object.keys(bk.services)) });
    if (!tree) return { tree: null, html: '', issues };
    return { tree, html: bindBooking(renderSection(b.segId, tree, lang), bk), issues };
  }
  if (b.action === 'template') {
    const t = TPL[String(b.id)];
    if (!t) throw bad('Unknown template.');
    const id = newBuilderSegId();
    const { tree } = cleanTree(t.build(lang));
    return { seg: { id, kind: 'section', region: 'main', label: t.label, tree, html: renderSection(id, tree!, lang) } };
  }
  throw bad('Unknown action.');
});
