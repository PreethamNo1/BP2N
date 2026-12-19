'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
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

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07090d]/80 backdrop-blur-md">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-white hover:text-[#ffb627] transition-colors"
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
          <Link
            href="/login"
            className="px-3 py-1.5 text-sm font-medium text-[#a1aab8] hover:text-white transition-colors"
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
        <div className="border-t border-white/10 bg-[#0d1118] px-4 py-4 md:hidden">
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
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
