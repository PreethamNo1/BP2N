import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getBusinesses, getDestination } from '@/lib/api';
import PeekRating from '@/components/reactbits/PeekRating';
import Reveal from '@/components/ui/Reveal';
import RevealGroup from '@/components/ui/RevealGroup';
import SupabaseNotice from '@/components/ui/SupabaseNotice';
import DestinationGallery from '@/components/destination/DestinationGallery';
import DestinationHero from '@/components/destination/DestinationHero';
import SafeImage from '@/components/ui/SafeImage';

export const revalidate = 60;

export default async function DestinationDetailPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let destination;
  let allBusinesses;
  try {
    [destination, allBusinesses] = await Promise.all([getDestination(id), getBusinesses()]);
  } catch (err) {
    return <SupabaseNotice error={err instanceof Error ? err.message : 'Unable to load destination.'} />;
  }

  if (!destination) notFound();

  const keyword = destination.name.split(' ')[0].toLowerCase();
  const nearby = allBusinesses.filter(
    b =>
      b.location.toLowerCase().includes(keyword) ||
      b.description.toLowerCase().includes(keyword) ||
      b.tags.some(t => t.toLowerCase().includes(keyword))
  );
  const featuredBusinesses = nearby.length > 0 ? nearby.slice(0, 3) : allBusinesses.slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/explore" className="text-xs font-medium text-[#ffb627] hover:underline">
        ← Back to Explore
      </Link>

      {/* Hero */}
      <Reveal>
        <div className="glass-surface mt-4 overflow-hidden rounded-3xl">
        <DestinationHero destination={destination} />

        <div className="p-6 sm:p-8">
          <h2 className="mb-4 text-xl font-semibold text-white">Place gallery</h2>
          <DestinationGallery images={destination.images ?? []} placeName={destination.name} />
        </div>

        <div className="grid gap-6 p-6 sm:grid-cols-3 sm:p-8">
          <div className="space-y-4 sm:col-span-2">
            <div>
              <h2 className="text-xl font-semibold text-white">About this destination</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#cbd5e1]">{destination.description}</p>
            </div>
            <div className="grid gap-3 rounded-2xl border border-white/10 bg-[#07090d]/60 p-4 text-xs sm:grid-cols-2">
              <div>
                <span className="text-[#a1aab8]">Nearest railway station</span>
                <p className="mt-0.5 font-medium text-white">{destination.howToReach.rail}</p>
              </div>
              <div>
                <span className="text-[#a1aab8]">Nearest airport</span>
                <p className="mt-0.5 font-medium text-white">{destination.howToReach.airport}</p>
              </div>
            </div>
            <div>
              <span className="text-xs text-[#a1aab8]">Entry &amp; timings</span>
              <p className="mt-0.5 text-sm text-white/90">
                {destination.entryAndTimings ?? 'Not officially published — check local/district portal before visiting.'}
              </p>
            </div>
          </div>
          <div className="space-y-3 rounded-2xl border border-white/10 bg-[#07090d]/80 p-5 text-sm">
            <div>
              <span className="text-xs text-[#a1aab8]">Best time to visit</span>
              <p className="font-semibold text-[#ffb627]">{destination.bestTime}</p>
            </div>
            <div>
              <span className="text-xs text-[#a1aab8]">Coordinates</span>
              <p className="font-mono text-xs text-white">
                {destination.lat.toFixed(4)}° N, {destination.lng.toFixed(4)}° E
              </p>
            </div>
            <div>
              <span className="text-xs text-[#a1aab8]">Verified Sources (checked {destination.lastVerified})</span>
              <div className="mt-1 flex flex-wrap gap-2">
                {destination.sources.map(src => (
                  <a
                    key={src}
                    href={src}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-xs font-medium text-[#ffb627] hover:underline"
                  >
                    Source ↗
                  </a>
                ))}
              </div>
            </div>
            <Link
              href="/listings"
              className="mt-2 block rounded-xl bg-[#ffb627] px-4 py-2.5 text-center text-xs font-semibold text-[#07090d] hover:bg-[#ffc64d]"
            >
              Enquire with providers →
            </Link>
          </div>
        </div>
        </div>
      </Reveal>

      {/* Businesses near here */}
      <section className="mt-12">
        <Reveal>
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-white">Businesses near here</h2>
            <Link href="/listings" className="text-sm font-medium text-[#ffb627] hover:underline">
              View all listings →
            </Link>
          </div>
        </Reveal>

        <RevealGroup stagger={80} className="mt-6 grid gap-6 md:grid-cols-3">
          {featuredBusinesses.map(biz => (
            <Link
              key={biz.id}
              href={`/business/${biz.id}`}
              className="glass-surface group flex flex-1 flex-col overflow-hidden rounded-2xl transition-colors hover:border-[#ffb627]/40"
            >
              <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-[#11192b] via-[#0d1422] to-[#07090d]">
                <SafeImage
                  src={biz.image}
                  alt={biz.name}
                  placeholderLabel={`${biz.district} · ${biz.state}`}
                />
                <span className="absolute right-3 top-3 rounded-full bg-[#07090d]/85 px-2.5 py-1 text-xs capitalize text-white">
                  {biz.type}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-semibold text-white group-hover:text-[#ffb627] transition-colors">
                  {biz.name}
                </h3>
                <p className="mt-1 text-xs text-[#a1aab8]">{biz.location}</p>
                <div className="mt-3 flex items-center gap-2">
                  {biz.rating !== null ? (
                    <>
                      <PeekRating value={Math.round(biz.rating)} readOnly showTip={false} size={18} />
                      <span className="text-xs text-[#a1aab8]">{biz.rating.toFixed(1)}</span>
                    </>
                  ) : (
                    <span className="text-xs text-[#a1aab8]">No reviews yet</span>
                  )}
                </div>
                <div className="mt-auto flex items-center justify-between pt-4 text-sm">
                  <span className="font-semibold text-white">
                    {biz.priceFrom !== null ? `From ₹${biz.priceFrom.toLocaleString('en-IN')}` : 'Ask for quote'}
                  </span>
                  <span className="text-xs font-medium text-[#ffb627]">Enquire →</span>
                </div>
              </div>
            </Link>
          ))}
        </RevealGroup>
      </section>
    </div>
  );
}
