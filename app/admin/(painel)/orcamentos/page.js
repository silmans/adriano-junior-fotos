import QuotesManager from '../../../../components/admin/QuotesManager';
import { getDB } from '../../../../lib/store';

export const dynamic = 'force-dynamic';

export default async function AdminOrcamentosPage() {
  const db = await getDB();
  const quotes = [...db.quotes].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  return <QuotesManager initialQuotes={quotes} />;
}
