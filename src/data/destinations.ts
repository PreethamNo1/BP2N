import { Destination } from '@/types';
import { PLACEHOLDER_IMAGES } from './images';

export const DESTINATIONS: Destination[] = [
  {
    id: 'malpe-beach',
    name: 'Malpe Beach',
    category: 'beach',
    tagline: 'Golden sands, sea walk, and fishing harbour sunsets',
    description:
      'Udupi’s liveliest coastal stretch, famed for its wooden sea walk, water sports, evening food stalls, and ferry pier to St. Mary’s Island.',
    image: PLACEHOLDER_IMAGES.destinations.malpe,
    lat: 13.3526,
    lng: 74.7024,
    bestTime: 'October – March',
    isHiddenGem: false
  },
  {
    id: 'st-marys-island',
    name: "St. Mary's Island",
    category: 'beach',
    tagline: 'Hexagonal basalt lava columns rising out of the Arabian Sea',
    description:
      'A geological national monument a short boat ride from Malpe, featuring unique columnar basalt rock formations and shell-strewn shores.',
    image: PLACEHOLDER_IMAGES.destinations.stMarys,
    lat: 13.3792,
    lng: 74.6729,
    bestTime: 'November – February',
    isHiddenGem: false
  },
  {
    id: 'sri-krishna-matha',
    name: 'Sri Krishna Matha',
    category: 'temple',
    tagline: 'Centuries-old spiritual heart of Udupi and Kanakana Kindi',
    description:
      'Founded by Sri Madhvacharya in the 13th century, this iconic temple complex is renowned for the nine-holed Kanakana Kindi window and daily Anna Prasada.',
    image: PLACEHOLDER_IMAGES.destinations.krishnaMatha,
    lat: 13.3412,
    lng: 74.7521,
    bestTime: 'Year-round (Paryaya in Jan)',
    isHiddenGem: false
  },
  {
    id: 'kaup-beach-lighthouse',
    name: 'Kaup Beach & Lighthouse',
    category: 'beach',
    tagline: '1901 coastal lighthouse perched over rocky Arabian Sea coves',
    description:
      'Dramatic black boulders meet crashing waves beneath a historic red-and-white lighthouse offering sweeping 360-degree views of the coastline.',
    image: PLACEHOLDER_IMAGES.destinations.kaup,
    lat: 13.2242,
    lng: 74.7376,
    bestTime: 'October – March',
    isHiddenGem: false
  },
  {
    id: 'maravanthe-beach',
    name: 'Maravanthe Beach',
    category: 'beach',
    tagline: 'Where NH-66 threads between the Arabian Sea and Souparnika River',
    description:
      'One of India’s most scenic coastal highways—golden shoreline on one side and calm river backwaters framed by coconut palms on the other.',
    image: PLACEHOLDER_IMAGES.destinations.maravanthe,
    lat: 13.7024,
    lng: 74.6442,
    bestTime: 'October – February',
    isHiddenGem: false
  },
  {
    id: 'kodachadri-peak',
    name: 'Kodachadri Peak',
    category: 'nature',
    tagline: 'Misty Western Ghats summit trails above Kollur',
    description:
      'A 1,343m biodiversity-rich peak in the Western Ghats, popular for jeep treks, Sarvajna Peetha views, and dramatic monsoon-kissed ridges.',
    image: PLACEHOLDER_IMAGES.destinations.kodachadri,
    lat: 13.8588,
    lng: 74.8726,
    bestTime: 'September – February',
    isHiddenGem: false
  },
  {
    id: 'kollur-mookambika',
    name: 'Kollur Mookambika Temple',
    category: 'temple',
    tagline: 'Sacred Shakti shrine nestled in the foothills of Kodachadri',
    description:
      'An ancient pilgrimage centre beside the Souparnika River, surrounded by lush evergreen forests and serene mountain mist.',
    image: PLACEHOLDER_IMAGES.destinations.kollur,
    lat: 13.8644,
    lng: 74.8124,
    bestTime: 'October – March',
    isHiddenGem: false
  },
  {
    id: 'manipal-end-point',
    name: 'Manipal End Point',
    category: 'nature',
    tagline: 'Cliffside plateau overlooking the Swarna River valley',
    description:
      'A breezy hilltop park in Manipal with panoramic sunset views over the winding Swarna River and distant Western Ghats.',
    image: PLACEHOLDER_IMAGES.destinations.manipal,
    lat: 13.3635,
    lng: 74.7848,
    bestTime: 'August – February',
    isHiddenGem: false
  },
  {
    id: 'barkur-heritage',
    name: 'Barkur Heritage Town',
    category: 'heritage',
    tagline: 'Ancient Alupa capital dotted with 365 historic stone temples',
    description:
      'Once a thriving maritime port and capital of the Alupa dynasty, Barkur preserves quiet stone shrines, tank steps, and coastal village life.',
    image: PLACEHOLDER_IMAGES.destinations.barkur,
    lat: 13.4682,
    lng: 74.7396,
    bestTime: 'October – March',
    isHiddenGem: false
  },
  {
    id: 'thottam-beach',
    name: 'Thottam Beach',
    category: 'hidden-gem',
    tagline: 'Quiet coconut-fringed spit where river meets sea',
    description:
      'Tucked north of Malpe, Thottam offers uncrowded sands, traditional wooden fishing boats, and tranquil sunset walks away from the bustle.',
    image: PLACEHOLDER_IMAGES.destinations.thottam,
    lat: 13.3845,
    lng: 74.6962,
    bestTime: 'November – February',
    isHiddenGem: true
  },
  {
    id: 'padukere-beach',
    name: 'Padukere Beach',
    category: 'hidden-gem',
    tagline: 'Serene island-like coastal road south of Malpe',
    description:
      'Connected via a scenic bridge, Padukere pairs gentle waves with quiet homestays and unobstructed horizons.',
    image: PLACEHOLDER_IMAGES.destinations.padukere,
    lat: 13.3292,
    lng: 74.7072,
    bestTime: 'October – March',
    isHiddenGem: true
  },
  {
    id: 'arasinagundi-falls',
    name: 'Arasinagundi Falls',
    category: 'hidden-gem',
    tagline: 'Emerald forest cascade hidden along the Kollur foothills',
    description:
      'A rewarding jungle trail near Dali/Kollur leading to a multi-tiered waterfall surrounded by dense Western Ghats canopy.',
    image: PLACEHOLDER_IMAGES.destinations.arasinagundi,
    lat: 13.8415,
    lng: 74.8288,
    bestTime: 'August – January',
    isHiddenGem: true
  },
  {
    id: 'someshwara-sanctuary',
    name: 'Someshwara & Hebri',
    category: 'hidden-gem',
    tagline: 'Rainforest streams, Agumbe foothills, and Seetanadi rapids',
    description:
      'Gateway to the Agumbe ghats, ideal for nature walks, riverside camps, and spotting Malabar wildlife.',
    image: PLACEHOLDER_IMAGES.destinations.someshwara,
    lat: 13.4892,
    lng: 75.0564,
    bestTime: 'September – February',
    isHiddenGem: true
  }
];
