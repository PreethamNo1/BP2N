'use client';

import { FormEvent, useEffect, useState } from 'react';
import Link from 'next/link';
import type { Business, Enquiry, Review, TravelPackage, UserSession } from '@/types';
import { getCurrentProfile, getReviews, submitEnquiry, submitReview } from '@/lib/api';
import PeekRating from '@/components/reactbits/PeekRating';
import SpecularButton from '@/components/reactbits/SpecularButton';
import Reveal from '@/components/ui/Reveal';
import SafeImage from '@/components/ui/SafeImage';

interface BusinessDetailClientProps {
  business: Business;
  packages: TravelPackage[];
}

export default function BusinessDetailClient({ business, packages }: BusinessDetailClientProps) {
  const [user, setUser] = useState<UserSession | null>(null);

  // Enquiry form state
  const [touristName, setTouristName] = useState('');
  const [contact, setContact] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState(2);
  const [message, setMessage] = useState('');
  const [submittingEnquiry, setSubmittingEnquiry] = useState(false);
  const [submittedEnquiry, setSubmittedEnquiry] = useState<Enquiry | null>(null);
  const [enquiryError, setEnquiryError] = useState('');

  // Review form state
  const [reviews, setReviews] = useState<Review[]>([]);
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewError, setReviewError] = useState('');

  useEffect(() => {
    getReviews(business.id).then(setReviews).catch(() => {});
    getCurrentProfile()
      .then(profile => {
        setUser(profile);
        if (profile) {
          setTouristName(prev => prev || profile.name);
          setContact(prev => prev || profile.phone || profile.email);
          setAuthor(prev => prev || profile.name);
        }
      })
      .catch(() => {});
  }, [business.id]);

  const handleEnquiry = async (e: FormEvent) => {
    e.preventDefault();
    if (!touristName.trim() || !contact.trim() || !date) return;
    setSubmittingEnquiry(true);
    setEnquiryError('');
    try {
      const created = await submitEnquiry({
        businessId: business.id,
        touristName: touristName.trim(),
        contact: contact.trim(),
        date,
        guests,
        message: message.trim()
      });
      setSubmittedEnquiry(created);
      setDate('');
      setGuests(2);
      setMessage('');
    } catch (err) {
      setEnquiryError(err instanceof Error ? err.message : 'Unable to send enquiry.');
    } finally {
      setSubmittingEnquiry(false);
    }
  };

  const handleReview = async (e: FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim() || rating < 1) return;
    setSubmittingReview(true);
    setReviewError('');
    try {
      const created = await submitReview({
        businessId: business.id,
        author: author.trim(),
        rating,
        comment: comment.trim()
      });
      setReviews(prev => {
        const withoutMine = prev.filter(r => r.id !== created.id && r.userId !== created.userId);
        return [created, ...withoutMine];
      });
      setComment('');
      setRating(5);
    } catch (err) {
      setReviewError(err instanceof Error ? err.message : 'Unable to submit review.');
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/listings" className="text-xs font-medium text-[#ffb627] hover:underline">
        ← Back to all listings
      </Link>

      {/* Photo Header */}
      <Reveal>
        <div className="glass-surface mt-4 overflow-hidden rounded-3xl">
        <div className="relative h-64 w-full bg-gradient-to-br from-[#11192b] via-[#0d1422] to-[#07090d] sm:h-80">
          <SafeImage
            src={business.image}
            alt={business.name}
            placeholderLabel={`${business.district} · ${business.state}`}
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07090d] via-[#07090d]/40 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#ffb627] px-3 py-1 text-xs font-semibold capitalize text-[#07090d]">
                  {business.type}
                </span>
                {business.id.startsWith('kstdc-') ? (
                  <span className="rounded-full bg-[#2f6bff]/25 px-3 py-1 text-xs font-medium text-blue-200 backdrop-blur-sm">
                    Official public information
                  </span>
                ) : (
                  business.verified && (
                    <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-medium text-emerald-300 backdrop-blur-sm">
                      Verified listing
                    </span>
                  )
                )}
              </div>
              <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">{business.name}</h1>
              <p className="mt-1 text-sm text-[#cbd5e1]">
                {business.location} · {business.district}, {business.state}
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-[#07090d]/85 px-4 py-3 backdrop-blur-md">
              <p className="text-xs text-[#a1aab8]">Published tariff</p>
              <p className="text-2xl font-semibold text-[#ffb627]">
                {business.priceFrom !== null
                  ? `From ₹${business.priceFrom.toLocaleString('en-IN')}`
                  : 'Price on request'}
              </p>
            </div>
          </div>
        </div>
      </div>
      </Reveal>

      {/* Main Content + Enquiry Sidebar */}
      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          {/* Overview */}
          <section className="glass-surface rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-2xl font-semibold text-white">About</h2>
              <div className="flex items-center gap-2">
                {reviews.length > 0 ? (
                  <>
                    <PeekRating
                      value={Math.round(reviews.reduce((s, r) => s + r.rating, 0) / reviews.length)}
                      readOnly
                      showTip={false}
                      size={20}
                    />
                    <span className="text-sm text-[#a1aab8]">
                      {(reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)} ({reviews.length}{' '}
                      reviews)
                    </span>
                  </>
                ) : (
                  <span className="text-sm text-[#a1aab8]">No reviews yet — rate below</span>
                )}
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#cbd5e1]">{business.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {business.tags.map(tag => (
                <span
                  key={tag}
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/85"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-6 grid gap-3 border-t border-white/10 pt-4 text-sm sm:grid-cols-3">
              <div>
                <span className="text-xs text-[#a1aab8]">Official Phone</span>
                <p className="font-medium text-white">{business.phone ?? 'Contact via enquiry'}</p>
              </div>
              <div>
                <span className="text-xs text-[#a1aab8]">Official Email</span>
                <p className="font-medium text-white">{business.email ?? 'Contact via enquiry'}</p>
              </div>
              <div>
                <span className="text-xs text-[#a1aab8]">Verified Sources</span>
                <div className="mt-0.5 flex flex-wrap gap-2">
                  {business.sources.map(src => (
                    <a
                      key={src}
                      href={src}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-xs font-medium text-[#ffb627] hover:underline"
                    >
                      Source ↗
                    </a>
                  ))}
                  <span className="text-[11px] text-white/50">({business.lastVerified})</span>
                </div>
              </div>
            </div>
          </section>

          {/* Packages */}
          {packages.length > 0 && (
            <section className="glass-surface rounded-2xl p-6">
              <h2 className="text-2xl font-semibold text-white">Published Packages</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {packages.map(pkg => (
                  <div key={pkg.id} className="rounded-xl border border-white/10 bg-[#07090d] p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-base font-semibold text-white">{pkg.title}</h3>
                      <span className="shrink-0 text-sm font-semibold text-[#ffb627]">
                        {pkg.price !== null ? `₹${pkg.price.toLocaleString('en-IN')}` : 'Ask for quote'}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#a1aab8]">
                      {pkg.days} {pkg.days === 1 ? 'Day' : 'Days'}
                    </p>
                    {pkg.priceNote && <p className="mt-1 text-[11px] text-white/60">{pkg.priceNote}</p>}
                    <ul className="mt-3 space-y-1 text-xs text-[#cbd5e1]">
                      {pkg.includes.map(inc => (
                        <li key={inc}>• {inc}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Map Placeholder */}
          <section className="glass-surface rounded-2xl border-dashed p-6">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-semibold text-white">Location &amp; Directions</h2>
                <p className="mt-1 text-sm text-[#a1aab8]">
                  Base point: <span className="text-white">{business.location}</span> (Interactive Leaflet +
                  OpenStreetMap view arrives in the next round).
                </p>
              </div>
              <Link
                href="/map"
                className="rounded-xl border border-white/15 px-4 py-2 text-xs font-medium text-[#ffb627] hover:bg-white/5"
              >
                Open Map Preview →
              </Link>
            </div>
          </section>

          {/* Reviews + Add Review Form */}
          <section className="glass-surface rounded-2xl p-6">
            <h2 className="text-2xl font-semibold text-white">Traveller Reviews ({reviews.length})</h2>

            <div className="mt-4 space-y-4">
              {reviews.length === 0 ? (
                <p className="text-sm text-[#a1aab8]">No reviews yet. Be the first to share your experience!</p>
              ) : (
                reviews.map(rev => (
                  <div key={rev.id} className="rounded-xl border border-white/10 bg-[#07090d] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-white">{rev.author}</span>
                      <span className="text-xs text-[#a1aab8]">{rev.createdAt}</span>
                    </div>
                    <div className="mt-1">
                      <PeekRating value={rev.rating} readOnly showTip={false} size={16} />
                    </div>
                    <p className="mt-2 text-sm text-[#cbd5e1]">{rev.comment}</p>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handleReview} className="mt-8 border-t border-white/10 pt-6">
              <h3 className="text-lg font-semibold text-white">Leave a Review</h3>
              {user && business.ownerId && user.id === business.ownerId ? (
                <p className="mt-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-[#cbd5e1]">
                  Owners cannot review their own business.
                </p>
              ) : (
                <>
              {!user && (
                <p className="mt-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-[#cbd5e1]">
                  Please{' '}
                  <Link href="/login" className="font-semibold text-[#ffb627] underline">
                    sign in
                  </Link>{' '}
                  to post a review (one review per account per business).
                </p>
              )}
              {reviewError && (
                <p className="mt-2 rounded-lg bg-red-500/15 px-3 py-2 text-xs text-red-300">{reviewError}</p>
              )}
              <div className="mt-2">
                <PeekRating
                  value={rating}
                  onChange={setRating}
                  labels={['Poor', 'Fair', 'Good', 'Great', 'Superb']}
                  size={28}
                  ariaLabel="Rate this business"
                />
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={author}
                  onChange={e => setAuthor(e.target.value)}
                  placeholder="Your name"
                  aria-label="Your name"
                  className="rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748b] focus:border-[#ffb627] focus:outline-none"
                />
              </div>
              <textarea
                required
                rows={3}
                value={comment}
                onChange={e => setComment(e.target.value)}
                placeholder="Share what stood out about this service..."
                aria-label="Review comment"
                className="mt-3 w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748b] focus:border-[#ffb627] focus:outline-none"
              />
              <div className="mt-4">
                <SpecularButton
                  type="submit"
                  size="sm"
                  disabled={submittingReview}
                  lineColor="#ffb627"
                  className="specular-fallback"
                >
                  {submittingReview ? 'Posting...' : 'Post Review'}
                </SpecularButton>
              </div>
                </>
              )}
            </form>
          </section>
        </div>

        {/* Enquiry / Booking Form (only for owner-claimed listings) */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="glass-surface rounded-2xl p-6">
            {!business.ownerId ? (
              <>
                <h2 className="text-2xl font-semibold text-white">Contact &amp; Enquiries</h2>
                <p className="mt-2 text-xs text-[#a1aab8]">
                  {business.id.startsWith('kstdc-')
                    ? 'Official public information — please contact the operator directly using the details below.'
                    : 'Direct portal enquiries are enabled once the owner claims and connects their account.'}
                </p>
                {business.phone || business.website ? (
                  <div className="mt-5 space-y-3">
                    {business.phone && (
                      <div className="rounded-xl border border-white/10 bg-[#07090d] p-3.5">
                        <p className="text-[11px] uppercase tracking-wider text-[#a1aab8]">Phone</p>
                        <a
                          href={`tel:${business.phone.replace(/\s+/g, '')}`}
                          className="mt-0.5 block text-sm font-semibold text-[#ffb627] hover:underline"
                        >
                          {business.phone}
                        </a>
                      </div>
                    )}
                    {business.website && (
                      <div className="rounded-xl border border-white/10 bg-[#07090d] p-3.5">
                        <p className="text-[11px] uppercase tracking-wider text-[#a1aab8]">Official Website</p>
                        <a
                          href={business.website}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="mt-0.5 block truncate text-sm font-semibold text-[#ffb627] hover:underline"
                        >
                          {business.website} ↗
                        </a>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="mt-5 rounded-xl border border-white/10 bg-[#07090d] p-4 text-sm text-[#cbd5e1]">
                    Enquiries not available yet.
                  </p>
                )}
              </>
            ) : (
              <>
            <h2 className="text-2xl font-semibold text-white">Send Booking Enquiry</h2>
            <p className="mt-1 text-xs text-[#a1aab8]">
              Enquiries are saved to Supabase so the provider can review them and update confirmation status.
            </p>
            {!user && !submittedEnquiry && (
              <p className="mt-3 rounded-lg border border-[#ffb627]/30 bg-[#ffb627]/10 px-3 py-2 text-xs text-[#ffb627]">
                <Link href="/login" className="font-semibold underline">
                  Sign in
                </Link>{' '}
                or{' '}
                <Link href="/register" className="font-semibold underline">
                  register
                </Link>{' '}
                before sending an enquiry.
              </p>
            )}
            {enquiryError && (
              <p className="mt-3 rounded-lg bg-red-500/15 px-3 py-2 text-xs text-red-300">{enquiryError}</p>
            )}

            {submittedEnquiry ? (
              <div className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm">
                <p className="font-semibold text-emerald-300">Enquiry Sent!</p>
                <p className="mt-1 text-xs text-[#cbd5e1]">
                  Reference: <span className="font-mono text-white">{submittedEnquiry.id}</span>
                </p>
                <p className="mt-1 text-xs text-[#cbd5e1]">
                  Status:{' '}
                  <span className="rounded bg-[#ffb627]/20 px-2 py-0.5 font-semibold capitalize text-[#ffb627]">
                    {submittedEnquiry.status}
                  </span>
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link
                    href="/dashboard"
                    className="rounded-lg bg-[#ffb627] px-3 py-1.5 text-xs font-semibold text-[#07090d]"
                  >
                    Track in Dashboard →
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSubmittedEnquiry(null)}
                    className="rounded-lg border border-white/15 px-3 py-1.5 text-xs text-white"
                  >
                    Send another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleEnquiry} className="mt-5 space-y-3.5">
                <div>
                  <label htmlFor="enq-name" className="block text-xs font-medium text-[#a1aab8]">
                    Your name
                  </label>
                  <input
                    id="enq-name"
                    type="text"
                    required
                    value={touristName}
                    onChange={e => setTouristName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-1 w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2.5 text-sm text-white focus:border-[#ffb627] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="enq-contact" className="block text-xs font-medium text-[#a1aab8]">
                    Phone or email
                  </label>
                  <input
                    id="enq-contact"
                    type="text"
                    required
                    value={contact}
                    onChange={e => setContact(e.target.value)}
                    placeholder="+91 90000 00000 or email"
                    className="mt-1 w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2.5 text-sm text-white focus:border-[#ffb627] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="enq-date" className="block text-xs font-medium text-[#a1aab8]">
                      Preferred date
                    </label>
                    <input
                      id="enq-date"
                      type="date"
                      required
                      value={date}
                      onChange={e => setDate(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-white/10 bg-[#07090d] px-3 py-2.5 text-sm text-white focus:border-[#ffb627] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="enq-guests" className="block text-xs font-medium text-[#a1aab8]">
                      Guests
                    </label>
                    <input
                      id="enq-guests"
                      type="number"
                      min={1}
                      max={30}
                      value={guests}
                      onChange={e => setGuests(Number(e.target.value))}
                      className="mt-1 w-full rounded-xl border border-white/10 bg-[#07090d] px-3 py-2.5 text-sm text-white focus:border-[#ffb627] focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="enq-msg" className="block text-xs font-medium text-[#a1aab8]">
                    Message / requirements
                  </label>
                  <textarea
                    id="enq-msg"
                    rows={3}
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    placeholder="Pickup point, preferred itinerary, or special requests..."
                    className="mt-1 w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2.5 text-sm text-white focus:border-[#ffb627] focus:outline-none"
                  />
                </div>
                <SpecularButton
                  type="submit"
                  size="md"
                  disabled={submittingEnquiry}
                  lineColor="#ffb627"
                  tint="#ffb627"
                  tintOpacity={0.14}
                  className="specular-fallback w-full"
                >
                  {submittingEnquiry ? 'Sending...' : 'Send enquiry'}
                </SpecularButton>
              </form>
            )}
              </>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
