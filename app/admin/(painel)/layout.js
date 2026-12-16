import { redirect } from 'next/navigation';
import AdminNav from '../../../components/admin/AdminNav';
import { isAuthenticated } from '../../../lib/auth';
import { storageMode } from '../../../lib/store';

export const dynamic = 'force-dynamic';

export default async function PainelLayout({ children }) {
  if (!(await isAuthenticated())) redirect('/admin/login');

  return (
    <div className="admin">
      <AdminNav storageMode={storageMode()} />
      <main className="admin-main">{children}</main>
    </div>
  );
}
