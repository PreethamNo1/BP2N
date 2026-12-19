'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Business } from '@/types';
import { getBusinesses, updateBusinessVerification } from '@/lib/api';

export default function AdminPage() {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBusinesses().then(data => {
      setBusinesses(data);
      setLoading(false);
    });
  }, []);

  const setVerified = async (id: string, verified: boolean) => {
    await updateBusinessVerification(id, verified);
    setBusinesses(prev => prev.map(b => (b.id === id ? { ...b, verified } : b)));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffb627]">
        Admin Panel (Skeleton)
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Business Verification &amp; Moderation</h1>
      <p className="mt-1 text-sm text-[#a1aab8]">
        Verify or reject local provider profiles (changes persist in browser storage for the demo).
      </p>

      <section className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1118]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-white/10 bg-[#07090d]/70 text-xs uppercase tracking-wider text-[#a1aab8]">
              <tr>
                <th className="px-5 py-3.5">Business</th>
                <th className="px-5 py-3.5">Type</th>
                <th className="px-5 py-3.5">Location</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-5 py-6 text-center text-[#a1aab8]">
                    Loading businesses...
                  </td>
                </tr>
              ) : (
                businesses.map(biz => (
                  <tr key={biz.id} className="hover:bg-white/[0.02]">
                    <td className="px-5 py-3.5 font-medium text-white">
                      <Link href={`/business/${biz.id}`} className="hover:text-[#ffb627]">
                        {biz.name}
                      </Link>
                    </td>
                    <td className="px-5 py-3.5 capitalize text-[#cbd5e1]">{biz.type}</td>
                    <td className="px-5 py-3.5 text-[#a1aab8]">{biz.location}</td>
                    <td className="px-5 py-3.5">
                      {biz.verified ? (
                        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                          Verified
                        </span>
                      ) : (
                        <span className="rounded-full bg-[#ffb627]/15 px-2.5 py-0.5 text-xs font-medium text-[#ffb627]">
                          Pending
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex gap-2">
                        <button
                          type="button"
                          disabled={biz.verified}
                          onClick={() => setVerified(biz.id, true)}
                          className="rounded-lg bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/30 disabled:opacity-40"
                        >
                          Verify
                        </button>
                        <button
                          type="button"
                          disabled={!biz.verified}
                          onClick={() => setVerified(biz.id, false)}
                          className="rounded-lg bg-red-500/20 px-3 py-1 text-xs font-semibold text-red-300 hover:bg-red-500/30 disabled:opacity-40"
                        >
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-8 rounded-2xl border border-dashed border-white/15 bg-[#0d1118]/70 p-6">
        <h2 className="text-lg font-semibold text-white">Reviews Moderation Queue</h2>
        <p className="mt-2 text-sm text-[#a1aab8]">
          Flagged tourist reviews and spam moderation controls will be connected here in the backend phase.
        </p>
      </section>
    </div>
  );
}
