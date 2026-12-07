import Editor from '@/components/admin/Editor';
import { requireAdmin } from '@/lib/cms/guard';
import { builderEnabled } from '@/lib/builder/flag';

export default async function Edit({ searchParams }: { searchParams: Promise<{ path?: string }> }) {
  const { perms } = await requireAdmin('content.edit');
  const { path = '/' } = await searchParams;
  return <Editor path={path} perms={perms} builder={builderEnabled()} />;
}
