import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import Logo from '../../../components/Logo';
import LoginForm from '../../../components/admin/LoginForm';
import { isAuthenticated } from '../../../lib/auth';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Entrar no painel',
  robots: { index: false, follow: false },
};

export default async function LoginPage() {
  if (await isAuthenticated()) redirect('/admin/painel');

  return (
    <div className="login-wrap">
      <div className="login-visual">
        <Image
          src="/img/photos/hero-capa.jpg"
          alt=""
          fill
          priority
          sizes="55vw"
          style={{ objectFit: 'cover' }}
        />
        <div className="login-visual-overlay">
          <Logo />
          <p className="login-visual-quote">
            “Cada história merece ser lembrada com a luz certa.”
          </p>
        </div>
      </div>

      <div className="login-form-side">
        <div className="login-card">
          <Logo />
          <h1>Área do fotógrafo</h1>
          <p>
            Entre para atualizar o portfólio, editar o catálogo e acompanhar os pedidos de
            orçamento.
          </p>

          <LoginForm />

          <div className="login-foot">
            <Link href="/">← Voltar ao site</Link>
            <span>Adriano Júnior · 2026</span>
          </div>
        </div>
      </div>
    </div>
  );
}
