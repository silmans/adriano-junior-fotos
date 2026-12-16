import CatalogManager from '../../../../components/admin/CatalogManager';
import { getDB } from '../../../../lib/store';

export const dynamic = 'force-dynamic';

export default async function AdminCatalogoPage() {
  const db = await getDB();
  return <CatalogManager initialCatalog={db.catalog} />;
}
