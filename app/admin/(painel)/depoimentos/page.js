import TestimonialsManager from '../../../../components/admin/TestimonialsManager';
import { getDB } from '../../../../lib/store';

export const dynamic = 'force-dynamic';

export default async function AdminDepoimentosPage() {
  const db = await getDB();
  return <TestimonialsManager initialTestimonials={db.testimonials} />;
}
