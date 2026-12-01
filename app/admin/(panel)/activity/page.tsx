import ActivityPage from '@/components/admin/ActivityPage';
import { requireAdmin } from '@/lib/cms/guard';
export default async function Page() { const { perms } = await requireAdmin('activity.view'); return <ActivityPage perms={perms} />; }
