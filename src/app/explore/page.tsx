import { getDestinations } from '@/lib/api';
import ExploreClient from '@/components/explore/ExploreClient';

export default async function ExplorePage() {
  const destinations = await getDestinations();
  return <ExploreClient destinations={destinations} />;
}
