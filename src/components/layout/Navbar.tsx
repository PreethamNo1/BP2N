'use client';

import { Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { getCurrentProfile, signOutUser } from '@/lib/api';
import { getSupabaseClient } from '@/lib/supabase';
import { migrateLegacyStorageKeys } from '@/config/site';
import type { UserSession } from '@/types';
import SpecularButton from '@/components/reactbits/SpecularButton';

interface NavTabItem {
  id: string;
  label: string;
  href: string;
  icon: ReactNode;
}

const NAV_TABS: NavTabItem[] = [
  {
    id: 'explore',
    label: 'Explore',
    href: '/explore',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-4 w-4 shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    id: 'stays',
    label: 'Stays',
    href: '/listings?type=homestay',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-4 w-4 shrink-0" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1v-9.5Z" />
      </svg>
    )
  },
  {
    id: 'guides',
    label: 'Guides',
    href: '/listings?type=guide',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-4 w-4 shrink-0" aria-hidden="true">
        <circle cx="12" cy="7.5" r="3.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 20a7 7 0 0 1 14 0" />
      </svg>
    )
  },
  {
    id: 'agencies',
    label: 'Agencies',
    href: '/listings?type=agency',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-4 w-4 shrink-0" aria-hidden="true">
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </svg>
    )
  },
  {
    id: 'events',
    label: 'Events',
    href: '/events',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-4 w-4 shrink-0" aria-hidden="true">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path strokeLinecap="round" d="M8 3v4M16 3v4M3 10h18" />
      </svg>
    )
  },
  {
    id: 'map',
    label: 'Map',
    href: '/map',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-4 w-4 shrink-0" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 18l-6 3V6l6-3 6 3 6-3v15l-6 3-6-3Z" />
        <path strokeLinecap="round" d="M9 3v15M15 6v15" />
      </svg>
    )
  }
];

function getActiveTabId(pathname: string, typeParam: string | null): string | null {
  if (pathname === '/explore' || pathname.startsWith('/destination/')) return 'explore';
  if (pathname === '/listings') {
    if (typeParam === 'homestay') return 'stays';
    if (typeParam === 'guide') return 'guides';
    if (typeParam === 'agency') return 'agencies';
    return null;
  }
  if (pathname === '/events') return 'events';
  if (pathname === '/map') return 'map';
  return null;
}

function SearchButton() {
  return (
    <Link
      href="/listings"
      aria-label="Search listings"
      className="liquid-glass-pill flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white/85 transition-all hover:border-[#ffb627]/45 hover:text-[#ffb627] active:scale-[0.95] motion-reduce:transition-none"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path strokeLinecap="round" d="m20 20-3.5-3.5" />
      </svg>
    </Link>
  );
}

function LiquidGlassPill({ className = '' }: { className?: string }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeId = useMemo(
    () => getActiveTabId(pathname, searchParams.get('type')),
    [pathname, searchParams]
  );

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const targetId = hoveredId ?? activeId;

  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false
  });

  const updateIndicator = useCallback(() => {
    const container = listRef.current;
    const el = targetId ? itemRefs.current[targetId] : null;
    if (!container || !el) {
      setIndicator(prev => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    setIndicator({
      left: el.offsetLeft,
      width: el.offsetWidth,
      visible: true
    });
  }, [targetId]);

  useLayoutEffect(() => {
    updateIndicator();
  }, [updateIndicator]);

  useEffect(() => {
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [updateIndicator]);

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div
        ref={listRef}
        onMouseLeave={() => setHoveredId(null)}
        className="liquid-glass-pill no-scrollbar relative flex items-center gap-0.5 overflow-x-auto rounded-full p-1"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1 top-1 rounded-full bg-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-all duration-300 ease-out motion-reduce:transition-none"
          style={{
            transform: `translate3d(${indicator.left}px, 0, 0)`,
            width: `${indicator.width}px`,
            opacity: indicator.visible ? 1 : 0
          }}
        />
        {NAV_TABS.map(tab => {
          const isActive = activeId === tab.id;
          return (
            <Link
              key={tab.id}
              ref={node => {
                itemRefs.current[tab.id] = node;
              }}
              href={tab.href}
              aria-current={isActive ? 'page' : undefined}
              onMouseEnter={() => setHoveredId(tab.id)}
              onFocus={() => setHoveredId(tab.id)}
              onBlur={() => setHoveredId(null)}
              className={`relative z-10 flex shrink-0 flex-col items-center justify-center gap-0.5 rounded-full px-3.5 py-1.5 text-[11px] font-medium transition-all duration-150 active:scale-[0.96] motion-reduce:transition-none ${
                isActive ? 'text-[#ffb627]' : 'text-white/75 hover:text-white'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </div>
      <SearchButton />
    </div>
  );
}

function LiquidGlassPillFallback({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="liquid-glass-pill no-scrollbar flex items-center gap-0.5 overflow-x-auto rounded-full p-1">
        {NAV_TABS.map(tab => (
          <Link
            key={tab.id}
            href={tab.href}
            className="flex shrink-0 flex-col items-center justify-center gap-0.5 rounded-full px-3.5 py-1.5 text-[11px] font-medium text-white/75"
          >
            {tab.icon}
            <span>{tab.label}</span>
          </Link>
        ))}
      </div>
      <SearchButton />
    </div>
  );
}

export default function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState<UserSession | null>(null);

  useEffect(() => {
    migrateLegacyStorageKeys();

    let active = true;
    const loadUser = async () => {
      try {
        const session = await getCurrentProfile();
        if (active) setUser(session);
      } catch {
        if (active) setUser(null);
      }
    };
    loadUser();

    try {
      const supabase = getSupabaseClient();
      const { data: sub } = supabase.auth.onAuthStateChange(() => {
        loadUser();
      });
      return () => {
        active = false;
        sub.subscription.unsubscribe();
      };
    } catch {
      return () => {
        active = false;
      };
    }
  }, []);

  const handleLogout = async () => {
    try {
      await signOutUser();
    } finally {
      setUser(null);
      router.push('/');
      router.refresh();
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[rgba(7,9,13,0.45)] backdrop-blur-[14px]">
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8"
          aria-label="Primary navigation"
        >
          <Link
            href="/"
            aria-label="Kadalu home"
            className="flex shrink-0 items-center rounded-lg py-1 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-white transition-colors hover:text-[#ffb627]"
          >
            Kadalu
          </Link>

          <div className="hidden md:flex">
            <Suspense fallback={<LiquidGlassPillFallback />}>
              <LiquidGlassPill />
            </Suspense>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {user ? (
              <>
                <Link
                  href={user.role === 'admin' ? '/admin' : '/dashboard'}
                  className="rounded-lg border border-white/15 px-2.5 py-1.5 text-xs font-medium text-white hover:border-[#ffb627]/50 sm:px-3"
                >
                  {user.name} ({user.role})
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-2 py-1.5 text-xs font-medium text-[#a1aab8] hover:text-white"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-2.5 py-1.5 text-xs font-medium text-[#a1aab8] transition-colors hover:text-white sm:px-3 sm:text-sm"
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
        </nav>
      </header>

      {/* Mobile bottom liquid glass dock (< 768px) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="fixed bottom-3 left-3 right-3 z-50 flex justify-center md:hidden"
      >
        <Suspense fallback={<LiquidGlassPillFallback className="max-w-full" />}>
          <LiquidGlassPill className="max-w-full" />
        </Suspense>
      </nav>
    </>
  );
}
