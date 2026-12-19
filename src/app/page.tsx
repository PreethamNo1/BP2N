import { getBusinesses, getDestinations } from '@/lib/api';
import LandingClient from '@/components/home/LandingClient';

export default async function HomePage() {
  const [destinations, businesses] = await Promise.all([getDestinations(), getBusinesses()]);

  return <LandingClient destinations={destinations} businesses={businesses} />;
}
