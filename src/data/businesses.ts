import { Business } from '@/types';

const VERIFIED_DATE = '2026-12-25';

/**
 * Only real, publicly listed entities whose published details were verified on official sites (KSTDC).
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
    image: '/images/businesses/kstdc-mayura-phalguni-pilikula/phalguni-1.jpg',
    imageCredit: 'User-provided reference (MMT/ibcdn)',
    imageLicense: 'Permission required for public launch',
    images: [
      {
        src: '/images/businesses/kstdc-mayura-phalguni-pilikula/phalguni-1.jpg',
        alt: 'Hotel Mayura Phalguni River Resort (KSTDC), Pilikula',
        credit: 'User-provided reference',
        license: 'Permission required',
        sourceUrl: 'https://r2imghtlak.ibcdn.com/r2-mmt-htl-image/htl-imgs/201806071703458971-94cf8dfd-130f-4893-84bc-7f219be07780.jpg',
        lastVerified: '2026-12-26',
        note: 'User-provided reference; replace with owner/KSTDC-permissioned photo before public launch'
      }
    ],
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
    location: 'Bengaluru / Statewide Circuits',
    district: 'Bengaluru Urban',
    region: 'Karnataka Statewide',
    state: 'Karnataka',
    priceFrom: 3350,
    rating: null,
    reviewCount: 0,
    verified: true,
    image: null,
    imageCredit: null,
    imageLicense: null,
    description:
      'Official Karnataka State Tourism Development Corporation coach tour division operating coastal temple, heritage (Hampi / Badami), and Mysuru circuits.',
    phone: '080-4334 4334',
    email: null,
    website: 'https://kstdc.co',
    tags: ['KSTDC Official', 'AC Deluxe Coach', 'Statewide Tours'],
    sources: ['https://kstdc.co'],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'kstdc-mayura-valleyview-madikeri',
    type: 'homestay',
    name: 'Hotel Mayura Valleyview (KSTDC)',
    location: 'Madikeri, Kodagu',
    district: 'Kodagu',
    region: 'Malnad / Western Ghats',
    state: 'Karnataka',
    priceFrom: 2519,
    rating: null,
    reviewCount: 0,
    verified: true,
    image: '/images/businesses/kstdc-mayura-valleyview-madikeri/valleyview-1.jpg',
    imageCredit: 'User-provided reference (TripAdvisor)',
    imageLicense: 'Permission required for public launch',
    images: [
      {
        src: '/images/businesses/kstdc-mayura-valleyview-madikeri/valleyview-1.jpg',
        alt: 'Hotel Mayura Valleyview (KSTDC), Madikeri',
        credit: 'User-provided reference',
        license: 'Permission required',
        sourceUrl: 'https://media-cdn.tripadvisor.com/media/photo-o/03/4c/f7/cf/kstdc-mayura-valley-view.jpg',
        lastVerified: '2026-12-26',
        note: 'User-provided reference; replace with owner/KSTDC-permissioned photo before public launch'
      }
    ],
    description:
      'Official KSTDC hill-station stay in Madikeri overlooking the Kodagu valleys. Published weekday base tariff from ₹2,519 (taxes extra).',
    phone: '080-4334 4334',
    email: null,
    website: 'https://kstdc.co',
    tags: ['KSTDC Official', 'Hill View', 'Kodagu'],
    sources: ['https://kstdc.co'],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'kstdc-mayura-bhuvaneshwari-hampi',
    type: 'homestay',
    name: 'Hotel Mayura Bhuvaneshwari (KSTDC)',
    location: 'Kamalapura, Hampi',
    district: 'Vijayanagara',
    region: 'North Karnataka',
    state: 'Karnataka',
    priceFrom: 2399,
    rating: null,
    reviewCount: 0,
    verified: true,
    image: null,
    imageCredit: null,
    imageLicense: null,
    description:
      'Official KSTDC property in Kamalapura near the Hampi Group of Monuments. Published weekday base tariff from ₹2,399 (taxes extra).',
    phone: '080-4334 4334',
    email: null,
    website: 'https://kstdc.co',
    tags: ['KSTDC Official', 'Near Hampi', 'AC Rooms'],
    sources: ['https://kstdc.co'],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'kstdc-mayura-chalukya-badami',
    type: 'homestay',
    name: 'Hotel Mayura Chalukya (KSTDC)',
    location: 'Badami, Bagalkot',
    district: 'Bagalkot',
    region: 'North Karnataka',
    state: 'Karnataka',
    priceFrom: 1319,
    rating: null,
    reviewCount: 0,
    verified: true,
    image: null,
    imageCredit: null,
    imageLicense: null,
    description:
      'Official KSTDC accommodation serving the Badami, Aihole, and Pattadakal heritage circuit. Published weekday base tariff from ₹1,319 (taxes extra).',
    phone: '080-4334 4334',
    email: null,
    website: 'https://kstdc.co',
    tags: ['KSTDC Official', 'Heritage Circuit', 'Badami'],
    sources: ['https://kstdc.co'],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'kstdc-mayura-hoysala-mysuru',
    type: 'homestay',
    name: 'Hotel Mayura Hoysala (KSTDC)',
    location: 'Jhansi Lakshmibai Road, Mysuru',
    district: 'Mysuru',
    region: 'South Karnataka',
    state: 'Karnataka',
    priceFrom: 1259,
    rating: null,
    reviewCount: 0,
    verified: true,
    image: null,
    imageCredit: null,
    imageLicense: null,
    description:
      'Official KSTDC heritage hotel in central Mysuru near Mysuru Palace. Published weekday base tariff from ₹1,259 (taxes extra).',
    phone: '080-4334 4334',
    email: null,
    website: 'https://kstdc.co',
    tags: ['KSTDC Official', 'Heritage Property', 'Mysuru'],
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
