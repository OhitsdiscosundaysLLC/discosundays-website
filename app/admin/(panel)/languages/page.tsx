import Languages from '@/components/admin/Languages';
import { requireAdmin } from '@/lib/cms/guard';
export default async function Page() { const { perms } = await requireAdmin(); return <Languages perms={perms} />; }
