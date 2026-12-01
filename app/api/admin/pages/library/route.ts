import { adminRoute } from '@/lib/cms/api';
import { BLOCKS } from '@/lib/cms/blocks';
import { getEditable, listPages } from '@/lib/cms/pages';

/** Section library: starter blocks plus every section of every page in the language (copy any existing design). */
export const GET = adminRoute('content.edit', async ({ req }) => {
  const u = new URL(req.url);
  const lang = u.searchParams.get('lang') === 'es' ? 'es' : 'en';
  const from = u.searchParams.get('from');
  const id = u.searchParams.get('id');
  if (from && id) {
    const doc = (await getEditable(from)).doc;
    const s = doc.segments.find((x) => x.id === id);
    return { html: s?.html || '' };
  }
  const blocks = BLOCKS.map((b) => ({ key: b.key, label: b.label, description: b.description }));
  const pages = (await listPages()).filter((p) => p.lang === lang && !['deleted', 'moved'].includes(p.status));
  const sections: { path: string; title: string; id: string; label: string }[] = [];
  for (const p of pages) {
    try {
      const d = (await getEditable(p.path)).doc;
      for (const s of d.segments) if (s.kind === 'section' && (s.region === 'main' || s.region === 'top' || s.region === 'after')) sections.push({ path: p.path, title: p.title, id: s.id, label: s.label || s.id });
    } catch { /* skip */ }
  }
  return { blocks, sections };
});
