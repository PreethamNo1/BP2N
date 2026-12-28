import type {
  Business,
  BusinessFilters,
  BusinessType,
  Destination,
  Enquiry,
  EventItem,
  Review,
  Role,
  TravelPackage,
  UserSession
} from '@/types';
import { getSupabaseClient } from '@/lib/supabase';

/* eslint-disable @typescript-eslint/no-explicit-any */
function mapDestination(row: any): Destination {
  const rawImages = Array.isArray(row.images) ? row.images : [];
  const images =
    rawImages.length > 0
      ? rawImages
      : row.image
        ? [
            {
              src: row.image,
              alt: row.name,
              credit: row.image_credit ?? 'Wikimedia Commons contributor',
              license: row.image_license ?? 'CC BY-SA',
              sourceUrl: Array.isArray(row.sources) && row.sources[0] ? row.sources[0] : '',
              lastVerified: row.last_verified ?? ''
            }
          ]
        : [];

  return {
    id: row.id,
    name: row.name,
    kannadaName: row.kannada_name ?? null,
    category: row.category,
    tagline: row.tagline,
    description: row.description,
    district: row.district,
    region: row.region,
    state: row.state,
    lat: row.lat,
    lng: row.lng,
    bestTime: row.best_time,
    distanceFromCentre: row.distance_from_centre ?? null,
    howToReach: row.how_to_reach,
    entryAndTimings: row.entry_and_timings ?? null,
    timings: row.timings ?? null,
    entryFee: row.entry_fee ?? null,
    safetyNotes: row.safety_notes ?? null,
    nearbyPlaces: Array.isArray(row.nearby_places) ? row.nearby_places : [],
    isHiddenGem: Boolean(row.is_hidden_gem),
    image: row.image ?? null,
    imageCredit: row.image_credit ?? null,
    imageLicense: row.image_license ?? null,
    images,
    sources: Array.isArray(row.sources) ? row.sources : [],
    lastVerified: row.last_verified
  };
}

function mapBusiness(row: any, reviews: Review[]): Business {
  const bizReviews = reviews.filter(r => r.businessId === row.id);
  const reviewCount = bizReviews.length;
  const rating =
    reviewCount > 0
      ? Number((bizReviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount).toFixed(1))
      : null;

  const rawImages = Array.isArray(row.images) ? row.images : [];
  const images =
    rawImages.length > 0
      ? rawImages
      : row.image
        ? [
            {
              src: row.image,
              alt: row.name,
              credit: row.image_credit ?? 'Contributor',
              license: row.image_license ?? 'Reusable license',
              sourceUrl: Array.isArray(row.sources) && row.sources[0] ? row.sources[0] : '',
              lastVerified: row.last_verified ?? ''
            }
          ]
        : [];

  return {
    id: row.id,
    ownerId: row.owner_id ?? null,
    type: row.type,
    name: row.name,
    location: row.location,
    district: row.district,
    region: row.region,
    state: row.state,
    priceFrom: row.price_from ?? null,
    rating,
    reviewCount,
    verified: Boolean(row.verified),
    image: row.image ?? null,
    imageCredit: row.image_credit ?? null,
    imageLicense: row.image_license ?? null,
    images,
    description: row.description,
    phone: row.phone ?? null,
    email: row.email ?? null,
    website: row.website ?? null,
    tags: Array.isArray(row.tags) ? row.tags : [],
    sources: Array.isArray(row.sources) ? row.sources : [],
    lastVerified: row.last_verified
  };
}

function mapPackage(row: any): TravelPackage {
  return {
    id: row.id,
    businessId: row.business_id,
    title: row.title,
    days: row.days,
    price: row.price ?? null,
    priceNote: row.price_note ?? null,
    includes: Array.isArray(row.includes) ? row.includes : [],
    destinations: Array.isArray(row.destinations) ? row.destinations : [],
    sources: Array.isArray(row.sources) ? row.sources : [],
    lastVerified: row.last_verified
  };
}

function mapEvent(row: any): EventItem {
  return {
    id: row.id,
    title: row.title,
    recurrence: row.recurrence,
    dateNote: row.date_note,
    place: row.place,
    district: row.district,
    region: row.region,
    state: row.state,
    image: row.image ?? null,
    imageCredit: row.image_credit ?? null,
    imageLicense: row.image_license ?? null,
    blurb: row.blurb,
    sources: Array.isArray(row.sources) ? row.sources : [],
    lastVerified: row.last_verified
  };
}

function mapEnquiry(row: any): Enquiry {
  return {
    id: row.id,
    businessId: row.business_id,
    touristId: row.tourist_id,
    touristName: row.tourist_name,
    contact: row.contact,
    date: row.date,
    guests: row.guests,
    message: row.message ?? '',
    status: row.status,
    createdAt: row.created_at
  };
}

function mapReview(row: any): Review {
  return {
    id: row.id,
    businessId: row.business_id,
    userId: row.user_id,
    author: row.author,
    rating: row.rating,
    comment: row.comment,
    createdAt: typeof row.created_at === 'string' ? row.created_at.slice(0, 10) : ''
  };
}
/* eslint-enable @typescript-eslint/no-explicit-any */

export async function getDestinations(): Promise<Destination[]> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase.from('destinations').select('*').order('name');
  if (error) throw new Error(error.message);
  return (data ?? []).map(mapDestination);
}

export async function getDestination(id: string): Promise<Destination | null> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase.from('destinations').select('*').eq('id', id).maybeSingle();
  if (error) throw new Error(error.message);
  return data ? mapDestination(data) : null;
}

export async function getBusinesses(filters?: BusinessFilters): Promise<Business[]> {
  const supabase = getSupabaseClient();
  const [{ data: bizRows, error: bizErr }, { data: revRows, error: revErr }] = await Promise.all([
    supabase.from('businesses').select('*'),
    supabase.from('reviews').select('*')
  ]);
  if (bizErr) throw new Error(bizErr.message);
  if (revErr) throw new Error(revErr.message);

  const reviews = (revRows ?? []).map(mapReview);
  let list = (bizRows ?? []).map(row => mapBusiness(row, reviews));

  if (filters?.type && filters.type !== 'all') {
    list = list.filter(b => b.type === filters.type);
  }
  if (filters?.location) {
    const loc = filters.location.toLowerCase();
    list = list.filter(
      b => b.location.toLowerCase().includes(loc) || b.district.toLowerCase().includes(loc)
    );
  }
  if (filters?.maxPrice !== undefined) {
    list = list.filter(b => b.priceFrom === null || b.priceFrom <= filters.maxPrice!);
  }
  if (filters?.minRating !== undefined && filters.minRating > 0) {
    list = list.filter(b => b.rating !== null && b.rating >= filters.minRating!);
  }
  if (filters?.search) {
    const q = filters.search.toLowerCase();
    list = list.filter(
      b =>
        b.name.toLowerCase().includes(q) ||
        b.location.toLowerCase().includes(q) ||
        b.district.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q) ||
        b.tags.some(t => t.toLowerCase().includes(q))
    );
  }

  if (filters?.sort === 'price-asc') {
    list.sort((a, b) => (a.priceFrom ?? Infinity) - (b.priceFrom ?? Infinity));
  } else if (filters?.sort === 'price-desc') {
    list.sort((a, b) => (b.priceFrom ?? -1) - (a.priceFrom ?? -1));
  } else {
    list.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
  }

  return list;
}

export async function getBusiness(id: string): Promise<Business | null> {
  const supabase = getSupabaseClient();
  const [{ data: biz, error: bizErr }, { data: revRows, error: revErr }] = await Promise.all([
    supabase.from('businesses').select('*').eq('id', id).maybeSingle(),
    supabase.from('reviews').select('*').eq('business_id', id)
  ]);
  if (bizErr) throw new Error(bizErr.message);
  if (revErr) throw new Error(revErr.message);
  if (!biz) return null;
  return mapBusiness(biz, (revRows ?? []).map(mapReview));
}

export async function getPackages(businessId?: string): Promise<TravelPackage[]> {
  const supabase = getSupabaseClient();
  let query = supabase.from('packages').select('*');
  if (businessId) query = query.eq('business_id', businessId);
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return (data ?? []).map(mapPackage);
}

export async function getEvents(): Promise<EventItem[]> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase.from('events').select('*');
  if (error) throw new Error(error.message);
  return (data ?? []).map(mapEvent);
}

export async function getEnquiries(businessId?: string): Promise<Enquiry[]> {
  const supabase = getSupabaseClient();
  let query = supabase.from('enquiries').select('*').order('created_at', { ascending: false });
  if (businessId) query = query.eq('business_id', businessId);
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return (data ?? []).map(mapEnquiry);
}

export async function submitEnquiry(
  data: Omit<Enquiry, 'id' | 'status' | 'createdAt' | 'touristId'>
): Promise<Enquiry> {
  const supabase = getSupabaseClient();
  const {
    data: { user },
    error: authErr
  } = await supabase.auth.getUser();
  if (authErr || !user) {
    throw new Error('Please sign in first to send a booking enquiry.');
  }

  const { data: inserted, error } = await supabase
    .from('enquiries')
    .insert({
      business_id: data.businessId,
      tourist_id: user.id,
      tourist_name: data.touristName,
      contact: data.contact,
      date: data.date,
      guests: data.guests,
      message: data.message
    })
    .select('*')
    .single();

  if (error) throw new Error(error.message);
  return mapEnquiry(inserted);
}

export async function updateEnquiryStatus(
  id: string,
  status: 'pending' | 'confirmed' | 'declined'
): Promise<Enquiry | null> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from('enquiries')
    .update({ status })
    .eq('id', id)
    .select('*')
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data ? mapEnquiry(data) : null;
}

export async function getReviews(businessId: string): Promise<Review[]> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from('reviews')
    .select('*')
    .eq('business_id', businessId)
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []).map(mapReview);
}

export async function submitReview(
  data: Omit<Review, 'id' | 'createdAt' | 'userId'>
): Promise<Review> {
  const supabase = getSupabaseClient();
  const {
    data: { user },
    error: authErr
  } = await supabase.auth.getUser();
  if (authErr || !user) {
    throw new Error('Please sign in to leave a review.');
  }

  const { data: inserted, error } = await supabase
    .from('reviews')
    .upsert(
      {
        business_id: data.businessId,
        user_id: user.id,
        author: data.author,
        rating: data.rating,
        comment: data.comment
      },
      { onConflict: 'business_id,user_id' }
    )
    .select('*')
    .single();

  if (error) throw new Error(error.message);
  return mapReview(inserted);
}

export async function updateBusinessVerification(id: string, verified: boolean): Promise<void> {
  const supabase = getSupabaseClient();
  const { error } = await supabase.from('businesses').update({ verified }).eq('id', id);
  if (error) throw new Error(error.message);
}

export async function getCurrentProfile(): Promise<UserSession | null> {
  const supabase = getSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle();

  if (!profile) {
    return {
      id: user.id,
      name: (user.user_metadata?.name as string) || user.email || 'User',
      email: user.email || '',
      phone: (user.user_metadata?.phone as string) || '',
      location: (user.user_metadata?.location as string) || '',
      role: 'tourist'
    };
  }

  return {
    id: profile.id,
    name: profile.name,
    email: profile.email,
    phone: profile.phone ?? '',
    location: profile.location ?? '',
    role: profile.role as Role
  };
}

export async function signUpUser(params: {
  email: string;
  password: string;
  name: string;
  phone: string;
  location: string;
  role: Role;
  businessName?: string;
  businessAddress?: string;
  serviceType?: BusinessType;
}): Promise<{ needsEmailConfirmation: boolean; profile: UserSession | null }> {
  const supabase = getSupabaseClient();
  const safeRole: Role =
    params.role === 'agency' || params.role === 'homestay' || params.role === 'guide'
      ? params.role
      : 'tourist';

  const { data, error } = await supabase.auth.signUp({
    email: params.email,
    password: params.password,
    options: {
      data: {
        name: params.name,
        phone: params.phone,
        location: params.location,
        role: safeRole
      }
    }
  });
  if (error) throw new Error(error.message);

  // If session is active immediately and provider filled business details, create their unverified listing
  if (
    data.session &&
    data.user &&
    (params.role === 'agency' || params.role === 'homestay' || params.role === 'guide') &&
    params.businessName
  ) {
    const slug =
      params.businessName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') +
      '-' +
      data.user.id.slice(0, 6);

    await supabase.from('businesses').insert({
      id: slug,
      owner_id: data.user.id,
      type: params.serviceType ?? (params.role === 'guide' ? 'guide' : params.role),
      name: params.businessName,
      location: params.businessAddress || params.location,
      district: params.location || 'Udupi',
      region: 'Coastal Karnataka',
      state: 'Karnataka',
      price_from: null,
      verified: false,
      description: `Local ${params.serviceType ?? params.role} registered by ${params.name}.`,
      phone: params.phone || null,
      email: params.email || null,
      website: null,
      tags: ['Local Provider'],
      sources: [],
      last_verified: new Date().toISOString().slice(0, 10)
    });
  }

  return {
    needsEmailConfirmation: !data.session,
    profile: data.session ? await getCurrentProfile() : null
  };
}

export async function signInUser(email: string, password: string): Promise<UserSession | null> {
  const supabase = getSupabaseClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw new Error(error.message);
  return getCurrentProfile();
}

export async function signOutUser(): Promise<void> {
  const supabase = getSupabaseClient();
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(error.message);
}

export async function getMyBusinesses(): Promise<Business[]> {
  const supabase = getSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();
  if (!user) return [];
  const { data, error } = await supabase.from('businesses').select('*').eq('owner_id', user.id);
  if (error) throw new Error(error.message);
  return (data ?? []).map(row => mapBusiness(row, []));
}

export async function saveMyBusiness(input: {
  id?: string;
  type: BusinessType;
  name: string;
  location: string;
  district: string;
  priceFrom: number | null;
  description: string;
  phone: string | null;
  email: string | null;
  website: string | null;
  tags: string[];
}): Promise<Business> {
  const supabase = getSupabaseClient();
  const {
    data: { user },
    error: authErr
  } = await supabase.auth.getUser();
  if (authErr || !user) throw new Error('Please sign in as a provider first.');

  if (input.id) {
    const { data, error } = await supabase
      .from('businesses')
      .update({
        type: input.type,
        name: input.name,
        location: input.location,
        district: input.district,
        price_from: input.priceFrom,
        description: input.description,
        phone: input.phone,
        email: input.email,
        website: input.website,
        tags: input.tags
      })
      .eq('id', input.id)
      .eq('owner_id', user.id)
      .select('*')
      .single();
    if (error) throw new Error(error.message);
    return mapBusiness(data, []);
  }

  const slug =
    input.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') +
    '-' +
    Date.now().toString().slice(-5);

  const { data, error } = await supabase
    .from('businesses')
    .insert({
      id: slug,
      owner_id: user.id,
      type: input.type,
      name: input.name,
      location: input.location,
      district: input.district,
      region: 'Coastal Karnataka',
      state: 'Karnataka',
      price_from: input.priceFrom,
      verified: false,
      description: input.description,
      phone: input.phone,
      email: input.email,
      website: input.website,
      tags: input.tags,
      sources: [],
      last_verified: new Date().toISOString().slice(0, 10)
    })
    .select('*')
    .single();

  if (error) throw new Error(error.message);
  return mapBusiness(data, []);
}
