import PortfolioManager from '../../../../components/admin/PortfolioManager';
import { getDB } from '../../../../lib/store';

export const dynamic = 'force-dynamic';

export default async function AdminPortfolioPage() {
  const db = await getDB();
  return <PortfolioManager initialAlbums={db.albums} />;
}
