import MediaLibrary from '@/components/admin/MediaLibrary';
import { requireAdmin } from '@/lib/cms/guard';
export default async function Page() { const { perms } = await requireAdmin(); return <MediaLibrary perms={perms} />; }
