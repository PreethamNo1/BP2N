'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Business, UserSession } from '@/types';
import { getBusinesses, getCurrentProfile, updateBusinessVerification } from '@/lib/api';
import Reveal from '@/components/ui/Reveal';

export default function AdminPage() {
  const [user, setUser] = useState<UserSession | null>(null);
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([getCurrentProfile(), getBusinesses()])
      .then(([profile, data]) => {
        setUser(profile);
        setBusinesses(data);
      })
      .catch(err => setError(err instanceof Error ? err.message : 'Unable to load admin panel.'))
      .finally(() => setLoading(false));
  }, []);

  const setVerified = async (id: string, verified: boolean) => {
    setError('');
    try {
      await updateBusinessVerification(id, verified);
      setBusinesses(prev => prev.map(b => (b.id === id ? { ...b, verified } : b)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Only admin accounts can verify businesses.');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffb627]">
          Admin Panel
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
          Business Verification &amp; Moderation
        </h1>
        <p className="mt-1 text-sm text-[#a1aab8]">
          Only accounts with the <code className="text-white">admin</code> role can verify or unverify listings under
          Supabase RLS.
        </p>
      </Reveal>

      {!loading && user?.role !== 'admin' && (
        <div className="mt-6 rounded-xl border border-[#ffb627]/30 bg-[#ffb627]/10 p-4 text-xs text-[#ffb627]">
          {user ? (
            <>
              Signed in as <strong>{user.name}</strong> ({user.role}). Sign in with an <strong>admin</strong> account
              to modify verification status.
            </>
          ) : (
            <>
              Not signed in.{' '}
              <Link href="/login" className="font-semibold underline">
                Sign in as an admin
              </Link>{' '}
              to verify businesses.
            </>
          )}
        </div>
      )}

      {error && <p className="mt-4 rounded-xl bg-red-500/15 px-4 py-3 text-sm text-red-300">{error}</p>}

      <Reveal delay={70}>
        <section className="glass-surface mt-8 overflow-hidden rounded-2xl">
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
                            disabled={biz.verified || user?.role !== 'admin'}
                            onClick={() => setVerified(biz.id, true)}
                            className="rounded-lg bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/30 disabled:opacity-40"
                          >
                            Verify
                          </button>
                          <button
                            type="button"
                            disabled={!biz.verified || user?.role !== 'admin'}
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
      </Reveal>

      <Reveal delay={120}>
        <section className="glass-surface mt-8 rounded-2xl border-dashed p-6">
          <h2 className="text-lg font-semibold text-white">Reviews Moderation Queue</h2>
          <p className="mt-2 text-sm text-[#a1aab8]">
            Admin accounts can delete flagged reviews directly via Supabase RLS policies on <code className="text-white">public.reviews</code>.
          </p>
        </section>
      </Reveal>
    </div>
  );
}
