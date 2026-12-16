import Header from '../../components/Header';
import Footer from '../../components/Footer';
import WhatsAppFloat from '../../components/WhatsAppFloat';
import { getPublicData } from '../../lib/data';

export const dynamic = 'force-dynamic';

export default async function SiteLayout({ children }) {
  const { settings } = await getPublicData();

  return (
    <>
      <Header settings={settings} />
      <main>{children}</main>
      <Footer settings={settings} />
      <WhatsAppFloat settings={settings} />
    </>
  );
}
