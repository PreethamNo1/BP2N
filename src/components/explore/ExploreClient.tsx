'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { Destination, DestinationCategory } from '@/types';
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
    tagline: 'Western Ghats peaks, river cliffs, and misty coastal trails',
    description:
      'Climb Kodachadri’s 1,343m ridges above the clouds, explore Agumbe rainforests, or catch golden-hour breezes from Manipal End Point.',
    bestTime: 'September – February',
    tags: ['Kodachadri', 'Agumbe', 'Kudremukh', 'Jog Falls'],
    image: VERIFIED_COMMONS_IMAGES.kaupAlt.url
  },
  {
    key: 'heritage',
    label: 'Heritage',
    tagline: 'UNESCO World Heritage monuments and ancient coastal capitals',
    description:
      'Explore Barkur’s Alupa-era ruins alongside Karnataka’s iconic UNESCO and ASI monuments at Hampi, Badami, Pattadakal, Belur, Halebidu, and Mysuru.',
    bestTime: 'October – March',
    tags: ['Barkur', 'Hampi', 'Badami', 'Pattadakal'],
    image: VERIFIED_COMMONS_IMAGES.hampi.url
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
  const [active, setActive] = useState(0);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [trigger, setTrigger] = useState<'hover' | 'click'>('hover');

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
        alt: `${c.label} in the Udupi region`
      })),
    []
  );

  const current = CATEGORIES[active] ?? CATEGORIES[0];

  const filteredDestinations = useMemo(
    () => destinations.filter(d => d.category === current.key),
    [destinations, current.key]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Reveal>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffb627]">Explore Udupi Region</p>
          <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
            Choose a coastal mood to begin
          </h1>
          <p className="mt-2 text-sm text-[#a1aab8]">
            {trigger === 'click' ? 'Tap' : 'Hover or click'} any panel below to inspect the category and browse
            curated places.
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
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-semibold text-white">
            {current.label} ({filteredDestinations.length})
          </h3>
          <Link href="/listings" className="text-sm font-medium text-[#ffb627] hover:underline">
            Browse local guides &amp; agencies →
          </Link>
        </div>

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
      </section>
    </div>
  );
}
