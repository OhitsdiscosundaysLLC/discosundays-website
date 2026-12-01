import { AcceptForm } from '@/components/admin/AuthForms';
export default async function Accept({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token = '' } = await searchParams;
  return <div className="auth"><AcceptForm token={token} /></div>;
}
