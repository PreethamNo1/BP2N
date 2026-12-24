'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import type { UserSession } from '@/types';
import { getCurrentProfile, signOutUser } from '@/lib/api';
import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase';
import SpecularButton from '@/components/reactbits/SpecularButton';

const NAV_LINKS = [
  { label: 'Explore', href: '/explore' },
  { label: 'Stays', href: '/listings?type=homestay' },
  { label: 'Guides', href: '/listings?type=guide' },
  { label: 'Agencies', href: '/listings?type=agency' },
  { label: 'Events', href: '/events' },
  { label: 'Map', href: '/map' }
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState<UserSession | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    let active = true;
    getCurrentProfile()
      .then(profile => {
        if (active) setUser(profile);
      })
      .catch(() => {});

    const supabase = getSupabaseClient();
    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange(() => {
      getCurrentProfile()
        .then(profile => {
          if (active) setUser(profile);
        })
        .catch(() => {
          if (active) setUser(null);
        });
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await signOutUser().catch(() => {});
    setUser(null);
    setMenuOpen(false);
    router.push('/');
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[rgba(10,12,18,0.55)] backdrop-blur-[14px]">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-white transition-colors hover:text-[#ffb627]"
        >
          <span
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#ffb627] to-[#2f6bff] text-sm font-bold text-[#07090d]"
            aria-hidden="true"
          >
            UE
          </span>
          <span className="font-[family-name:var(--font-display)]">Udupi Explorer</span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map(link => {
            const active = pathname === link.href.split('?')[0];
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  active ? 'text-[#ffb627]' : 'text-[#a1aab8] hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <Link
                href={user.role === 'admin' ? '/admin' : '/dashboard'}
                className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-white hover:border-[#ffb627]/50"
              >
                {user.name} ({user.role})
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="px-2.5 py-1.5 text-xs font-medium text-[#a1aab8] hover:text-white"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="px-3 py-1.5 text-sm font-medium text-[#a1aab8] transition-colors hover:text-white"
              >
                Login
              </Link>
              <SpecularButton
                size="sm"
                radius={12}
                lineColor="#ffb627"
                className="specular-fallback"
                onClick={() => router.push('/register')}
              >
                Register
              </SpecularButton>
            </>
          )}
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-white/15 p-2 text-[#a1aab8] hover:text-white md:hidden"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen(prev => !prev)}
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-white/[0.08] bg-[rgba(10,12,18,0.82)] px-4 py-4 backdrop-blur-[14px] md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map(link => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#a1aab8] hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center gap-3 border-t border-white/10 pt-3">
              {user ? (
                <>
                  <Link
                    href={user.role === 'admin' ? '/admin' : '/dashboard'}
                    onClick={() => setMenuOpen(false)}
                    className="flex-1 rounded-lg border border-white/15 px-3 py-2 text-center text-sm font-medium text-white"
                  >
                    {user.role === 'admin' ? 'Admin' : 'Dashboard'}
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex-1 rounded-lg bg-white/10 px-3 py-2 text-center text-sm font-medium text-white"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setMenuOpen(false)}
                    className="flex-1 rounded-lg border border-white/15 px-3 py-2 text-center text-sm font-medium text-white"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMenuOpen(false)}
                    className="flex-1 rounded-lg bg-[#ffb627] px-3 py-2 text-center text-sm font-semibold text-[#07090d]"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
