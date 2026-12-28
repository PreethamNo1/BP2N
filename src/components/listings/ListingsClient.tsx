'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import type { Business, BusinessType, TravelPackage } from '@/types';
import { SITE } from '@/config/site';
import PeekRating from '@/components/reactbits/PeekRating';
import SpecularButton from '@/components/reactbits/SpecularButton';
import Reveal from '@/components/ui/Reveal';
import RevealGroup from '@/components/ui/RevealGroup';
import SafeImage from '@/components/ui/SafeImage';

interface ListingsClientProps {
  businesses: Business[];
  packages: TravelPackage[];
}

const TYPE_OPTIONS: { value: BusinessType | 'all'; label: string }[] = [
  { value: 'all', label: 'All services' },
  { value: 'agency', label: 'Travel agencies' },
  { value: 'homestay', label: 'Homestays' },
  { value: 'guide', label: 'Local guides' },
  { value: 'cultural', label: 'Cultural' }
];

export default function ListingsClient({ businesses, packages }: ListingsClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [typeFilter, setTypeFilter] = useState<BusinessType | 'all'>('all');
  const [districtFilter, setDistrictFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [maxPrice, setMaxPrice] = useState<number>(6000);
  const [minRating, setMinRating] = useState<number>(0);
  const [sort, setSort] = useState<'rating' | 'price-asc' | 'price-desc'>('rating');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  useEffect(() => {
    const t = searchParams.get('type') as BusinessType | null;
    const d = searchParams.get('district');
    const q = searchParams.get('q');
    const mp = searchParams.get('maxPrice');
    if (t && ['agency', 'homestay', 'guide', 'cultural'].includes(t)) {
      setTypeFilter(t);
    } else if (searchParams.get('type') === 'all') {
      setTypeFilter('all');
    }
    if (d && (SITE.districts as readonly string[]).includes(d)) {
      setDistrictFilter(d);
    }
    if (q !== null) setSearch(q);
    if (mp && !Number.isNaN(Number(mp))) setMaxPrice(Number(mp));
  }, [searchParams]);

  useEffect(() => {
    if (!compareOpen) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') setCompareOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [compareOpen]);

  const filtered = useMemo(() => {
    let list = [...businesses];
    if (typeFilter !== 'all') {
      list = list.filter(b => b.type === typeFilter);
    }
    if (districtFilter !== 'all') {
      list = list.filter(b => b.district === districtFilter);
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        b =>
          b.name.toLowerCase().includes(q) ||
          b.location.toLowerCase().includes(q) ||
          b.description.toLowerCase().includes(q) ||
          b.tags.some(tag => tag.toLowerCase().includes(q))
      );
    }
    list = list.filter(b => b.priceFrom === null || b.priceFrom <= maxPrice);
    if (minRating > 0) {
      list = list.filter(b => b.rating !== null && b.rating >= minRating);
    }
    if (sort === 'price-asc') {
      list.sort((a, b) => (a.priceFrom ?? Infinity) - (b.priceFrom ?? Infinity));
    } else if (sort === 'price-desc') {
      list.sort((a, b) => (b.priceFrom ?? -1) - (a.priceFrom ?? -1));
    } else {
      list.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    }
    return list;
  }, [businesses, typeFilter, districtFilter, search, maxPrice, minRating, sort]);

  const toggleCompare = (id: string) => {
    setCompareIds(prev => {
      if (prev.includes(id)) return prev.filter(item => item !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const comparedBusinesses = useMemo(
    () => businesses.filter(b => compareIds.includes(b.id)),
    [businesses, compareIds]
  );

  const resetFilters = () => {
    setTypeFilter('all');
    setDistrictFilter('all');
    setSearch('');
    setMaxPrice(6000);
    setMinRating(0);
    setSort('rating');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 pb-28 sm:px-6 lg:px-8">
      <Reveal>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffb627]">
            Verified Local Directory
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
            Agencies, Homestays, Guides &amp; Culture
          </h1>
          <p className="mt-1 text-sm text-[#a1aab8]">
            Filter by service type, location, budget, or rating — and select up to 3 to compare side by side.
          </p>
        </div>
        <button
          type="button"
          onClick={resetFilters}
          className="self-start rounded-xl border border-white/15 px-3.5 py-2 text-xs font-medium text-[#a1aab8] hover:text-white"
        >
          Reset filters
        </button>
        </div>
      </Reveal>

      {/* Filter Bar */}
      <Reveal delay={60}>
        <div className="glass-surface mt-8 grid gap-4 rounded-2xl p-5 sm:grid-cols-2 lg:grid-cols-6">
        <div>
          <label htmlFor="filter-type" className="block text-xs font-medium text-[#a1aab8]">
            Service type
          </label>
          <select
            id="filter-type"
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value as BusinessType | 'all')}
            className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#07090d] px-3 py-2 text-sm text-white focus:border-[#ffb627] focus:outline-none"
          >
            {TYPE_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-district" className="block text-xs font-medium text-[#a1aab8]">
            District
          </label>
          <select
            id="filter-district"
            value={districtFilter}
            onChange={e => setDistrictFilter(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#07090d] px-3 py-2 text-sm text-white focus:border-[#ffb627] focus:outline-none"
          >
            <option value="all">All districts</option>
            {SITE.districts.map(dist => (
              <option key={dist} value={dist}>
                {dist}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-search" className="block text-xs font-medium text-[#a1aab8]">
            Location or keyword
          </label>
          <input
            id="filter-search"
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Malpe, Kaup, trekking..."
            className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#07090d] px-3 py-2 text-sm text-white placeholder:text-[#64748b] focus:border-[#ffb627] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="filter-price" className="flex items-center justify-between text-xs font-medium text-[#a1aab8]">
            <span>Max price</span>
            <span className="text-white">₹{maxPrice.toLocaleString('en-IN')}</span>
          </label>
          <input
            id="filter-price"
            type="range"
            min={500}
            max={6000}
            step={100}
            value={maxPrice}
            onChange={e => setMaxPrice(Number(e.target.value))}
            className="mt-3 w-full accent-[#ffb627]"
          />
        </div>

        <div>
          <span className="block text-xs font-medium text-[#a1aab8]">
            Minimum rating {minRating > 0 ? `(${minRating}+)` : '(Any)'}
          </span>
          <div className="-mt-4">
            <PeekRating
              value={minRating}
              onChange={setMinRating}
              labels={['1+', '2+', '3+', '4+', '5']}
              size={22}
              ariaLabel="Filter by minimum star rating"
            />
          </div>
        </div>

        <div>
          <label htmlFor="filter-sort" className="block text-xs font-medium text-[#a1aab8]">
            Sort by
          </label>
          <select
            id="filter-sort"
            value={sort}
            onChange={e => setSort(e.target.value as 'rating' | 'price-asc' | 'price-desc')}
            className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#07090d] px-3 py-2 text-sm text-white focus:border-[#ffb627] focus:outline-none"
          >
            <option value="rating">Highest rated</option>
            <option value="price-asc">Price: Low to high</option>
            <option value="price-desc">Price: High to low</option>
          </select>
        </div>
      </div>
      </Reveal>

      {/* Results Count + Onboarding Banner */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-[#a1aab8]">
          Showing <span className="font-semibold text-white">{filtered.length}</span> of {businesses.length} coastal
          Karnataka listings
        </p>
        <Link
          href="/register"
          className="text-xs font-medium text-[#ffb627] hover:underline"
        >
          Coastal Karnataka provider? Register your business →
        </Link>
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="glass-surface mt-8 rounded-2xl p-10 text-center">
          <p className="text-lg font-medium text-white">
            {typeFilter === 'guide'
              ? 'No local guides are listed yet.'
              : districtFilter !== 'all'
                ? `No listings match these filters in ${districtFilter} yet.`
                : 'No coastal Karnataka listings match these filters yet.'}
          </p>
          <p className="mt-1 text-sm text-[#a1aab8]">
            {typeFilter === 'guide'
              ? 'Are you a certified local tour guide or cultural host? Register your profile to appear here once reviewed.'
              : 'Local guides, homestays, and agencies can register to appear here, or reset filters to view public listings.'}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-xl bg-[#ffb627] px-4 py-2 text-sm font-semibold text-[#07090d]"
            >
              Show all listings
            </button>
            <Link
              href="/register"
              className="rounded-xl border border-white/15 px-4 py-2 text-sm font-medium text-white hover:bg-white/5"
            >
              Register your business
            </Link>
          </div>
        </div>
      ) : (
        <RevealGroup stagger={70} className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(biz => {
            const isSelected = compareIds.includes(biz.id);
            const compareDisabled = !isSelected && compareIds.length >= 3;
            return (
              <article
                key={biz.id}
                className={`glass-surface flex flex-1 flex-col overflow-hidden rounded-2xl transition-colors ${
                  isSelected ? 'border-[#ffb627]' : 'hover:border-white/25'
                }`}
              >
                <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-[#11192b] via-[#0d1422] to-[#07090d]">
                  <SafeImage
                    src={biz.image}
                    alt={biz.name}
                    placeholderLabel={`${biz.district} · ${biz.state}`}
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#07090d]/85 px-2.5 py-1 text-[11px] font-medium capitalize text-white">
                    {biz.type}
                  </span>
                  {biz.id.startsWith('kstdc-') ? (
                    <span className="absolute right-3 top-3 rounded-full bg-[#2f6bff]/30 px-2.5 py-1 text-[11px] font-medium text-blue-200 backdrop-blur-sm">
                      Official public info
                    </span>
                  ) : (
                    biz.verified && (
                      <span className="absolute right-3 top-3 rounded-full bg-emerald-500/20 px-2.5 py-1 text-[11px] font-medium text-emerald-300 backdrop-blur-sm">
                        Verified listing
                      </span>
                    )
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h2 className="text-xl font-semibold text-white">{biz.name}</h2>
                  <p className="mt-1 text-xs text-[#a1aab8]">
                    {biz.location} · {biz.district}
                  </p>
                  <p className="mt-2 line-clamp-2 text-sm text-[#cbd5e1]">{biz.description}</p>

                  <div className="mt-3 flex items-center gap-2">
                    {biz.rating !== null ? (
                      <>
                        <PeekRating value={Math.round(biz.rating)} readOnly showTip={false} size={18} />
                        <span className="text-xs text-[#a1aab8]">
                          {biz.rating.toFixed(1)} ({biz.reviewCount} reviews)
                        </span>
                      </>
                    ) : (
                      <span className="text-xs text-[#a1aab8]">No reviews yet</span>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {biz.tags.map(tag => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-white/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4">
                    <div>
                      {biz.priceFrom !== null ? (
                        <>
                          <span className="text-xs text-[#a1aab8]">From </span>
                          <span className="text-base font-semibold text-white">
                            ₹{biz.priceFrom.toLocaleString('en-IN')}
                          </span>
                        </>
                      ) : (
                        <span className="text-sm font-medium text-white/80">Price on request</span>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      <label
                        className={`inline-flex cursor-pointer items-center gap-1.5 text-xs ${
                          compareDisabled ? 'opacity-40 cursor-not-allowed' : 'text-[#cbd5e1]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          disabled={compareDisabled}
                          onChange={() => toggleCompare(biz.id)}
                          className="h-4 w-4 rounded border-white/20 accent-[#ffb627]"
                        />
                        Compare
                      </label>

                      <SpecularButton
                        size="sm"
                        lineColor="#ffb627"
                        className="specular-fallback"
                        onClick={() => router.push(`/business/${biz.id}`)}
                      >
                        View
                      </SpecularButton>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </RevealGroup>
      )}

      {/* Sticky Compare Tray */}
      {compareIds.length >= 1 && (
        <div className="fixed bottom-4 left-1/2 z-40 w-[94%] max-w-3xl -translate-x-1/2 rounded-2xl border border-[#ffb627]/40 bg-[#0d1118]/95 p-4 shadow-2xl backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#ffb627]">
                Compare ({compareIds.length}/3)
              </span>
              {comparedBusinesses.map(b => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => toggleCompare(b.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-white hover:border-red-400/50"
                >
                  <span>{b.name.replace(' (Demo)', '')}</span>
                  <span aria-hidden="true">×</span>
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCompareIds([])}
                className="px-2.5 py-1.5 text-xs text-[#a1aab8] hover:text-white"
              >
                Clear
              </button>
              <button
                type="button"
                disabled={compareIds.length < 2}
                onClick={() => setCompareOpen(true)}
                className="rounded-xl bg-[#ffb627] px-4 py-2 text-xs font-semibold text-[#07090d] disabled:opacity-40"
              >
                {compareIds.length < 2 ? 'Pick 1 more' : 'Compare now'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Side-by-Side Comparison Modal */}
      {compareOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Compare local services"
        >
          <div className="max-h-[85vh] w-full max-w-4xl overflow-auto rounded-3xl border border-white/15 bg-[#0d1118] p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="text-2xl font-semibold text-white">Side-by-Side Comparison</h2>
              <button
                type="button"
                onClick={() => setCompareOpen(false)}
                className="rounded-lg border border-white/15 px-3 py-1.5 text-xs text-white hover:bg-white/10"
              >
                Close
              </button>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[540px] text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-white">
                    <th className="py-3 pr-4 text-xs uppercase tracking-wider text-[#a1aab8]">Feature</th>
                    {comparedBusinesses.map(b => (
                      <th key={b.id} className="py-3 px-4 font-semibold">
                        {b.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-[#cbd5e1]">
                  <tr>
                    <td className="py-3 pr-4 text-xs text-[#a1aab8]">Type</td>
                    {comparedBusinesses.map(b => (
                      <td key={b.id} className="py-3 px-4 capitalize">
                        {b.type}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-xs text-[#a1aab8]">Location</td>
                    {comparedBusinesses.map(b => (
                      <td key={b.id} className="py-3 px-4">
                        {b.location}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-xs text-[#a1aab8]">Price from</td>
                    {comparedBusinesses.map(b => (
                      <td key={b.id} className="py-3 px-4 font-semibold text-[#ffb627]">
                        {b.priceFrom !== null ? `₹${b.priceFrom.toLocaleString('en-IN')}` : 'Ask for quote'}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-xs text-[#a1aab8]">Rating</td>
                    {comparedBusinesses.map(b => (
                      <td key={b.id} className="py-3 px-4">
                        {b.rating !== null ? `${b.rating.toFixed(1)} ★ (${b.reviewCount})` : 'No reviews yet'}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-xs text-[#a1aab8]">Verified</td>
                    {comparedBusinesses.map(b => (
                      <td key={b.id} className="py-3 px-4">
                        {b.verified ? 'Yes' : 'Pending'}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-xs text-[#a1aab8]">Inclusions / Tags</td>
                    {comparedBusinesses.map(b => {
                      const bizPkgs = packages.filter(p => p.businessId === b.id);
                      const items = bizPkgs.length ? bizPkgs[0].includes : b.tags;
                      return (
                        <td key={b.id} className="py-3 px-4 text-xs">
                          {items.join(', ')}
                        </td>
                      );
                    })}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4" />
                    {comparedBusinesses.map(b => (
                      <td key={b.id} className="py-3 px-4">
                        <Link
                          href={`/business/${b.id}`}
                          className="inline-block rounded-xl bg-[#ffb627] px-3.5 py-2 text-xs font-semibold text-[#07090d]"
                        >
                          Open Profile →
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
