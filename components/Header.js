'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';

const links = [
  { href: '/', label: 'Início', index: '01' },
  { href: '/portfolio', label: 'Portfólio', index: '02' },
  { href: '/sobre', label: 'Sobre', index: '03' },
  { href: '/catalogo', label: 'Catálogo', index: '04' },
  { href: '/contato', label: 'Contato', index: '05' },
];

export default function Header({ settings }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open);
    document.documentElement.classList.toggle('menu-open', open);
    return () => {
      document.body.classList.remove('no-scroll');
      document.documentElement.classList.remove('menu-open');
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const solid = scrolled || open;

  return (
    <>
      <header
        className={`site-header ${solid && !open ? 'is-solid' : ''} ${open ? 'is-menu-open' : ''}`}
      >
        <div className="container container-wide">
          <Link href="/" aria-label="Adriano Júnior Fotografia — início" onClick={() => setOpen(false)}>
            <Logo />
          </Link>

          <nav className="nav-desktop" aria-label="Navegação principal">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link ${
                  pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))
                    ? 'is-active'
                    : ''
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <Link href="/orcamento" className="btn btn-sm">
              Solicitar orçamento
            </Link>
            <button
              type="button"
              className="menu-toggle"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav aria-label="Navegação mobile">
          {links.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className="mobile-link"
              style={{ transitionDelay: open ? `${80 + index * 55}ms` : '0ms' }}
              tabIndex={open ? 0 : -1}
            >
              <span>{link.index}</span>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mobile-menu-footer">
          <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a href={settings.instagram} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <Link href="/orcamento" tabIndex={open ? 0 : -1}>
            Orçamento
          </Link>
          <Link href="/admin" tabIndex={open ? 0 : -1}>
            Área do fotógrafo
          </Link>
        </div>
      </div>
    </>
  );
}
