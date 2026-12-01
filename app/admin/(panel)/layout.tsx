import Sidebar from '@/components/admin/Sidebar';
import { requireAdmin } from '@/lib/cms/guard';

export default async function Panel({ children }: { children: React.ReactNode }) {
  const { user, perms } = await requireAdmin();
  return <div className="shell"><Sidebar user={user} perms={perms} /><main className="main">{children}</main></div>;
}
