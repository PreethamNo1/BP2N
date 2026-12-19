'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Business, Enquiry } from '@/types';
import { getBusinesses, getEnquiries, updateEnquiryStatus } from '@/lib/api';

const STATUS_BADGE: Record<Enquiry['status'], string> = {
  pending: 'bg-[#ffb627]/15 text-[#ffb627] border-[#ffb627]/30',
  confirmed: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  declined: 'bg-red-500/15 text-red-300 border-red-500/30'
};

export default function DashboardPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getEnquiries(), getBusinesses()]).then(([enqs, biz]) => {
      setEnquiries(enqs);
      setBusinesses(biz);
      setLoading(false);
    });
  }, []);

  const handleStatus = async (id: string, status: 'confirmed' | 'declined') => {
    const updated = await updateEnquiryStatus(id, status);
    if (updated) {
      setEnquiries(prev => prev.map(item => (item.id === id ? updated : item)));
    }
  };

  const bizName = (businessId: string) =>
    businesses.find(b => b.id === businessId)?.name ?? businessId;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffb627]">
            Provider Portal (Skeleton)
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Provider Dashboard</h1>
          <p className="mt-1 text-sm text-[#a1aab8]">
            Manage incoming tourist enquiries — Accept or Decline updates the status in local storage.
          </p>
        </div>
        <Link
          href="/listings"
          className="self-start rounded-xl border border-white/15 px-4 py-2 text-xs font-medium text-white hover:bg-white/5"
        >
          Send a test enquiry →
        </Link>
      </div>

      {/* Incoming Enquiries */}
      <section className="mt-8 rounded-2xl border border-white/10 bg-[#0d1118] p-6">
        <h2 className="text-xl font-semibold text-white">Incoming Enquiries ({enquiries.length})</h2>
        {loading ? (
          <p className="mt-4 text-sm text-[#a1aab8]">Loading enquiries...</p>
        ) : enquiries.length === 0 ? (
          <p className="mt-4 text-sm text-[#a1aab8]">No enquiries yet.</p>
        ) : (
          <div className="mt-5 space-y-4">
            {enquiries.map(enq => (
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
                  <p className="text-xs text-[#ffb627]">{bizName(enq.businessId)}</p>
                  <p className="text-xs text-[#a1aab8]">
                    Date: {enq.date} · Guests: {enq.guests} · Contact: {enq.contact}
                  </p>
                  {enq.message && <p className="pt-1 text-sm text-[#cbd5e1]">{enq.message}</p>}
                </div>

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
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Empty state placeholders for Listings & Reviews */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-dashed border-white/15 bg-[#0d1118]/70 p-6">
          <h2 className="text-lg font-semibold text-white">Your Service Listings</h2>
          <p className="mt-2 text-sm text-[#a1aab8]">
            Package &amp; pricing editor will connect here once backend authentication is added.
          </p>
        </section>
        <section className="rounded-2xl border border-dashed border-white/15 bg-[#0d1118]/70 p-6">
          <h2 className="text-lg font-semibold text-white">Recent Customer Reviews</h2>
          <p className="mt-2 text-sm text-[#a1aab8]">
            Provider replies and review analytics will appear here in the full release.
          </p>
        </section>
      </div>
    </div>
  );
}
