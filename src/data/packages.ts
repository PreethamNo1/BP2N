import { TravelPackage } from '@/types';

const VERIFIED_DATE = '2026-12-25';

/**
 * Only verified packages published on KSTDC's official portal (kstdc.co).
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
    destinations: ['panambur-beach', 'mangaladevi-temple'],
    sources: ['https://kstdc.co'],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'kstdc-mysuru-hampi',
    businessId: 'kstdc-tour-operations',
    title: 'Mysuru – Mantralaya – Tungabhadra Dam – Hampi (KSTDC)',
    days: 4,
    price: 5365,
    priceNote: 'Published Triple Occupancy starting tariff inclusive of GST on kstdc.co',
    includes: ['Coach Transportation', 'Accommodation', 'Guided Circuit Stops (entries excluded)'],
    destinations: ['mysuru-palace', 'hampi-monuments'],
    sources: ['https://kstdc.co'],
    lastVerified: VERIFIED_DATE
  }
];
