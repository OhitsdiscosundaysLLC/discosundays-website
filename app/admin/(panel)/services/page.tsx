import ServicesManager from '@/components/admin/ServicesManager';
import { requireAdmin } from '@/lib/cms/guard';
export default async function Page() { const { perms } = await requireAdmin(); return <ServicesManager perms={perms} />; }
