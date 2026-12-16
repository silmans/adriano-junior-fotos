import Link from 'next/link';
import Logo from './Logo';
import { whatsappLink } from '../lib/data';

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.16c-.24.68-1.4 1.3-1.93 1.35-.53.06-1.02.24-3.45-.72-2.92-1.15-4.75-4.15-4.9-4.34-.14-.2-1.16-1.55-1.16-2.96 0-1.4.73-2.09 1-2.38.26-.3.57-.37.76-.37h.55c.18 0 .42-.07.65.5.24.58.8 2 .87 2.14.07.15.12.32.02.51-.1.2-.15.32-.3.5-.14.17-.3.39-.43.52-.15.15-.3.31-.13.6.17.3.75 1.23 1.6 2 1.1.98 2.03 1.29 2.32 1.44.29.14.46.12.63-.08.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.15.27.1 1.68.79 1.97.94.29.14.48.22.55.34.07.13.07.75-.17 1.43Z" />
    </svg>
  );
}

export default function Footer({ settings }) {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container container-wide">
        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/" aria-label="Adriano Júnior Fotografia">
              <Logo />
            </Link>
            <p>
              Fotografia autoral de casamentos, ensaios e celebrações. Luz natural, direção leve e
              memórias que atravessam o tempo.
            </p>
            <div className="footer-social">
              <a
                href={settings.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label={`Instagram ${settings.instagramHandle}`}
              >
                <InstagramIcon />
              </a>
              <a
                href={whatsappLink(settings)}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Navegação</h4>
            <Link href="/portfolio">Portfólio</Link>
            <Link href="/sobre">Sobre</Link>
            <Link href="/catalogo">Catálogo</Link>
            <Link href="/orcamento">Orçamento</Link>
            <Link href="/contato">Contato</Link>
          </div>

          <div className="footer-col">
            <h4>Serviços</h4>
            <Link href="/portfolio/casamentos">Casamentos</Link>
            <Link href="/portfolio/ensaios">Ensaios</Link>
            <Link href="/portfolio/15-anos">15 Anos</Link>
            <Link href="/portfolio/familia">Família</Link>
            <Link href="/portfolio/corporativo">Corporativo</Link>
          </div>

          <div className="footer-col">
            <h4>Contato</h4>
            <a href={whatsappLink(settings)} target="_blank" rel="noreferrer">
              {settings.phoneDisplay}
            </a>
            <a href={`mailto:${settings.email}`}>{settings.email}</a>
            <a href={settings.instagram} target="_blank" rel="noreferrer">
              {settings.instagramHandle}
            </a>
            <span>{settings.city}</span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {year} {settings.siteName} · Todos os direitos reservados
          </span>
          <span>
            <Link href="/marca">Kit de marca</Link>
            {' · '}
            <Link href="/admin" className="footer-admin">
              Área do fotógrafo
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
