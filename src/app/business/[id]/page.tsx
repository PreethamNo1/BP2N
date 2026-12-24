import { notFound } from 'next/navigation';
import { getBusiness, getPackages } from '@/lib/api';
import BusinessDetailClient from '@/components/business/BusinessDetailClient';
import SupabaseNotice from '@/components/ui/SupabaseNotice';

export const dynamic = 'force-dynamic';

export default async function BusinessDetailPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  try {
    const [business, packages] = await Promise.all([getBusiness(id), getPackages(id)]);
    if (!business) notFound();
    return <BusinessDetailClient business={business} packages={packages} />;
  } catch (err) {
    return <SupabaseNotice error={err instanceof Error ? err.message : 'Unable to load business profile.'} />;
  }
}
