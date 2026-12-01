import FormsPage from '@/components/admin/FormsPage';
import { requireAdmin } from '@/lib/cms/guard';
export default async function Page() { const { perms } = await requireAdmin(); return <FormsPage perms={perms} />; }
