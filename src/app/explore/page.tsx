import { Suspense } from 'react';
import { getDestinations } from '@/lib/api';
import ExploreClient from '@/components/explore/ExploreClient';
import SupabaseNotice from '@/components/ui/SupabaseNotice';

export const revalidate = 60;

export default async function ExplorePage() {
  try {
    const destinations = await getDestinations();
    return (
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-[#a1aab8]">Loading destinations...</div>
        }
      >
        <ExploreClient destinations={destinations} />
      </Suspense>
    );
  } catch (err) {
    return <SupabaseNotice error={err instanceof Error ? err.message : 'Unable to load destinations.'} />;
  }
}
