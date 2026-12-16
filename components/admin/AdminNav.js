'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Logo from '../Logo';

const items = [
  { href: '/admin/painel', label: 'Visão geral' },
  { href: '/admin/portfolio', label: 'Portfólio' },
  { href: '/admin/catalogo', label: 'Catálogo' },
  { href: '/admin/orcamentos', label: 'Orçamentos' },
  { href: '/admin/depoimentos', label: 'Depoimentos' },
  { href: '/admin/config', label: 'Configurações' },
];

export default function AdminNav({ storageMode = 'local' }) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  }

  return (
    <aside className="admin-sidebar">
      <div className="admin-brand">
        <Link href="/admin/painel" aria-label="Painel Adriano Júnior">
          <Logo />
        </Link>
        <span className="admin-brand-tag">Painel do fotógrafo</span>
      </div>

      <nav className="admin-nav" aria-label="Painel">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={pathname === item.href ? 'is-active' : ''}
          >
            <span className="nav-dot" />
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="admin-sidebar-foot">
        <Link href="/" target="_blank" rel="noreferrer">
          ↗ Ver o site
        </Link>
        <button type="button" onClick={logout}>
          Sair do painel
        </button>
        <span className={`admin-storage ${storageMode === 'local' ? 'is-local' : ''}`}>
          {storageMode === 'local' ? 'Modo local' : 'Vercel Blob'}
        </span>
      </div>
    </aside>
  );
}
