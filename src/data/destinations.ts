import { Destination } from '@/types';
import { VERIFIED_COMMONS_IMAGES } from './images';

const VERIFIED_DATE = '2026-12-25';

export const DESTINATIONS: Destination[] = [
  // --- UDUPI COAST & DISTRICT ---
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

  // --- HIDDEN GEMS (6–8 VERIFIED LESSER-KNOWN PLACES) ---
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
    image: '/images/places/kodi-bengre-delta/kodi-bengre-1.jpg',
    imageCredit: 'exploreudupi.com (prototype reference)',
    imageLicense: 'User-provided reference (permission required for public launch)',
    images: [
      {
        src: '/images/places/kodi-bengre-delta/kodi-bengre-1.jpg',
        alt: 'Kodi Bengre (Delta Beach) estuary spit near Kemmannu',
        credit: 'exploreudupi.com',
        license: 'Permission required',
        sourceUrl: 'https://exploreudupi.com/wp-content/uploads/2026/09/delta-beach-hero-img.jpg',
        lastVerified: '2026-12-26',
        note: 'User-provided reference (watermarked); replace with original/CC photo before public release'
      }
    ],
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
    image: '/images/places/ottinene-kshitija/ottinene-1.jpg',
    imageCredit: 'NativePlanet (prototype reference)',
    imageLicense: 'User-provided reference (permission required for public launch)',
    images: [
      {
        src: '/images/places/ottinene-kshitija/ottinene-1.jpg',
        alt: 'Entrance arch to Kshitija Nesara Dhama, Ottinene',
        credit: 'NativePlanet',
        license: 'Permission required',
        sourceUrl: 'https://www.nativeplanet.com/photos/929x523x90/2017/10/_15089139050.jpg',
        lastVerified: '2026-12-26',
        note: 'User-provided reference; replace with original/CC photo before public release'
      }
    ],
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
    image: '/images/places/anejhari-butterfly-camp/anejhari-1.jpg',
    imageCredit: 'Jungle Lodges & Resorts (prototype reference)',
    imageLicense: 'User-provided reference (permission required for public launch)',
    images: [
      {
        src: '/images/places/anejhari-butterfly-camp/anejhari-1.jpg',
        alt: 'Anejhari Butterfly Camp in Mookambika Wildlife Sanctuary',
        credit: 'Jungle Lodges & Resorts',
        license: 'Permission required',
        sourceUrl: 'https://www.junglelodges.com/resort/anejhari-butterfly-camp/',
        lastVerified: '2026-12-26',
        note: 'User-provided reference; replace with original/permissioned photo before public release'
      }
    ],
    sources: ['https://karnatakatourism.org', 'https://www.junglelodges.com/resort/anejhari-butterfly-camp/'],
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
    image: '/images/places/belkal-theertha-falls/belkal-1.jpg',
    imageCredit: 'User-provided reference',
    imageLicense: 'Permission required for public launch',
    images: [
      {
        src: '/images/places/belkal-theertha-falls/belkal-1.jpg',
        alt: 'Belkal Theertha Falls inside Mookambika Wildlife Sanctuary',
        credit: 'User-provided reference',
        license: 'Permission required',
        sourceUrl: 'https://cdn.prod.website-files.com/673340c832068788b2cfa7e2/679088305716c7ca3b8d72cc_Belkal%20Theertha%201.avif',
        lastVerified: '2026-12-26',
        note: 'User-provided reference; replace with original/CC photo before public release'
      }
    ],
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
    image: '/images/places/someshwara-wildlife-hebri/someshwara-1.jpg',
    imageCredit: 'kannada.karnatakaexplore.com (prototype reference)',
    imageLicense: 'User-provided reference (permission required for public launch)',
    images: [
      {
        src: '/images/places/someshwara-wildlife-hebri/someshwara-1.jpg',
        alt: 'Welcome signboard at Someshwara Wildlife Sanctuary, Hebri',
        credit: 'kannada.karnatakaexplore.com',
        license: 'Permission required',
        sourceUrl: 'https://kannada.karnatakaexplore.com/wp-content/uploads/2026/02/Someshwara-Wildlife-Sanctuary-Hebri-info-board.webp',
        lastVerified: '2026-12-26',
        note: 'User-provided reference; replace with original/CC photo before public release'
      }
    ],
    sources: ['https://en.wikipedia.org/wiki/Someshwara_Wildlife_Sanctuary'],
    lastVerified: VERIFIED_DATE
  },

  // --- MANGALURU & KARWAR COAST ---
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

  // --- WESTERN GHATS ---
  {
    id: 'kodachadri-peak',
    name: 'Kodachadri Peak',
    category: 'nature',
    tagline: '1,343m Western Ghats peak overlooking Kollur and the Arabian Sea',
    description:
      'A natural heritage peak in Shivamogga district famed for Hidlumane trek routes, rainforest grasslands, and the Sarvajna Peetha associated with Adi Shankaracharya.',
    district: 'Shivamogga',
    region: 'Western Ghats',
    state: 'Karnataka',
    lat: 13.8569,
    lng: 74.8722,
    bestTime: 'September – February',
    howToReach: {
      rail: 'Byndoor / Kundapura / Shivamogga',
      airport: 'Mangaluru International Airport (~145 km)'
    },
    entryAndTimings: null,
    isHiddenGem: false,
    image: '/images/places/kodachadri-peak/kodachadri-1.jpg',
    imageCredit: 'Anand Arunkumar',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/kodachadri-peak/kodachadri-1.jpg',
        alt: 'Kodachadri peak ridge in Shivamogga, Karnataka',
        credit: 'Anand Arunkumar',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kodachadri,_Karnataka_IMAG0573.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://karnatakatourism.org',
      'https://commons.wikimedia.org/wiki/File:Kodachadri,_Karnataka_IMAG0573.jpg'
    ],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'agumbe-rainforest',
    name: 'Agumbe Sunset & Rainforest',
    category: 'nature',
    tagline: 'High-rainfall Western Ghats plateau known for King Cobra research and sunsets',
    description:
      'Located above Someshwara Ghat, Agumbe is celebrated for dense evergreen forests, sunset viewpoints over the coastal plains, and waterfalls like Barkana and Onake Abbi.',
    district: 'Shivamogga',
    region: 'Western Ghats',
    state: 'Karnataka',
    lat: 13.5086,
    lng: 75.0958,
    bestTime: 'October – February (and monsoon)',
    howToReach: {
      rail: 'Udupi Railway Station (~55 km)',
      airport: 'Mangaluru International Airport (~98 km)'
    },
    entryAndTimings: null,
    isHiddenGem: false,
    image: '/images/places/agumbe-rainforest/agumbe-1.jpg',
    imageCredit: 'Shashidhara halady',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/agumbe-rainforest/agumbe-1.jpg',
        alt: 'Agumbe View Point in the Western Ghats',
        credit: 'Shashidhara halady',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Agumbe_View_point.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/agumbe-rainforest/agumbe-2.jpg',
        alt: 'View from sunset point, Agumbe',
        credit: 'Dinesh Valke',
        license: 'CC BY-SA 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:View_from_sunset_point,_Agumbe_(16017939927).jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://karnatakatourism.org',
      'https://en.wikipedia.org/wiki/Agumbe',
      'https://commons.wikimedia.org/wiki/File:Agumbe_View_point.jpg',
      'https://commons.wikimedia.org/wiki/File:View_from_sunset_point,_Agumbe_(16017939927).jpg'
    ],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'kudremukh-national-park',
    name: 'Kudremukh National Park',
    category: 'nature',
    tagline: 'UNESCO Western Ghats biodiversity hotspot named for its horse-face peak',
    description:
      'Protected shola-grassland and evergreen forest landscape in Chikkamagaluru district, popular for regulated Mullodi peak treks and wildlife conservation.',
    district: 'Chikkamagaluru',
    region: 'Western Ghats',
    state: 'Karnataka',
    lat: 13.1294,
    lng: 75.2686,
    bestTime: 'October – February',
    howToReach: {
      rail: 'Mangaluru Central (~95 km)',
      airport: 'Mangaluru International Airport (~95 km)'
    },
    entryAndTimings: 'Forest department trekking permits required',
    isHiddenGem: false,
    image: '/images/places/kudremukh-national-park/kudremukh-1.jpg',
    imageCredit: 'Satya swami kiran bandi',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/kudremukh-national-park/kudremukh-1.jpg',
        alt: 'Kudremukh National Park shola grasslands',
        credit: 'Satya swami kiran bandi',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kudremukh_National_Park.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      },
      {
        src: '/images/places/kudremukh-national-park/kudremukh-2.jpg',
        alt: 'Mountains of Kudremukh, Western Ghats',
        credit: 'Vikas.rumale',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mountains_of_Kudremukh.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 1600px wide'
      }
    ],
    sources: [
      'https://karnatakatourism.org',
      'https://en.wikipedia.org/wiki/Kudremukh',
      'https://commons.wikimedia.org/wiki/File:Kudremukh_National_Park.jpg',
      'https://commons.wikimedia.org/wiki/File:Mountains_of_Kudremukh.jpg'
    ],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'kemmangundi',
    name: 'Kemmangundi Hill Station',
    category: 'nature',
    tagline: 'Historic royal summer retreat in the Baba Budangiri range',
    description:
      'Known for cool misty ridges, Rock Garden viewpoints, Z Point trails, and proximity to Hebbe Falls in the Western Ghats.',
    district: 'Chikkamagaluru',
    region: 'Western Ghats',
    state: 'Karnataka',
    lat: 13.5469,
    lng: 75.7581,
    bestTime: 'September – March',
    howToReach: {
      rail: 'Tarikere / Birur (~35 km)',
      airport: 'Shivamogga / Mangaluru Airport'
    },
    entryAndTimings: null,
    isHiddenGem: false,
    image: null,
    imageCredit: null,
    imageLicense: null,
    sources: ['https://karnatakatourism.org', 'https://en.wikipedia.org/wiki/Kemmangundi'],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'mullayanagiri-chikmagalur',
    name: 'Mullayanagiri & Chikkamagaluru',
    category: 'nature',
    tagline: 'Highest peak in Karnataka amidst coffee highlands',
    description:
      'Rising to 1,930 m in the Chandra Drona hill range, offering mist-swept summit views and access to Chikkamagaluru’s coffee estates.',
    district: 'Chikkamagaluru',
    region: 'Malnad / Western Ghats',
    state: 'Karnataka',
    lat: 13.391,
    lng: 75.7214,
    bestTime: 'September – March',
    howToReach: {
      rail: 'Chikkamagaluru Railway Station (~25 km)',
      airport: 'Mangaluru International Airport (~155 km)'
    },
    entryAndTimings: null,
    isHiddenGem: false,
    image: '/images/places/mullayanagiri-chikmagalur/mullayanagiri-1.jpg',
    imageCredit: 'Bhonsley',
    imageLicense: 'Public Domain',
    images: [
      {
        src: '/images/places/mullayanagiri-chikmagalur/mullayanagiri-1.jpg',
        alt: 'View from Mullayanagiri, Chikkamagaluru',
        credit: 'Bhonsley',
        license: 'Public Domain',
        licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:View_From_Mullayanagiri.JPG',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 960px wide'
      },
      {
        src: '/images/places/mullayanagiri-chikmagalur/mullayanagiri-2.jpg',
        alt: 'Mullayanagiri Peak ridge in Chikkamagaluru',
        credit: 'Ravichandra',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mullayanagiri_Peak.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 960px wide'
      }
    ],
    sources: [
      'https://karnatakatourism.org',
      'https://en.wikipedia.org/wiki/Mullayanagiri',
      'https://commons.wikimedia.org/wiki/File:View_From_Mullayanagiri.JPG',
      'https://commons.wikimedia.org/wiki/File:Mullayanagiri_Peak.jpg'
    ],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'madikeri-coorg',
    name: 'Madikeri (Kodagu / Coorg)',
    category: 'nature',
    tagline: 'Misty coffee and spice highlands of Kodagu',
    description:
      'Highland town of Kodagu famed for Raja’s Seat, Abbey Falls, Madikeri Fort, coffee estates, and distinct Kodava heritage.',
    district: 'Kodagu',
    region: 'Malnad / Western Ghats',
    state: 'Karnataka',
    lat: 12.4208,
    lng: 75.7397,
    bestTime: 'September – March',
    howToReach: {
      rail: 'Mysuru Junction (~118 km)',
      airport: 'Kannur (~90 km) / Mangaluru (~140 km)'
    },
    entryAndTimings: null,
    isHiddenGem: false,
    image: '/images/places/madikeri-coorg/madikeri-1.jpg',
    imageCredit: 'Prof tpms',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/madikeri-coorg/madikeri-1.jpg',
        alt: 'Madikeri town in Kodagu, Karnataka',
        credit: 'Prof tpms',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Madikeri_Town.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 960px wide'
      }
    ],
    sources: [
      'https://karnatakatourism.org',
      'https://en.wikipedia.org/wiki/Madikeri',
      'https://commons.wikimedia.org/wiki/File:Madikeri_Town.jpg'
    ],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'jog-falls',
    name: 'Jog Falls',
    category: 'nature',
    tagline: 'Spectacular 830-foot untiered Sharavati River plunge waterfall',
    description:
      'One of India’s highest plunge waterfalls, plunging in four distinct cascades—Raja, Rani, Roarer, and Rocket—in Shivamogga district.',
    district: 'Shivamogga',
    region: 'Malnad / Western Ghats',
    state: 'Karnataka',
    lat: 14.2283,
    lng: 74.8114,
    bestTime: 'July – December',
    howToReach: {
      rail: 'Talguppa Railway Station (~16 km)',
      airport: 'Hubballi / Mangaluru Airport'
    },
    entryAndTimings: null,
    isHiddenGem: false,
    image: '/images/places/jog-falls/jog-1.jpg',
    imageCredit: 'Naveen R Gowda',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/jog-falls/jog-1.jpg',
        alt: 'Jog Falls on the Sharavati River, Karnataka',
        credit: 'Naveen R Gowda',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Jog_Falls_Karnataka_India.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 960px wide'
      },
      {
        src: '/images/places/jog-falls/jog-2.jpg',
        alt: 'Jog Falls in full monsoon flow',
        credit: 'Debaditya 1',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Jog_Falls_in_full_monsoon.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 960px wide'
      }
    ],
    sources: [
      'https://karnatakatourism.org',
      'https://en.wikipedia.org/wiki/Jog_Falls',
      'https://commons.wikimedia.org/wiki/File:Jog_Falls_Karnataka_India.jpg',
      'https://commons.wikimedia.org/wiki/File:Jog_Falls_in_full_monsoon.jpg'
    ],
    lastVerified: VERIFIED_DATE
  },

  // --- KARNATAKA HERITAGE (UNESCO & ASI) ---
  {
    id: 'hampi-monuments',
    name: 'Group of Monuments at Hampi',
    category: 'heritage',
    tagline: 'UNESCO World Heritage capital of the Vijayanagara Empire',
    description:
      'An expansive open-air archaeological landscape of 14th–16th century stone temples, royal enclosures, Vittala Stone Chariot, and Virupaksha Temple along the Tungabhadra River.',
    district: 'Vijayanagara',
    region: 'North Karnataka',
    state: 'Karnataka',
    lat: 15.335,
    lng: 76.462,
    bestTime: 'October – February',
    howToReach: {
      rail: 'Hosapete Junction (~13 km)',
      airport: 'Jindal Vijaynagar / Hubballi Airport'
    },
    entryAndTimings: 'Ticketed monuments ~6:00 AM – 6:00 PM; ASI ₹35–₹40 (Indians), ₹550–₹600 (Foreign)',
    isHiddenGem: false,
    image: VERIFIED_COMMONS_IMAGES.hampi.url,
    imageCredit: VERIFIED_COMMONS_IMAGES.hampi.credit,
    imageLicense: VERIFIED_COMMONS_IMAGES.hampi.license,
    sources: ['https://whc.unesco.org', 'https://karnatakatourism.org', VERIFIED_COMMONS_IMAGES.hampi.commonsPage],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'badami-caves',
    name: 'Badami Cave Temples',
    category: 'heritage',
    tagline: '6th-century Chalukyan rock-cut sandstone cave temples above Agastya Lake',
    description:
      'Four finely carved Hindu and Jain rock-cut caves overlooking the Agastya Tirtha tank in the red sandstone gorge of Badami.',
    district: 'Bagalkot',
    region: 'North Karnataka',
    state: 'Karnataka',
    lat: 15.9183,
    lng: 75.6842,
    bestTime: 'October – February',
    howToReach: {
      rail: 'Badami Railway Station (~5 km)',
      airport: 'Hubballi Airport (~105 km)'
    },
    entryAndTimings: 'Cave Temples ~6:00 AM – 6:00 PM (ASI ticketed; Museum closed Fridays)',
    isHiddenGem: false,
    image: '/images/places/badami-caves/badami-1.jpg',
    imageCredit: 'Ms Sarah Welch',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/badami-caves/badami-1.jpg',
        alt: '7th-century Cave 2 pillars at Badami Cave Temples',
        credit: 'Ms Sarah Welch',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:7th_century_Cave_2_pillars,_Badami_Hindu_cave_temple_Karnataka.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 960px wide'
      }
    ],
    sources: [
      'https://karnatakatourism.org',
      'https://asi.nic.in',
      'https://en.wikipedia.org/wiki/Badami_cave_temples',
      'https://commons.wikimedia.org/wiki/File:7th_century_Cave_2_pillars,_Badami_Hindu_cave_temple_Karnataka.jpg'
    ],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'pattadakal-monuments',
    name: 'Group of Monuments at Pattadakal',
    category: 'heritage',
    tagline: 'UNESCO World Heritage cradle of Early Chalukyan temple architecture',
    description:
      '7th–8th century CE temple complex along the Malaprabha River showcasing a landmark fusion of Nagara and Dravidian architectural forms.',
    district: 'Bagalkot',
    region: 'North Karnataka',
    state: 'Karnataka',
    lat: 15.9484,
    lng: 75.8159,
    bestTime: 'October – February',
    howToReach: {
      rail: 'Badami Railway Station (~22 km)',
      airport: 'Hubballi / Belagavi Airport'
    },
    entryAndTimings: 'Sunrise to Sunset (~6:00 AM – 6:00 PM); ASI ₹35–₹40 (Indians), ₹550–₹600 (Foreign)',
    isHiddenGem: false,
    image: '/images/places/pattadakal-monuments/pattadakal-1.jpg',
    imageCredit: 'McKay Savage',
    imageLicense: 'CC BY 2.0',
    images: [
      {
        src: '/images/places/pattadakal-monuments/pattadakal-1.jpg',
        alt: 'Virupaksha Temple at Pattadakal UNESCO site',
        credit: 'McKay Savage',
        license: 'CC BY 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pattadakal,_Virupaksa_Temple_(9842959473).jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 960px wide'
      }
    ],
    sources: [
      'https://whc.unesco.org',
      'https://asi.nic.in',
      'https://karnatakatourism.org',
      'https://commons.wikimedia.org/wiki/File:Pattadakal,_Virupaksa_Temple_(9842959473).jpg'
    ],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'aihole-temples',
    name: 'Aihole Temple Complex',
    category: 'heritage',
    tagline: 'Historic Chalukyan laboratory of stone temple architecture',
    description:
      'Over 120 stone and cave temples dating from the 5th–12th centuries CE, anchored by the apsidal Durga Temple and Lad Khan Temple.',
    district: 'Bagalkot',
    region: 'North Karnataka',
    state: 'Karnataka',
    lat: 16.0189,
    lng: 75.8819,
    bestTime: 'October – February',
    howToReach: {
      rail: 'Bagalkot / Badami Railway Station (~35 km)',
      airport: 'Hubballi / Belagavi Airport'
    },
    entryAndTimings: null,
    isHiddenGem: false,
    image: '/images/places/aihole-temples/aihole-1.jpg',
    imageCredit: 'Manjunath Doddamani, Gajendragad',
    imageLicense: 'CC BY-SA 3.0',
    images: [
      {
        src: '/images/places/aihole-temples/aihole-1.jpg',
        alt: 'Aihole temple complex monument grouping',
        credit: 'Manjunath Doddamani, Gajendragad',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Aihole,_near_Badami_and_Pattadakal.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 960px wide'
      }
    ],
    sources: [
      'https://asi.nic.in',
      'https://en.wikipedia.org/wiki/Aihole',
      'https://commons.wikimedia.org/wiki/File:Aihole,_near_Badami_and_Pattadakal.jpg'
    ],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'mysuru-palace',
    name: 'Mysuru Palace (Amba Vilas)',
    category: 'heritage',
    tagline: 'Royal Indo-Saracenic palace at the heart of Mysuru’s cultural heritage',
    description:
      'Official residence of the Wadiyar dynasty and centrepiece of the annual Mysuru Dasara celebrations.',
    district: 'Mysuru',
    region: 'South Karnataka',
    state: 'Karnataka',
    lat: 12.3039,
    lng: 76.6547,
    bestTime: 'October – March (Dasara in Sept–Oct)',
    howToReach: {
      rail: 'Mysuru Junction (~2.5 km)',
      airport: 'Mysuru Airport (~12 km)'
    },
    entryAndTimings: null,
    isHiddenGem: false,
    image: '/images/places/mysuru-palace/mysuru-1.jpg',
    imageCredit: 'Muhammad Mahdi Karim (micro2macro.net)',
    imageLicense: 'CC BY-SA 3.0',
    images: [
      {
        src: '/images/places/mysuru-palace/mysuru-1.jpg',
        alt: 'Mysuru Palace (Amba Vilas) morning view',
        credit: 'Muhammad Mahdi Karim (micro2macro.net)',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mysore_Palace_Morning.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 960px wide'
      }
    ],
    sources: [
      'https://karnatakatourism.org',
      'https://en.wikipedia.org/wiki/Mysore_Palace',
      'https://commons.wikimedia.org/wiki/File:Mysore_Palace_Morning.jpg'
    ],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'belur-chennakeshava',
    name: 'Chennakeshava Temple, Belur',
    category: 'heritage',
    tagline: '12th-century Hoysala soapstone masterpiece (UNESCO Sacred Ensembles)',
    description:
      'Commissioned in 1117 CE by Hoysala King Vishnuvardhana on the banks of the Yagachi River, celebrated for star-shaped platforms and intricate sculptural friezes.',
    district: 'Hassan',
    region: 'Old Mysore / Malnad',
    state: 'Karnataka',
    lat: 13.1629,
    lng: 75.8606,
    bestTime: 'October – March',
    howToReach: {
      rail: 'Hassan Junction (~38 km)',
      airport: 'Mangaluru International Airport (~165 km)'
    },
    entryAndTimings: 'Open daily ~7:30 AM – 7:30 PM (free general entry)',
    isHiddenGem: false,
    image: '/images/places/belur-chennakeshava/belur-1.jpg',
    imageCredit: 'Arian Zwegers',
    imageLicense: 'CC BY 2.0',
    images: [
      {
        src: '/images/places/belur-chennakeshava/belur-1.jpg',
        alt: 'Chennakeshava Temple gopuram in Belur, Karnataka',
        credit: 'Arian Zwegers',
        license: 'CC BY 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Belur,_Chennakeshava_Temple,_gopuram_(9882147265).jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 960px wide'
      }
    ],
    sources: [
      'https://whc.unesco.org',
      'https://en.wikipedia.org/wiki/Chennakeshava_Temple,_Belur',
      'https://commons.wikimedia.org/wiki/File:Belur,_Chennakeshava_Temple,_gopuram_(9882147265).jpg'
    ],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'halebidu-hoysaleswara',
    name: 'Hoysaleswara Temple, Halebidu',
    category: 'heritage',
    tagline: '12th-century twin Shiva shrine showcasing Hoysala relief artistry',
    description:
      'Built in the erstwhile Hoysala capital of Dwarasamudra, renowned for continuous narrative friezes and lathe-turned stone pillars.',
    district: 'Hassan',
    region: 'Old Mysore / Malnad',
    state: 'Karnataka',
    lat: 13.2132,
    lng: 75.995,
    bestTime: 'October – March',
    howToReach: {
      rail: 'Hassan Junction (~31 km)',
      airport: 'Mangaluru / Bengaluru Airport'
    },
    entryAndTimings: 'Temple open daily; ASI Museum 9:00 AM – 5:00 PM (closed Fridays)',
    isHiddenGem: false,
    image: '/images/places/halebidu-hoysaleswara/halebidu-1.jpg',
    imageCredit: 'SHIVAPRAKASH',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/halebidu-hoysaleswara/halebidu-1.jpg',
        alt: 'Hoysaleswara Temple in Halebidu, Karnataka',
        credit: 'SHIVAPRAKASH',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Hoysaleswara_temple,_Halebidu.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 960px wide'
      }
    ],
    sources: [
      'https://whc.unesco.org',
      'https://asi.nic.in',
      'https://en.wikipedia.org/wiki/Hoysaleswara_Temple',
      'https://commons.wikimedia.org/wiki/File:Hoysaleswara_temple,_Halebidu.jpg'
    ],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'shravanabelagola',
    name: 'Shravanabelagola',
    category: 'heritage',
    tagline: 'Monolithic 57-foot Gommateshwara statue atop Vindhyagiri Hill',
    description:
      'One of India’s most important Jain pilgrimage centres, home to the 10th-century Bahubali monolith and ancient Chandragiri inscriptions.',
    district: 'Hassan',
    region: 'South Karnataka',
    state: 'Karnataka',
    lat: 12.859,
    lng: 76.489,
    bestTime: 'October – March',
    howToReach: {
      rail: 'Shravanabelagola Railway Station (~2 km)',
      airport: 'Bengaluru / Mysuru Airport'
    },
    entryAndTimings: 'Hill access ~6:30 AM – 5:30 PM (free entry)',
    isHiddenGem: false,
    image: '/images/places/shravanabelagola/shravanabelagola-1.jpg',
    imageCredit: 'Kuldeep S. (Kuldeeps10)',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/shravanabelagola/shravanabelagola-1.jpg',
        alt: 'Gommateshwara statue at Shravanabelagola',
        credit: 'Kuldeep S. (Kuldeeps10)',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gommateshwara,_Shravanabelagola.jpg',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 960px wide'
      }
    ],
    sources: [
      'https://karnatakatourism.org',
      'https://en.wikipedia.org/wiki/Shravanabelagola',
      'https://commons.wikimedia.org/wiki/File:Gommateshwara,_Shravanabelagola.jpg'
    ],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'gol-gumbaz',
    name: 'Gol Gumbaz, Vijayapura',
    category: 'heritage',
    tagline: '17th-century Adil Shahi mausoleum famed for its Whispering Gallery dome',
    description:
      'Completed in the 17th century in Vijayapura (Bijapur), featuring one of the largest unsupported masonry domes in the world.',
    district: 'Vijayapura',
    region: 'North Karnataka',
    state: 'Karnataka',
    lat: 16.83,
    lng: 75.7361,
    bestTime: 'October – February',
    howToReach: {
      rail: 'Vijayapura Railway Station (~2 km)',
      airport: 'Belagavi / Kalaburagi Airport'
    },
    entryAndTimings: 'Monument & ASI Museum ~9:00 AM / 10:00 AM – 5:00 PM (Museum closed Fridays; ASI ₹20 Indians)',
    isHiddenGem: false,
    image: '/images/places/gol-gumbaz/gol-gumbaz-1.webp',
    imageCredit: 'BENKITESH PAWAR',
    imageLicense: 'CC BY-SA 4.0',
    images: [
      {
        src: '/images/places/gol-gumbaz/gol-gumbaz-1.webp',
        alt: 'Gol Gumbaz mausoleum in Vijayapura, Karnataka',
        credit: 'BENKITESH PAWAR',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gol_Gumbaz_Vijayapur_Karnataka.webp',
        lastVerified: VERIFIED_DATE,
        note: 'Resized to max 960px wide'
      }
    ],
    sources: [
      'https://asi.nic.in',
      'https://en.wikipedia.org/wiki/Gol_Gumbaz',
      'https://commons.wikimedia.org/wiki/File:Gol_Gumbaz_Vijayapur_Karnataka.webp'
    ],
    lastVerified: VERIFIED_DATE
  }
];
