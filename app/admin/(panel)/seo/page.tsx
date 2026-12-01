import SeoManager from '@/components/admin/SeoManager';
import { requireAdmin } from '@/lib/cms/guard';
export default async function Page() { const { perms } = await requireAdmin(); return <SeoManager perms={perms} />; }
