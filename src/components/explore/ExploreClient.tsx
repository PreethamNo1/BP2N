'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import type { Destination, DestinationCategory } from '@/types';
import { SITE } from '@/config/site';
import { VERIFIED_COMMONS_IMAGES } from '@/data/images';
import AccordionGallery, { type AccordionGalleryItem } from '@/components/reactbits/AccordionGallery';
import SpecularButton from '@/components/reactbits/SpecularButton';
import Reveal from '@/components/ui/Reveal';
import RevealGroup from '@/components/ui/RevealGroup';
import SafeImage from '@/components/ui/SafeImage';

interface CategoryMeta {
  key: DestinationCategory;
  label: string;
  tagline: string;
  description: string;
  bestTime: string;
  tags: string[];
  image: string;
}

const CATEGORIES: CategoryMeta[] = [
  {
    key: 'beach',
    label: 'Beaches',
    tagline: 'Basalt islands, historic lighthouses, and golden Arabian Sea sunsets',
    description:
      'From the lively sea walk at Malpe and volcanic columns of St. Mary’s Island to the scenic NH-66 coastal stretch at Maravanthe and Kaup’s 1901 lighthouse.',
    bestTime: 'October – March',
    tags: ['Malpe', "St. Mary's Island", 'Kaup Lighthouse', 'Maravanthe'],
    image: VERIFIED_COMMONS_IMAGES.malpe.url
  },
  {
    key: 'temple',
    label: 'Temples',
    tagline: 'Centuries-old spiritual heritage and living monastic traditions',
    description:
      'Experience the 13th-century Sri Krishna Matha with its famed Kanakana Kindi and Anna Prasada, and the serene forest shrine of Kollur Mookambika.',
    bestTime: 'Year-round (Paryaya in Jan)',
    tags: ['Sri Krishna Matha', 'Kollur Mookambika', 'Mangaladevi'],
    image: VERIFIED_COMMONS_IMAGES.krishnaMatha.url
  },
  {
    key: 'nature',
    label: 'Nature',
    tagline: 'River cliffs, limestone spires, and coastal Western Ghats trails',
    description:
      'Explore the black crystalline karst rock formations at Yana in Uttara Kannada or catch golden-hour breezes overlooking the Swarna River from Manipal End Point.',
    bestTime: 'September – March',
    tags: ['Yana Rocks', 'Manipal End Point'],
    image: VERIFIED_COMMONS_IMAGES.kaupAlt.url
  },
  {
    key: 'heritage',
    label: 'Heritage',
    tagline: 'Ancient coastal capitals and historic riverside watchtowers',
    description:
      'Discover Barkur’s Alupa-era stone temples and fort ruins in Udupi alongside the 1784 coastal watchtower at Sultan Battery in Boloor, Mangaluru.',
    bestTime: 'October – March',
    tags: ['Barkur', 'Sultan Battery'],
    image: '/images/places/barkur-heritage/barkur-1.jpg'
  },
  {
    key: 'hidden-gem',
    label: 'Hidden Gems',
    tagline: 'Quiet beaches, forest cascades, and uncrowded sanctuaries',
    description:
      'Step off the main tourist trail to discover Kudlu Theertha Falls, Kodi Bengre Delta, Ottinene cliff viewpoint, Anejhari, and Padukere.',
    bestTime: 'September – February',
    tags: ['Kudlu Falls', 'Kodi Bengre', 'Ottinene', 'Padukere'],
    image: VERIFIED_COMMONS_IMAGES.stMarys.url
  }
];

interface ExploreClientProps {
  destinations: Destination[];
}

export default function ExploreClient({ destinations }: ExploreClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [active, setActive] = useState(0);
  const [districtFilter, setDistrictFilter] = useState<string>('all');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [trigger, setTrigger] = useState<'hover' | 'click'>('hover');

  useEffect(() => {
    const d = searchParams.get('district');
    if (d && (SITE.districts as readonly string[]).includes(d)) {
      setDistrictFilter(d);
    } else if (!d || d === 'all') {
      setDistrictFilter('all');
    }
    const c = searchParams.get('category');
    if (c) {
      const idx = CATEGORIES.findIndex(cat => cat.key === c);
      if (idx >= 0) setActive(idx);
    }
  }, [searchParams]);

  useEffect(() => {
    const mq = window.matchMedia('(hover: none)');
    const sync = () => setTrigger(mq.matches ? 'click' : 'hover');
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const galleryItems: AccordionGalleryItem[] = useMemo(
    () =>
      CATEGORIES.map(c => ({
        image: c.image,
        label: c.label,
        alt: `${c.label} in coastal Karnataka`
      })),
    []
  );

  const current = CATEGORIES[active] ?? CATEGORIES[0];

  const filteredDestinations = useMemo(
    () =>
      destinations.filter(
        d => d.category === current.key && (districtFilter === 'all' || d.district === districtFilter)
      ),
    [destinations, current.key, districtFilter]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Reveal>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffb627]">
            Explore Coastal Karnataka
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
            Choose a coastal mood to begin
          </h1>
          <p className="mt-2 text-sm text-[#a1aab8]">
            {trigger === 'click' ? 'Tap' : 'Hover or click'} any panel below to inspect the category, and filter by
            Udupi, Dakshina Kannada, or Uttara Kannada.
          </p>
        </div>
      </Reveal>

      {/* AccordionGallery (no links on items; info panel handles navigation) */}
      <div className="mt-8">
        <AccordionGallery
          items={galleryItems}
          defaultIndex={0}
          onActiveChange={setActive}
          trigger={trigger}
          accentColor="#ffb627"
          overlayColor="#07090d"
          height={420}
          grayscale
        />
      </div>

      {/* Live-updating Info Panel */}
      <div
        key={current.key}
        className="glass-surface mt-8 rounded-2xl p-6 transition-all duration-300 sm:p-8"
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[#ffb627]/15 px-3 py-1 text-xs font-semibold text-[#ffb627]">
                {current.label}
              </span>
              <span className="text-xs text-[#a1aab8]">Best time: {current.bestTime}</span>
            </div>
            <h2 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">{current.tagline}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#a1aab8]">{current.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {current.tags.map(tag => (
                <span
                  key={tag}
                  className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-white/80"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <SpecularButton
              size="md"
              lineColor="#ffb627"
              tint="#ffb627"
              tintOpacity={0.1}
              className="specular-fallback"
              onClick={() => document.getElementById('explore-grid')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View places
            </SpecularButton>
            <button
              type="button"
              onClick={() => router.push('/listings?type=homestay')}
              className="rounded-2xl border border-white/15 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-white/5"
            >
              Find stays nearby
            </button>
          </div>
        </div>
      </div>

      {/* Destination Grid for Active Category */}
      <section id="explore-grid" className="mt-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-2xl font-semibold text-white">
              {current.label} ({filteredDestinations.length})
            </h3>
            <p className="mt-1 text-xs text-[#a1aab8]">
              {districtFilter === 'all'
                ? 'Showing coastal Karnataka across Udupi, Dakshina Kannada & Uttara Kannada'
                : `Filtered to ${districtFilter} district`}
            </p>
          </div>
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
        </div>

        {filteredDestinations.length === 0 ? (
          <div className="glass-surface mt-6 rounded-2xl p-10 text-center">
            <p className="text-lg font-medium text-white">
              No {current.label.toLowerCase()} listed in {districtFilter} yet.
            </p>
            <p className="mt-1 text-sm text-[#a1aab8]">
              Try another coastal district or view all destinations in this category.
            </p>
            <button
              type="button"
              onClick={() => setDistrictFilter('all')}
              className="mt-5 rounded-xl bg-[#ffb627] px-4 py-2 text-sm font-semibold text-[#07090d]"
            >
              Show all districts
            </button>
          </div>
        ) : (
        <RevealGroup stagger={75} className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDestinations.map(dest => (
            <Link
              key={dest.id}
              href={`/destination/${dest.id}`}
              className="glass-surface group flex flex-1 flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#ffb627]/40"
            >
              <div className="relative h-52 w-full overflow-hidden bg-gradient-to-br from-[#101827] via-[#0d1522] to-[#07090d]">
                <SafeImage
                  src={dest.image}
                  alt={dest.name}
                  placeholderLabel={`${dest.district} · ${dest.state}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onBroken={() =>
                    setBrokenImages(prev => (prev[dest.id] ? prev : { ...prev, [dest.id]: true }))
                  }
                />
                {dest.isHiddenGem && (
                  <span className="absolute left-3 top-3 rounded-full bg-[#07090d]/80 px-2.5 py-1 text-[11px] font-medium text-[#ffb627] backdrop-blur-sm">
                    Hidden Gem
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h4 className="text-xl font-semibold text-white group-hover:text-[#ffb627] transition-colors">
                  {dest.name}
                </h4>
                <p className="mt-1.5 text-sm text-[#a1aab8]">{dest.tagline}</p>
                {dest.image && !brokenImages[dest.id] && dest.imageCredit && (
                  <p className="mt-2 truncate text-[10px] text-white/45">
                    Photo: {dest.imageCredit} ({dest.imageLicense ?? 'CC BY-SA'})
                  </p>
                )}
                <div className="mt-auto flex items-center justify-between pt-4 text-xs text-white/60">
                  <span>Best time: {dest.bestTime}</span>
                  <span className="font-medium text-[#ffb627]">Details →</span>
                </div>
              </div>
            </Link>
          ))}
        </RevealGroup>
        )}
      </section>
    </div>
  );
}
