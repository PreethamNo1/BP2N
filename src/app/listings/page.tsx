import { Suspense } from 'react';
import { getBusinesses, getPackages } from '@/lib/api';
import ListingsClient from '@/components/listings/ListingsClient';
import SupabaseNotice from '@/components/ui/SupabaseNotice';

export const dynamic = 'force-dynamic';

export default async function ListingsPage() {
  try {
    const [businesses, packages] = await Promise.all([getBusinesses(), getPackages()]);

    return (
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-[#a1aab8]">Loading local directory...</div>
        }
      >
        <ListingsClient businesses={businesses} packages={packages} />
      </Suspense>
    );
  } catch (err) {
    return <SupabaseNotice error={err instanceof Error ? err.message : 'Unable to load listings.'} />;
  }
}
