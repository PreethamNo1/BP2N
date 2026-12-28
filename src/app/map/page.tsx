import { getBusinesses, getDestinations } from '@/lib/api';
import MapClient from '@/components/map/MapClient';
import SupabaseNotice from '@/components/ui/SupabaseNotice';

export const revalidate = 60;

export default async function MapPage() {
  let destinations;
  let businesses;
  try {
    [destinations, businesses] = await Promise.all([getDestinations(), getBusinesses()]);
  } catch (err) {
    return <SupabaseNotice error={err instanceof Error ? err.message : 'Unable to load map directory.'} />;
  }

  return <MapClient destinations={destinations} businesses={businesses} />;
}
