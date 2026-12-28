import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';
import { SITE } from '@/config/site';

export default function Footer() {
  return (
    <footer className="text-[#a1aab8]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Reveal>
          <div className="glass-surface rounded-3xl p-8 sm:p-10">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="md:col-span-2">
              <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                {SITE.name}
              </p>
              <p className="mt-2 max-w-md text-sm leading-relaxed">
                {SITE.tagline} Explore destinations, cultural events, and published stays &amp; official tour
                information across Udupi, Dakshina Kannada, and Uttara Kannada.
              </p>
              <p className="mt-4 text-xs text-[#ffb627]/90">
                Aligned with UN SDGs 8, 9, 11, 12 &amp; 17 — empowering local tourism livelihoods and sustainable
                coastal heritage.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Discover</h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link href="/explore" className="transition-colors hover:text-white">
                    Explore Destinations
                  </Link>
                </li>
                <li>
                  <Link href="/listings" className="transition-colors hover:text-white">
                    Local Businesses
                  </Link>
                </li>
                <li>
                  <Link href="/events" className="transition-colors hover:text-white">
                    Culture &amp; Events
                  </Link>
                </li>
                <li>
                  <Link href="/map" className="transition-colors hover:text-white">
                    Interactive Map
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Portals</h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link href="/login" className="transition-colors hover:text-white">
                    Sign In
                  </Link>
                </li>
                <li>
                  <Link href="/register" className="transition-colors hover:text-white">
                    Partner Registration
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard" className="transition-colors hover:text-white">
                    Provider Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="/admin" className="transition-colors hover:text-white">
                    Admin Panel
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center">
            <p>Team BP²N, SMVITM Bantakal — Smart Local Tourism Business Portal Prototype</p>
            <p className="text-white/50">Udupi · Dakshina Kannada · Uttara Kannada</p>
          </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
