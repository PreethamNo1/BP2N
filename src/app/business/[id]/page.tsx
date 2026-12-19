import { notFound } from 'next/navigation';
import { getBusiness, getBusinesses, getPackages } from '@/lib/api';
import BusinessDetailClient from '@/components/business/BusinessDetailClient';

export async function generateStaticParams() {
  const businesses = await getBusinesses();
  return businesses.map(b => ({ id: b.id }));
}

export default async function BusinessDetailPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [business, packages] = await Promise.all([getBusiness(id), getPackages(id)]);

  if (!business) notFound();

  return <BusinessDetailClient business={business} packages={packages} />;
}
