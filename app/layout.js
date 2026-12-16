import { Cormorant_Garamond, Jost } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const sans = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-jost',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Adriano Júnior · Fotografia de casamentos e ensaios em Fortaleza',
    template: '%s · Adriano Júnior Fotografia',
  },
  description:
    'Fotografia autoral de casamentos, ensaios, 15 anos e família em Fortaleza, Ceará. Luz natural, direção leve e memórias que ficam.',
  keywords: [
    'fotógrafo Fortaleza',
    'fotografia de casamento Ceará',
    'ensaio fotográfico Fortaleza',
    'Adriano Júnior fotografia',
    'fotógrafo de casamento',
  ],
  authors: [{ name: 'Adriano Júnior' }],
  creator: 'Adriano Júnior',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Adriano Júnior Fotografia',
    title: 'Adriano Júnior · Fotografia de casamentos e ensaios',
    description:
      'Histórias reais, luz natural e memórias que ficam. Fotografia de casamentos, ensaios e celebrações em Fortaleza.',
    images: [{ url: '/img/photos/hero-capa.jpg', width: 2400, height: 1350, alt: 'Casal fotografado por Adriano Júnior' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Adriano Júnior · Fotografia',
    description: 'Casamentos, ensaios e histórias reais em Fortaleza, Ceará.',
    images: ['/img/photos/hero-capa.jpg'],
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/favicon.svg' }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${sans.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
