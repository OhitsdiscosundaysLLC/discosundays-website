import { redirect } from 'next/navigation';
import { LoginForm } from '@/components/admin/AuthForms';
import { currentUser, ownerExists } from '@/lib/cms/auth';
import { dbConfigured } from '@/lib/cms/db';

export default async function Login({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  if (!dbConfigured()) redirect('/admin/unavailable');
  if (await currentUser()) redirect('/admin');
  if (!(await ownerExists())) redirect('/admin/setup');
  const { next } = await searchParams;
  return <div className="auth"><LoginForm next={next} /></div>;
}
