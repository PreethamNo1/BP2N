import { Suspense } from 'react';
import { getBusinesses, getPackages } from '@/lib/api';
import ListingsClient from '@/components/listings/ListingsClient';

export default async function ListingsPage() {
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
}
