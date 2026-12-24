import { getBusinesses, getDestinations } from '@/lib/api';
import LandingClient from '@/components/home/LandingClient';
import SupabaseNotice from '@/components/ui/SupabaseNotice';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  try {
    const [destinations, businesses] = await Promise.all([getDestinations(), getBusinesses()]);
    return <LandingClient destinations={destinations} businesses={businesses} />;
  } catch (err) {
    return <SupabaseNotice error={err instanceof Error ? err.message : 'Unable to load portal data.'} />;
  }
}
