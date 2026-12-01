'use client';
import { usePathname } from 'next/navigation';
import { api } from './ui';

export const SECTIONS: { href: string; label: string; sub: string; perm?: string }[] = [
  { href: '/admin', label: 'Dashboard', sub: 'Website overview' },
  { href: '/admin/pages', label: 'Pages', sub: 'All website pages' },
  { href: '/admin/media', label: 'Media Library', sub: 'Images and videos' },
  { href: '/admin/links', label: 'Link Manager', sub: 'Square and external links' },
  { href: '/admin/services', label: 'Services & Shop', sub: 'Bookings and products' },
  { href: '/admin/navigation', label: 'Navigation', sub: 'Menus and footer' },
  { href: '/admin/languages', label: 'Languages', sub: 'English and Spanish' },
  { href: '/admin/seo', label: 'SEO Manager', sub: 'Search visibility' },
  { href: '/admin/forms', label: 'Forms & Integrations', sub: 'Email, Square, Shopify' },
  { href: '/admin/users', label: 'Users & Roles', sub: 'Admin permissions', perm: 'users.manage' },
  { href: '/admin/activity', label: 'Activity & Backups', sub: 'Changes and recovery' },
];

const ROLE_BOX: Record<string, [string, string]> = {
  owner: ['Full owner permissions', 'Secure access, publishing controls, version history and recovery.'],
  admin: ['Admin permissions', 'Everything except users, form recipients and restoring backups.'],
  editor: ['Editor permissions', 'Edit drafts and upload media. An admin publishes your changes.'],
};

export default function Sidebar({ user, perms }: { user: { email: string; name: string; role: string }; perms: string[] }) {
  const path = usePathname();
  const box = ROLE_BOX[user.role] || ROLE_BOX.editor;
  return (
    <aside className="side">
      <div className="brand"><b>DISCO SUNDAYS</b><small>{user.role === 'owner' ? 'Owner access' : user.role === 'admin' ? 'Admin access' : 'Editor access'}</small><div className="ttl">Website Control Center</div></div>
      <nav className="nav">
        {SECTIONS.filter((s) => !s.perm || perms.includes(s.perm)).map((s) => (
          <a key={s.href} href={s.href} className={(s.href === '/admin' ? path === '/admin' : path.startsWith(s.href)) ? 'on' : ''}>{s.label}<span>{s.sub}</span></a>
        ))}
      </nav>
      <div className="perm"><b>{box[0]}</b>{box[1]}
        <div style={{ marginTop: 10, borderTop: '1px solid var(--line)', paddingTop: 8 }}>
          <div style={{ color: 'var(--txt)', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.name || user.email}</div>
          <div className="row" style={{ marginTop: 6 }}><a href="/admin/account">My account</a><button className="btn sm" onClick={async () => { await api('/api/admin/auth/logout', { method: 'POST', body: {} }); location.href = '/admin/login'; }}>Sign out</button></div>
        </div>
      </div>
    </aside>
  );
}
