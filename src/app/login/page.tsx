'use client';

import { FormEvent, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { Role, UserSession } from '@/types';
import { clearSession, getSession, saveSession } from '@/lib/api';
import LineSpiral from '@/components/reactbits/LineSpiral';
import SpecularButton from '@/components/reactbits/SpecularButton';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<Role>('tourist');
  const [error, setError] = useState('');
  const [session, setSession] = useState<UserSession | null>(null);

  useEffect(() => {
    setSession(getSession());
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Please enter your email or phone.');
      return;
    }
    const next: UserSession = {
      name: email.split('@')[0] || 'Demo User',
      email: email.trim(),
      phone: '+91 90000 00000',
      location: 'Udupi',
      role
    };
    saveSession(next);
    setSession(next);
    setError('');
    if (role === 'admin') router.push('/admin');
    else if (role === 'agency' || role === 'homestay' || role === 'guide') router.push('/dashboard');
    else router.push('/listings');
  };

  return (
    <div className="linespiral-fallback relative isolate flex min-h-[82vh] items-center justify-center overflow-hidden px-4 py-16">
      <div className="pointer-events-none absolute inset-0 z-0">
        <LineSpiral
          colors={['#fff4e0', '#ffb627', '#2f6bff']}
          brightness={0.45}
          glow={0.4}
          speed={0.5}
          opacity={0.7}
        />
        <div className="absolute inset-0 bg-[#07090d]/70" aria-hidden="true" />
      </div>

      <div className="relative z-10 w-full max-w-md rounded-3xl border border-white/15 bg-[#0d1118]/90 p-7 backdrop-blur-md sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffb627]">Demo Sign In</p>
        <h1 className="mt-2 text-3xl font-semibold text-white">Welcome back</h1>
        <p className="mt-1 text-sm text-[#a1aab8]">
          Prototype front-end sign-in stored locally in your browser.
        </p>

        {session && (
          <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-200">
            Signed in as <strong className="text-white">{session.name}</strong> ({session.role}).{' '}
            <button
              type="button"
              onClick={() => {
                clearSession();
                setSession(null);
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
              Email or phone
            </label>
            <input
              id="login-email"
              type="text"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.test"
              className="mt-1 w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2.5 text-sm text-white focus:border-[#ffb627] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="login-role" className="block text-xs font-medium text-[#a1aab8]">
              Demo role
            </label>
            <select
              id="login-role"
              value={role}
              onChange={e => setRole(e.target.value as Role)}
              className="mt-1 w-full rounded-xl border border-white/10 bg-[#07090d] px-3 py-2.5 text-sm text-white focus:border-[#ffb627] focus:outline-none"
            >
              <option value="tourist">Tourist</option>
              <option value="agency">Travel Agency</option>
              <option value="homestay">Homestay Owner</option>
              <option value="guide">Tour Guide / Cultural Business</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <SpecularButton
            type="submit"
            size="md"
            lineColor="#ffb627"
            tint="#ffb627"
            tintOpacity={0.14}
            className="specular-fallback w-full"
          >
            Sign In
          </SpecularButton>
        </form>

        <p className="mt-6 text-center text-xs text-[#a1aab8]">
          New to Udupi Explorer?{' '}
          <Link href="/register" className="font-medium text-[#ffb627] hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
