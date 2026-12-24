'use client';

import { FormEvent, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { UserSession } from '@/types';
import { getCurrentProfile, signInUser, signOutUser } from '@/lib/api';
import SpecularButton from '@/components/reactbits/SpecularButton';
import Reveal from '@/components/ui/Reveal';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [session, setSession] = useState<UserSession | null>(null);

  useEffect(() => {
    getCurrentProfile().then(setSession).catch(() => {});
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      const profile = await signInUser(email.trim(), password);
      setSession(profile);
      if (profile?.role === 'admin') router.push('/admin');
      else if (profile?.role === 'agency' || profile?.role === 'homestay' || profile?.role === 'guide') {
        router.push('/dashboard');
      } else {
        router.push('/listings');
      }
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative isolate flex min-h-[82vh] items-center justify-center overflow-hidden px-4 py-16">
      <Reveal className="relative z-10 w-full max-w-md">
        <div className="glass-surface w-full rounded-3xl p-7 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffb627]">Account Sign In</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Welcome back</h1>
          <p className="mt-1 text-sm text-[#a1aab8]">
            Sign in with your Supabase Auth account to send enquiries, manage listings, or leave reviews.
          </p>

          {session && (
            <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-200">
              Signed in as <strong className="text-white">{session.name}</strong> ({session.role}).{' '}
              <button
                type="button"
                onClick={async () => {
                  await signOutUser();
                  setSession(null);
                  router.refresh();
                }}
                className="ml-2 underline hover:text-white"
              >
                Sign out
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {error && <p className="rounded-lg bg-red-500/15 px-3 py-2 text-xs text-red-300">{error}</p>}
            <div>
              <label htmlFor="login-email" className="block text-xs font-medium text-[#a1aab8]">
                Email
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1 w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2.5 text-sm text-white focus:border-[#ffb627] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="login-password" className="block text-xs font-medium text-[#a1aab8]">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1 w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2.5 text-sm text-white focus:border-[#ffb627] focus:outline-none"
              />
            </div>

            <SpecularButton
              type="submit"
              size="md"
              disabled={submitting}
              lineColor="#ffb627"
              tint="#ffb627"
              tintOpacity={0.14}
              className="specular-fallback w-full"
            >
              {submitting ? 'Signing in...' : 'Sign In'}
            </SpecularButton>
          </form>

          <p className="mt-6 text-center text-xs text-[#a1aab8]">
            New to Udupi Explorer?{' '}
            <Link href="/register" className="font-medium text-[#ffb627] hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </Reveal>
    </div>
  );
}
