import { TravelPackage } from '@/types';

const VERIFIED_DATE = '2026-12-25';

/**
 * Coastal Karnataka packages verified on KSTDC's official portal (kstdc.co).
 */
export const PACKAGES: TravelPackage[] = [
  {
    id: 'kstdc-dharmasthala-kukke',
    businessId: 'kstdc-tour-operations',
    title: 'Dharmasthala – Kukke Subramanya Tour (KSTDC)',
    days: 2,
    price: 3350,
    priceNote: 'Published Budget Triple Occupancy starting tariff; higher tiers available on kstdc.co',
    includes: ['AC Deluxe Coach Transport', '1 Night Accommodation', 'Special Darshan Tickets', 'Breakfast'],
    destinations: [],
    sources: ['https://kstdc.co'],
    lastVerified: VERIFIED_DATE
  }
];
