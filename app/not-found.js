import Link from 'next/link';
import Logo from '../components/Logo';

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--ink)',
        color: 'var(--cream)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 22,
        textAlign: 'center',
        padding: '40px 24px',
      }}
    >
      <Logo />
      <span className="kicker" style={{ color: 'var(--gold-soft)' }}>
        Erro 404
      </span>
      <h1 className="display" style={{ fontSize: 'clamp(2.4rem, 6vw, 4rem)', fontWeight: 300 }}>
        Essa página saiu de foco.
      </h1>
      <p style={{ maxWidth: 440, color: 'rgba(248,244,237,.65)' }}>
        O endereço que você tentou abrir não existe ou foi movido. Volte ao início para continuar
        navegando.
      </p>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link href="/" className="btn btn-gold">
          Voltar ao início
        </Link>
        <Link href="/portfolio" className="btn btn-light">
          Ver portfólio
        </Link>
      </div>
    </div>
  );
}
