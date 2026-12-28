export type Role = 'tourist' | 'agency' | 'homestay' | 'guide' | 'admin';
export type BusinessType = 'agency' | 'homestay' | 'guide' | 'cultural';
export type DestinationCategory = 'beach' | 'temple' | 'nature' | 'heritage' | 'hidden-gem';

export interface DestinationImage {
  src: string;
  alt: string;
  credit: string;
  license: string;
  licenseUrl?: string;
  sourceUrl: string;
  lastVerified: string;
  note?: string;
}

export interface Destination {
  id: string;
  name: string;
  kannadaName?: string | null;
  category: DestinationCategory;
  tagline: string;
  description: string;
  district: string;
  region: string;
  state: string;
  lat: number;
  lng: number;
  bestTime: string;
  distanceFromCentre?: string | null;
  howToReach: {
    bus?: string | null;
    rail: string;
    airport: string;
  };
  entryAndTimings: string | null;
  timings?: string | null;
  entryFee?: string | null;
  safetyNotes?: string | null;
  nearbyPlaces?: string[];
  isHiddenGem: boolean;
  image: string | null;
  imageCredit: string | null;
  imageLicense: string | null;
  images?: DestinationImage[];
  sources: string[];
  lastVerified: string;
}

export interface Business {
  id: string;
  ownerId?: string | null;
  type: BusinessType;
  name: string;
  location: string;
  district: string;
  region: string;
  state: string;
  priceFrom: number | null;
  rating: number | null;
  reviewCount: number;
  verified: boolean;
  image: string | null;
  imageCredit: string | null;
  imageLicense: string | null;
  images?: DestinationImage[];
  description: string;
  phone: string | null;
  email: string | null;
  website: string | null;
  tags: string[];
  sources: string[];
  lastVerified: string;
}

export interface TravelPackage {
  id: string;
  businessId: string;
  title: string;
  days: number;
  price: number | null;
  priceNote: string | null;
  includes: string[];
  destinations: string[];
  sources: string[];
  lastVerified: string;
}

export interface EventItem {
  id: string;
  title: string;
  recurrence: string;
  dateNote: string;
  place: string;
  district: string;
  region: string;
  state: string;
  image: string | null;
  imageCredit: string | null;
  imageLicense: string | null;
  blurb: string;
  sources: string[];
  lastVerified: string;
}

export interface Enquiry {
  id: string;
  businessId: string;
  touristId?: string;
  touristName: string;
  contact: string;
  date: string;
  guests: number;
  message: string;
  status: 'pending' | 'confirmed' | 'declined';
  createdAt: string;
}

export interface Review {
  id: string;
  businessId: string;
  userId?: string;
  author: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface UserSession {
  id?: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  role: Role;
  businessName?: string;
  businessAddress?: string;
  serviceType?: BusinessType;
}

export interface BusinessFilters {
  type?: BusinessType | 'all';
  location?: string;
  maxPrice?: number;
  minRating?: number;
  search?: string;
  sort?: 'rating' | 'price-asc' | 'price-desc';
}
