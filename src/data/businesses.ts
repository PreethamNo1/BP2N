import { Business } from '@/types';

const VERIFIED_DATE = '2026-12-25';

/**
 * Coastal Karnataka listings only (Udupi, Dakshina Kannada, Uttara Kannada).
 * Ratings and reviewCounts start empty (null / 0) and populate strictly from real user reviews.
 */
export const BUSINESSES: Business[] = [
  {
    id: 'kstdc-mayura-phalguni-pilikula',
    type: 'homestay',
    name: 'Hotel Mayura Phalguni River Resort (KSTDC)',
    location: 'Pilikula, Mangaluru',
    district: 'Dakshina Kannada',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    priceFrom: 4500,
    rating: null,
    reviewCount: 0,
    verified: true,
    image: null,
    imageCredit: null,
    imageLicense: null,
    images: [],
    description:
      'State-run KSTDC riverside accommodation near Pilikula Biological Park in Mangaluru, serving as a coastal base for Dakshina Kannada and Udupi excursions. Published base tariffs exclude GST.',
    phone: '080-4334 4334',
    email: null,
    website: 'https://kstdc.co',
    tags: ['KSTDC Official', 'AC Deluxe', 'Coastal Base'],
    sources: ['https://kstdc.co'],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'kstdc-tour-operations',
    type: 'agency',
    name: 'KSTDC Package Tours (Karnataka State Tourism)',
    location: 'Coastal Temple Circuits',
    district: 'Dakshina Kannada',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    priceFrom: 3350,
    rating: null,
    reviewCount: 0,
    verified: true,
    image: null,
    imageCredit: null,
    imageLicense: null,
    images: [],
    description:
      'Official Karnataka State Tourism Development Corporation coach tour division operating coastal Karnataka temple circuits including Dharmasthala – Kukke Subramanya.',
    phone: '080-4334 4334',
    email: null,
    website: 'https://kstdc.co',
    tags: ['KSTDC Official', 'AC Deluxe Coach', 'Coastal Tours'],
    sources: ['https://kstdc.co'],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'diana-homes-udupi',
    type: 'homestay',
    name: 'Diana Homes',
    location: '2nd Floor, Diana Chambers, Court Back Road, Brahmagiri, Udupi, Karnataka 576101',
    district: 'Udupi',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    priceFrom: null,
    rating: null,
    reviewCount: 0,
    verified: false,
    image: null,
    imageCredit: null,
    imageLicense: null,
    images: [],
    description:
      'Homestay located at Diana Chambers, Court Back Road, Brahmagiri in central Udupi. Verification and owner photos pending.',
    phone: null,
    email: null,
    website: null,
    tags: [],
    sources: ['https://www.makemytrip.com/hotels/poi-homestays-near-shree_krishna_temple-udupi.html'],
    lastVerified: VERIFIED_DATE
  }
];
