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
  }
];
