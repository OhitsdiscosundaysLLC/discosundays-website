import LinkManager from '@/components/admin/LinkManager';
import { requireAdmin } from '@/lib/cms/guard';
export default async function Page() { const { perms } = await requireAdmin(); return <LinkManager perms={perms} />; }
