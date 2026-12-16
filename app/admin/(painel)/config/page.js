import SettingsManager from '../../../../components/admin/SettingsManager';
import { getDB } from '../../../../lib/store';

export const dynamic = 'force-dynamic';

export default async function AdminConfigPage() {
  const db = await getDB();
  return (
    <SettingsManager
      initialSettings={db.settings}
      envPassword={Boolean(process.env.ADMIN_PASSWORD)}
    />
  );
}
