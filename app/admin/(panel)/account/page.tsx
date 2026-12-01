import AccountPage from '@/components/admin/AccountPage';
import { requireAdmin } from '@/lib/cms/guard';
export default async function Page() { const { user } = await requireAdmin(); return <AccountPage user={{ email: user.email, name: user.name, role: user.role }} />; }
