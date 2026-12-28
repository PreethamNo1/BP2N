'use client';

import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import type { Business, Destination, DestinationCategory } from '@/types';
import { SITE } from '@/config/site';
import Reveal from '@/components/ui/Reveal';

const CoastalMap = dynamic(() => import('@/components/map/CoastalMap'), {
  ssr: false,
  loading: () => (
    <div className="glass-surface flex h-[460px] w-full items-center justify-center rounded-3xl text-sm text-[#a1aab8] sm:h-[520px]">
      Loading interactive coastal map...
    </div>
  )
});

const CATEGORY_OPTIONS: { value: DestinationCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All categories' },
  { value: 'beach', label: 'Beaches' },
  { value: 'temple', label: 'Temples' },
  { value: 'nature', label: 'Nature' },
  { value: 'heritage', label: 'Heritage' },
  { value: 'hidden-gem', label: 'Hidden gems' }
];

const LEGEND = [
  { district: 'Udupi', color: '#ffb627' },
  { district: 'Dakshina Kannada', color: '#2f6bff' },
  { district: 'Uttara Kannada', color: '#10b981' }
];

interface MapClientProps {
  destinations: Destination[];
  businesses: Business[];
}

export default function MapClient({ destinations, businesses }: MapClientProps) {
  const [districtFilter, setDistrictFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<DestinationCategory | 'all'>('all');

  const filteredDestinations = useMemo(
    () =>
      destinations.filter(d => {
        if (districtFilter !== 'all' && d.district !== districtFilter) return false;
        if (categoryFilter !== 'all' && d.category !== categoryFilter) return false;
        return true;
      }),
    [destinations, districtFilter, categoryFilter]
  );

  const filteredBusinesses = useMemo(
    () => (districtFilter === 'all' ? businesses : businesses.filter(b => b.district === districtFilter)),
    [businesses, districtFilter]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Reveal>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffb627]">
              Coastal Navigation
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
              Coastal Karnataka Interactive Map
            </h1>
            <p className="mt-2 text-sm text-[#a1aab8]">
              Explore verified destinations across Udupi, Dakshina Kannada, and Uttara Kannada. Click any pin for
              details and directions.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#cbd5e1]">
            {LEGEND.map(item => (
              <span key={item.district} className="inline-flex items-center gap-1.5">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                />
                {item.district}
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Filters */}
      <Reveal delay={60}>
        <div className="glass-surface mt-6 flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {(['all', ...SITE.districts] as const).map(dist => {
              const selected = districtFilter === dist;
              return (
                <button
                  key={dist}
                  type="button"
                  onClick={() => setDistrictFilter(dist)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                    selected
                      ? 'border-[#ffb627]/60 bg-[#ffb627]/15 text-[#ffb627]'
                      : 'border-white/10 bg-white/5 text-[#cbd5e1] hover:border-white/25 hover:text-white'
                  }`}
                >
                  {dist === 'all' ? 'All districts' : dist}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <select
              aria-label="Filter map by category"
              value={categoryFilter}
              onChange={e => setCategoryFilter(e.target.value as DestinationCategory | 'all')}
              className="rounded-xl border border-white/10 bg-[#07090d] px-3 py-1.5 text-xs text-white focus:border-[#ffb627] focus:outline-none"
            >
              {CATEGORY_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <span className="shrink-0 text-xs text-[#a1aab8]">
              {filteredDestinations.length} pins
            </span>
          </div>
        </div>
      </Reveal>

      {/* Interactive Map */}
      <div className="mt-6 overflow-hidden rounded-3xl">
        <CoastalMap destinations={filteredDestinations} />
        <p className="mt-2 text-xs text-white/45">
          Click any marker to preview the place and open Google Maps directions. Use +/- buttons to zoom.
        </p>
      </div>

      {/* Directory Lists */}
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <section className="glass-surface rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-white">
            Attractions &amp; Hidden Gems ({filteredDestinations.length})
          </h2>
          {filteredDestinations.length === 0 ? (
            <p className="mt-4 text-sm text-[#a1aab8]">No places match the current filters.</p>
          ) : (
            <ul className="mt-4 max-h-[460px] divide-y divide-white/10 overflow-y-auto pr-1">
              {filteredDestinations.map(dest => (
                <li key={dest.id} className="flex items-center justify-between gap-4 py-3">
                  <div>
                    <Link
                      href={`/destination/${dest.id}`}
                      className="text-sm font-medium text-white hover:text-[#ffb627]"
                    >
                      {dest.name}
                    </Link>
                    <p className="text-xs capitalize text-[#a1aab8]">
                      {dest.district} · {dest.category.replace('-', ' ')} · {dest.bestTime}
                    </p>
                  </div>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                      `${dest.lat},${dest.lng}`
                    )}`}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="shrink-0 text-xs font-medium text-[#7fb0ff] hover:underline"
                  >
                    Directions ↗
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="glass-surface rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-white">
            Listed Providers ({filteredBusinesses.length})
          </h2>
          {filteredBusinesses.length === 0 ? (
            <p className="mt-4 text-sm text-[#a1aab8]">No providers listed in {districtFilter} yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-white/10">
              {filteredBusinesses.map(biz => (
                <li key={biz.id} className="flex items-center justify-between gap-4 py-3">
                  <div>
                    <Link
                      href={`/business/${biz.id}`}
                      className="text-sm font-medium text-white hover:text-[#ffb627]"
                    >
                      {biz.name}
                    </Link>
                    <p className="text-xs capitalize text-[#a1aab8]">
                      {biz.type} · {biz.location}
                    </p>
                  </div>
                  <Link
                    href={`/business/${biz.id}`}
                    className="shrink-0 text-xs font-medium text-[#ffb627] hover:underline"
                  >
                    View →
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
