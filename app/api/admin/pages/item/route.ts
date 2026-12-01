import { adminRoute, audit, bad, body, HttpError } from '@/lib/cms/api';
import { can } from '@/lib/cms/auth';
import { counterpart, discardDraft, duplicate, getEditable, getRow, movePage, publish, restoreVersion, saveDraft, setStatus, validatePath, langOf } from '@/lib/cms/pages';
import type { PageDoc } from '@/lib/cms/public';

const pathOf = (req: Request) => {
  const p = new URL(req.url).searchParams.get('path');
  if (!p) throw bad('Missing page path.');
  return p;
};

export const GET = adminRoute('content.edit', async ({ req }) => {
  const path = pathOf(req);
  const e = await getEditable(path);
  const other = counterpart(path);
  let translation: { path: string; exists: boolean } = { path: other, exists: false };
  try { await getEditable(other); translation = { path: other, exists: true }; } catch { /* missing translation */ }
  return { ...e, translation };
});

/** Save the draft (autosave). */
export const PUT = adminRoute('content.edit', async ({ user, req }) => {
  const path = pathOf(req);
  const { doc } = await body<{ doc: PageDoc }>(req);
  await saveDraft(path, doc, user);
  return { ok: true, savedAt: new Date().toISOString() };
});

type Action = { action: 'publish' | 'discard' | 'unpublish' | 'republish' | 'delete' | 'restore' | 'duplicate' | 'move' | 'restore-version' | 'translate'; to?: string; note?: string; version?: number; confirm?: string };
const NEEDS: Record<Action['action'], Parameters<typeof can>[1]> = {
  publish: 'content.publish', discard: 'content.edit', unpublish: 'content.publish', republish: 'content.publish', delete: 'content.delete',
  restore: 'content.delete', duplicate: 'content.edit', move: 'content.publish', 'restore-version': 'content.edit', translate: 'content.edit',
};

export const POST = adminRoute('content.edit', async ({ user, req }) => {
  const path = pathOf(req);
  const a = await body<Action>(req);
  const need = NEEDS[a.action];
  if (!need) throw bad('Unknown action.');
  if (!can(user.role, need)) throw new HttpError(403, 'Your role does not allow this.');
  switch (a.action) {
    case 'publish': await publish(path, user, a.note?.trim() || 'Published'); break;
    case 'discard': await discardDraft(path, user); break;
    case 'unpublish': await setStatus(path, 'unpublished', user); break;
    case 'republish': await setStatus(path, 'live', user); break;
    case 'delete': {
      if (a.confirm !== 'DELETE') throw bad('Type DELETE to confirm.');
      if (path === '/' || path === '/es') throw bad('The home page cannot be deleted. Edit or unpublish its sections instead.');
      await setStatus(path, 'deleted', user); break;
    }
    case 'restore': {
      const row = await getRow(path);
      if (row?.status !== 'deleted') throw bad('This page is not in the bin.');
      await setStatus(path, 'live', user); break;
    }
    case 'duplicate': { const to = validatePath(a.to || '', langOf(a.to || '')); await duplicate(path, to, user); await audit(user, 'page.duplicate', 'page', to, { from: path }); return { path: to }; }
    case 'translate': {
      const to = counterpart(path);
      await duplicate(path, to, user, true);
      await audit(user, 'page.translate', 'page', to, { from: path });
      return { path: to };
    }
    case 'move': { const to = validatePath(a.to || '', langOf(path)); await movePage(path, to, user); await audit(user, 'page.move', 'page', path, { to }); return { path: to }; }
    case 'restore-version': await restoreVersion(path, Number(a.version), user); break;
  }
  await audit(user, `page.${a.action}`, 'page', path, a.note ? { note: a.note } : a.version ? { version: a.version } : undefined);
  return { ok: true };
});
