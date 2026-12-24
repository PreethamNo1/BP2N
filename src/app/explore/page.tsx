import { getDestinations } from '@/lib/api';
import ExploreClient from '@/components/explore/ExploreClient';
import SupabaseNotice from '@/components/ui/SupabaseNotice';

export const dynamic = 'force-dynamic';

export default async function ExplorePage() {
  try {
    const destinations = await getDestinations();
    return <ExploreClient destinations={destinations} />;
  } catch (err) {
    return <SupabaseNotice error={err instanceof Error ? err.message : 'Unable to load destinations.'} />;
  }
}
