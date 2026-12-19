import {
  Business,
  BusinessFilters,
  Destination,
  Enquiry,
  EventItem,
  Review,
  TravelPackage,
  UserSession
} from '@/types';
import { DESTINATIONS } from '@/data/destinations';
import { BUSINESSES } from '@/data/businesses';
import { PACKAGES } from '@/data/packages';
import { EVENTS } from '@/data/events';

const STORAGE_KEYS = {
  enquiries: 'udupi_explorer_enquiries_v1',
  reviews: 'udupi_explorer_reviews_v1',
  verified: 'udupi_explorer_verified_v1',
  session: 'udupi_explorer_session_v1'
};

const SEED_ENQUIRIES: Enquiry[] = [
  {
    id: 'enq-seed-1',
    businessId: 'coastal-horizon-travels',
    touristName: 'Ananya Rao (Demo)',
    contact: '+91 90000 11223',
    date: '2026-12-28',
    guests: 4,
    message: 'Looking for a 1-day Malpe + St. Mary’s Island + Sri Krishna Matha pickup from Udupi Bus Stand.',
    status: 'pending',
    createdAt: '2026-12-18T09:30:00Z'
  },
  {
    id: 'enq-seed-2',
    businessId: 'padukere-palm-homestay',
    touristName: 'Vikram Menon (Demo)',
    contact: 'vikram.demo@example.test',
    date: '2026-12-30',
    guests: 2,
    message: 'Need 2 nights beachfront room with coastal breakfast.',
    status: 'confirmed',
    createdAt: '2026-12-17T14:15:00Z'
  }
];

const SEED_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    businessId: 'coastal-horizon-travels',
    author: 'Meera K.',
    rating: 5,
    comment: 'Prompt pickup right outside Udupi Service Bus Stand and smooth ferry coordination.',
    createdAt: '2026-12-10'
  },
  {
    id: 'rev-2',
    businessId: 'padukere-palm-homestay',
    author: 'Rohan D.',
    rating: 5,
    comment: 'Quiet beach just steps away and authentic neer dosa breakfast.',
    createdAt: '2026-12-12'
  },
  {
    id: 'rev-3',
    businessId: 'raghavendra-heritage-walks',
    author: 'Suhas P.',
    rating: 5,
    comment: 'Learned so much about Barkur and the Ashta Mathas in two hours.',
    createdAt: '2026-12-14'
  }
];

function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

function readStorage<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in prototype mode
  }
}

export async function getDestinations(): Promise<Destination[]> {
  return [...DESTINATIONS];
}

export async function getDestination(id: string): Promise<Destination | null> {
  return DESTINATIONS.find(d => d.id === id) ?? null;
}

export async function getBusinesses(filters?: BusinessFilters): Promise<Business[]> {
  const verifiedMap = readStorage<Record<string, boolean>>(STORAGE_KEYS.verified, {});
  let list = BUSINESSES.map(b => ({
    ...b,
    verified: verifiedMap[b.id] !== undefined ? verifiedMap[b.id] : b.verified
  }));

  if (filters?.type && filters.type !== 'all') {
    list = list.filter(b => b.type === filters.type);
  }
  if (filters?.location) {
    const loc = filters.location.toLowerCase();
    list = list.filter(b => b.location.toLowerCase().includes(loc));
  }
  if (filters?.maxPrice !== undefined) {
    list = list.filter(b => b.priceFrom <= filters.maxPrice!);
  }
  if (filters?.minRating !== undefined && filters.minRating > 0) {
    list = list.filter(b => b.rating >= filters.minRating!);
  }
  if (filters?.search) {
    const q = filters.search.toLowerCase();
    list = list.filter(
      b =>
        b.name.toLowerCase().includes(q) ||
        b.location.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q) ||
        b.tags.some(t => t.toLowerCase().includes(q))
    );
  }

  if (filters?.sort === 'price-asc') {
    list.sort((a, b) => a.priceFrom - b.priceFrom);
  } else if (filters?.sort === 'price-desc') {
    list.sort((a, b) => b.priceFrom - a.priceFrom);
  } else {
    list.sort((a, b) => b.rating - a.rating);
  }

  return list;
}

export async function getBusiness(id: string): Promise<Business | null> {
  const all = await getBusinesses();
  return all.find(b => b.id === id) ?? null;
}

export async function getPackages(businessId?: string): Promise<TravelPackage[]> {
  if (!businessId) return [...PACKAGES];
  return PACKAGES.filter(p => p.businessId === businessId);
}

export async function getEvents(): Promise<EventItem[]> {
  return [...EVENTS];
}

export async function getEnquiries(businessId?: string): Promise<Enquiry[]> {
  const stored = readStorage<Enquiry[]>(STORAGE_KEYS.enquiries, SEED_ENQUIRIES);
  if (!businessId) return stored;
  return stored.filter(e => e.businessId === businessId);
}

export async function submitEnquiry(
  data: Omit<Enquiry, 'id' | 'status' | 'createdAt'>
): Promise<Enquiry> {
  const current = readStorage<Enquiry[]>(STORAGE_KEYS.enquiries, SEED_ENQUIRIES);
  const next: Enquiry = {
    ...data,
    id: `enq-${Date.now()}`,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  writeStorage(STORAGE_KEYS.enquiries, [next, ...current]);
  return next;
}

export async function updateEnquiryStatus(
  id: string,
  status: 'pending' | 'confirmed' | 'declined'
): Promise<Enquiry | null> {
  const current = readStorage<Enquiry[]>(STORAGE_KEYS.enquiries, SEED_ENQUIRIES);
  let updated: Enquiry | null = null;
  const next = current.map(item => {
    if (item.id === id) {
      updated = { ...item, status };
      return updated;
    }
    return item;
  });
  writeStorage(STORAGE_KEYS.enquiries, next);
  return updated;
}

export async function getReviews(businessId: string): Promise<Review[]> {
  const stored = readStorage<Review[]>(STORAGE_KEYS.reviews, SEED_REVIEWS);
  return stored.filter(r => r.businessId === businessId);
}

export async function submitReview(data: Omit<Review, 'id' | 'createdAt'>): Promise<Review> {
  const current = readStorage<Review[]>(STORAGE_KEYS.reviews, SEED_REVIEWS);
  const next: Review = {
    ...data,
    id: `rev-${Date.now()}`,
    createdAt: new Date().toISOString().slice(0, 10)
  };
  writeStorage(STORAGE_KEYS.reviews, [next, ...current]);
  return next;
}

export async function updateBusinessVerification(id: string, verified: boolean): Promise<void> {
  const current = readStorage<Record<string, boolean>>(STORAGE_KEYS.verified, {});
  writeStorage(STORAGE_KEYS.verified, { ...current, [id]: verified });
}

export function getSession(): UserSession | null {
  return readStorage<UserSession | null>(STORAGE_KEYS.session, null);
}

export function saveSession(session: UserSession): void {
  writeStorage(STORAGE_KEYS.session, session);
}

export function clearSession(): void {
  if (!isBrowser()) return;
  window.localStorage.removeItem(STORAGE_KEYS.session);
}
