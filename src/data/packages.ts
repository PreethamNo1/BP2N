import { TravelPackage } from '@/types';

export const PACKAGES: TravelPackage[] = [
  {
    id: 'pkg-island-temple',
    businessId: 'coastal-horizon-travels',
    title: 'Udupi Temple & Island Day Classic',
    days: 1,
    price: 1800,
    includes: ['AC Cab', 'Malpe Ferry Ticket', 'Sri Krishna Matha Darshan Slot', 'Local Lunch Stop'],
    destinations: ['sri-krishna-matha', 'malpe-beach', 'st-marys-island']
  },
  {
    id: 'pkg-lighthouse-sunset',
    businessId: 'coastal-horizon-travels',
    title: 'Kaup Lighthouse & Padukere Sunset Loop',
    days: 1,
    price: 1450,
    includes: ['Pickup from Udupi Bus Stand', 'Kaup Entry', 'Padukere Coastal Drive'],
    destinations: ['kaup-beach-lighthouse', 'padukere-beach', 'manipal-end-point']
  },
  {
    id: 'pkg-kollur-kodachadri',
    businessId: 'karavali-trails-tours',
    title: 'Kollur Mookambika & Kodachadri Jeep Expedition',
    days: 2,
    price: 4900,
    includes: ['4x4 Jeep Ascent', '1 Night Homestay', 'Breakfast & Dinner', 'Trek Guide'],
    destinations: ['kollur-mookambika', 'kodachadri-peak', 'arasinagundi-falls']
  },
  {
    id: 'pkg-maravanthe-barkur',
    businessId: 'karavali-trails-tours',
    title: 'Maravanthe Coast & Barkur Heritage Trail',
    days: 1,
    price: 2400,
    includes: ['AC Sedan', 'Barkur Guided Walk', 'Maravanthe Sunset Halts'],
    destinations: ['barkur-heritage', 'maravanthe-beach', 'thottam-beach']
  },
  {
    id: 'pkg-manipal-weekend',
    businessId: 'tulunadu-voyages',
    title: 'Manipal & Someshwara Rainforest Escape',
    days: 2,
    price: 3600,
    includes: ['Transport from Manipal', 'Estate Cottage Stay', 'Guided Forest Trail'],
    destinations: ['manipal-end-point', 'someshwara-sanctuary']
  },
  {
    id: 'pkg-grand-karavali',
    businessId: 'canara-coast-planners',
    title: 'Grand Udupi Coast & Ghat 3-Day Circuit',
    days: 3,
    price: 8200,
    includes: ['Private Vehicle', '2 Nights Coastal Stay', 'Ferry & Lighthouse Tickets', '24x7 Local Coordinator'],
    destinations: ['malpe-beach', 'st-marys-island', 'kaup-beach-lighthouse', 'maravanthe-beach', 'kollur-mookambika']
  }
];
