import './admin.css';
import { ToastHost } from '@/components/admin/ui';

export const metadata = { title: 'Disco Sundays — Website Control Center', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body><ToastHost>{children}</ToastHost></body>
    </html>
  );
}
