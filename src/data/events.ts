import { EventItem } from '@/types';
import { VERIFIED_COMMONS_IMAGES } from './images';

const VERIFIED_DATE = '2026-12-25';

export const EVENTS: EventItem[] = [
  {
    id: 'udupi-paryaya',
    title: 'Udupi Paryaya Mahotsava',
    recurrence: 'Biennial · January (even-numbered years)',
    dateNote: 'Dates announced by the organisers (Sri Krishna Matha)',
    place: 'Car Street & Sri Krishna Matha, Udupi',
    district: 'Udupi',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    image: VERIFIED_COMMONS_IMAGES.krishnaMatha.url,
    imageCredit: VERIFIED_COMMONS_IMAGES.krishnaMatha.credit,
    imageLicense: VERIFIED_COMMONS_IMAGES.krishnaMatha.license,
    blurb:
      'Biennial ceremonial rotation of Sri Krishna Matha administration among the Ashta Mathas of Udupi, marked by overnight processions and cultural programmes.',
    sources: ['https://shrikrishnamatha.org', 'https://karnatakatourism.org'],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'krishna-janmashtami-udupi',
    title: 'Sri Krishna Janmashtami & Vittal Pindi',
    recurrence: 'Annual · Lunar month of Shravana / Bhadrapada (Aug–Sep)',
    dateNote: 'Dates announced by the organisers',
    place: 'Car Street, Udupi',
    district: 'Udupi',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    image: '/images/events/krishna-janmashtami-udupi/janmashtami-1.jpg',
    imageCredit: 'KrishnaKumarKarthik (Dharwad)',
    imageLicense: 'CC BY-SA 4.0',
    blurb:
      'Major annual celebration at Udupi Sri Krishna Matha featuring idol procession on Car Street, Mosaru Kudike (clay-pot breaking), and traditional folk troupes.',
    sources: [
      'https://shrikrishnamatha.org',
      'https://udupi.nic.in',
      'https://commons.wikimedia.org/wiki/File:Celebrations_of_Krishna_Janmashtami.jpg'
    ],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'yakshagana-season',
    title: 'Yakshagana Bayalata Season',
    recurrence: 'Annual · Post-monsoon through pre-monsoon (Nov–May)',
    dateNote: 'Performance schedules announced by local Yakshagana Mandalis',
    place: 'Udupi & Dakshina Kannada temple grounds',
    district: 'Udupi',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    image: '/images/events/yakshagana-1.jpg',
    imageCredit: 'Hegades',
    imageLicense: 'CC BY-SA 4.0',
    blurb:
      'Traditional coastal Karnataka dance-drama combining Badaguthittu and Tenkuthittu styles, ornate costumes, and live Maddale and Chande percussion.',
    sources: ['https://karnatakatourism.org', 'https://udupi.nic.in', 'https://commons.wikimedia.org/wiki/File:Kamsa_in_Yakshagana.jpg'],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'kambala-coastal',
    title: 'Kambala (Coastal Buffalo Race)',
    recurrence: 'Annual · Winter harvest season (Nov–Mar)',
    dateNote: 'Dates announced by district Kambala committees',
    place: 'Karkala, Udupi & Dakshina Kannada paddy tracks',
    district: 'Udupi / Dakshina Kannada',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    image: '/images/events/kambala-coastal/kambala-1.jpg',
    imageCredit: 'Karunakar Rayker (wildxplorer) — Kadri Kambala, Mangaluru',
    imageLicense: 'CC BY 2.0',
    blurb:
      'Traditional slush-track buffalo race celebrating Tulunadu’s agrarian heritage across coastal Karnataka villages.',
    sources: [
      'https://karnatakatourism.org',
      'https://commons.wikimedia.org/wiki/File:Kadri_Kambala.jpg',
      'https://commons.wikimedia.org/wiki/File:Kambala_The_big_splash.jpg'
    ],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'karavali-utsav',
    title: 'Karavali Utsav',
    recurrence: 'Annual · Winter cultural festival (Dec–Jan)',
    dateNote: 'Dates announced by Dakshina Kannada district administration',
    place: 'Kadri Park, Panambur & Tannirbhavi, Mangaluru',
    district: 'Dakshina Kannada',
    region: 'Coastal Karnataka',
    state: 'Karnataka',
    image: '/images/events/karavali-1.jpg',
    imageCredit: 'Aviator423',
    imageLicense: 'CC BY-SA 4.0',
    blurb:
      'District cultural and beach festival showcasing coastal music, folk performances, local cuisine, and beachside programmes.',
    sources: ['https://karnatakatourism.org', 'https://dk.nic.in', 'https://commons.wikimedia.org/wiki/File:Kadri_Park_in_Mangalore_-_3.jpg'],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'mysuru-dasara',
    title: 'Mysuru Dasara (Nada Habba)',
    recurrence: 'Annual · Ashwayuja month (Sep–Oct, 10 days)',
    dateNote: 'Dates announced by the organisers (Govt. of Karnataka)',
    place: 'Mysuru Palace & city grounds, Mysuru',
    district: 'Mysuru',
    region: 'South Karnataka',
    state: 'Karnataka',
    image: '/images/events/mysuru-dasara-1.jpg',
    imageCredit: 'Kalyan Kumar',
    imageLicense: 'CC BY-SA 2.0',
    blurb:
      'Karnataka’s official state festival celebrating heritage with palace illumination, cultural concerts, and the Vijayadashami Jamboo Savari procession.',
    sources: ['https://karnatakatourism.org', 'https://commons.wikimedia.org/wiki/File:Mysore_Dasara_procession.jpg'],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'hampi-utsav',
    title: 'Hampi Utsav (Vijaya Utsava)',
    recurrence: 'Annual · State heritage festival',
    dateNote: 'Dates announced by the organisers (Govt. of Karnataka)',
    place: 'Hampi Monument Grounds, Vijayanagara',
    district: 'Vijayanagara',
    region: 'North Karnataka',
    state: 'Karnataka',
    image: VERIFIED_COMMONS_IMAGES.hampi.url,
    imageCredit: VERIFIED_COMMONS_IMAGES.hampi.credit,
    imageLicense: VERIFIED_COMMONS_IMAGES.hampi.license,
    blurb:
      'Cultural festival amidst the UNESCO World Heritage ruins of Hampi featuring the Janapada Kalavahini folk procession, music, and monument lighting.',
    sources: ['https://karnatakatourism.org'],
    lastVerified: VERIFIED_DATE
  },
  {
    id: 'kadalekai-parishe',
    title: 'Kadalekai Parishe (Groundnut Fair)',
    recurrence: 'Annual · Last Monday of Karthika Masa (Nov–Dec)',
    dateNote: 'Dates announced by the organisers',
    place: 'Basavanagudi (Bull Temple Road), Bengaluru',
    district: 'Bengaluru Urban',
    region: 'South Karnataka',
    state: 'Karnataka',
    image: '/images/events/kadalekai-1.jpg',
    imageCredit: 'KaustubhShrm',
    imageLicense: 'CC BY-SA 4.0',
    blurb:
      'Historic annual harvest groundnut fair held near Dodda Basavanna Temple, bringing together Karnataka farmers and local crafts.',
    sources: ['https://karnatakatourism.org', 'https://commons.wikimedia.org/wiki/File:Kadlekai_Parishe.jpg'],
    lastVerified: VERIFIED_DATE
  }
];
