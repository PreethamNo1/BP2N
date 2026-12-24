'use client';

import { FormEvent, useEffect, useState } from 'react';
import Link from 'next/link';
import type { Business, BusinessType, Enquiry, UserSession } from '@/types';
import {
  getBusinesses,
  getCurrentProfile,
  getEnquiries,
  getMyBusinesses,
  saveMyBusiness,
  updateEnquiryStatus
} from '@/lib/api';
import Reveal from '@/components/ui/Reveal';
import SpecularButton from '@/components/reactbits/SpecularButton';

const STATUS_BADGE: Record<Enquiry['status'], string> = {
  pending: 'bg-[#ffb627]/15 text-[#ffb627] border-[#ffb627]/30',
  confirmed: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  declined: 'bg-red-500/15 text-red-300 border-red-500/30'
};

export default function DashboardPage() {
  const [user, setUser] = useState<UserSession | null>(null);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [allBusinesses, setAllBusinesses] = useState<Business[]>([]);
  const [myBusinesses, setMyBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Provider create/edit form state
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [bizType, setBizType] = useState<BusinessType>('agency');
  const [bizName, setBizName] = useState('');
  const [bizLocation, setBizLocation] = useState('');
  const [bizDistrict, setBizDistrict] = useState('Udupi');
  const [bizPrice, setBizPrice] = useState('');
  const [bizPhone, setBizPhone] = useState('');
  const [bizEmail, setBizEmail] = useState('');
  const [bizWebsite, setBizWebsite] = useState('');
  const [bizDescription, setBizDescription] = useState('');
  const [bizTags, setBizTags] = useState('');
  const [savingBiz, setSavingBiz] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const profile = await getCurrentProfile();
        if (!active) return;
        setUser(profile);
        if (!profile) {
          setLoading(false);
          return;
        }
        const [enqs, bizList, mine] = await Promise.all([
          getEnquiries(),
          getBusinesses(),
          getMyBusinesses()
        ]);
        if (!active) return;
        setEnquiries(enqs);
        setAllBusinesses(bizList);
        setMyBusinesses(mine);

        if (mine.length > 0) {
          const first = mine[0];
          setEditingId(first.id);
          setBizType(first.type);
          setBizName(first.name);
          setBizLocation(first.location);
          setBizDistrict(first.district);
          setBizPrice(first.priceFrom !== null ? String(first.priceFrom) : '');
          setBizPhone(first.phone ?? '');
          setBizEmail(first.email ?? '');
          setBizWebsite(first.website ?? '');
          setBizDescription(first.description);
          setBizTags(first.tags.join(', '));
        } else if (profile.role === 'agency' || profile.role === 'homestay' || profile.role === 'guide') {
          setBizType(profile.role === 'guide' ? 'guide' : profile.role);
        }
      } catch (err) {
        if (active) setError(err instanceof Error ? err.message : 'Unable to load dashboard.');
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const handleStatus = async (id: string, status: 'confirmed' | 'declined') => {
    setError('');
    try {
      const updated = await updateEnquiryStatus(id, status);
      if (updated) {
        setEnquiries(prev => prev.map(item => (item.id === id ? updated : item)));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update enquiry status.');
    }
  };

  const handleSaveBusiness = async (e: FormEvent) => {
    e.preventDefault();
    setSavingBiz(true);
    setError('');
    setSavedNotice('');
    try {
      const saved = await saveMyBusiness({
        id: editingId,
        type: bizType,
        name: bizName.trim(),
        location: bizLocation.trim(),
        district: bizDistrict.trim() || 'Udupi',
        priceFrom: bizPrice.trim() ? Number(bizPrice) : null,
        description: bizDescription.trim(),
        phone: bizPhone.trim() || null,
        email: bizEmail.trim() || null,
        website: bizWebsite.trim() || null,
        tags: bizTags
          .split(',')
          .map(t => t.trim())
          .filter(Boolean)
      });
      setEditingId(saved.id);
      setMyBusinesses([saved]);
      setSavedNotice('Business listing saved! An admin can now verify it in the Admin Panel.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save business listing.');
    } finally {
      setSavingBiz(false);
    }
  };

  const bizNameById = (businessId: string) =>
    allBusinesses.find(b => b.id === businessId)?.name ?? businessId;

  const isProvider =
    user?.role === 'agency' || user?.role === 'homestay' || user?.role === 'guide' || user?.role === 'admin';

  if (loading) {
    return <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-[#a1aab8]">Loading dashboard...</div>;
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="glass-surface rounded-3xl p-8">
          <h1 className="text-3xl font-semibold text-white">Sign in to view your dashboard</h1>
          <p className="mt-2 text-sm text-[#a1aab8]">
            Tourists can track enquiry statuses here, and providers can manage listings &amp; incoming requests.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/login"
              className="rounded-xl bg-[#ffb627] px-5 py-2.5 text-sm font-semibold text-[#07090d]"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="rounded-xl border border-white/15 px-5 py-2.5 text-sm font-medium text-white"
            >
              Create Account
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Reveal>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffb627]">
              {isProvider ? 'Provider Portal' : 'Traveller Portal'} · {user.role}
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
              {isProvider ? 'Provider Dashboard' : 'My Enquiries'}
            </h1>
            <p className="mt-1 text-sm text-[#a1aab8]">
              Signed in as <span className="text-white">{user.name}</span> ({user.email}).
            </p>
          </div>
          <Link
            href="/listings"
            className="self-start rounded-xl border border-white/15 px-4 py-2 text-xs font-medium text-white hover:bg-white/5"
          >
            Browse listings →
          </Link>
        </div>
      </Reveal>

      {error && <p className="mt-6 rounded-xl bg-red-500/15 px-4 py-3 text-sm text-red-300">{error}</p>}

      {/* Provider: Create / Edit Business Listing */}
      {isProvider && (
        <Reveal delay={60}>
          <section className="glass-surface mt-8 rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-semibold text-white">
                {editingId ? 'Edit Your Business Listing' : 'Create Your Business Listing'}
              </h2>
              {myBusinesses[0] && (
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    myBusinesses[0].verified
                      ? 'bg-emerald-500/15 text-emerald-300'
                      : 'bg-[#ffb627]/15 text-[#ffb627]'
                  }`}
                >
                  {myBusinesses[0].verified ? 'Verified' : 'Pending Admin Verification'}
                </span>
              )}
            </div>

            {savedNotice && (
              <p className="mt-3 rounded-lg bg-emerald-500/15 px-3 py-2 text-xs text-emerald-200">{savedNotice}</p>
            )}

            <form onSubmit={handleSaveBusiness} className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="biz-name" className="block text-xs font-medium text-[#a1aab8]">
                  Business name
                </label>
                <input
                  id="biz-name"
                  type="text"
                  required
                  value={bizName}
                  onChange={e => setBizName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2 text-sm text-white focus:border-[#ffb627] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="biz-type" className="block text-xs font-medium text-[#a1aab8]">
                  Service type
                </label>
                <select
                  id="biz-type"
                  value={bizType}
                  onChange={e => setBizType(e.target.value as BusinessType)}
                  className="mt-1 w-full rounded-xl border border-white/10 bg-[#07090d] px-3 py-2 text-sm text-white focus:border-[#ffb627] focus:outline-none"
                >
                  <option value="agency">Travel Agency</option>
                  <option value="homestay">Homestay</option>
                  <option value="guide">Local Guide</option>
                  <option value="cultural">Cultural Business</option>
                </select>
              </div>
              <div>
                <label htmlFor="biz-loc" className="block text-xs font-medium text-[#a1aab8]">
                  Address / Location
                </label>
                <input
                  id="biz-loc"
                  type="text"
                  required
                  value={bizLocation}
                  onChange={e => setBizLocation(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2 text-sm text-white focus:border-[#ffb627] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="biz-dist" className="block text-xs font-medium text-[#a1aab8]">
                  District
                </label>
                <input
                  id="biz-dist"
                  type="text"
                  required
                  value={bizDistrict}
                  onChange={e => setBizDistrict(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2 text-sm text-white focus:border-[#ffb627] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="biz-price" className="block text-xs font-medium text-[#a1aab8]">
                  Starting price in INR (optional)
                </label>
                <input
                  id="biz-price"
                  type="number"
                  min={0}
                  value={bizPrice}
                  onChange={e => setBizPrice(e.target.value)}
                  placeholder="Leave blank for 'Ask for quote'"
                  className="mt-1 w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2 text-sm text-white focus:border-[#ffb627] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="biz-phone" className="block text-xs font-medium text-[#a1aab8]">
                  Public phone (optional)
                </label>
                <input
                  id="biz-phone"
                  type="text"
                  value={bizPhone}
                  onChange={e => setBizPhone(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2 text-sm text-white focus:border-[#ffb627] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="biz-email" className="block text-xs font-medium text-[#a1aab8]">
                  Public email (optional)
                </label>
                <input
                  id="biz-email"
                  type="email"
                  value={bizEmail}
                  onChange={e => setBizEmail(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2 text-sm text-white focus:border-[#ffb627] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="biz-web" className="block text-xs font-medium text-[#a1aab8]">
                  Website URL (optional)
                </label>
                <input
                  id="biz-web"
                  type="url"
                  value={bizWebsite}
                  onChange={e => setBizWebsite(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2 text-sm text-white focus:border-[#ffb627] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="biz-tags" className="block text-xs font-medium text-[#a1aab8]">
                  Tags (comma separated)
                </label>
                <input
                  id="biz-tags"
                  type="text"
                  value={bizTags}
                  onChange={e => setBizTags(e.target.value)}
                  placeholder="Malpe, Homestay, Heritage Walk"
                  className="mt-1 w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2 text-sm text-white focus:border-[#ffb627] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="biz-desc" className="block text-xs font-medium text-[#a1aab8]">
                  Description
                </label>
                <textarea
                  id="biz-desc"
                  rows={3}
                  required
                  value={bizDescription}
                  onChange={e => setBizDescription(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2 text-sm text-white focus:border-[#ffb627] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <SpecularButton
                  type="submit"
                  size="sm"
                  disabled={savingBiz}
                  lineColor="#ffb627"
                  className="specular-fallback"
                >
                  {savingBiz ? 'Saving...' : editingId ? 'Save Changes' : 'Publish Listing'}
                </SpecularButton>
              </div>
            </form>
          </section>
        </Reveal>
      )}

      {/* Enquiries (Tourists see own; Providers see incoming for their business) */}
      <Reveal delay={90}>
        <section className="glass-surface mt-8 rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-white">
            {isProvider ? `Enquiries (${enquiries.length})` : `Your Sent Enquiries (${enquiries.length})`}
          </h2>
          {enquiries.length === 0 ? (
            <p className="mt-4 text-sm text-[#a1aab8]">
              No enquiries yet.{' '}
              {!isProvider && (
                <Link href="/listings" className="text-[#ffb627] underline">
                  Browse providers to send an enquiry
                </Link>
              )}
            </p>
          ) : (
            <div className="mt-5 space-y-4">
              {enquiries.map(enq => {
                const isOwnerForBiz = myBusinesses.some(b => b.id === enq.businessId) || user.role === 'admin';
                return (
                  <div
                    key={enq.id}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-[#07090d] p-4 sm:flex-row sm:items-center"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-white">{enq.touristName}</span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${STATUS_BADGE[enq.status]}`}
                        >
                          {enq.status}
                        </span>
                      </div>
                      <p className="text-xs text-[#ffb627]">{bizNameById(enq.businessId)}</p>
                      <p className="text-xs text-[#a1aab8]">
                        Date: {enq.date} · Guests: {enq.guests} · Contact: {enq.contact}
                      </p>
                      {enq.message && <p className="pt-1 text-sm text-[#cbd5e1]">{enq.message}</p>}
                    </div>

                    {isOwnerForBiz && (
                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          disabled={enq.status === 'confirmed'}
                          onClick={() => handleStatus(enq.id, 'confirmed')}
                          className="rounded-xl bg-emerald-500/20 px-3.5 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/30 disabled:opacity-40"
                        >
                          Accept
                        </button>
                        <button
                          type="button"
                          disabled={enq.status === 'declined'}
                          onClick={() => handleStatus(enq.id, 'declined')}
                          className="rounded-xl bg-red-500/20 px-3.5 py-2 text-xs font-semibold text-red-300 hover:bg-red-500/30 disabled:opacity-40"
                        >
                          Decline
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </Reveal>
    </div>
  );
}
