import { EventItem } from '@/types';
import { PLACEHOLDER_IMAGES } from './images';

export const EVENTS: EventItem[] = [
  {
    id: 'paryaya-mahotsava',
    title: 'Udupi Paryaya Mahotsava',
    date: 'Biennial · January',
    place: 'Car Street & Sri Krishna Matha, Udupi',
    image: PLACEHOLDER_IMAGES.events.paryaya,
    blurb:
      'Grand ceremonial handover of temple administration among the Ashta Mathas, celebrated with overnight processions, classical music, and cultural tableaux.'
  },
  {
    id: 'yakshagana-nights',
    title: 'Yakshagana Bayalata Season',
    date: 'November – May · Evenings',
    place: 'Udupi & Coastal Temple Grounds',
    image: PLACEHOLDER_IMAGES.events.yakshagana,
    blurb:
      'Vibrant all-night folk theatre combining ornate headgear, energetic chande drumming, and epic storytelling.'
  },
  {
    id: 'karavali-kambala',
    title: 'Karavali Kambala Buffalo Race',
    date: 'November – March · Weekends',
    place: 'Karkala, Vandaru & Coastal Fields',
    image: PLACEHOLDER_IMAGES.events.kambala,
    blurb:
      'Traditional slush-track buffalo racing festival celebrating Tulunadu’s agrarian heritage and community spirit.'
  },
  {
    id: 'pili-vesha',
    title: 'Pili Vesha (Tiger Dance)',
    date: 'Navaratri & Janmashtami · Sept–Oct',
    place: 'Udupi Town & Malpe',
    image: PLACEHOLDER_IMAGES.events.piliVesha,
    blurb:
      'Iconic body-painted tiger dancers performing acrobatic steps to thunderous tashe and dhol beats across town squares.'
  },
  {
    id: 'vittal-pindi',
    title: 'Krishna Janmashtami & Vittal Pindi',
    date: 'August – September',
    place: 'Car Street, Udupi',
    image: PLACEHOLDER_IMAGES.events.vittalPindi,
    blurb:
      'Festive clay-pot breaking ritual (Mosaru Kudike), Laddoo distribution, and folk troupes filling Car Street with colour.'
  }
];
