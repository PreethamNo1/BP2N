import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getBusinesses, getDestination, getDestinations } from '@/lib/api';
import PeekRating from '@/components/reactbits/PeekRating';

export async function generateStaticParams() {
  const destinations = await getDestinations();
  return destinations.map(d => ({ id: d.id }));
}

export default async function DestinationDetailPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [destination, allBusinesses] = await Promise.all([getDestination(id), getBusinesses()]);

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
      <div className="mt-4 overflow-hidden rounded-3xl border border-white/10 bg-[#0d1118]">
        <div className="relative h-72 w-full sm:h-96">
          <img src={destination.image} alt={destination.name} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07090d] via-[#07090d]/45 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#ffb627] px-3 py-1 text-xs font-semibold capitalize text-[#07090d]">
                {destination.category.replace('-', ' ')}
              </span>
              {destination.isHiddenGem && (
                <span className="rounded-full bg-[#2f6bff]/30 px-3 py-1 text-xs font-medium text-blue-200 backdrop-blur-sm">
                  Hidden Gem
                </span>
              )}
            </div>
            <h1 className="mt-3 text-3xl font-semibold text-white sm:text-5xl">{destination.name}</h1>
            <p className="mt-2 max-w-2xl text-sm text-[#cbd5e1] sm:text-base">{destination.tagline}</p>
          </div>
        </div>

        <div className="grid gap-6 p-6 sm:grid-cols-3 sm:p-8">
          <div className="sm:col-span-2">
            <h2 className="text-xl font-semibold text-white">About this destination</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#cbd5e1]">{destination.description}</p>
          </div>
          <div className="space-y-3 rounded-2xl border border-white/10 bg-[#07090d] p-5 text-sm">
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
            <Link
              href="/listings"
              className="mt-2 block rounded-xl bg-[#ffb627] px-4 py-2.5 text-center text-xs font-semibold text-[#07090d] hover:bg-[#ffc64d]"
            >
              Enquire with local providers →
            </Link>
          </div>
        </div>
      </div>

      {/* Businesses near here */}
      <section className="mt-12">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-white">Businesses near here</h2>
          <Link href="/listings" className="text-sm font-medium text-[#ffb627] hover:underline">
            View all listings →
          </Link>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {featuredBusinesses.map(biz => (
            <Link
              key={biz.id}
              href={`/business/${biz.id}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d1118] transition-colors hover:border-[#ffb627]/40"
            >
              <div className="relative h-44 w-full overflow-hidden">
                <img src={biz.image} alt={biz.name} className="h-full w-full object-cover" loading="lazy" />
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
                  <PeekRating value={Math.round(biz.rating)} readOnly showTip={false} size={18} />
                  <span className="text-xs text-[#a1aab8]">{biz.rating.toFixed(1)}</span>
                </div>
                <div className="mt-auto flex items-center justify-between pt-4 text-sm">
                  <span className="font-semibold text-white">From ₹{biz.priceFrom.toLocaleString('en-IN')}</span>
                  <span className="text-xs font-medium text-[#ffb627]">Enquire →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
