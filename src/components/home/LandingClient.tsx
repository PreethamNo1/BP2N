'use client';

import { useEffect, useMemo, useState, FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { Business, Destination } from '@/types';
import LineSpiral from '@/components/reactbits/LineSpiral';
import SpecularButton from '@/components/reactbits/SpecularButton';
import FolderFloat, { type FolderFloatTrigger } from '@/components/reactbits/FolderFloat';
import CircularCarousel, { type CircularCarouselItem } from '@/components/reactbits/CircularCarousel';
import LogoLoop, { type LogoItem } from '@/components/reactbits/LogoLoop';
import PeekRating from '@/components/reactbits/PeekRating';
import Reveal from '@/components/ui/Reveal';

interface LandingClientProps {
  destinations: Destination[];
  businesses: Business[];
}

const ENTRY_ITEMS = [
  { label: 'Places to visit', value: '/explore' },
  { label: 'Stays & homestays', value: '/listings?type=homestay' },
  { label: 'Local guides', value: '/listings?type=guide' },
  { label: 'Travel agencies', value: '/listings?type=agency' },
  { label: 'Culture & events', value: '/events' }
];

const BADGE_COLORS = ['#ffb627', '#2f6bff', '#ff7b54', '#22c55e', '#a855f7', '#06b6d4'];

export default function LandingClient({ destinations, businesses }: LandingClientProps) {
  const router = useRouter();
  const [trigger, setTrigger] = useState<FolderFloatTrigger>('hover');
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [budget, setBudget] = useState('');

  useEffect(() => {
    const mq = window.matchMedia('(hover: none)');
    const update = () => setTrigger(mq.matches ? 'click' : 'hover');
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  const popularDestinations = useMemo(
    () => destinations.filter(d => !d.isHiddenGem),
    [destinations]
  );

  const hiddenGems = useMemo(
    () => destinations.filter(d => d.isHiddenGem),
    [destinations]
  );

  const carouselItems: CircularCarouselItem[] = useMemo(
    () =>
      popularDestinations.map(d => ({
        src: d.image,
        alt: d.name,
        title: d.name,
        subtitle: d.bestTime
      })),
    [popularDestinations]
  );

  const partnerLogos: LogoItem[] = useMemo(
    () =>
      businesses.map((b, idx) => {
        const initials = b.name
          .replace('(Demo)', '')
          .trim()
          .split(/\s+/)
          .slice(0, 2)
          .map(w => w[0])
          .join('')
          .toUpperCase();
        const color = BADGE_COLORS[idx % BADGE_COLORS.length];
        return {
          title: b.name.replace(' (Demo)', ''),
          href: `/business/${b.id}`,
          node: (
            <span className="inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-medium text-white/90">
              <span
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold text-[#07090d]"
                style={{ backgroundColor: color }}
                aria-hidden="true"
              >
                {initials}
              </span>
              <span>{b.name.replace(' (Demo)', '')}</span>
            </span>
          )
        };
      }),
    [businesses]
  );

  const topRated = useMemo(
    () => [...businesses].sort((a, b) => b.rating - a.rating).slice(0, 3),
    [businesses]
  );

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (typeFilter !== 'all') params.set('type', typeFilter);
    if (budget) params.set('maxPrice', budget);
    const qs = params.toString();
    router.push(qs ? `/listings?${qs}` : '/listings');
  };

  const scrollToEntry = () => {
    document.getElementById('entry-menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="overflow-x-clip">
      {/* 1. HERO SECTION */}
      <section className="linespiral-fallback relative isolate flex min-h-[84vh] items-center justify-center overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0 z-0">
          <LineSpiral
            colors={['#fff4e0', '#ffb627', '#2f6bff']}
            brightness={0.68}
            glow={0.55}
            speed={0.85}
            lines={5}
            layers={3}
            opacity={0.9}
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#07090d]/55 via-[#07090d]/60 to-[#07090d]"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#ffb627]/30 bg-[#07090d]/70 px-3.5 py-1 text-xs font-medium text-[#ffb627] backdrop-blur-sm">
            Udupi &amp; Coastal Karnataka · Smart Local Tourism Portal
          </span>
          <h1 className="mt-6 text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Discover coastal Karnataka, the local way.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-[#cbd5e1] sm:text-lg">
            Compare verified Udupi travel agencies, coastal homestays, local guides, and cultural experiences in one
            simple portal.
          </p>

          {/* Search bar */}
          <form
            onSubmit={handleSearch}
            className="mx-auto mt-8 grid max-w-3xl gap-2.5 rounded-2xl border border-white/15 bg-[#0d1118]/85 p-3 backdrop-blur-md sm:grid-cols-4"
            aria-label="Search local tourism services"
          >
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Malpe, Kollur, homestay..."
              aria-label="Search destination or service"
              className="rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748b] focus:border-[#ffb627] focus:outline-none"
            />
            <select
              value={typeFilter}
              onChange={e => setTypeFilter(e.target.value)}
              aria-label="Service type"
              className="rounded-xl border border-white/10 bg-[#07090d] px-3 py-2.5 text-sm text-white focus:border-[#ffb627] focus:outline-none"
            >
              <option value="all">All services</option>
              <option value="agency">Travel agencies</option>
              <option value="homestay">Homestays</option>
              <option value="guide">Local guides</option>
              <option value="cultural">Cultural</option>
            </select>
            <select
              value={budget}
              onChange={e => setBudget(e.target.value)}
              aria-label="Maximum budget"
              className="rounded-xl border border-white/10 bg-[#07090d] px-3 py-2.5 text-sm text-white focus:border-[#ffb627] focus:outline-none"
            >
              <option value="">Any budget</option>
              <option value="1500">Up to ₹1,500</option>
              <option value="2500">Up to ₹2,500</option>
              <option value="3500">Up to ₹3,500</option>
            </select>
            <button
              type="submit"
              className="rounded-xl bg-[#ffb627] px-4 py-2.5 text-sm font-semibold text-[#07090d] transition-colors hover:bg-[#ffc64d]"
            >
              Search
            </button>
          </form>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <SpecularButton
              size="lg"
              lineColor="#ffb627"
              tint="#ffb627"
              tintOpacity={0.12}
              className="specular-fallback"
              onClick={scrollToEntry}
            >
              Get Started
            </SpecularButton>
            <Link
              href="/explore"
              className="rounded-2xl border border-white/15 px-6 py-3.5 text-sm font-medium text-white/90 transition-colors hover:border-white/30 hover:bg-white/5"
            >
              Explore Destinations
            </Link>
          </div>
        </div>
      </section>

      {/* 2. ENTRY MENU (FolderFloat) - 220px headroom above for upward pills */}
      <section
        id="entry-menu"
        className="relative mx-auto max-w-5xl overflow-visible px-4 pb-16 pt-[220px] text-center sm:px-6"
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#ffb627]">
          Interactive Entry Menu
        </p>
        <p className="mb-10 text-sm text-[#a1aab8]">
          {trigger === 'click' ? 'Tap' : 'Hover or click'} the folder to jump straight to what you need.
        </p>
        <div className="flex justify-center overflow-visible">
          <FolderFloat
            label="What are you looking for?"
            sublabel="5 ways to begin"
            items={ENTRY_ITEMS}
            trigger={trigger}
            closeOnSelect
            physics
            drift={0.5}
            width={236}
            height={160}
            spread={220}
            lift={34}
            folderColor="#1a2130"
            frontColor="#252f42"
            paperColor="#f8fafc"
            itemColor="#ffb627"
            itemTextColor="#07090d"
            labelColor="#f8fafc"
            onSelect={value => router.push(value)}
          />
        </div>
      </section>

      {/* 3. POPULAR DESTINATIONS (CircularCarousel) */}
      <Reveal>
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffb627]">
              Coastal Highlights
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Popular Destinations</h2>
          </div>
          <Link href="/explore" className="text-sm font-medium text-[#ffb627] hover:underline">
            View all in Explore →
          </Link>
        </div>

        <div className="mt-8" style={{ height: 560, position: 'relative' }}>
          <CircularCarousel
            items={carouselItems}
            preset="cylinder"
            intro="rise"
            captions
            fadeColor="#07090d"
            cardWidth={240}
            aspectRatio={0.85}
            gap={26}
            autoplay="drift"
            speed={12}
            onItemClick={(_item, index) => {
              const target = popularDestinations[index];
              if (target) router.push(`/destination/${target.id}`);
            }}
          />
        </div>
      </section>
      </Reveal>

      {/* 4. HIDDEN GEMS STRIP */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2f6bff]">Off The Beaten Path</p>
            <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">Hidden Gems Around Udupi</h2>
          </div>
          <Link href="/explore" className="text-sm font-medium text-[#a1aab8] hover:text-white">
            Explore all →
          </Link>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {hiddenGems.map(gem => (
            <Link
              key={gem.id}
              href={`/destination/${gem.id}`}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0d1118] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ffb627]/40"
            >
              <div className="relative h-44 w-full overflow-hidden">
                <img
                  src={gem.image}
                  alt={gem.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#07090d]/80 px-2.5 py-1 text-[11px] font-medium text-[#ffb627] backdrop-blur-sm">
                  Hidden Gem
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-white group-hover:text-[#ffb627] transition-colors">
                  {gem.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-[#a1aab8]">{gem.tagline}</p>
                <p className="mt-3 text-[11px] font-medium text-white/60">Best time: {gem.bestTime}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. TRUSTED LOCAL PARTNERS (LogoLoop) */}
      <section className="border-y border-white/10 bg-[#0d1118]/50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#a1aab8]">
            Trusted Local Partners (Demo Directory)
          </p>
          <div className="mt-8 space-y-4">
            <LogoLoop
              logos={partnerLogos}
              speed={80}
              direction="left"
              fadeOut
              pauseOnHover
              scaleOnHover
              logoHeight={38}
              gap={28}
              ariaLabel="Trusted local tourism partners"
            />
            <LogoLoop
              logos={[...partnerLogos].reverse()}
              speed={60}
              direction="right"
              fadeOut
              pauseOnHover
              scaleOnHover
              logoHeight={38}
              gap={28}
              ariaLabel="More local tourism partners"
            />
          </div>
        </div>
      </section>

      {/* 6. TOP RATED BUSINESSES */}
      <Reveal>
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffb627]">Community Picks</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Top Rated Local Services</h2>
          </div>
          <Link href="/listings" className="text-sm font-medium text-[#ffb627] hover:underline">
            Browse &amp; compare all →
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {topRated.map(biz => (
            <div
              key={biz.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d1118] transition-colors hover:border-white/20"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <img src={biz.image} alt={biz.name} className="h-full w-full object-cover" loading="lazy" />
                <span className="absolute right-3 top-3 rounded-full bg-[#07090d]/85 px-2.5 py-1 text-xs font-medium capitalize text-white">
                  {biz.type}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-semibold text-white">{biz.name}</h3>
                  {biz.verified && (
                    <span className="shrink-0 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                      Verified
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-[#a1aab8]">{biz.location}</p>
                <div className="mt-3 flex items-center gap-2">
                  <PeekRating value={Math.round(biz.rating)} readOnly showTip={false} size={18} />
                  <span className="text-xs text-[#a1aab8]">
                    {biz.rating.toFixed(1)} ({biz.reviewCount})
                  </span>
                </div>
                <div className="mt-auto flex items-center justify-between pt-5">
                  <div>
                    <span className="text-xs text-[#a1aab8]">From </span>
                    <span className="text-base font-semibold text-white">₹{biz.priceFrom.toLocaleString('en-IN')}</span>
                  </div>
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
          ))}
        </div>
      </section>
      </Reveal>

      {/* 7. HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-4 pb-20 pt-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#0d1118] to-[#111827] p-8 sm:p-12">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffb627]">Simple &amp; Direct</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">How Udupi Explorer Works</h2>
            <p className="mt-2 text-sm text-[#a1aab8]">
              Built to replace scattered phone calls and paper enquiries with one transparent flow.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Discover',
                desc: 'Explore beaches, temples, ghats, hidden gems, and seasonal Udupi festivals.'
              },
              {
                step: '02',
                title: 'Compare',
                desc: 'Filter local agencies, homestays, and guides by price, rating, and location side by side.'
              },
              {
                step: '03',
                title: 'Enquire',
                desc: 'Send a direct booking enquiry and track confirmation status in real time.'
              }
            ].map(item => (
              <div key={item.step} className="rounded-2xl border border-white/10 bg-[#07090d]/70 p-6">
                <span className="text-xs font-bold tracking-widest text-[#ffb627]">STEP {item.step}</span>
                <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#a1aab8]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
