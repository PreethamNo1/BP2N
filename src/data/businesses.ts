import { Business } from '@/types';
import { PLACEHOLDER_IMAGES } from './images';

export const BUSINESSES: Business[] = [
  {
    id: 'coastal-horizon-travels',
    type: 'agency',
    name: 'Coastal Horizon Travels (Demo)',
    location: 'Udupi Service Bus Stand',
    priceFrom: 1800,
    rating: 4.8,
    reviewCount: 42,
    verified: true,
    image: PLACEHOLDER_IMAGES.businesses.agency1,
    description:
      'Sample local travel agency near Udupi Service Bus Stand specializing in Malpe, St. Mary’s Island, and temple circuit day trips.',
    phone: '+91 90000 00101',
    email: 'demo.coastalhorizon@example.test',
    tags: ['Temple Circuit', 'AC Tempo', 'Day Trips']
  },
  {
    id: 'karavali-trails-tours',
    type: 'agency',
    name: 'Karavali Trails & Tours (Demo)',
    location: 'Malpe Harbour Road',
    priceFrom: 2400,
    rating: 4.6,
    reviewCount: 29,
    verified: true,
    image: PLACEHOLDER_IMAGES.businesses.agency2,
    description:
      'Curated beach-to-ghat itineraries covering Kaup, Maravanthe, Kollur, and Kodachadri jeep transfers.',
    phone: '+91 90000 00102',
    email: 'demo.karavalitrails@example.test',
    tags: ['Ghat Treks', 'Beach Hopping', 'Group Tours']
  },
  {
    id: 'tulunadu-voyages',
    type: 'agency',
    name: 'Tulunadu Voyages (Demo)',
    location: 'Manipal Tiger Circle',
    priceFrom: 1500,
    rating: 4.4,
    reviewCount: 19,
    verified: true,
    image: PLACEHOLDER_IMAGES.businesses.agency3,
    description:
      'Student- and family-friendly weekend packages from Manipal and Udupi to coastal islands and waterfalls.',
    phone: '+91 90000 00103',
    email: 'demo.tulunaduvoyages@example.test',
    tags: ['Weekend Trips', 'Custom Cab', 'Student Friendly']
  },
  {
    id: 'canara-coast-planners',
    type: 'agency',
    name: 'Canara Coast Planners (Demo)',
    location: 'Kundapura / Maravanthe',
    priceFrom: 3200,
    rating: 4.7,
    reviewCount: 31,
    verified: false,
    image: PLACEHOLDER_IMAGES.businesses.agency4,
    description:
      'Multi-day coastal Karnataka circuits with verified stays, temple darshan assistance, and backwater boating.',
    phone: '+91 90000 00104',
    email: 'demo.canaracoast@example.test',
    tags: ['Multi-Day', 'Backwaters', 'Family Packages']
  },
  {
    id: 'padukere-palm-homestay',
    type: 'homestay',
    name: 'Padukere Palm Courtyard (Demo)',
    location: 'Padukere Beach',
    priceFrom: 2200,
    rating: 4.9,
    reviewCount: 54,
    verified: true,
    image: PLACEHOLDER_IMAGES.businesses.homestay1,
    description:
      'Traditional red-tile courtyard homestay steps from Padukere sands, serving home-cooked coastal breakfast.',
    phone: '+91 90000 00201',
    email: 'demo.padukerepalm@example.test',
    tags: ['Beachfront', 'Home Food', 'Wi-Fi']
  },
  {
    id: 'thottam-tide-retreat',
    type: 'homestay',
    name: 'Thottam Tide Retreat (Demo)',
    location: 'Thottam',
    priceFrom: 2600,
    rating: 4.7,
    reviewCount: 23,
    verified: true,
    image: PLACEHOLDER_IMAGES.businesses.homestay2,
    description:
      'Peaceful coconut-grove cottages between the river mouth and quiet Thottam beach.',
    phone: '+91 90000 00202',
    email: 'demo.thottamtide@example.test',
    tags: ['Quiet Stay', 'River View', 'Parking']
  },
  {
    id: 'kaup-lighthouse-villa',
    type: 'homestay',
    name: 'Kaup Lighthouse Villa (Demo)',
    location: 'Kaup',
    priceFrom: 1900,
    rating: 4.5,
    reviewCount: 37,
    verified: true,
    image: PLACEHOLDER_IMAGES.businesses.homestay3,
    description:
      'Breezy coastal rooms within walking distance of Kaup Lighthouse and evening beach eateries.',
    phone: '+91 90000 00203',
    email: 'demo.kaupvilla@example.test',
    tags: ['Near Lighthouse', 'AC Rooms', 'Family Stay']
  },
  {
    id: 'hebri-mist-cottage',
    type: 'homestay',
    name: 'Hebri Mist Cottage (Demo)',
    location: 'Hebri / Someshwara',
    priceFrom: 2800,
    rating: 4.8,
    reviewCount: 18,
    verified: false,
    image: PLACEHOLDER_IMAGES.businesses.homestay4,
    description:
      'Arecanut-estate stay near Someshwara Wildlife Sanctuary with campfire evenings and guided morning birding.',
    phone: '+91 90000 00204',
    email: 'demo.hebrimist@example.test',
    tags: ['Estate Stay', 'Nature Walk', 'Campfire']
  },
  {
    id: 'raghavendra-heritage-walks',
    type: 'guide',
    name: 'Barkur & Matha Walks — R. Bhat (Demo)',
    location: 'Car Street, Udupi',
    priceFrom: 900,
    rating: 4.9,
    reviewCount: 61,
    verified: true,
    image: PLACEHOLDER_IMAGES.businesses.guide1,
    description:
      'Storytelling heritage walks around Sri Krishna Matha, Car Street, and Barkur stone temples in English, Kannada, and Tulu.',
    phone: '+91 90000 00301',
    email: 'demo.rbhatwalks@example.test',
    tags: ['Heritage Walk', 'Multilingual', 'Temple History']
  },
  {
    id: 'kodachadri-trek-lead',
    type: 'guide',
    name: 'Western Ghats Trek Lead — A. Shetty (Demo)',
    location: 'Kollur / Hebri',
    priceFrom: 1400,
    rating: 4.7,
    reviewCount: 33,
    verified: true,
    image: PLACEHOLDER_IMAGES.businesses.guide2,
    description:
      'Certified trek leader for Kodachadri Hidlumane routes, Arasinagundi Falls, and Someshwara rainforest trails.',
    phone: '+91 90000 00302',
    email: 'demo.ashetty@example.test',
    tags: ['Trekking', 'First Aid', 'Waterfall Trails']
  },
  {
    id: 'malpe-kayak-guide',
    type: 'guide',
    name: 'Backwater & Coast Guide — S. Suvarna (Demo)',
    location: 'Malpe & Kemmannu',
    priceFrom: 1100,
    rating: 4.6,
    reviewCount: 25,
    verified: true,
    image: PLACEHOLDER_IMAGES.businesses.guide3,
    description:
      'Sunrise mangrove kayaking in Kemmannu and local fishing-harbour photography walks at Malpe.',
    phone: '+91 90000 00303',
    email: 'demo.ssuvarna@example.test',
    tags: ['Kayaking', 'Sunrise Tour', 'Photography']
  },
  {
    id: 'yakshagana-kala-mandali',
    type: 'cultural',
    name: 'Karavali Yakshagana Kendra (Demo)',
    location: 'Udupi',
    priceFrom: 600,
    rating: 4.9,
    reviewCount: 47,
    verified: true,
    image: PLACEHOLDER_IMAGES.businesses.cultural1,
    description:
      'Evening Tenkuthittu & Badaguthittu Yakshagana backstage makeup demonstrations, live drumming, and cultural workshops.',
    phone: '+91 90000 00401',
    email: 'demo.yakshagana@example.test',
    tags: ['Yakshagana', 'Live Workshop', 'Evening Show']
  }
];
