import { Destination } from '@/types';
import { VERIFIED_COMMONS_IMAGES } from './images';

const VERIFIED_DATE = '2026-12-25';

/**
 * Coastal Karnataka destinations only (Udupi, Dakshina Kannada, Uttara Kannada).
 * Total: 25 places (16 Udupi, 5 Dakshina Kannada, 4 Uttara Kannada).
 */
export const DESTINATIONS: Destination[] = [
  // --- UDUPI COAST & DISTRICT (9 major + 7 hidden gems = 16) ---
  {
    id: 'malpe-beach',
    name: 'Malpe Beach',
    category: 'beach',
    tagline: 'Natural harbour, sandy shoreline, sea walk, and ferry base to St. Mary’s Island',
    description:
      'Located about 6 km west of Udupi town, Malpe is a major natural fishing harbour and coastal promenade known for its sea walk and ferry departures to St. Mary’s Islands.',
    district: 'Udupi',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 13.3496,
    lng: 74.7039,
    bestTime: 'October – March',
    howToReach: {
      rail: 'Udupi Railway Station (~10 km)',
      airport: 'Mangaluru International Airport (~60 km)'
    },
    entryAndTimings: null,
    isHiddenGem: false,
    image: VERIFIED_COMMONS_IMAGES.malpe.url,
    imageCredit: VERIFIED_COMMONS_IMAGES.malpe.credit,
    imageLicense: VERIFIED_COMMONS_IMAGES.malpe.license,
    images: [
      {
        src: VERIFIED_COMMONS_IMAGES.malpe.url,
        alt: 'Malpe Beach shoreline, Udupi',
        credit: VERIFIED_COMMONS_IMAGES.malpe.credit,
        license: VERIFIED_COMMONS_IMAGES.malpe.license,
        licenseUrl: VERIFIED_COMMONS_IMAGES.malpe.licenseUrl,
        sourceUrl: VERIFIED_COMMONS_IMAGES.malpe.commonsPage,
        lastVerified: VERIFIED_DATE
      },
      {
        src: '/images/places/malpe-beach/malpe-bridge.jpg',
        alt: 'Floating bridge at Malpe Beach, Udupi',
        credit: 'Nativeplants garden',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Floating_bridge,_Malpe_beach.jpg',
        lastVerified: '2026-12-30',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/malpe-beach/malpe-seawalk.jpg',
        alt: 'Malpe Sea Walk promenade, Udupi',
        credit: 'KshitizBathwal',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Malpe_Sea_Walk.jpg',
        lastVerified: '2026-12-30',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/malpe-beach/malpe-aerial.jpg',
        alt: 'Aerial view of Malpe Sea Walk, Udupi',
        credit: 'KshitizBathwal',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Malpe_Sea_Walk_Aerial.jpg',
        lastVerified: '2026-12-30',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: ['https://udupi.nic.in', 'https://karnatakatourism.org', VERIFIED_COMMONS_IMAGES.malpe.commonsPage],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'st-marys-island',
    name: "St. Mary's Islands",
    category: 'beach',
    tagline: 'Columnar basaltic lava formations recognised as a National Geological Monument',
    description:
      'A group of four small islands off the coast of Malpe, famous for hexagonal polygonal basalt rock columns formed by sub-volcanic activity and accessible by boat from Malpe.',
    district: 'Udupi',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 13.3795,
    lng: 74.673,
    bestTime: 'October – May (monsoon ferries suspended)',
    howToReach: {
      rail: 'Udupi Railway Station + boat from Malpe Jetty',
      airport: 'Mangaluru International Airport (~60 km to Malpe)'
    },
    entryAndTimings: null,
    isHiddenGem: false,
    image: VERIFIED_COMMONS_IMAGES.stMarys.url,
    imageCredit: VERIFIED_COMMONS_IMAGES.stMarys.credit,
    imageLicense: VERIFIED_COMMONS_IMAGES.stMarys.license,
    images: [
      {
        src: VERIFIED_COMMONS_IMAGES.stMarys.url,
        alt: "Columnar basalt formations at St. Mary's Islands, Udupi",
        credit: VERIFIED_COMMONS_IMAGES.stMarys.credit,
        license: VERIFIED_COMMONS_IMAGES.stMarys.license,
        licenseUrl: VERIFIED_COMMONS_IMAGES.stMarys.licenseUrl,
        sourceUrl: VERIFIED_COMMONS_IMAGES.stMarys.commonsPage,
        lastVerified: VERIFIED_DATE
      },
      {
        src: '/images/places/st-marys-island/stmarys-2.jpg',
        alt: "Columnar basaltic rocks on the beach at St. Mary's Island, Malpe",
        credit: 'Rupak Sarkar',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: "https://commons.wikimedia.org/wiki/File:St._Mary's_Island.jpg",
        lastVerified: '2026-12-30',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/st-marys-island/stmarys-3.jpg',
        alt: "Basaltic lava formations at St. Mary's Island, Udupi",
        credit: 'Ashwin06k',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: "https://commons.wikimedia.org/wiki/File:St_Mary's_Island,_Udupi.jpg",
        lastVerified: '2026-12-30',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: ['https://udupi.nic.in', 'https://en.wikipedia.org/wiki/St._Mary%27s_Islands', VERIFIED_COMMONS_IMAGES.stMarys.commonsPage],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'sri-krishna-matha',
    name: 'Sri Krishna Matha, Udupi',
    category: 'temple',
    tagline: '13th-century Vaishnava monastery founded by Sri Madhvacharya',
    description:
      'Spiritual centre of Udupi famed for the west-facing nine-holed silver window (Kanakana Kindi), daily Anna Dasoha (free meals), and the biennial Paryaya rotation among the Ashta Mathas.',
    district: 'Udupi',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 13.3412,
    lng: 74.7521,
    bestTime: 'Year-round (Paryaya in January, biennial)',
    howToReach: {
      rail: 'Udupi Railway Station (~4 km)',
      airport: 'Mangaluru International Airport (~58 km)'
    },
    entryAndTimings: 'Daily darshan ~5:00 AM – 1:00 PM & 3:30 PM – 9:00 PM (free entry; festival schedules vary)',
    isHiddenGem: false,
    image: VERIFIED_COMMONS_IMAGES.krishnaMatha.url,
    imageCredit: VERIFIED_COMMONS_IMAGES.krishnaMatha.credit,
    imageLicense: VERIFIED_COMMONS_IMAGES.krishnaMatha.license,
    images: [
      {
        src: VERIFIED_COMMONS_IMAGES.krishnaMatha.url,
        alt: 'Sri Krishna Matha Temple, Udupi',
        credit: VERIFIED_COMMONS_IMAGES.krishnaMatha.credit,
        license: VERIFIED_COMMONS_IMAGES.krishnaMatha.license,
        licenseUrl: VERIFIED_COMMONS_IMAGES.krishnaMatha.licenseUrl,
        sourceUrl: VERIFIED_COMMONS_IMAGES.krishnaMatha.commonsPage,
        lastVerified: VERIFIED_DATE
      },
      {
        src: '/images/places/sri-krishna-matha/krishna-sarovara.jpg',
        alt: 'Madhwa Sarovara tank at Udupi Sri Krishna Matha',
        credit: 'Tikina7945',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MADHWA_SAROVARAM_OF_UDUPI_SRI_KRISHNA_MATHA.jpg',
        lastVerified: '2026-12-30',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/sri-krishna-matha/krishna-kindi.jpg',
        alt: 'Kanakana Kindi window at Udupi Sri Krishna Matha',
        credit: 'Trimurthykulkarni',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:KANAKANA_KINDI(_WINDOW).JPG',
        lastVerified: '2026-12-30',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/sri-krishna-matha/krishna-complex.jpg',
        alt: 'Outer view of Shri Krishna Matha, Udupi',
        credit: 'Shajinss',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Shri_Krishna_Matha_Udupi_(98953).jpg',
        lastVerified: '2026-12-30',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: ['https://shrikrishnamatha.org', 'https://karnatakatourism.org', VERIFIED_COMMONS_IMAGES.krishnaMatha.commonsPage],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'kaup-beach-lighthouse',
    name: 'Kaup (Kapu) Beach & Lighthouse',
    category: 'beach',
    tagline: '1901 coastal lighthouse overlooking rocky Arabian Sea headlands',
    description:
      'Located ~12 km south of Udupi, Kaup Beach pairs black coastal boulders with a historic lighthouse built in 1901 and views along the Canara shoreline.',
    district: 'Udupi',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 13.2242,
    lng: 74.7376,
    bestTime: 'October – March',
    howToReach: {
      rail: 'Udupi Railway Station (~15 km)',
      airport: 'Mangaluru International Airport (~46 km)'
    },
    entryAndTimings: null,
    isHiddenGem: false,
    image: VERIFIED_COMMONS_IMAGES.kaup.url,
    imageCredit: VERIFIED_COMMONS_IMAGES.kaup.credit,
    imageLicense: VERIFIED_COMMONS_IMAGES.kaup.license,
    images: [
      {
        src: VERIFIED_COMMONS_IMAGES.kaup.url,
        alt: 'Kaup Beach & Lighthouse, Udupi',
        credit: VERIFIED_COMMONS_IMAGES.kaup.credit,
        license: VERIFIED_COMMONS_IMAGES.kaup.license,
        licenseUrl: VERIFIED_COMMONS_IMAGES.kaup.licenseUrl,
        sourceUrl: VERIFIED_COMMONS_IMAGES.kaup.commonsPage,
        lastVerified: VERIFIED_DATE
      },
      {
        src: '/images/places/kaup-beach-lighthouse/kaup-2.jpg',
        alt: 'Kaup Beach shoreline view, Udupi',
        credit: 'Subhashish Panigrahi',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kaup_beach,_Udupi,_Karnataka_16.jpg',
        lastVerified: '2026-12-30',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/kaup-beach-lighthouse/kaup-aerial.jpg',
        alt: 'Aerial view of Kapu Beach Lighthouse, Udupi',
        credit: 'KshitizBathwal',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kapu_Beach_Lighthouse_.jpg',
        lastVerified: '2026-12-30',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: ['https://udupi.nic.in', 'https://karnatakatourism.org', VERIFIED_COMMONS_IMAGES.kaup.commonsPage],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'maravanthe-beach',
    name: 'Maravanthe Beach',
    category: 'beach',
    tagline: 'Scenic coastal strip where NH-66 runs between the Arabian Sea and Souparnika River',
    description:
      'A celebrated stretch near Kundapura where National Highway 66 is flanked on the west by the Arabian Sea and on the east by the calm Souparnika River.',
    district: 'Udupi',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 13.705,
    lng: 74.642,
    bestTime: 'October – February',
    howToReach: {
      rail: 'Kundapura Railway Station (~18 km)',
      airport: 'Mangaluru International Airport (~110 km)'
    },
    entryAndTimings: null,
    isHiddenGem: false,
    image: '/images/places/maravanthe-beach/maravanthe-1.jpg',
    imageCredit: 'Bharath Badakere',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/maravanthe-beach/maravanthe-1.jpg',
        alt: 'Maravanthe Beach along NH-66 and the Souparnika River',
        credit: 'Bharath Badakere',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Maravanthe_Beach.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/maravanthe-beach/maravanthe-2.jpg',
        alt: 'Wide shoreline view of Maravanthe Beach',
        credit: 'JosephAssisFernandes',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Maravanthe_Beach_7.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://udupi.nic.in',
      'https://en.wikipedia.org/wiki/Maravanthe',
      'https://commons.wikimedia.org/wiki/File:Maravanthe_Beach.jpg',
      'https://commons.wikimedia.org/wiki/File:Maravanthe_Beach_7.jpg'
    ],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'padubidri-beach',
    name: 'Padubidri Blue Flag Beach',
    category: 'beach',
    tagline: 'Eco-certified golden shoreline with boardwalks and lifeguard safety',
    description:
      'Located in southern Udupi district, Padubidri Beach holds international Blue Flag eco-certification with maintained pathways, clean facilities, and lifeguards.',
    district: 'Udupi',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 13.132,
    lng: 74.7622,
    bestTime: 'October – March',
    howToReach: {
      rail: 'Padubidri / Udupi Railway Station',
      airport: 'Mangaluru International Airport (~36 km)'
    },
    entryAndTimings: null,
    isHiddenGem: false,
    image: '/images/places/padubidri-beach/padubidri-1.jpg',
    imageCredit: 'Wikimedia Commons contributor',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/padubidri-beach/padubidri-1.jpg',
        alt: 'Blue Flag Beach at Padubidri, Udupi',
        credit: 'Wikimedia Commons contributor',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Blue_Flag_Beach_Padubidri1.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 960px wide'
      },
      {
        src: '/images/places/padubidri-beach/padubidri-2.jpg',
        alt: 'Blue Flag Beach shoreline at Padubidri, Udupi',
        credit: 'Pallaviv123',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:ಬ್ಲೂ_ಫ಼್ಲಾಗ್_ಬೀಚ್,ಪಡುಬಿದ್ರಿ.jpg',
        lastVerified: '2026-12-30',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://udupi.nic.in',
      'https://en.wikipedia.org/wiki/Padubidri',
      'https://commons.wikimedia.org/wiki/File:Blue_Flag_Beach_Padubidri1.jpg'
    ],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'kollur-mookambika',
    name: 'Sri Mookambika Temple, Kollur',
    category: 'temple',
    tagline: 'Revered Mukthi Sthala along the Souparnika River at the Kodachadri foothills',
    description:
      'One of Karnataka’s seven Mukthi Sthalas, set amidst the evergreen Western Ghats foothills on the banks of the Souparnika River.',
    district: 'Udupi',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 13.8639,
    lng: 74.8139,
    bestTime: 'October – March',
    howToReach: {
      rail: 'Byndoor Mookambika Road Railway Station (~28 km)',
      airport: 'Mangaluru International Airport (~135 km)'
    },
    entryAndTimings: null,
    isHiddenGem: false,
    image: '/images/places/kollur-mookambika/kollur-1.jpg',
    imageCredit: 'Ashok Prabhakaran',
    imageLicense: 'CC BY-SA 2.0',
    images: [
      {
        src: '/images/places/kollur-mookambika/kollur-1.jpg',
        alt: 'Sri Mookambika Temple exterior in Kollur',
        credit: 'Ashok Prabhakaran',
        license: 'CC BY-SA 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kollur_Sri_Mookambika_Temple_(4465798056).jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/kollur-mookambika/kollur-2.jpg',
        alt: 'Kollur village nestled at the foot of the Western Ghats',
        credit: 'Frozenivy',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Kollur,_a_village_at_the_foot_of_the_Western_Ghats.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://udupi.nic.in',
      'https://en.wikipedia.org/wiki/Kollur,_Udupi',
      'https://commons.wikimedia.org/wiki/File:Kollur_Sri_Mookambika_Temple_(4465798056).jpg',
      'https://commons.wikimedia.org/wiki/File:Kollur,_a_village_at_the_foot_of_the_Western_Ghats.jpg'
    ],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'barkur-heritage',
    name: 'Barkur Heritage Town',
    category: 'heritage',
    tagline: 'Former Alupa dynasty capital known for historic stone temples and fort remains',
    description:
      'Located along the Seeta River in Udupi district, Barkur served as an ancient coastal capital of the Alupa rulers and preserves stone temples, Jain basadis, and fort remnants.',
    district: 'Udupi',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 13.4668,
    lng: 74.7498,
    bestTime: 'October – March',
    howToReach: {
      rail: 'Barkur Railway Station (~3 km)',
      airport: 'Mangaluru International Airport (~75 km)'
    },
    entryAndTimings: null,
    isHiddenGem: false,
    image: '/images/places/barkur-heritage/barkur-1.jpg',
    imageCredit: 'Rudolph.A.furtado',
    imageLicense: 'CC0',
    images: [
      {
        src: '/images/places/barkur-heritage/barkur-1.jpg',
        alt: 'Kattale Basadi temple complex in Barkur',
        credit: 'Rudolph.A.furtado',
        license: 'CC0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kattale_Bassadi_Temple_complex_in_Barkur.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/barkur-heritage/barkur-2.jpg',
        alt: 'Historic Barkur Fort ruins in Udupi district',
        credit: 'Rudolph.A.furtado',
        license: 'CC0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Barkur_Fort_ruins.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://udupi.nic.in',
      'https://en.wikipedia.org/wiki/Barkur',
      'https://commons.wikimedia.org/wiki/File:Kattale_Bassadi_Temple_complex_in_Barkur.jpg',
      'https://commons.wikimedia.org/wiki/File:Barkur_Fort_ruins.jpg'
    ],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'manipal-end-point',
    name: 'Manipal End Point',
    category: 'nature',
    tagline: 'Hilltop plateau overlooking the Swarna River valley and Arabian Sea horizon',
    description:
      'A breezy cliffside park on the western edge of Manipal offering panoramic valley views over the winding Swarna River.',
    district: 'Udupi',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 13.3635,
    lng: 74.7848,
    bestTime: 'August – February',
    howToReach: {
      rail: 'Udupi Railway Station (~5 km)',
      airport: 'Mangaluru International Airport (~62 km)'
    },
    entryAndTimings: null,
    isHiddenGem: false,
    image: '/images/places/manipal-end-point/manipal-1.jpg',
    imageCredit: 'SWE-Yaatrik',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/manipal-end-point/manipal-1.jpg',
        alt: 'Manipal End Point Park overlooking the valley',
        credit: 'SWE-Yaatrik',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Manipal_End_Point_Park.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/manipal-end-point/manipal-2.jpg',
        alt: 'Swarna River valley panorama from End Point, Manipal',
        credit: 'ISD, MAHE Manipal',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:End_point_002.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://udupi.nic.in',
      'https://commons.wikimedia.org/wiki/File:Manipal_End_Point_Park.jpg',
      'https://commons.wikimedia.org/wiki/File:End_point_002.jpg'
    ],
    lastVerified: VERIFIED_DATE
  },

  // --- UDUPI HIDDEN GEMS (7) ---
  {
    id: 'kudlu-theertha-falls',
    name: 'Kudlu Theertha Falls',
    category: 'hidden-gem',
    tagline: '300-foot forest plunge waterfall inside Someshwara Wildlife Sanctuary',
    description:
      'Considered the first major drop of the Seetha River near Hebri, reached via a moderate 2–4 km forest trail over boulders and streams inside Someshwara Wildlife Sanctuary.',
    district: 'Udupi',
    region: 'Western Ghats / Coast',
    state: 'Karnataka',
    lat: 13.438,
    lng: 75.012,
    bestTime: 'October – January (post-monsoon)',
    howToReach: {
      rail: 'Udupi Railway Station (~45 km)',
      airport: 'Mangaluru International Airport (~85 km)'
    },
    entryAndTimings: 'Forest checkpost entry permits & gate timings apply locally',
    isHiddenGem: true,
    image: '/images/places/kudlu-theertha-falls/kudlu-1.jpg',
    imageCredit: 'Balaji Rakonda',
    imageLicense: 'CC BY 2.5 IN',
    images: [
      {
        src: '/images/places/kudlu-theertha-falls/kudlu-1.jpg',
        alt: 'Kudlu Theertha Falls cascading into forest pool',
        credit: 'Balaji Rakonda',
        license: 'CC BY 2.5 IN',
        licenseUrl: 'https://creativecommons.org/licenses/by/2.5/in/deed.en',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Koodlu_theertha.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/kudlu-theertha-falls/kudlu-2.jpg',
        alt: 'Koodlu Theertha Falls along Seetha River near Agumbe',
        credit: 'Vinayaraj',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Koodlu_Theertha_Falls_-_Seetha_Falls_-_Seethanadi_-_Agumbe_(15).jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/kudlu-theertha-falls/kudlu-3.jpg',
        alt: 'Kudlu Theertha Falls surrounded by Western Ghats greenery',
        credit: 'Sushmitha.S Poojari',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kudlu_theertha_falls.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://udupi.nic.in',
      'https://karnatakatourism.org',
      'https://commons.wikimedia.org/wiki/File:Koodlu_theertha.jpg',
      'https://commons.wikimedia.org/wiki/File:Koodlu_Theertha_Falls_-_Seetha_Falls_-_Seethanadi_-_Agumbe_(15).jpg',
      'https://commons.wikimedia.org/wiki/File:Kudlu_theertha_falls.jpg'
    ],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'kodi-bengre-delta',
    name: 'Kodi Bengre (Delta Beach)',
    category: 'hidden-gem',
    tagline: 'Estuary spit where the Swarna River meets the Arabian Sea near Kemmannu',
    description:
      'About 17–20 km northwest of Udupi, this narrow coastal road sits between river backwaters and sea, known for sunset views and mangrove boat rides. Swimming is discouraged due to shifting currents.',
    district: 'Udupi',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 13.418,
    lng: 74.692,
    bestTime: 'October – February',
    howToReach: {
      rail: 'Udupi Railway Station (~18 km)',
      airport: 'Mangaluru International Airport (~72 km)'
    },
    entryAndTimings: null,
    isHiddenGem: true,
    image: null,
    imageCredit: null,
    imageLicense: null,
    images: [],
    sources: ['https://udupi.nic.in'],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'ottinene-kshitija',
    name: 'Ottinene (Kshitija Nesara Dhama)',
    category: 'hidden-gem',
    tagline: 'Hilltop coastal headland overlooking the Byndoor River–Arabian Sea confluence',
    description:
      'Near Byndoor at the northern gateway of Udupi district, Ottinene features a Forest Department-maintained hilltop viewpoint above the shore and the historic Someshwara temple below.',
    district: 'Udupi',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 13.866,
    lng: 74.618,
    bestTime: 'October – February',
    howToReach: {
      rail: 'Byndoor Mookambika Road Railway Station (~5 km)',
      airport: 'Mangaluru International Airport (~135 km)'
    },
    entryAndTimings: null,
    isHiddenGem: true,
    image: null,
    imageCredit: null,
    imageLicense: null,
    images: [],
    sources: ['https://karnatakatourism.org', 'https://en.wikipedia.org/wiki/Byndoor'],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'anejhari-butterfly-camp',
    name: 'Anejhari (Mookambika Sanctuary)',
    category: 'hidden-gem',
    tagline: 'Eco-tourism forest reserve along the Souparnika River near Kollur',
    description:
      'Nestled inside Mookambika Wildlife Sanctuary, Anejhari is known for butterfly diversity, guided rainforest trails, and serving as a base for treks toward Kodachadri.',
    district: 'Udupi',
    region: 'Western Ghats / Coast',
    state: 'Karnataka',
    lat: 13.854,
    lng: 74.792,
    bestTime: 'October – February',
    howToReach: {
      rail: 'Byndoor Railway Station (~26 km)',
      airport: 'Mangaluru International Airport (~130 km)'
    },
    entryAndTimings: null,
    isHiddenGem: true,
    image: null,
    imageCredit: null,
    imageLicense: null,
    images: [],
    sources: ['https://karnatakatourism.org'],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'belkal-theertha-falls',
    name: 'Belkal Theertha Falls',
    category: 'hidden-gem',
    tagline: 'Remote 300-foot cascade on Korshi Betta inside Mookambika Wildlife Sanctuary',
    description:
      'Historically called Govinda Theertha, this secluded waterfall near Kollur requires a rigorous multi-kilometre forest trek with local guidance after the monsoon.',
    district: 'Udupi',
    region: 'Western Ghats',
    state: 'Karnataka',
    lat: 13.892,
    lng: 74.835,
    bestTime: 'October – January',
    howToReach: {
      rail: 'Byndoor Railway Station (~35 km)',
      airport: 'Mangaluru International Airport (~140 km)'
    },
    entryAndTimings: null,
    isHiddenGem: true,
    image: null,
    imageCredit: null,
    imageLicense: null,
    images: [],
    sources: ['https://udupi.nic.in'],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'padukere-beach',
    name: 'Padukere Beach',
    category: 'hidden-gem',
    tagline: 'Quiet island-style coastal road south of Malpe',
    description:
      'Accessed via the Padukere bridge south of Malpe Harbour, offering calm evening walks and views of the Arabian Sea away from city crowds.',
    district: 'Udupi',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 13.3292,
    lng: 74.7072,
    bestTime: 'October – March',
    howToReach: {
      rail: 'Udupi Railway Station (~10 km)',
      airport: 'Mangaluru International Airport (~55 km)'
    },
    entryAndTimings: null,
    isHiddenGem: true,
    image: '/images/places/padukere-beach/padukere-1.jpg',
    imageCredit: 'Arpitha05',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/padukere-beach/padukere-1.jpg',
        alt: 'Padukere Beach shoreline south of Malpe',
        credit: 'Arpitha05',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Padukere_Beach.jpg_01.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/padukere-beach/padukere-2.jpg',
        alt: 'Calm coastal view at Padukere Beach, Udupi',
        credit: 'Arpitha05',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Padukere_Beach.jpg_02.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://udupi.nic.in',
      'https://commons.wikimedia.org/wiki/File:Padukere_Beach.jpg_01.jpg',
      'https://commons.wikimedia.org/wiki/File:Padukere_Beach.jpg_02.jpg'
    ],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'someshwara-wildlife-hebri',
    name: 'Someshwara Wildlife Sanctuary (Hebri)',
    category: 'hidden-gem',
    tagline: 'Protected Western Ghats evergreen rainforest along the Agumbe foothills',
    description:
      'Spanning the ghats around Hebri, Someshwara Sanctuary protects Malabar wildlife, Seetanadi river streams, and lowland rainforest trails.',
    district: 'Udupi',
    region: 'Western Ghats',
    state: 'Karnataka',
    lat: 13.4833,
    lng: 74.8333,
    bestTime: 'October – February',
    howToReach: {
      rail: 'Udupi Railway Station (~40 km)',
      airport: 'Mangaluru International Airport (~82 km)'
    },
    entryAndTimings: null,
    isHiddenGem: true,
    image: null,
    imageCredit: null,
    imageLicense: null,
    images: [],
    sources: ['https://en.wikipedia.org/wiki/Someshwara_Wildlife_Sanctuary'],
    lastVerified: VERIFIED_DATE
  },

  // --- DAKSHINA KANNADA (5) ---
  {
    id: 'panambur-beach',
    name: 'Panambur Beach',
    category: 'beach',
    tagline: 'Managed Mangaluru port shoreline famous for sunset vistas and kite festivals',
    description:
      'One of Mangaluru’s best-known beaches adjacent to New Mangalore Port, noted for structured safety patrols, water sports, and seasonal coastal festivals.',
    district: 'Dakshina Kannada',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 12.9289,
    lng: 74.8219,
    bestTime: 'October – March',
    howToReach: {
      rail: 'Mangaluru Central / Junction (~12 km)',
      airport: 'Mangaluru International Airport (~15 km)'
    },
    entryAndTimings: null,
    isHiddenGem: false,
    image: '/images/places/panambur-beach/panambur-1.jpg',
    imageCredit: 'Avinash Bhat',
    imageLicense: 'CC BY-SA 2.0',
    images: [
      {
        src: '/images/places/panambur-beach/panambur-1.jpg',
        alt: 'Panambur Beach shoreline in Mangaluru',
        credit: 'Avinash Bhat',
        license: 'CC BY-SA 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Panambur_Beach,_Mangalore_-_24792281798.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/panambur-beach/panambur-sunset.jpg',
        alt: 'Sunset over Panambur Beach, Mangaluru',
        credit: 'Vankadariaditya69',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sunset_of_panambur_beach.jpg',
        lastVerified: '2026-12-30',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/panambur-beach/panambur-kite.jpg',
        alt: 'Kite flying at Panambur Beach, Mangaluru',
        credit: 'Vaikoovery',
        license: 'CC BY 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kite_at_Panambur_beach_Mangalore.jpg',
        lastVerified: '2026-12-30',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://dk.nic.in',
      'https://en.wikipedia.org/wiki/Panambur',
      'https://commons.wikimedia.org/wiki/File:Panambur_Beach,_Mangalore_-_24792281798.jpg'
    ],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'tannirbhavi-beach',
    name: 'Tannirbhavi Beach & Tree Park',
    category: 'beach',
    tagline: 'Serene sand spit with a coastal tree park reachable by road or ferry',
    description:
      'A peaceful golden beach across the Gurupura River from Sultan Battery, featuring a shaded coastal Tree Park and Blue Flag certified zone.',
    district: 'Dakshina Kannada',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 12.8717,
    lng: 74.8425,
    bestTime: 'October – March',
    howToReach: {
      rail: 'Mangaluru Central (~11 km) or ferry from Sultan Battery',
      airport: 'Mangaluru International Airport (~18 km)'
    },
    entryAndTimings: null,
    isHiddenGem: false,
    image: '/images/places/tannirbhavi-beach/tannirbhavi-1.jpg',
    imageCredit: 'Lpp3535',
    imageLicense: 'CC0',
    images: [
      {
        src: '/images/places/tannirbhavi-beach/tannirbhavi-1.jpg',
        alt: 'Tannirbhavi Beach coastline in Mangaluru',
        credit: 'Lpp3535',
        license: 'CC0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tannirbhavi_Beach.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/tannirbhavi-beach/tannirbhavi-2.jpg',
        alt: 'Entrance path to Tannirbhavi Beach in Mangaluru',
        credit: 'Aviator423',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Near_the_entrance_of_Tannirbhavi_Beach_in_Mangalore.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://dk.nic.in',
      'https://en.wikipedia.org/wiki/Tannirbhavi_Tree_Park',
      'https://commons.wikimedia.org/wiki/File:Tannirbhavi_Beach.jpg',
      'https://commons.wikimedia.org/wiki/File:Near_the_entrance_of_Tannirbhavi_Beach_in_Mangalore.jpg'
    ],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'sultan-battery',
    name: 'Sultan Battery, Boloor',
    category: 'heritage',
    tagline: '1784 black-stone coastal watchtower built under Tipu Sultan',
    description:
      'Constructed in 1784 in Boloor, Mangaluru to guard the mouth of the Gurupura River, now a historic viewpoint and ferry jetty toward Tannirbhavi Beach.',
    district: 'Dakshina Kannada',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 12.8897,
    lng: 74.8211,
    bestTime: 'Year-round (sunset hours)',
    howToReach: {
      rail: 'Mangaluru Central (~6 km)',
      airport: 'Mangaluru International Airport (~15 km)'
    },
    entryAndTimings: null,
    isHiddenGem: false,
    image: '/images/places/sultan-battery/sultan-1.jpg',
    imageCredit: 'Bharathesha Alasandemajalu',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/sultan-battery/sultan-1.jpg',
        alt: 'Sultan Battery stone watchtower in Boloor, Mangaluru',
        credit: 'Bharathesha Alasandemajalu',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Suthan_Battery_Mangaluru,.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/sultan-battery/sultan-2.jpg',
        alt: 'Historic Sultan Battery coastal watchtower',
        credit: 'Shuba',
        license: 'Public Domain',
        licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sultan_battery.JPG',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://dk.nic.in',
      'https://en.wikipedia.org/wiki/Sultan_Battery,_Mangalore',
      'https://commons.wikimedia.org/wiki/File:Suthan_Battery_Mangaluru,.jpg',
      'https://commons.wikimedia.org/wiki/File:Sultan_battery.JPG'
    ],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'mangaladevi-temple',
    name: 'Mangaladevi Temple, Mangaluru',
    category: 'temple',
    tagline: 'Historic Shakti shrine after which the city of Mangaluru is named',
    description:
      'Dating back to the 10th century in Bolara, Mangaluru, Mangaladevi Temple is an important coastal spiritual landmark celebrated during Navaratri.',
    district: 'Dakshina Kannada',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 12.8576,
    lng: 74.8384,
    bestTime: 'Year-round (Navaratri in Sept–Oct)',
    howToReach: {
      rail: 'Mangaluru Central (~3 km)',
      airport: 'Mangaluru International Airport (~16 km)'
    },
    entryAndTimings: null,
    isHiddenGem: false,
    image: '/images/places/mangaladevi-temple/mangaladevi-1.jpg',
    imageCredit: 'Vinay bhat (Akasmita)',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/mangaladevi-temple/mangaladevi-1.jpg',
        alt: 'Mangaladevi Temple in Mangaluru',
        credit: 'Vinay bhat (Akasmita)',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mangaladevi_Temple_Mangalore_1.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/mangaladevi-temple/mangaladevi-entrance.jpg',
        alt: 'Entrance of Mangaladevi Temple, Mangaluru',
        credit: 'Nyk9z',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mangaladevi_Temple_entrance,_Mangaladevi,_Mangalore.jpg',
        lastVerified: '2026-12-30',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/mangaladevi-temple/mangaladevi-2.jpg',
        alt: 'Exterior view of Mangaladevi Temple, Mangaluru',
        credit: 'Vinay bhat',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mangaladevi_Temple_Mangalore_2.jpg',
        lastVerified: '2026-12-30',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://dk.nic.in',
      'https://commons.wikimedia.org/wiki/File:Mangaladevi_Temple_Mangalore_1.jpg'
    ],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'someshwara-beach-ullal',
    name: 'Someshwara Beach & Temple, Ullal',
    category: 'beach',
    tagline: 'Volcanic Rudra Shile rock formations beneath a cliffside Shiva temple',
    description:
      'South of Mangaluru in Ullal, famed for dramatic coastal boulders and sunset views (swimming is avoided due to strong currents).',
    district: 'Dakshina Kannada',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 12.7905,
    lng: 74.8475,
    bestTime: 'October – March',
    howToReach: {
      rail: 'Ullal / Mangaluru Central (~14 km)',
      airport: 'Mangaluru International Airport (~25 km)'
    },
    entryAndTimings: null,
    isHiddenGem: false,
    image: '/images/places/someshwara-beach-ullal/ullal-1.jpg',
    imageCredit: 'Raghavan2010',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/someshwara-beach-ullal/ullal-1.jpg',
        alt: 'Rudra Padhe rock formation at Someshwara Beach, Ullal',
        credit: 'Raghavan2010',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Rudra_Padhe_at_Someshwara_Beach,_Ullal,_Mangalore.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/someshwara-beach-ullal/ullal-temple-night.jpg',
        alt: 'Someshwara Temple illuminated at night, Ullal, Mangaluru',
        credit: 'Prafulla Vishwanatha',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mangaluru_Someshwara_Temple.jpg',
        lastVerified: '2026-12-30',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/someshwara-beach-ullal/ullal-temple-day.jpg',
        alt: 'Shri Somanatha Swamy Temple at Someshwara, Ullal',
        credit: 'Kiran Vati K',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Shri_Somanatha_Swamy_Temple,_Someshwara.jpg',
        lastVerified: '2026-12-30',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://dk.nic.in',
      'https://en.wikipedia.org/wiki/Ullal',
      'https://commons.wikimedia.org/wiki/File:Rudra_Padhe_at_Someshwara_Beach,_Ullal,_Mangalore.jpg'
    ],
    lastVerified: VERIFIED_DATE
  },

  // --- UTTARA KANNADA (4) ---
  {
    id: 'murdeshwar',
    name: 'Murdeshwar Temple & Beach',
    category: 'temple',
    tagline: 'Coastal Shiva shrine with towering Raja Gopura and sea-facing statue',
    description:
      'Set on Kanduka Hill surrounded on three sides by the Arabian Sea in Uttara Kannada, renowned for its massive Shiva statue and 20-storey Raja Gopura.',
    district: 'Uttara Kannada',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 14.0936,
    lng: 74.4839,
    bestTime: 'October – March',
    howToReach: {
      rail: 'Murdeshwar Railway Station (~2 km)',
      airport: 'Mangaluru International Airport (~155 km)'
    },
    entryAndTimings: null,
    isHiddenGem: false,
    image: '/images/places/murdeshwar/murdeshwar-1.jpg',
    imageCredit: 'Joygopal008',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/murdeshwar/murdeshwar-1.jpg',
        alt: 'Shiva statue overlooking the Arabian Sea at Murdeshwar',
        credit: 'Joygopal008',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Murudeshwar_Shiva_Statue.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/murdeshwar/murdeshwar-2.jpg',
        alt: 'Murdeshwar Temple Raja Gopura and complex',
        credit: 'Ishwar from Bangalore',
        license: 'CC BY 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Murudeshwara_Temple_1.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://karnatakatourism.org',
      'https://en.wikipedia.org/wiki/Murdeshwar',
      'https://commons.wikimedia.org/wiki/File:Murudeshwar_Shiva_Statue.jpg',
      'https://commons.wikimedia.org/wiki/File:Murudeshwara_Temple_1.jpg'
    ],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'gokarna-beaches',
    name: 'Gokarna & Om Beach',
    category: 'beach',
    tagline: 'Sacred temple town paired with crescent beaches along the Karavali coast',
    description:
      'Home to the revered Mahabaleshwar Temple housing the Atmalinga, alongside iconic coves including Om Beach, Kudle Beach, and Half Moon Beach.',
    district: 'Uttara Kannada',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 14.55,
    lng: 74.3167,
    bestTime: 'October – March',
    howToReach: {
      rail: 'Gokarna Road Railway Station (~9 km)',
      airport: 'Goa Dabolim Airport (~140 km)'
    },
    entryAndTimings: null,
    isHiddenGem: false,
    image: '/images/places/gokarna-beaches/gokarna-1.jpg',
    imageCredit: 'Photos Worldwide',
    imageLicense: 'CC0',
    images: [
      {
        src: '/images/places/gokarna-beaches/gokarna-1.jpg',
        alt: 'Half Moon Beach, Gokarna',
        credit: 'Photos Worldwide',
        license: 'CC0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:1-Halfmoon_beach_Gokarna_Karnatak_India.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/gokarna-beaches/gokarna-kudle.jpg',
        alt: 'Kudle Beach coastline, Gokarna',
        credit: 'Malavikanandan30',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kudle_Beach,_Gokarna.jpg',
        lastVerified: '2026-12-30',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/gokarna-beaches/gokarna-om.jpg',
        alt: 'Om Beach boating view, Gokarna',
        credit: 'Axis of eran',
        license: 'CC0 1.0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Om_beach_Gokarna.JPG',
        lastVerified: '2026-12-30',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/gokarna-beaches/gokarna-temple.jpg',
        alt: 'Dravidian-style Gopura of Mahabaleshwar Temple, Gokarna',
        credit: 'Nvvchar',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Dravidian_style_Gopura_of_Mahabaleshwar_temple_at_Gokaran.jpg',
        lastVerified: '2026-12-30',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://karnatakatourism.org',
      'https://en.wikipedia.org/wiki/Gokarna,_Karnataka',
      'https://commons.wikimedia.org/wiki/File:1-Halfmoon_beach_Gokarna_Karnatak_India.jpg'
    ],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'yana-caves',
    name: 'Yana Karst Rock Formations',
    category: 'nature',
    tagline: 'Black crystalline limestone monoliths deep inside Sahyadri forests',
    description:
      'Striking karst limestone spires (Bhairaveshwara Shikhara and Mohini Shikhara) rising above evergreen Western Ghats trails near Kumta.',
    district: 'Uttara Kannada',
    region: 'Western Ghats / Coast',
    state: 'Karnataka',
    lat: 14.5897,
    lng: 74.5661,
    bestTime: 'October – March',
    howToReach: {
      rail: 'Kumta Railway Station (~25 km)',
      airport: 'Hubballi / Goa Airport'
    },
    entryAndTimings: null,
    isHiddenGem: false,
    image: '/images/places/yana-caves/yana-1.jpg',
    imageCredit: 'Siddaramu',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/yana-caves/yana-1.jpg',
        alt: 'Yana karst limestone rock formations in Uttara Kannada',
        credit: 'Siddaramu',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Yana_Karnataka.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/yana-caves/yana-2.jpg',
        alt: 'Yana Rocks monolithic spires',
        credit: 'Photos Worldwide',
        license: 'CC0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Yana_Rocks_Karnataka_India.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://karnatakatourism.org',
      'https://en.wikipedia.org/wiki/Yana,_Karnataka',
      'https://commons.wikimedia.org/wiki/File:Yana_Karnataka.jpg',
      'https://commons.wikimedia.org/wiki/File:Yana_Rocks_Karnataka_India.jpg'
    ],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'karwar-coast',
    name: 'Karwar & Rabindranath Tagore Beach',
    category: 'beach',
    tagline: 'Calm crescent bay at the Kali River estuary in northern coastal Karnataka',
    description:
      'Port town where the Kali River meets the Arabian Sea, celebrated for serene beaches, island vistas, and coastal Karnataka heritage.',
    district: 'Uttara Kannada',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 14.8,
    lng: 74.1333,
    bestTime: 'October – March',
    howToReach: {
      rail: 'Karwar Railway Station (~6 km)',
      airport: 'Goa Dabolim Airport (~90 km)'
    },
    entryAndTimings: null,
    isHiddenGem: false,
    image: '/images/places/karwar-coast/karwar-1.jpg',
    imageCredit: 'Sankara Subramanian',
    imageLicense: 'CC BY 2.0',
    images: [
      {
        src: '/images/places/karwar-coast/karwar-1.jpg',
        alt: 'Beach at Karwar, Karnataka',
        credit: 'Sankara Subramanian',
        license: 'CC BY 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Beach_at_Karwar,_Karnataka,_India.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/karwar-coast/karwar-2.jpg',
        alt: 'Karwar Beach coastline in Uttara Kannada',
        credit: 'DeepakBerwal12',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Karwar_Beach,_Karnataka.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://en.wikipedia.org/wiki/Karwar,_Karnataka',
      'https://commons.wikimedia.org/wiki/File:Beach_at_Karwar,_Karnataka,_India.jpg',
      'https://commons.wikimedia.org/wiki/File:Karwar_Beach,_Karnataka.jpg'
    ],
    lastVerified: VERIFIED_DATE
  },

  // --- DAKSHINA KANNADA HIDDEN GEMS (4) ---
  {
    id: 'jamalabad-fort',
    name: 'Jamalabad Fort (Gadaikallu)',
    category: 'hidden-gem',
    tagline: '18th-century granite hill fort reached via steep rock-cut steps in Belthangady',
    description:
      'Known locally as Gadaikallu (Narasimha Ghada), this fortified monolith rebuilt under Tipu Sultan rises above Belthangady and rewards climbers with panoramic Western Ghats views.',
    district: 'Dakshina Kannada',
    region: 'Western Ghats / Coast',
    state: 'Karnataka',
    lat: 13.0331,
    lng: 75.3667,
    bestTime: 'October – February',
    howToReach: {
      rail: 'Mangaluru Central (~60 km)',
      airport: 'Mangaluru International Airport (~65 km)'
    },
    entryAndTimings:
      'Managed by the Karnataka Forest Department; seasonal monsoon closures, daily footfall limits, and checkpost timings/fees may apply. Check locally before visiting.',
    isHiddenGem: true,
    image: '/images/places/jamalabad-fort/jamalabad-1.jpg',
    imageCredit: 'Shashidharus',
    imageLicense: 'CC BY-SA 3.0',
    images: [
      {
        src: '/images/places/jamalabad-fort/jamalabad-1.jpg',
        alt: 'Entrance to Jamalabad Fort (Gadaikallu) in Belthangady',
        credit: 'Shashidharus',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gadaikallu_entrance.JPG',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/jamalabad-fort/jamalabad-2.jpg',
        alt: 'Stone passage along the climb to Jamalabad Fort',
        credit: 'Sheki nitk',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:JamalabadFortPassage.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/jamalabad-fort/jamalabad-3.jpg',
        alt: 'Panoramic view from the top of Jamalabad Fort',
        credit: 'Sheki nitk',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:ViewFromJamalabad.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://dk.nic.in',
      'https://karnatakatourism.org',
      'https://www.wikidata.org/wiki/Q6127676',
      'https://commons.wikimedia.org/wiki/File:Gadaikallu_entrance.JPG',
      'https://commons.wikimedia.org/wiki/File:JamalabadFortPassage.jpg',
      'https://commons.wikimedia.org/wiki/File:ViewFromJamalabad.jpg'
    ],
    lastVerified: '2026-12-29'
  },
  {
    id: 'sasihithlu-beach',
    name: 'Sasihithlu Beach',
    category: 'hidden-gem',
    tagline: 'Quiet estuarine shoreline where the Nandini and Shambhavi rivers meet the sea',
    description:
      'Located north of Mangaluru near Mulki, Sasihithlu is known for calm backwaters, wide sandy stretches, and coastal sunsets. Strong currents occur near the river mouth—avoid swimming in unguarded areas.',
    district: 'Dakshina Kannada',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 12.9097,
    lng: 74.7911,
    bestTime: 'October – March',
    howToReach: {
      rail: 'Mulki / Mangaluru Central (~25 km)',
      airport: 'Mangaluru International Airport (~25 km)'
    },
    entryAndTimings: null,
    isHiddenGem: true,
    image: null,
    imageCredit: null,
    imageLicense: null,
    images: [],
    sources: ['https://dk.nic.in', 'https://en.wikipedia.org/wiki/Sasihithlu_Beach'],
    lastVerified: '2026-12-29'
  },
  {
    id: 'sowthadka-temple',
    name: 'Sowthadka Sri Mahaganapathi Temple',
    category: 'hidden-gem',
    tagline: 'Open-air Ganapathi shrine set amidst green woods near Kokkada',
    description:
      'Located near Kokkada in Belthangady taluk, Sowthadka is distinctive for having its presiding Mahaganapathi deity enshrined under open skies with no traditional sanctum roof, surrounded by brass bells offered by devotees.',
    district: 'Dakshina Kannada',
    region: 'Western Ghats / Coast',
    state: 'Karnataka',
    lat: 12.8724,
    lng: 75.3974,
    bestTime: 'Year-round',
    howToReach: {
      rail: 'Subrahmanya Road / Mangaluru Central',
      airport: 'Mangaluru International Airport (~85 km)'
    },
    entryAndTimings: null,
    isHiddenGem: true,
    image: null,
    imageCredit: null,
    imageLicense: null,
    images: [],
    sources: ['https://dk.nic.in', 'https://en.wikipedia.org/wiki/Southadka_Maha_Ganapathi_Temple'],
    lastVerified: '2026-12-29'
  },
  {
    id: 'karinjeshwara-temple',
    name: 'Sri Karinjeshwara Temple (Karinje)',
    category: 'hidden-gem',
    tagline: 'Ancient hilltop Shiva and Parvati shrines perched atop rocky Bantwal cliffs',
    description:
      'Set on a rocky hillock in Karinje village of Bantwal taluk, reached via a stone stairway offering sweeping views across Dakshina Kannada. Steps can be slippery during rain.',
    district: 'Dakshina Kannada',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 12.9142,
    lng: 75.0597,
    bestTime: 'October – March',
    howToReach: {
      rail: 'Bantwal / Mangaluru Central (~38 km)',
      airport: 'Mangaluru International Airport (~42 km)'
    },
    entryAndTimings: null,
    isHiddenGem: true,
    image: '/images/places/karinjeshwara-temple/karinje-1.jpg',
    imageCredit: 'ChiK',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/karinjeshwara-temple/karinje-1.jpg',
        alt: 'Hilltop Karinjeshwara Temple at Karinje, Bantwal',
        credit: 'ChiK',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Karinjeshwara_Temple_Karinja_(2)_-_Bantwala.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/karinjeshwara-temple/karinje-2.jpg',
        alt: 'Front view of Sri Karinjeshwara Temple, Karinje',
        credit: 'Kiran Vati K',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sri_Karinjeshwara_Temple_front_view.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://dk.nic.in',
      'https://en.wikipedia.org/wiki/Karinjeshwara_Temple',
      'https://commons.wikimedia.org/wiki/File:Karinjeshwara_Temple_Karinja_(2)_-_Bantwala.jpg',
      'https://commons.wikimedia.org/wiki/File:Sri_Karinjeshwara_Temple_front_view.jpg'
    ],
    lastVerified: '2026-12-29'
  },

  // --- UTTARA KANNADA HIDDEN GEMS (4) ---
  {
    id: 'sathodi-falls',
    name: 'Sathodi Falls',
    category: 'hidden-gem',
    tagline: 'Rectangular forest waterfall deep inside the Yellapur hills',
    description:
      'Formed by several streams near Kallaramane Ghat in Yellapur taluk of Uttara Kannada, Sathodi Falls plunges into a scenic forest pool accessed by a short jungle trail. Rocks are slippery and currents can be strong during heavy rain.',
    district: 'Uttara Kannada',
    region: 'Western Ghats / Coast',
    state: 'Karnataka',
    lat: 14.948,
    lng: 74.586,
    bestTime: 'October – March',
    howToReach: {
      rail: 'Hubballi / Karwar (~95 km)',
      airport: 'Hubballi Airport (~95 km)'
    },
    entryAndTimings:
      'Forest checkpost access with daylight timings; monsoon/heavy-rain closures or restrictions may apply. Check locally before visiting.',
    isHiddenGem: true,
    image: '/images/places/sathodi-falls/sathodi-1.jpg',
    imageCredit: 'Hema Priyadharshini (Hemaonmail)',
    imageLicense: 'CC BY-SA 3.0',
    images: [
      {
        src: '/images/places/sathodi-falls/sathodi-1.jpg',
        alt: 'Sathodi Falls near Yellapur in Uttara Kannada',
        credit: 'Hema Priyadharshini (Hemaonmail)',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sathodi_Falls.JPG',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/sathodi-falls/sathodi-2.jpg',
        alt: 'Sathodi Falls wide cascade in Yellapur forest',
        credit: 'Rohan Dhule',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sathodi_Falls_-_Yellapur.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/sathodi-falls/sathodi-3.jpg',
        alt: 'Sathodi Falls in monsoon flow, Uttara Kannada',
        credit: 'Subramanya C K',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sathodi_Falls_in_Monsoon.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://uttarakannada.nic.in',
      'https://en.wikipedia.org/wiki/Sathodi_Falls',
      'https://commons.wikimedia.org/wiki/File:Sathodi_Falls.JPG',
      'https://commons.wikimedia.org/wiki/File:Sathodi_Falls_-_Yellapur.jpg',
      'https://commons.wikimedia.org/wiki/File:Sathodi_Falls_in_Monsoon.jpg'
    ],
    lastVerified: '2026-12-29'
  },
  {
    id: 'syntheri-rocks',
    name: 'Syntheri Rocks',
    category: 'hidden-gem',
    tagline: 'Towering 300-foot monolithic granite wall beside the Kaneri River',
    description:
      'Located inside Kali Tiger Reserve (Dandeli Wildlife Sanctuary), Syntheri Rocks is a dramatic volcanic granite monolith carved by the Kaneri River, reached by a steep stairway from the forest parking area. Swimming is prohibited due to strong currents.',
    district: 'Uttara Kannada',
    region: 'Western Ghats / Coast',
    state: 'Karnataka',
    lat: 15.1608,
    lng: 74.6096,
    bestTime: 'October – February',
    howToReach: {
      rail: 'Londa / Alnavar Junction (~55 km)',
      airport: 'Hubballi Airport (~95 km)'
    },
    entryAndTimings:
      'Inside Kali Tiger Reserve; daylight forest checkpoint timings, entry/vehicle fees, and swimming restrictions apply. Check locally before visiting.',
    isHiddenGem: true,
    image: '/images/places/syntheri-rocks/syntheri-1.jpg',
    imageCredit: 'Narayan21',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/syntheri-rocks/syntheri-1.jpg',
        alt: 'Syntheri Rocks monolith near Dandeli, Uttara Kannada',
        credit: 'Narayan21',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Syntheri_Rock_Dandeli.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/syntheri-rocks/syntheri-2.jpg',
        alt: 'Kaneri River water channel cutting through Syntheri Rocks',
        credit: 'Parag Bahl',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Water_Channel_at_Syntheri_Rocks.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://uttarakannada.nic.in',
      'https://commons.wikimedia.org/wiki/File:Syntheri_Rock_Dandeli.jpg',
      'https://commons.wikimedia.org/wiki/File:Water_Channel_at_Syntheri_Rocks.jpg'
    ],
    lastVerified: '2026-12-29'
  },
  {
    id: 'apsarakonda',
    name: 'Apsarakonda Waterfall & Beach',
    category: 'hidden-gem',
    tagline: 'Coastal village pairing a forested waterfall pool with a quiet cove',
    description:
      'Near Honnavar in Uttara Kannada, Apsarakonda pairs a peaceful shoreline and hilltop garden overlooking the Arabian Sea with a perennial waterfall nestled beside rocky cliffs.',
    district: 'Uttara Kannada',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 14.2311,
    lng: 74.4461,
    bestTime: 'October – March',
    howToReach: {
      rail: 'Honnavar Railway Station (~8 km)',
      airport: 'Mangaluru / Goa Airport'
    },
    entryAndTimings: null,
    isHiddenGem: true,
    image: '/images/places/apsarakonda/apsarakonda-1.jpg',
    imageCredit: 'Akasmita',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/apsarakonda/apsarakonda-1.jpg',
        alt: 'Apsarakonda Waterfall near Honnavar, Uttara Kannada',
        credit: 'Akasmita',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Apsarakonda_falls,Honavar.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/apsarakonda/apsarakonda-2.jpg',
        alt: 'Apsarakonda Beach shoreline near Honnavar',
        credit: 'Akasmita',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Apsarkonda_Beach.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://uttarakannada.nic.in',
      'https://en.wikipedia.org/wiki/Apsarakonda',
      'https://commons.wikimedia.org/wiki/File:Apsarakonda_falls,Honavar.jpg',
      'https://commons.wikimedia.org/wiki/File:Apsarkonda_Beach.jpg'
    ],
    lastVerified: '2026-12-29'
  },
  {
    id: 'mirjan-fort',
    name: 'Mirjan Fort',
    category: 'hidden-gem',
    tagline: '16th-century laterite fort set amid lush greenery along the Aghanashini River',
    description:
      'Located near Kumta in Uttara Kannada, Mirjan Fort is known for its double-walled laterite ramparts, moats, secret passages, and historical ties to Queen Chennabhairadevi.',
    district: 'Uttara Kannada',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 14.4889,
    lng: 74.4175,
    bestTime: 'October – March',
    howToReach: {
      rail: 'Kumta Railway Station (~11 km)',
      airport: 'Goa Dabolim Airport (~155 km)'
    },
    entryAndTimings: null,
    isHiddenGem: true,
    image: '/images/places/mirjan-fort/mirjan-1.jpg',
    imageCredit: 'Sydzo',
    imageLicense: 'CC BY-SA 3.0',
    images: [
      {
        src: '/images/places/mirjan-fort/mirjan-1.jpg',
        alt: 'Laterite walls and grounds of Mirjan Fort, Uttara Kannada',
        credit: 'Sydzo',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mirjan_Fort,_Uttara_Kannada,_Karnataka.JPG',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/mirjan-fort/mirjan-2.jpg',
        alt: 'Mirjan Fort entrance and bastions near Kumta',
        credit: 'VikasHegde',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mirjan_Fort_-01.JPG',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/mirjan-fort/mirjan-3.jpg',
        alt: 'Inside courtyard of Mirjan Fort in Uttara Kannada',
        credit: 'Wins10',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mirjan_Fort_(2).jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://uttarakannada.nic.in',
      'https://en.wikipedia.org/wiki/Mirjan_Fort',
      'https://commons.wikimedia.org/wiki/File:Mirjan_Fort,_Uttara_Kannada,_Karnataka.JPG',
      'https://commons.wikimedia.org/wiki/File:Mirjan_Fort_-01.JPG',
      'https://commons.wikimedia.org/wiki/File:Mirjan_Fort_(2).jpg'
    ],
    lastVerified: '2026-12-29'
  },

  // --- BATCH 1: UDUPI EXPANSION (8 approved; Koosalli & Arbi held) ---
  {
    id: 'anegudde-temple',
    name: 'Anegudde Sri Vinayaka Temple (Kumbashi)',
    kannadaName: 'ಆನೆಗುಡ್ಡೆ ವಿನಾಯಕ ದೇವಸ್ಥಾನ (ಕುಂಭಾಸಿ)',
    category: 'temple',
    tagline: 'Hilltop Ganesha shrine in Kumbashi, one of Karnataka’s Parasurama Kshetras',
    description:
      'Located along NH-66 near Kundapura in Udupi district, Anegudde Sri Vinayaka Temple is a revered Ganesha pilgrimage site known for its hillock setting, daily Anna Prasada, and festival gatherings.',
    district: 'Udupi',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 13.5694,
    lng: 74.7046,
    bestTime: 'Year-round (festivals in Nov–Dec)',
    distanceFromCentre: '~31 km north of Udupi town',
    howToReach: {
      bus: 'KSRTC & private express buses on NH-66 (Kumbhashi stop, ~1 km from temple)',
      rail: 'Kundapura Railway Station (~8 km)',
      airport: 'Check locally'
    },
    entryAndTimings: '6:00 AM – 8:30 PM; free darshan (seva fees: check locally)',
    timings: '6:00 AM – 8:30 PM (daily poojas; Maha Pooja ~1:00 PM)',
    entryFee: 'Free darshan; seva/pooja charges check locally',
    safetyNotes: 'Can be crowded on Sankashti Chaturthi and major festival days.',
    nearbyPlaces: ['maravanthe-beach', 'kodi-beach-kundapura', 'trasi-beach'],
    isHiddenGem: false,
    image: '/images/places/anegudde-temple/anegudde-1.jpg',
    imageCredit: 'Raghavendra Nayak Muddur',
    imageLicense: 'CC BY 3.0',
    images: [
      {
        src: '/images/places/anegudde-temple/anegudde-1.jpg',
        alt: 'Anegudde Sri Vinayaka Temple in Kumbashi, Udupi',
        credit: 'Raghavendra Nayak Muddur',
        license: 'CC BY 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Anegudde.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/anegudde-temple/anegudde-2.jpg',
        alt: 'Anegudde Sri Vinayaka Temple complex view, Kumbashi',
        credit: 'Yakshitha',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Anegudde_Sri_Vinayaka_Temple_22_08_26_260000.jpeg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://anegudde.in',
      'https://karnatakatourism.org',
      'https://commons.wikimedia.org/wiki/File:Anegudde.jpg',
      'https://commons.wikimedia.org/wiki/File:Anegudde_Sri_Vinayaka_Temple_22_08_26_260000.jpeg'
    ],
    lastVerified: '2026-12-29'
  },
  {
    id: 'karkala-gomateshwara',
    name: 'Karkala Gomateshwara (Bahubali)',
    kannadaName: 'ಕಾರ್ಕಳದ ಗೊಮ್ಮಟೇಶ್ವರ',
    category: 'heritage',
    tagline: '42-foot monolithic 15th-century granite statue of Bahubali atop a rocky hill',
    description:
      'Consecrated in 1432 CE on a single granite hillock in Karkala, this iconic Jain monolith stands overlooking the town and nearby Chaturmukha Basadi.',
    district: 'Udupi',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 13.2038,
    lng: 75.0056,
    bestTime: 'October – March',
    distanceFromCentre: '~37–40 km southeast of Udupi town',
    howToReach: {
      bus: 'Check locally',
      rail: 'Check locally',
      airport: 'Check locally'
    },
    entryAndTimings: 'Check locally (typically ~6:30 AM – 6:30 PM; free entry)',
    timings: 'Check locally (typically ~6:30 AM – 6:30 PM)',
    entryFee: 'Free (hilltop parking fees: check locally)',
    safetyNotes: 'Exposed stone steps get very hot midday and slippery during rain; visit early morning or late afternoon.',
    nearbyPlaces: ['chaturmukha-basadi-karkala', 'varanga-kere-basadi'],
    isHiddenGem: false,
    image: '/images/places/karkala-gomateshwara/karkala-1.jpg',
    imageCredit: 'Subhashish Panigrahi',
    imageLicense: 'CC BY-SA 3.0',
    images: [
      {
        src: '/images/places/karkala-gomateshwara/karkala-1.jpg',
        alt: 'Monolithic Gomateshwara Bahubali statue in Karkala, Udupi',
        credit: 'Subhashish Panigrahi',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gomateswara_Bahubali_Karkala_Karnataka_03.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/karkala-gomateshwara/karkala-2.jpg',
        alt: 'Gomateshwara statue alternate view in Karkala, Udupi',
        credit: 'Vaikoovery',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gomateshwara_Statue,_Karkala.jpg',
        lastVerified: '2026-12-30',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://udupi.nic.in',
      'https://en.wikipedia.org/wiki/Karkala',
      'https://commons.wikimedia.org/wiki/File:Gomateswara_Bahubali_Karkala_Karnataka_03.jpg'
    ],
    lastVerified: '2026-12-29'
  },
  {
    id: 'chaturmukha-basadi-karkala',
    name: 'Chaturmukha Basadi, Karkala',
    kannadaName: 'ಚತುರ್ಮುಖ ಬಸದಿ, ಕಾರ್ಕಳ',
    category: 'heritage',
    tagline: 'Symmetrical four-faced 16th-century granite Jain temple facing four directions',
    description:
      'Built in 1586 CE on a small rocky hill near the Karkala Gomateshwara statue, Chaturmukha Basadi features four identical pillared entrances housing Tirthankara shrines.',
    district: 'Udupi',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 13.2087,
    lng: 75.0049,
    bestTime: 'October – March',
    distanceFromCentre: '~37 km southeast of Udupi (~1 km from Gomateshwara)',
    howToReach: {
      bus: 'Check locally',
      rail: 'Check locally',
      airport: 'Check locally'
    },
    entryAndTimings: 'Check locally (free entry)',
    timings: 'Check locally (reported ~8:00 AM – 6:00 PM)',
    entryFee: 'Free',
    safetyNotes: 'Barefoot climb across granite hillock — avoid harsh midday sun.',
    nearbyPlaces: ['karkala-gomateshwara', 'varanga-kere-basadi'],
    isHiddenGem: false,
    image: '/images/places/chaturmukha-basadi-karkala/chaturmukha-1.jpg',
    imageCredit: 'Kuldeep S.',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/chaturmukha-basadi-karkala/chaturmukha-1.jpg',
        alt: 'Chaturmukha Basadi granite Jain temple in Karkala',
        credit: 'Kuldeep S.',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Chaturmukha_Basadi,_Karkala.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/chaturmukha-basadi-karkala/chaturmukha-2.jpg',
        alt: 'Entrance facade of Chaturmukha Basadi, Karkala',
        credit: 'Anoopratnaker',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Chaturmukha_Basadi.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://udupi.nic.in',
      'https://en.wikipedia.org/wiki/Chaturmukha_Basadi,_Karkala',
      'https://commons.wikimedia.org/wiki/File:Chaturmukha_Basadi,_Karkala.jpg',
      'https://commons.wikimedia.org/wiki/File:Chaturmukha_Basadi.jpg'
    ],
    lastVerified: '2026-12-29'
  },
  {
    id: 'varanga-kere-basadi',
    name: 'Varanga Lake Basadi (Kere Basadi)',
    kannadaName: 'ವರಂಗ ಕೆರೆ ಬಸದಿ',
    category: 'heritage',
    tagline: 'Serene 12th-century Jain temple set on an island in the middle of a lake',
    description:
      'Located in Varanga village near Hebri and Karkala, the Chaturmukha Kere Basadi sits surrounded by a tranquil water body and is reached via a short traditional boat crossing.',
    district: 'Udupi',
    region: 'Western Ghats / Coast',
    state: 'Karnataka',
    lat: 13.3963,
    lng: 75.0084,
    bestTime: 'October – March',
    distanceFromCentre: '~38 km inland from Udupi (~25 km north of Karkala)',
    howToReach: {
      bus: 'Check locally',
      rail: 'Check locally',
      airport: 'Check locally'
    },
    entryAndTimings: 'Check locally (boats reported ~8:30 AM – 5:00 PM with afternoon break)',
    timings: 'Check locally (reported ~8:30 AM – 5:00 PM; lunch break ~1:00–2:00 PM)',
    entryFee: 'Temple free; boat ticket check locally',
    safetyNotes: 'Requires a short lake boat ride — follow local boat safety rules and timings.',
    nearbyPlaces: ['karkala-gomateshwara', 'chaturmukha-basadi-karkala', 'kudlu-theertha-falls'],
    isHiddenGem: false,
    image: '/images/places/varanga-kere-basadi/varanga-1.jpg',
    imageCredit: 'Chetankumar K R',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/varanga-kere-basadi/varanga-1.jpg',
        alt: 'Kere Basadi island Jain temple surrounded by lake water in Varanga, Udupi',
        credit: 'Chetankumar K R',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kere_Basadi_-_Varanga.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://udupi.nic.in',
      'https://en.wikipedia.org/wiki/Varanga',
      'https://commons.wikimedia.org/wiki/File:Kere_Basadi_-_Varanga.jpg'
    ],
    lastVerified: '2026-12-29'
  },
  {
    id: 'kodi-beach-kundapura',
    name: 'Kodi Beach, Kundapura',
    kannadaName: 'ಕೋಡಿ ಬೀಚ್',
    category: 'beach',
    tagline: 'Quiet northern Udupi peninsula beach near Kundapura with sea-walk sunsets',
    description:
      'Set on a coastal spit west of Kundapura town where the Panchagangavali River estuary opens into the Arabian Sea, valued for tranquil evening walks and coastal views.',
    district: 'Udupi',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 13.6057,
    lng: 74.6718,
    bestTime: 'October – March',
    distanceFromCentre: 'Check locally',
    howToReach: {
      bus: 'Check locally',
      rail: 'Check locally',
      airport: 'Check locally'
    },
    entryAndTimings: null,
    timings: 'Check locally',
    entryFee: 'Check locally',
    safetyNotes: 'Strong monsoon waves and estuary currents — check locally before entering the water.',
    nearbyPlaces: ['anegudde-temple', 'trasi-beach', 'maravanthe-beach'],
    isHiddenGem: false,
    image: '/images/places/kodi-beach-kundapura/kodi-1.jpg',
    imageCredit: 'Akshay S A',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/kodi-beach-kundapura/kodi-1.jpg',
        alt: 'Kodi Beach shoreline in Kundapura, Udupi district',
        credit: 'Akshay S A',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kodi_beach_kundapura.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/kodi-beach-kundapura/kodi-2.jpg',
        alt: 'Arabian Sea view at Kodi Beach, Kundapura',
        credit: 'Raghavendra Nayak Muddur',
        license: 'CC BY 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kodi_beach.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://karnatakatourism.org',
      'https://commons.wikimedia.org/wiki/File:Kodi_beach_kundapura.jpg',
      'https://commons.wikimedia.org/wiki/File:Kodi_beach.jpg'
    ],
    lastVerified: '2026-12-29'
  },
  {
    id: 'trasi-beach',
    name: 'Trasi Beach',
    kannadaName: 'ತ್ರಾಸಿ ಬೀಚ್',
    category: 'beach',
    tagline: 'Uncrowded NH-66 coastline stretching just south of Maravanthe',
    description:
      'A peaceful sandy shoreline in Kundapura taluk situated right beside NH-66 south of Maravanthe, offering wide horizons and quiet sunsets along the Karavali coast.',
    district: 'Udupi',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 13.6903,
    lng: 74.6519,
    bestTime: 'October – March',
    distanceFromCentre: 'Check locally',
    howToReach: {
      bus: 'Check locally',
      rail: 'Check locally',
      airport: 'Check locally'
    },
    entryAndTimings: null,
    timings: 'Check locally',
    entryFee: 'Check locally',
    safetyNotes: 'Strong swells during monsoon (June–September); avoid swimming in rough surf.',
    nearbyPlaces: ['maravanthe-beach', 'kodi-beach-kundapura', 'anegudde-temple'],
    isHiddenGem: false,
    image: '/images/places/trasi-beach/trasi-1.jpg',
    imageCredit: 'Raksha.1234',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/trasi-beach/trasi-1.jpg',
        alt: 'Trasi Beach shoreline in Kundapura, Udupi district',
        credit: 'Raksha.1234',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Trasi_beach_1.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://en.wikipedia.org/wiki/Trasi',
      'https://commons.wikimedia.org/wiki/File:Trasi_beach_1.jpg'
    ],
    lastVerified: '2026-12-29'
  },
  {
    id: 'mattu-beach',
    name: 'Mattu Beach',
    kannadaName: 'ಮಟ್ಟು ಬೀಚ್',
    category: 'beach',
    tagline: 'Calm coastal village strip between Kaup and Padukere',
    description:
      'Located along the quiet coastal village of Mattu in Udupi district, famed for its peaceful shoreline, fishing boats, and local agricultural heritage.',
    district: 'Udupi',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 13.2592,
    lng: 74.7378,
    bestTime: 'October – March',
    distanceFromCentre: 'Check locally',
    howToReach: {
      bus: 'Check locally',
      rail: 'Check locally',
      airport: 'Check locally'
    },
    entryAndTimings: null,
    timings: 'Check locally',
    entryFee: 'Check locally',
    safetyNotes: 'Unguarded shoreline; avoid swimming during rough monsoon swells.',
    nearbyPlaces: ['kaup-beach-lighthouse', 'padukere-beach'],
    isHiddenGem: false,
    image: '/images/places/mattu-beach/mattu-1.jpg',
    imageCredit: 'Ashwin Bhat Kemthuru',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/mattu-beach/mattu-1.jpg',
        alt: 'Mattu Beach shoreline in Udupi, Karnataka',
        credit: 'Ashwin Bhat Kemthuru',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mattu_Beach,_Udupi,_Karnataka,_India,_(2017).jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/mattu-beach/mattu-2.jpg',
        alt: 'Quiet evening view at Mattu Beach, Udupi',
        credit: 'Rakshitha b kulal',
        license: 'CC0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mattu_beach_1.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://en.wikipedia.org/wiki/Mattu,_Udupi',
      'https://commons.wikimedia.org/wiki/File:Mattu_Beach,_Udupi,_Karnataka,_India,_(2017).jpg',
      'https://commons.wikimedia.org/wiki/File:Mattu_beach_1.jpg'
    ],
    lastVerified: '2026-12-29'
  },
  {
    id: 'hasta-shilpa-heritage-village',
    name: 'Hasta Shilpa Heritage Village Museum',
    kannadaName: 'ಹಸ್ತಶಿಲ್ಪ ಹೆರಿಟೇಜ್ ವಿಲೇಜ್',
    category: 'heritage',
    tagline: 'Open-air architectural museum showcasing restored historic South Indian homes',
    description:
      'Located in Manipal, Hasta Shilpa preserves and exhibits carefully reconstructed heritage structures, palaces, shrines, and craft traditions from across Karnataka and southern India.',
    district: 'Udupi',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 13.3431,
    lng: 74.7894,
    bestTime: 'Year-round (closed Mondays)',
    distanceFromCentre: 'Check locally (Manipal)',
    howToReach: {
      bus: 'Check locally',
      rail: 'Check locally',
      airport: 'Check locally'
    },
    entryAndTimings:
      'Tue–Sun 10:00 AM – 5:00 PM (last entry 3:45 PM; closed Mondays). Adults ₹300, Students ₹150 (ID required), Children 6–12 ₹50, Under 5 free; handheld camera extra (~₹250). Last checked 2026-12-29.',
    timings: 'Tue–Sun 10:00 AM – 5:00 PM (ticket counter/last entry 3:45 PM; closed Mondays)',
    entryFee:
      'Adults ₹300 · Students ₹150 (valid ID up to UG) · Children 6–12 yrs ₹50 · Under 5 free · Camera extra (~₹250)',
    safetyNotes: 'Guided/night tours have separate schedules & fees; confirm holidays on official website.',
    nearbyPlaces: ['manipal-end-point', 'sri-krishna-matha'],
    isHiddenGem: false,
    image: '/images/places/hasta-shilpa-heritage-village/hasta-1.jpg',
    imageCredit: 'Kavya.S.M',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/hasta-shilpa-heritage-village/hasta-1.jpg',
        alt: 'Restored heritage building at Hasta Shilpa Heritage Village, Manipal',
        credit: 'Kavya.S.M',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Hasta_Shilpa_Heritage_Village,Manipal.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/hasta-shilpa-heritage-village/hasta-2.jpg',
        alt: 'Heritage architecture courtyard at Hasta Shilpa, Manipal',
        credit: 'Chaitra. B. H.',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Hastashilpa_in_Manipal.jpg',
        lastVerified: '2026-12-31',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/hasta-shilpa-heritage-village/hasta-3.jpg',
        alt: 'Reconstructed heritage house at Hasta Shilpa Heritage Village Museum, Manipal',
        credit: 'Vijayganesh.s1996',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Reconstructed_heritage_house,_Hasta_Shilpa_Heritage_Village_Museum,_Manipal.jpg',
        lastVerified: '2026-12-31',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/hasta-shilpa-heritage-village/hasta-4.jpg',
        alt: 'Traditional interior and exhibits at Hasta Shilpa, Manipal',
        credit: 'Pavanaja',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Hasthashilpa_Manipal_50.jpg',
        lastVerified: '2026-12-31',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://www.heritagevillagemanipal.org/',
      'https://en.wikipedia.org/wiki/Hasta_Shilpa_Heritage_Village',
      'https://commons.wikimedia.org/wiki/File:Hasta_Shilpa_Heritage_Village,Manipal.jpg'
    ],
    lastVerified: '2026-12-29'
  },

  // --- BATCH 2: DAKSHINA KANNADA (6) & UTTARA KANNADA (4) ---
  {
    id: 'dharmasthala-temple',
    name: 'Dharmasthala Sri Manjunatha Temple',
    kannadaName: 'ಶ್ರೀ ಕ್ಷೇತ್ರ ಧರ್ಮಸ್ಥಳ',
    category: 'temple',
    tagline: 'Major pilgrimage centre on the Netravathi River famed for daily Annadana',
    description:
      'Located in Belthangady taluk in the Western Ghats foothills of Dakshina Kannada, Sri Kshetra Dharmasthala is a prominent spiritual centre dedicated to Lord Manjunatha and known for its tradition of free meals (Annadana) and hospitality.',
    district: 'Dakshina Kannada',
    region: 'Western Ghats',
    state: 'Karnataka',
    lat: 12.96,
    lng: 75.3783,
    bestTime: 'Year-round (festivals in Nov–Mar)',
    distanceFromCentre: 'Check locally',
    howToReach: {
      bus: 'Check locally',
      rail: 'Check locally',
      airport: 'Check locally'
    },
    entryAndTimings: 'Check locally',
    timings: 'Check locally',
    entryFee: 'Check locally',
    safetyNotes: 'Heavy pilgrimage crowds on weekends, Laksha Deepa, and Shivaratri; traditional dress norms apply.',
    nearbyPlaces: ['jamalabad-fort', 'sowthadka-temple', 'kukke-subramanya-temple'],
    isHiddenGem: false,
    image: '/images/places/dharmasthala-temple/dharmasthala-1.jpg',
    imageCredit: 'Venkatakrishna.K',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/dharmasthala-temple/dharmasthala-1.jpg',
        alt: 'Dharmasthala Sri Manjunatha Temple in Dakshina Kannada',
        credit: 'Venkatakrishna.K',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Dharmasthala_temple,_karnataka.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/dharmasthala-temple/dharmasthala-2.jpg',
        alt: 'View of Dharmasthala temple complex, Karnataka',
        credit: 'Naveenbm',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Dharmasthala_1.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://dk.nic.in',
      'https://en.wikipedia.org/wiki/Dharmasthala_Temple',
      'https://commons.wikimedia.org/wiki/File:Dharmasthala_temple,_karnataka.jpg',
      'https://commons.wikimedia.org/wiki/File:Dharmasthala_1.jpg'
    ],
    lastVerified: '2026-12-29'
  },
  {
    id: 'kukke-subramanya-temple',
    name: 'Kukke Subramanya Temple',
    kannadaName: 'ಕುಕ್ಕೆ ಸುಬ್ರಹ್ಮಣ್ಯ ದೇವಾಲಯ',
    category: 'temple',
    tagline: 'Foothill temple town dedicated to Lord Subramanya beneath Kumara Parvata',
    description:
      'Set amidst the Western Ghats forests of Dakshina Kannada near the Kumaradhara River, Kukke Subramanya is one of Karnataka’s most visited pilgrimage shrines.',
    district: 'Dakshina Kannada',
    region: 'Western Ghats',
    state: 'Karnataka',
    lat: 12.66,
    lng: 75.61,
    bestTime: 'October – March',
    distanceFromCentre: 'Check locally',
    howToReach: {
      bus: 'Check locally',
      rail: 'Check locally',
      airport: 'Check locally'
    },
    entryAndTimings: 'Check locally',
    timings: 'Check locally',
    entryFee: 'Check locally',
    safetyNotes: 'Heavy crowds during Subramanya Shashti and weekends; follow temple dress & seva guidelines.',
    nearbyPlaces: ['dharmasthala-temple', 'sowthadka-temple'],
    isHiddenGem: false,
    image: '/images/places/kukke-subramanya-temple/kukke-1.jpg',
    imageCredit: 'Lnvsagar',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/kukke-subramanya-temple/kukke-1.jpg',
        alt: 'Kukke Subramanya Temple exterior in Dakshina Kannada',
        credit: 'Lnvsagar',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kukke_subramanya_temple.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/kukke-subramanya-temple/kukke-2.jpg',
        alt: 'Kukke Shree Subrahmanya Temple architecture',
        credit: 'Vinayaraj',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kukke_Shree_Subrahmanya_Temple_(4).jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://dk.nic.in',
      'https://en.wikipedia.org/wiki/Kukke_Subramanya_Temple',
      'https://commons.wikimedia.org/wiki/File:Kukke_subramanya_temple.jpg',
      'https://commons.wikimedia.org/wiki/File:Kukke_Shree_Subrahmanya_Temple_(4).jpg'
    ],
    lastVerified: '2026-12-29'
  },
  {
    id: 'kadri-manjunatha-temple',
    name: 'Kadri Manjunatha Temple',
    kannadaName: 'ಕದ್ರಿ ಮಂಜುನಾಥ ದೇವಸ್ಥಾನ',
    category: 'temple',
    tagline: 'Ancient hillside Shiva shrine in Mangaluru featuring historic bronze statues',
    description:
      'Located at the foot of Kadri Hills in Mangaluru, this temple traces its origins to the 10th–11th centuries and is noted for natural spring ponds, ancient bronze sculptures, and annual festivals.',
    district: 'Dakshina Kannada',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 12.8858,
    lng: 74.8556,
    bestTime: 'Year-round',
    distanceFromCentre: 'Check locally (central Mangaluru)',
    howToReach: {
      bus: 'Check locally',
      rail: 'Check locally',
      airport: 'Check locally'
    },
    entryAndTimings: 'Check locally',
    timings: 'Check locally',
    entryFee: 'Check locally',
    safetyNotes: 'Crowded during Shivaratri and temple festivals; observe local customs.',
    nearbyPlaces: ['st-aloysius-chapel', 'mangaladevi-temple', 'pilikula-nisargadhama'],
    isHiddenGem: false,
    image: '/images/places/kadri-manjunatha-temple/kadri-1.jpg',
    imageCredit: 'Ssriram mt',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/kadri-manjunatha-temple/kadri-1.jpg',
        alt: 'Kadri Manjunatha Temple in Mangaluru',
        credit: 'Ssriram mt',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kadri_Manjunatha_temple_Mangalore.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/kadri-manjunatha-temple/kadri-2.jpg',
        alt: 'Kadri Temple courtyard and shrine in Mangaluru',
        credit: 'Vaikoovery',
        license: 'CC BY 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kadri_temple.JPG',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://dk.nic.in',
      'https://en.wikipedia.org/wiki/Kadri_Manjunath_Temple',
      'https://commons.wikimedia.org/wiki/File:Kadri_Manjunatha_temple_Mangalore.jpg',
      'https://commons.wikimedia.org/wiki/File:Kadri_temple.JPG'
    ],
    lastVerified: '2026-12-29'
  },
  {
    id: 'saavira-kambada-basadi',
    name: 'Saavira Kambada Basadi (Moodbidri)',
    kannadaName: 'ಸಾವಿರ ಕಂಬದ ಬಸದಿ',
    category: 'heritage',
    tagline: '15th-century Thousand Pillar Jain temple famed for unique carved stone columns',
    description:
      'Known historically as Tribhuvana Tilaka Cūḍāmaṇi in Moodbidri, this remarkable Vijayanagara-era Jain basadi features intricately carved stone pillars where no two columns share the exact same motif.',
    district: 'Dakshina Kannada',
    region: 'Western Ghats',
    state: 'Karnataka',
    lat: 13.0742,
    lng: 74.9975,
    bestTime: 'October – March',
    distanceFromCentre: 'Check locally',
    howToReach: {
      bus: 'Check locally',
      rail: 'Check locally',
      airport: 'Check locally'
    },
    entryAndTimings: 'Check locally',
    timings: 'Check locally',
    entryFee: 'Check locally',
    safetyNotes: 'Active place of worship; follow modest dress norms and keep voices low.',
    nearbyPlaces: ['karkala-gomateshwara', 'chaturmukha-basadi-karkala', 'pilikula-nisargadhama'],
    isHiddenGem: false,
    image: '/images/places/saavira-kambada-basadi/moodbidri-1.jpg',
    imageCredit: 'Vinayaraj',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/saavira-kambada-basadi/moodbidri-1.jpg',
        alt: 'Saavira Kambada Basadi (Thousand Pillar Temple) in Moodbidri',
        credit: 'Vinayaraj',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Saavira_Kambada_Basadi,_1000_pillar_temple_Moodabidri,_Mudbidri_2025_(151).jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/saavira-kambada-basadi/moodbidri-2.jpg',
        alt: 'Decorated carved pillars inside Saavira Kambada Basadi, Moodbidri',
        credit: 'Arya Joshi',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Saavira_Kambada_Basadi_decorated_pillars.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://dk.nic.in',
      'https://en.wikipedia.org/wiki/Saavira_Kambada_Basadi',
      'https://commons.wikimedia.org/wiki/File:Saavira_Kambada_Basadi,_1000_pillar_temple_Moodabidri,_Mudbidri_2025_(151).jpg',
      'https://commons.wikimedia.org/wiki/File:Saavira_Kambada_Basadi_decorated_pillars.jpg'
    ],
    lastVerified: '2026-12-29'
  },
  {
    id: 'pilikula-nisargadhama',
    name: 'Pilikula Nisargadhama',
    kannadaName: 'ಪಿಲಿಕುಳ ನಿಸರ್ಗಧಾಮ',
    category: 'nature',
    tagline: 'Integrated eco-education park housing a biological park, science centre & lake',
    description:
      'Located near Vamanjoor on the outskirts of Mangaluru, Pilikula brings together a biological park, botanical garden, heritage village, science centre, and boating lake in a forested campus.',
    district: 'Dakshina Kannada',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 12.9297,
    lng: 74.8961,
    bestTime: 'October – March',
    distanceFromCentre: 'Check locally',
    howToReach: {
      bus: 'Check locally',
      rail: 'Check locally',
      airport: 'Check locally'
    },
    entryAndTimings: 'Check locally',
    timings: 'Check locally',
    entryFee: 'Check locally (separate tickets for individual attractions)',
    safetyNotes: 'Large outdoor campus — carry water and verify weekly closure days and attraction timings locally.',
    nearbyPlaces: ['kadri-manjunatha-temple', 'st-aloysius-chapel', 'panambur-beach'],
    isHiddenGem: false,
    image: '/images/places/pilikula-nisargadhama/pilikula-1.jpg',
    imageCredit: 'Firozrahiman',
    imageLicense: 'Public Domain',
    images: [
      {
        src: '/images/places/pilikula-nisargadhama/pilikula-1.jpg',
        alt: 'Pilikula Nisargadhama campus view in Mangaluru',
        credit: 'Firozrahiman',
        license: 'Public Domain',
        licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pilikula_Nisargadhama.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/pilikula-nisargadhama/pilikula-2.jpg',
        alt: 'Entrance path to Pilikula Biological Park in Mangaluru',
        credit: 'Aviator423',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Near_the_entrance_of_the_Pilikula_Biological_Park_in_Mangalore.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://dk.nic.in',
      'https://www.wikidata.org/wiki/Q7193973',
      'https://commons.wikimedia.org/wiki/File:Pilikula_Nisargadhama.jpg',
      'https://commons.wikimedia.org/wiki/File:Near_the_entrance_of_the_Pilikula_Biological_Park_in_Mangalore.jpg'
    ],
    lastVerified: '2026-12-29'
  },
  {
    id: 'st-aloysius-chapel',
    name: 'St. Aloysius Chapel, Mangaluru',
    kannadaName: 'ಸಂತ ಅಲೋಶಿಯಸ್ ಚಾಪೆಲ್',
    category: 'heritage',
    tagline: '19th-century chapel renowned for hand-painted interior frescoes and murals',
    description:
      'Built in 1880 on Lighthouse Hill in Mangaluru, St. Aloysius Chapel is celebrated for its ceiling and wall paintings created by Italian Jesuit artist Antonio Moscheni.',
    district: 'Dakshina Kannada',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 12.8731,
    lng: 74.8425,
    bestTime: 'Year-round',
    distanceFromCentre: 'Check locally (Lighthouse Hill, Mangaluru)',
    howToReach: {
      bus: 'Check locally',
      rail: 'Check locally',
      airport: 'Check locally'
    },
    entryAndTimings: 'Check locally',
    timings: 'Check locally',
    entryFee: 'Check locally',
    safetyNotes: 'Active chapel inside a college campus; respect visiting hours and flash photography rules.',
    nearbyPlaces: ['kadri-manjunatha-temple', 'mangaladevi-temple', 'sultan-battery'],
    isHiddenGem: false,
    image: '/images/places/st-aloysius-chapel/aloysius-1.jpg',
    imageCredit: 'Vinay bhat',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/st-aloysius-chapel/aloysius-1.jpg',
        alt: 'Interior view of St. Aloysius Chapel in Mangaluru',
        credit: 'Vinay bhat',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:St.Aloysius_Chapel,Mangalore.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/st-aloysius-chapel/aloysius-2.jpg',
        alt: 'Exterior view of St. Aloysius Chapel, Mangaluru',
        credit: 'Haydn Blackey',
        license: 'CC BY-SA 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:St._Aloysius_Church_Mangalore.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://dk.nic.in',
      'https://en.wikipedia.org/wiki/St._Aloysius_Chapel',
      'https://commons.wikimedia.org/wiki/File:St.Aloysius_Chapel,Mangalore.jpg',
      'https://commons.wikimedia.org/wiki/File:St._Aloysius_Church_Mangalore.jpg'
    ],
    lastVerified: '2026-12-29'
  },
  {
    id: 'dandeli-kali-river',
    name: 'Dandeli (Kali River)',
    kannadaName: 'ದಾಂಡೇಲಿ',
    category: 'nature',
    tagline: 'Western Ghats forest town on the Kali River bordering Kali Tiger Reserve',
    description:
      'Located in the forested uplands of Uttara Kannada beside the Kali River, Dandeli serves as a gateway to Western Ghats woodlands, birdlife, and regulated riverfront activities.',
    district: 'Uttara Kannada',
    region: 'Western Ghats',
    state: 'Karnataka',
    lat: 15.2669,
    lng: 74.6169,
    bestTime: 'October – February',
    distanceFromCentre: 'Check locally',
    howToReach: {
      bus: 'Check locally',
      rail: 'Check locally',
      airport: 'Check locally'
    },
    entryAndTimings: 'Check locally',
    timings: 'Check locally',
    entryFee: 'Check locally',
    safetyNotes:
      'Activity availability, dam-release water levels, and forest permits vary by season — check locally with licensed operators and forest authorities before visiting.',
    nearbyPlaces: ['syntheri-rocks', 'sathodi-falls'],
    isHiddenGem: false,
    image: '/images/places/dandeli-kali-river/dandeli-1.jpg',
    imageCredit: 'PiolAtif',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/dandeli-kali-river/dandeli-1.jpg',
        alt: 'Kali River flowing through forest near Dandeli, Uttara Kannada',
        credit: 'PiolAtif',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kali_river_dandeli,_india.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/dandeli-kali-river/dandeli-2.jpg',
        alt: 'White-water rafting on the Kali River near Dandeli (Ganeshgudi to Maulangi)',
        credit: 'sarangib',
        license: 'CC0 1.0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Dandeli_river_rafting.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://uttarakannada.nic.in',
      'https://en.wikipedia.org/wiki/Dandeli',
      'https://commons.wikimedia.org/wiki/File:Kali_river_dandeli,_india.jpg',
      'https://commons.wikimedia.org/wiki/File:Dandeli_river_rafting.jpg'
    ],
    lastVerified: '2026-12-29'
  },
  {
    id: 'sirsi-marikamba-temple',
    name: 'Sirsi Marikamba Temple',
    kannadaName: 'ಶಿರಸಿ ಶ್ರೀ ಮಾರಿಕಾಂಬಾ ದೇವಸ್ಥಾನ',
    category: 'temple',
    tagline: '17th-century hilltop Goddess shrine famed for its biennial Marikamba Jatre',
    description:
      'Located in the Western Ghats town of Sirsi in Uttara Kannada, the Marikamba Temple is known for its traditional wooden architecture, vibrant murals, and the biennial Jatre (typically Feb–Mar; 2026 edition held Feb 24 – Mar 4, 2026; check dates locally).',
    district: 'Uttara Kannada',
    region: 'Western Ghats',
    state: 'Karnataka',
    lat: 14.6119,
    lng: 74.8394,
    bestTime: 'Year-round (biennial Jatre typically Feb–Mar; check dates locally)',
    distanceFromCentre: 'Check locally',
    howToReach: {
      bus: 'Check locally',
      rail: 'Check locally',
      airport: 'Check locally'
    },
    entryAndTimings: 'Check locally',
    timings: 'Check locally',
    entryFee: 'Check locally',
    safetyNotes: 'Very large crowds during the biennial Marikamba Jatre (next expected around March 2028; check dates locally).',
    nearbyPlaces: ['sahasralinga-sirsi', 'unchalli-falls'],
    isHiddenGem: false,
    image: '/images/places/sirsi-marikamba-temple/sirsi-1.jpg',
    imageCredit: 'Rajen.bhat',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/sirsi-marikamba-temple/sirsi-1.jpg',
        alt: 'Sirsi Sri Marikamba Temple in Uttara Kannada',
        credit: 'Rajen.bhat',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Marikamba_TempleinSirsi.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/sirsi-marikamba-temple/sirsi-2.jpg',
        alt: 'Sri Marikamba Temple facade in Sirsi, Karnataka',
        credit: 'Amey777',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sri_Marikamba_Temple_SIRSI.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://uttarakannada.nic.in',
      'https://en.wikipedia.org/wiki/Marikamba_Temple,_Sirsi',
      'https://commons.wikimedia.org/wiki/File:Marikamba_TempleinSirsi.jpg',
      'https://commons.wikimedia.org/wiki/File:Sri_Marikamba_Temple_SIRSI.jpg'
    ],
    lastVerified: '2026-12-29'
  },
  {
    id: 'sahasralinga-sirsi',
    name: 'Sahasralinga, Sirsi',
    kannadaName: 'ಸಹಸ್ರ ಲಿಂಗ',
    category: 'heritage',
    tagline: 'Hundreds of historic stone Shiva Lingas carved into the Shalmala riverbed',
    description:
      'Set in the forested Shalmala River valley near Sirsi in Uttara Kannada, Sahasralinga features rock-cut Shiva Lingas and Nandi carvings visible along the river boulders when water levels recede after the monsoon.',
    district: 'Uttara Kannada',
    region: 'Western Ghats',
    state: 'Karnataka',
    lat: 14.7197,
    lng: 74.8069,
    bestTime: 'October – February (carvings visible at low water)',
    distanceFromCentre: 'Check locally',
    howToReach: {
      bus: 'Check locally',
      rail: 'Check locally',
      airport: 'Check locally'
    },
    entryAndTimings: 'Check locally',
    timings: 'Check locally',
    entryFee: 'Check locally',
    safetyNotes: 'Riverbed carvings are submerged during heavy monsoon; boulders are slippery and currents can be strong.',
    nearbyPlaces: ['sirsi-marikamba-temple', 'unchalli-falls'],
    isHiddenGem: false,
    image: '/images/places/sahasralinga-sirsi/sahasralinga-1.jpg',
    imageCredit: 'Unique.creator',
    imageLicense: 'CC BY-SA 3.0',
    images: [
      {
        src: '/images/places/sahasralinga-sirsi/sahasralinga-1.jpg',
        alt: 'Carved Shiva Lingas on boulders in the Shalmala River at Sahasralinga',
        credit: 'Unique.creator',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Countless_-_Linga.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/sahasralinga-sirsi/sahasralinga-2.jpg',
        alt: 'Rock-cut Lingas along the riverbed at Sahasralinga, Sirsi',
        credit: 'Rupeshsarkar',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sahasralinga_-_Rupesh_Sarkar_-_1.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://uttarakannada.nic.in',
      'https://en.wikipedia.org/wiki/Sahasralinga',
      'https://commons.wikimedia.org/wiki/File:Countless_-_Linga.jpg',
      'https://commons.wikimedia.org/wiki/File:Sahasralinga_-_Rupesh_Sarkar_-_1.jpg'
    ],
    lastVerified: '2026-12-29'
  },
  {
    id: 'unchalli-falls',
    name: 'Unchalli Falls (Lushington Falls)',
    kannadaName: 'ಉಂಚಳ್ಳಿ ಜಲಪಾತ',
    category: 'nature',
    tagline: 'Dramatic 116-metre plunge waterfall of the Aghanashini River in dense forest',
    description:
      'Located in the Western Ghats near Siddapur and Sirsi in Uttara Kannada, Unchalli Falls drops 116 metres (381 feet) into a misty forested gorge on the Aghanashini River.',
    district: 'Uttara Kannada',
    region: 'Western Ghats',
    state: 'Karnataka',
    lat: 14.4094,
    lng: 74.7475,
    bestTime: 'September – January',
    distanceFromCentre: 'Check locally',
    howToReach: {
      bus: 'Check locally',
      rail: 'Check locally',
      airport: 'Check locally'
    },
    entryAndTimings: 'Check locally',
    timings: 'Check locally',
    entryFee: 'Check locally',
    safetyNotes:
      'Steep, slippery forest steps and a sheer 116 m gorge drop; stay at designated viewpoints and check locally for monsoon restrictions.',
    nearbyPlaces: ['sirsi-marikamba-temple', 'sahasralinga-sirsi', 'mirjan-fort'],
    isHiddenGem: false,
    image: '/images/places/unchalli-falls/unchalli-1.jpg',
    imageCredit: 'Balaji Narayanan',
    imageLicense: 'CC BY-SA 2.0',
    images: [
      {
        src: '/images/places/unchalli-falls/unchalli-1.jpg',
        alt: 'Unchalli Falls (Lushington Falls) dropping into the Western Ghats gorge',
        credit: 'Balaji Narayanan',
        license: 'CC BY-SA 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Unchallifalls.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/unchalli-falls/unchalli-2.jpg',
        alt: 'Misty view of Unchalli Falls in Uttara Kannada',
        credit: 'Sachin Bv',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Unchalli.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://uttarakannada.nic.in',
      'https://karnatakatourism.org',
      'https://en.wikipedia.org/wiki/Unchalli_Falls',
      'https://commons.wikimedia.org/wiki/File:Unchallifalls.jpg',
      'https://commons.wikimedia.org/wiki/File:Unchalli.jpg'
    ],
    lastVerified: '2026-12-29'
  },

  // --- BATCH 3: FINAL UTTARA KANNADA PLACES (5) ---
  {
    id: 'magod-falls',
    name: 'Magod Falls',
    kannadaName: 'ಮಾಗೋಡು ಜಲಪಾತ',
    category: 'nature',
    tagline: 'Two-tiered Bedti River waterfall plunging into a forested Western Ghats valley',
    description:
      'Located about 17 km from Yellapur in Uttara Kannada, Magod Falls drops in two tiers into a deep wooded ravine along the Bedti River.',
    district: 'Uttara Kannada',
    region: 'Western Ghats',
    state: 'Karnataka',
    lat: 14.8614,
    lng: 74.7032,
    bestTime: 'September – January',
    distanceFromCentre: 'Check locally (~17 km from Yellapur)',
    howToReach: {
      bus: 'Check locally',
      rail: 'Check locally',
      airport: 'Check locally'
    },
    entryAndTimings: 'Check locally',
    timings: 'Check locally',
    entryFee: 'Check locally',
    safetyNotes: 'Steep gorge viewpoints and slippery steps during heavy rain; check locally for monsoon restrictions.',
    nearbyPlaces: ['sathodi-falls', 'dandeli-kali-river'],
    isHiddenGem: false,
    image: '/images/places/magod-falls/magod-1.jpg',
    imageCredit: 'Tiruka.yatrika',
    imageLicense: 'CC BY-SA 3.0',
    images: [
      {
        src: '/images/places/magod-falls/magod-1.jpg',
        alt: 'Magod Falls two-tiered cascade in Uttara Kannada',
        credit: 'Tiruka.yatrika',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Magod_Falls.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/magod-falls/magod-2.jpg',
        alt: 'Magod Falls surrounded by Western Ghats forest',
        credit: 'Prad.gk',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Magod_Falls_Karnataka.JPG',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/magod-falls/magod-3.jpg',
        alt: 'Bedti River cascade at Magod Falls near Yellapur',
        credit: 'Mr Sangamesh pallakki',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kuli_magod_falls.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://uttarakannada.nic.in',
      'https://en.wikipedia.org/wiki/Magod_Falls',
      'https://commons.wikimedia.org/wiki/File:Magod_Falls.jpg',
      'https://commons.wikimedia.org/wiki/File:Magod_Falls_Karnataka.JPG',
      'https://commons.wikimedia.org/wiki/File:Kuli_magod_falls.jpg'
    ],
    lastVerified: '2026-12-29'
  },
  {
    id: 'devbagh-beach',
    name: 'Devbagh Beach',
    kannadaName: 'ದೇವಭಾಗ ಕಡಲತೀರ',
    category: 'beach',
    tagline: 'Quiet casuarina-lined shoreline near the Kali River estuary north of Karwar',
    description:
      'Situated at the northern tip of Uttara Kannada near Karwar, Devbagh offers calm estuary views, sunset walks, and sandy stretches opposite the Arabian Sea islands.',
    district: 'Uttara Kannada',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 14.8561,
    lng: 74.1123,
    bestTime: 'October – March',
    distanceFromCentre: 'Check locally',
    howToReach: {
      bus: 'Check locally',
      rail: 'Check locally',
      airport: 'Check locally'
    },
    entryAndTimings: 'Check locally',
    timings: 'Check locally',
    entryFee: 'Check locally',
    safetyNotes: 'Estuary currents and monsoon swells can be strong; check locally before swimming or boating.',
    nearbyPlaces: ['karwar-coast'],
    isHiddenGem: false,
    image: '/images/places/devbagh-beach/devbagh-1.jpg',
    imageCredit: 'Agnel3',
    imageLicense: 'CC BY-SA 3.0',
    images: [
      {
        src: '/images/places/devbagh-beach/devbagh-1.jpg',
        alt: 'Devbagh Beach shoreline near Karwar, Uttara Kannada',
        credit: 'Agnel3',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Devbagh.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://karnatakatourism.org',
      'https://www.openstreetmap.org/node/2587877141',
      'https://commons.wikimedia.org/wiki/File:Devbagh.jpg'
    ],
    lastVerified: '2026-12-29'
  },
  {
    id: 'netrani-island',
    name: 'Netrani Island',
    kannadaName: 'ನೇತ್ರಾಣಿ ದ್ವೀಪ',
    category: 'nature',
    tagline: 'Small offshore Arabian Sea island off Murdeshwar and Bhatkal',
    description:
      'Also known locally as Pigeon Island (Parivala Dweepa), Netrani is a rocky coral-fringed island lying off the coast of Uttara Kannada. Permission and weather restrictions apply — check locally.',
    district: 'Uttara Kannada',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 14.0164,
    lng: 74.3258,
    bestTime: 'Check locally (seasonal & weather dependent)',
    distanceFromCentre: 'Check locally (offshore)',
    howToReach: {
      bus: 'Check locally',
      rail: 'Check locally',
      airport: 'Check locally'
    },
    entryAndTimings: 'Permission and weather restrictions apply — check locally',
    timings: 'Check locally',
    entryFee: 'Check locally',
    safetyNotes:
      'Permission and weather restrictions apply — check locally with coastal/district authorities before planning any offshore trip.',
    nearbyPlaces: ['murdeshwar'],
    isHiddenGem: false,
    image: '/images/places/netrani-island/netrani-1.jpg',
    imageCredit: 'Subhas nayak',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/netrani-island/netrani-1.jpg',
        alt: 'Netrani Island in the Arabian Sea off Uttara Kannada',
        credit: 'Subhas nayak',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:NETRANI_ISLAND(Arabian_sea).jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/netrani-island/netrani-2.jpg',
        alt: 'Rocky coastline of Netrani Island, Karnataka',
        credit: 'Chetansv',
        license: 'Public Domain',
        licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Netrani_Island,_India.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://en.wikipedia.org/wiki/Netrani_Island',
      'https://commons.wikimedia.org/wiki/File:NETRANI_ISLAND(Arabian_sea).jpg',
      'https://commons.wikimedia.org/wiki/File:Netrani_Island,_India.jpg'
    ],
    lastVerified: '2026-12-29'
  },
  {
    id: 'banavasi-madhukeshwara',
    name: 'Banavasi (Madhukeshwara Temple)',
    kannadaName: 'ಮಧುಕೇಶ್ವರ ದೇವಾಲಯ, ಬನವಾಸಿ',
    category: 'heritage',
    tagline: 'Ancient Kadamba dynasty capital anchored by the 9th-century Madhukeshwara shrine',
    description:
      'Located beside the Varada River in the Western Ghats belt of Uttara Kannada, Banavasi is celebrated as one of Karnataka’s oldest towns and home to the carved stone Madhukeshwara Temple.',
    district: 'Uttara Kannada',
    region: 'Western Ghats',
    state: 'Karnataka',
    lat: 14.5353,
    lng: 75.0172,
    bestTime: 'October – March',
    distanceFromCentre: 'Check locally',
    howToReach: {
      bus: 'Check locally',
      rail: 'Check locally',
      airport: 'Check locally'
    },
    entryAndTimings: 'Check locally',
    timings: 'Check locally',
    entryFee: 'Check locally',
    safetyNotes: 'Active heritage temple; observe local customs and check festival dates (Kadambotsava) locally.',
    nearbyPlaces: ['sirsi-marikamba-temple', 'sahasralinga-sirsi'],
    isHiddenGem: false,
    image: '/images/places/banavasi-madhukeshwara/banavasi-1.jpg',
    imageCredit: 'JR.ramya (Ramya R Joshi)',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/banavasi-madhukeshwara/banavasi-1.jpg',
        alt: 'Madhukeshwara Temple in Banavasi, Uttara Kannada',
        credit: 'JR.ramya (Ramya R Joshi)',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Madhukeshwara_Temple,_Banavasi.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/banavasi-madhukeshwara/banavasi-2.jpg',
        alt: 'Historic stone architecture of Banavasi Madhukeshwara Temple',
        credit: 'Shashidhara halady',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Banavasi_Madhukeshwara_temple.JPG',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://uttarakannada.nic.in',
      'https://en.wikipedia.org/wiki/Banavasi',
      'https://commons.wikimedia.org/wiki/File:Madhukeshwara_Temple,_Banavasi.jpg',
      'https://commons.wikimedia.org/wiki/File:Banavasi_Madhukeshwara_temple.JPG'
    ],
    lastVerified: '2026-12-29'
  },
  {
    id: 'idagunji-temple',
    name: 'Idagunji Vinayaka Temple',
    kannadaName: 'ಇಡಗುಂಜಿ ಮಹಾಗಣಪತಿ ದೇವಸ್ಥಾನ',
    category: 'temple',
    tagline: 'Revered coastal Ganesha pilgrimage shrine near Honnavar',
    description:
      'Located in Honnavar taluk of Uttara Kannada, Shri Idagunji Maha Ganapati Temple is an ancient coastal shrine attracting pilgrims year-round.',
    district: 'Uttara Kannada',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    lat: 14.2303,
    lng: 74.4944,
    bestTime: 'Year-round',
    distanceFromCentre: 'Check locally',
    howToReach: {
      bus: 'Check locally',
      rail: 'Check locally',
      airport: 'Check locally'
    },
    entryAndTimings: 'Check locally',
    timings: 'Check locally',
    entryFee: 'Check locally',
    safetyNotes: 'Can be busy on Chaturthi and festival days; observe temple dress norms.',
    nearbyPlaces: ['apsarakonda', 'murdeshwar'],
    isHiddenGem: false,
    image: '/images/places/idagunji-temple/idagunji-1.jpg',
    imageCredit: 'Deepak Patil',
    imageLicense: 'CC BY-SA 3.0',
    images: [
      {
        src: '/images/places/idagunji-temple/idagunji-1.jpg',
        alt: 'Entrance of Idagunji Maha Ganapati Temple in Uttara Kannada',
        credit: 'Deepak Patil',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Idagunji_Ganesh_Temple%27s_Entrance_-_panoramio.jpg',
        lastVerified: '2026-12-29',
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://idagunji.org',
      'https://en.wikipedia.org/wiki/Idagunji',
      'https://commons.wikimedia.org/wiki/File:Idagunji_Ganesh_Temple%27s_Entrance_-_panoramio.jpg'
    ],
    lastVerified: '2026-12-29'
  }
];
