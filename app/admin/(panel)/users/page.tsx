import UsersPage from '@/components/admin/UsersPage';
import { requireAdmin } from '@/lib/cms/guard';
export default async function Page() { const { user } = await requireAdmin('users.manage'); return <UsersPage me={user.id} />; }
