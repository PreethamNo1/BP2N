export type Role = 'tourist' | 'agency' | 'homestay' | 'guide' | 'admin';
export type BusinessType = 'agency' | 'homestay' | 'guide' | 'cultural';
export type DestinationCategory = 'beach' | 'temple' | 'nature' | 'heritage' | 'hidden-gem';

export interface Destination {
  id: string;
  name: string;
  category: DestinationCategory;
  tagline: string;
  description: string;
  image: string;
  lat: number;
  lng: number;
  bestTime: string;
  isHiddenGem: boolean;
}

export interface Business {
  id: string;
  type: BusinessType;
  name: string;
  location: string;
  priceFrom: number;
  rating: number;
  reviewCount: number;
  verified: boolean;
  image: string;
  description: string;
  phone: string;
  email: string;
  tags: string[];
}

export interface TravelPackage {
  id: string;
  businessId: string;
  title: string;
  days: number;
  price: number;
  includes: string[];
  destinations: string[];
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  place: string;
  image: string;
  blurb: string;
}

export interface Enquiry {
  id: string;
  businessId: string;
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
  author: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface UserSession {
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
