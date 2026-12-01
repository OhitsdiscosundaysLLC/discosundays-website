import Navigation from '@/components/admin/Navigation';
import { requireAdmin } from '@/lib/cms/guard';
export default async function Page({ searchParams }: { searchParams: Promise<{ lang?: string; part?: string }> }) {
  const { perms } = await requireAdmin();
  const { lang, part } = await searchParams;
  return <Navigation perms={perms} initialLang={lang === 'es' ? 'es' : 'en'} initialPart={part === 'footer' ? 'footer' : 'header'} />;
}
