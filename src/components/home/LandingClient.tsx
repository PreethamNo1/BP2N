'use client';

import { useEffect, useMemo, useState, FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { Business, Destination } from '@/types';
import { SITE } from '@/config/site';
import SpecularButton from '@/components/reactbits/SpecularButton';
import FolderFloat, { type FolderFloatTrigger } from '@/components/reactbits/FolderFloat';
import CircularCarousel, { type CircularCarouselItem } from '@/components/reactbits/CircularCarousel';
import CircularText from '@/components/reactbits/CircularText';
import LogoLoop, { type LogoItem } from '@/components/reactbits/LogoLoop';
import PeekRating from '@/components/reactbits/PeekRating';
import Reveal from '@/components/ui/Reveal';
import RevealGroup from '@/components/ui/RevealGroup';
import SafeImage from '@/components/ui/SafeImage';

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

const OFFICIAL_RESOURCES: LogoItem[] = [
  {
    title: 'Karnataka Tourism',
    ariaLabel: 'Department of Tourism, Government of Karnataka (official site)',
    href: 'https://karnatakatourism.org',
    node: (
      <span className="glass-surface inline-flex items-center rounded-xl px-4 py-2 text-sm font-medium tracking-tight text-white/90 transition-colors hover:border-[#ffb627]/45 hover:text-white">
        Karnataka Tourism
      </span>
    )
  },
  {
    title: 'KSTDC',
    ariaLabel: 'Karnataka State Tourism Development Corporation (official site)',
    href: 'https://kstdc.co',
    node: (
      <span className="glass-surface inline-flex items-center rounded-xl px-4 py-2 text-sm font-medium tracking-tight text-white/90 transition-colors hover:border-[#ffb627]/45 hover:text-white">
        KSTDC
      </span>
    )
  },
  {
    title: 'Incredible India',
    ariaLabel: 'Incredible India — Ministry of Tourism, Government of India',
    href: 'https://www.incredibleindia.org',
    node: (
      <span className="glass-surface inline-flex items-center rounded-xl px-4 py-2 text-sm font-medium tracking-tight text-white/90 transition-colors hover:border-[#ffb627]/45 hover:text-white">
        Incredible India
      </span>
    )
  },
  {
    title: 'Archaeological Survey of India',
    ariaLabel: 'Archaeological Survey of India (official site)',
    href: 'https://asi.nic.in',
    node: (
      <span className="glass-surface inline-flex items-center rounded-xl px-4 py-2 text-sm font-medium tracking-tight text-white/90 transition-colors hover:border-[#ffb627]/45 hover:text-white">
        Archaeological Survey of India
      </span>
    )
  },
  {
    title: 'UNESCO World Heritage Centre',
    ariaLabel: 'UNESCO World Heritage Centre (official site)',
    href: 'https://whc.unesco.org',
    node: (
      <span className="glass-surface inline-flex items-center rounded-xl px-4 py-2 text-sm font-medium tracking-tight text-white/90 transition-colors hover:border-[#ffb627]/45 hover:text-white">
        UNESCO World Heritage Centre
      </span>
    )
  },
  {
    title: 'Udupi District Portal',
    ariaLabel: 'Udupi District Official Portal',
    href: 'https://udupi.nic.in',
    node: (
      <span className="glass-surface inline-flex items-center rounded-xl px-4 py-2 text-sm font-medium tracking-tight text-white/90 transition-colors hover:border-[#ffb627]/45 hover:text-white">
        Udupi District Portal
      </span>
    )
  },
  {
    title: 'Dakshina Kannada Portal',
    ariaLabel: 'Dakshina Kannada District Official Portal',
    href: 'https://dk.nic.in',
    node: (
      <span className="glass-surface inline-flex items-center rounded-xl px-4 py-2 text-sm font-medium tracking-tight text-white/90 transition-colors hover:border-[#ffb627]/45 hover:text-white">
        Dakshina Kannada Portal
      </span>
    )
  }
];

const DISTRICT_META: Record<(typeof SITE.districts)[number], { subtitle: string; highlight: string }> = {
  Udupi: {
    subtitle: 'Beaches, temples, islands & Western Ghats foothills',
    highlight: 'Malpe · St. Mary’s · Kaup · Maravanthe'
  },
  'Dakshina Kannada': {
    subtitle: 'Port city coastline, historic watchtower & river parks',
    highlight: 'Panambur · Tannirbhavi · Sultan Battery · Ullal'
  },
  'Uttara Kannada': {
    subtitle: 'Northern Karavali coves, cliffside shrines & karst rocks',
    highlight: 'Murdeshwar · Gokarna · Yana · Karwar'
  }
};

// Ready for future onboarded local businesses to replace or complement OFFICIAL_RESOURCES:
// export const PARTNERS: LogoItem[] = [];

export default function LandingClient({ destinations, businesses }: LandingClientProps) {
  const router = useRouter();
  const [trigger, setTrigger] = useState<FolderFloatTrigger>('hover');
  const [isMobile, setIsMobile] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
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

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  const popularDestinations = useMemo(
    () => destinations.filter(d => !d.isHiddenGem && d.image),
    [destinations]
  );

  const districtStats = useMemo(
    () =>
      SITE.districts.map(district => {
        const places = destinations.filter(d => d.district === district);
        const preferredId = district === 'Udupi' ? 'malpe-beach' : null;
        const preferred = preferredId ? places.find(p => p.id === preferredId && p.image) : null;
        const cover = preferred?.image ?? places.find(p => p.image)?.image ?? null;
        return {
          district,
          count: places.length,
          hiddenGemCount: places.filter(p => p.isHiddenGem).length,
          cover,
          ...DISTRICT_META[district]
        };
      }),
    [destinations]
  );

  const hiddenGemsByDistrict = useMemo(
    () =>
      SITE.districts.map(district => ({
        district,
        gems: destinations.filter(d => d.isHiddenGem && d.district === district)
      })),
    [destinations]
  );

  const carouselItems: CircularCarouselItem[] = useMemo(
    () =>
      popularDestinations.slice(0, 12).map(d => ({
        src: d.image!,
        alt: d.name,
        title: d.name,
        subtitle: `${d.district} · ${d.bestTime}`
      })),
    [popularDestinations]
  );

  const topRated = useMemo(
    () =>
      [...businesses]
        .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
        .slice(0, 3),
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
      <section className="relative isolate flex min-h-[84vh] flex-col justify-center overflow-hidden px-4 py-16 sm:px-6 lg:px-8">
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <div className="mb-5 flex justify-center">
            <CircularText
              text="KADALU • KADALU • "
              size={isMobile ? 100 : 130}
              fontSize={isMobile ? 13 : 16}
              spinDuration={20}
              onHover="slowDown"
              draggable={false}
              color="rgba(255, 255, 255, 0.85)"
            />
          </div>
          <Reveal delay={0} y={16}>
            <span className="glass-surface inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium text-[#ffb627]">
              Udupi · Dakshina Kannada · Uttara Kannada
            </span>
          </Reveal>
          <Reveal delay={90} y={20}>
            <h1 className="mt-6 text-[2rem] font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              Discover coastal Karnataka.
            </h1>
          </Reveal>
          <Reveal delay={170} y={20}>
            <p className="mx-auto mt-4 max-w-2xl text-base text-[#cbd5e1] sm:text-lg">
              Explore coastal Karnataka destinations, cultural events, and published stays &amp; official tour info
              across Udupi, Dakshina Kannada, and Uttara Kannada.
            </p>
          </Reveal>

          {/* Search bar */}
          <Reveal delay={250} y={20}>
            <form
              onSubmit={handleSearch}
              className="liquid-glass-pill mx-auto mt-8 grid max-w-3xl grid-cols-1 gap-2.5 rounded-2xl p-3 sm:grid-cols-4"
              aria-label="Search local tourism services"
            >
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Malpe, Kollur, homestay..."
              aria-label="Search destination or service"
              className="liquid-glass-control w-full rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-[#94a3b8] transition-colors focus:border-[#ffb627] focus:outline-none"
            />
            <select
              value={typeFilter}
              onChange={e => setTypeFilter(e.target.value)}
              aria-label="Service type"
              className="liquid-glass-control w-full rounded-xl px-3 py-2.5 text-sm text-white transition-colors focus:border-[#ffb627] focus:outline-none"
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
              className="liquid-glass-control w-full rounded-xl px-3 py-2.5 text-sm text-white transition-colors focus:border-[#ffb627] focus:outline-none"
            >
              <option value="">Any budget</option>
              <option value="1500">Up to ₹1,500</option>
              <option value="2500">Up to ₹2,500</option>
              <option value="3500">Up to ₹3,500</option>
            </select>
            <button
              type="submit"
              className="liquid-glass-control w-full rounded-xl border-[#ffb627]/45 bg-[#ffb627]/20 px-4 py-2.5 text-sm font-semibold text-[#ffb627] transition-all hover:bg-[#ffb627]/30 hover:text-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#ffb627]"
            >
              Search
            </button>
          </form>
          </Reveal>

          <Reveal delay={330} y={18}>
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
          </Reveal>
        </div>
      </section>

      {/* 2. OFFICIAL TOURISM RESOURCES (LogoLoop) */}
      <Reveal>
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#a1aab8]">
            Official tourism resources
          </p>
          <div className="mt-5">
            <LogoLoop
              logos={OFFICIAL_RESOURCES}
              speed={70}
              direction="left"
              fadeOut
              pauseOnHover
              logoHeight={34}
              gap={28}
              ariaLabel="Official tourism resources"
            />
          </div>
          <p className="mt-3 text-center text-[11px] text-white/50">
            Names shown for reference. Not affiliated.
          </p>
        </section>
      </Reveal>

      {/* 3. ENTRY MENU (FolderFloat) - 220px headroom above for upward pills */}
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

      {/* 4. COASTAL DISTRICTS */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffb627]">Three Districts</p>
              <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">Explore by Coastal District</h2>
            </div>
            <Link href="/explore" className="text-sm font-medium text-[#a1aab8] hover:text-white">
              View all {destinations.length} destinations →
            </Link>
          </div>
        </Reveal>

        <RevealGroup stagger={80} className="mt-6 grid gap-6 md:grid-cols-3">
          {districtStats.map(item => (
            <Link
              key={item.district}
              href={`/explore?district=${encodeURIComponent(item.district)}`}
              className="glass-surface group flex flex-1 flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#ffb627]/45"
            >
              <div className="relative h-40 w-full overflow-hidden bg-gradient-to-br from-[#101827] via-[#0d1522] to-[#07090d]">
                <SafeImage
                  src={item.cover}
                  alt={`${item.district} coast`}
                  placeholderLabel={item.district}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#07090d]/85 px-2.5 py-1 text-[11px] font-medium text-[#ffb627] backdrop-blur-sm">
                  {item.count} {item.count === 1 ? 'place' : 'places'}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-semibold text-white transition-colors group-hover:text-[#ffb627]">
                  {item.district}
                </h3>
                <p className="mt-1 text-sm text-[#cbd5e1]">{item.subtitle}</p>
                <p className="mt-3 text-xs text-white/60">{item.highlight}</p>
                <span className="mt-auto pt-4 text-xs font-medium text-[#ffb627]">
                  Browse {item.district} →
                </span>
              </div>
            </Link>
          ))}
        </RevealGroup>
      </section>

      {/* 5. HIDDEN GEMS GROUPED BY DISTRICT */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2f6bff]">Off The Beaten Path</p>
              <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
                Hidden Gems by Coastal District
              </h2>
            </div>
            <Link href="/explore?category=hidden-gem" className="text-sm font-medium text-[#a1aab8] hover:text-white">
              Explore all →
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 space-y-10">
          {hiddenGemsByDistrict.map(group => (
            <div key={group.district}>
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-white">
                  {group.district}{' '}
                  <span className="text-xs font-normal text-[#a1aab8]">({group.gems.length})</span>
                </h3>
                {group.gems.length > 0 && (
                  <Link
                    href={`/explore?district=${encodeURIComponent(group.district)}&category=hidden-gem`}
                    className="text-xs font-medium text-[#ffb627] hover:underline"
                  >
                    Filter {group.district} →
                  </Link>
                )}
              </div>

              {group.gems.length === 0 ? (
                <div className="glass-surface mt-4 rounded-2xl p-6 text-sm text-[#a1aab8]">
                  Hidden gems for {group.district} are currently being researched and verified before publishing.
                </div>
              ) : (
                <RevealGroup stagger={75} className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {group.gems.map(gem => (
                    <Link
                      key={gem.id}
                      href={`/destination/${gem.id}`}
                      className="glass-surface group flex-1 overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ffb627]/40"
                    >
                      <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-[#101827] via-[#0d1522] to-[#07090d]">
                        <SafeImage
                          src={gem.image}
                          alt={gem.name}
                          placeholderLabel={`${gem.district} · ${gem.region}`}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          onBroken={() =>
                            setBrokenImages(prev => (prev[gem.id] ? prev : { ...prev, [gem.id]: true }))
                          }
                        />
                        <span className="absolute left-3 top-3 rounded-full bg-[#07090d]/80 px-2.5 py-1 text-[11px] font-medium text-[#ffb627] backdrop-blur-sm">
                          Hidden Gem
                        </span>
                      </div>
                      <div className="p-4">
                        <h4 className="text-lg font-semibold text-white transition-colors group-hover:text-[#ffb627]">
                          {gem.name}
                        </h4>
                        <p className="mt-1 line-clamp-2 text-xs text-[#a1aab8]">{gem.tagline}</p>
                        <p className="mt-3 text-[11px] font-medium text-white/60">Best time: {gem.bestTime}</p>
                        {gem.image && !brokenImages[gem.id] && gem.imageCredit && (
                          <p className="mt-1 truncate text-[10px] text-white/45">
                            Photo: {gem.imageCredit} ({gem.imageLicense ?? 'CC BY-SA'})
                          </p>
                        )}
                      </div>
                    </Link>
                  ))}
                </RevealGroup>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 6. TOP RATED BUSINESSES */}
      <Reveal>
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffb627]">
              Official Public Information &amp; Listings
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Published Stays &amp; Official Tours</h2>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/register" className="text-sm font-medium text-white/80 hover:text-white">
              List your business →
            </Link>
            <Link href="/listings" className="text-sm font-medium text-[#ffb627] hover:underline">
              Browse &amp; compare all →
            </Link>
          </div>
        </div>

        <RevealGroup stagger={80} className="mt-8 grid gap-6 md:grid-cols-3">
          {topRated.map(biz => (
            <div
              key={biz.id}
              className="glass-surface flex flex-1 flex-col overflow-hidden rounded-2xl transition-colors hover:border-white/20"
            >
              <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-[#11192b] via-[#0d1422] to-[#07090d]">
                <SafeImage
                  src={biz.image}
                  alt={biz.name}
                  placeholderLabel={`${biz.district} · ${biz.state}`}
                />
                <span className="absolute right-3 top-3 rounded-full bg-[#07090d]/85 px-2.5 py-1 text-xs font-medium capitalize text-white">
                  {biz.type}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-semibold text-white">{biz.name}</h3>
                  {biz.id.startsWith('kstdc-') ? (
                    <span className="shrink-0 rounded-full bg-[#2f6bff]/25 px-2 py-0.5 text-[11px] font-medium text-blue-200">
                      Official public info
                    </span>
                  ) : (
                    biz.verified && (
                      <span className="shrink-0 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                        Verified listing
                      </span>
                    )
                  )}
                </div>
                <p className="mt-1 text-xs text-[#a1aab8]">{biz.location}</p>
                <div className="mt-3 flex items-center gap-2">
                  {biz.rating !== null ? (
                    <>
                      <PeekRating value={Math.round(biz.rating)} readOnly showTip={false} size={18} />
                      <span className="text-xs text-[#a1aab8]">
                        {biz.rating.toFixed(1)} ({biz.reviewCount})
                      </span>
                    </>
                  ) : (
                    <span className="text-xs text-[#a1aab8]">No reviews yet — be the first to rate</span>
                  )}
                </div>
                <div className="mt-auto flex items-center justify-between pt-5">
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
        </RevealGroup>
      </section>
      </Reveal>

      {/* 7. HOW IT WORKS */}
      <Reveal>
        <section className="mx-auto max-w-7xl px-4 pb-20 pt-4 sm:px-6 lg:px-8">
          <div className="glass-surface rounded-3xl p-8 sm:p-12">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffb627]">Simple &amp; Direct</p>
              <h2 className="mt-2 text-3xl font-semibold text-white">How Kadalu Works</h2>
              <p className="mt-2 text-sm text-[#a1aab8]">
                Built to replace scattered phone calls and paper enquiries with one transparent flow.
              </p>
            </div>
            <RevealGroup stagger={85} className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                {
                  step: '01',
                  title: 'Discover',
                  desc: 'Explore beaches, temples, heritage sites, hidden gems, and festivals across coastal Karnataka.'
                },
                {
                  step: '02',
                  title: 'Compare',
                  desc: 'Filter published stays, tours, and registered local listings by price, rating, and location side by side.'
                },
                {
                  step: '03',
                  title: 'Enquire',
                  desc: 'Contact public operators directly or send a booking enquiry to registered owners and track its status.'
                }
              ].map(item => (
                <div key={item.step} className="rounded-2xl border border-white/10 bg-[#07090d]/70 p-6">
                  <span className="text-xs font-bold tracking-widest text-[#ffb627]">STEP {item.step}</span>
                  <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#a1aab8]">{item.desc}</p>
                </div>
              ))}
            </RevealGroup>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
