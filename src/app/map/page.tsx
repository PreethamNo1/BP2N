import Link from 'next/link';
import { getBusinesses, getDestinations } from '@/lib/api';
import Reveal from '@/components/ui/Reveal';
import SupabaseNotice from '@/components/ui/SupabaseNotice';

export const revalidate = 60;

export default async function MapPage() {
  let destinations;
  let businesses;
  try {
    [destinations, businesses] = await Promise.all([getDestinations(), getBusinesses()]);
  } catch (err) {
    return <SupabaseNotice error={err instanceof Error ? err.message : 'Unable to load map directory.'} />;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Reveal>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffb627]">
            Coastal Navigation
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
            Coastal Karnataka Map (Preview)
          </h1>
          <p className="mt-2 text-sm text-[#a1aab8]">
            Interactive Leaflet + OpenStreetMap pins for attractions and verified stays across Udupi, Dakshina Kannada,
            and Uttara Kannada will be wired here in the next round.
          </p>
        </div>
      </Reveal>

      {/* Reserved Map Canvas Placeholder */}
      <Reveal delay={80}>
        <div className="glass-surface mt-8 flex min-h-[320px] flex-col items-center justify-center rounded-3xl border-dashed border-[#ffb627]/35 p-8 text-center">
          <span className="rounded-full bg-[#ffb627]/15 px-3.5 py-1 text-xs font-semibold text-[#ffb627]">
            Interactive Map Slot · Leaflet + OpenStreetMap (Next Round)
          </span>
          <h2 className="mt-4 text-2xl font-semibold text-white">Karavali Coastal Corridor</h2>
          <p className="mt-2 max-w-lg text-sm text-[#a1aab8]">
            Spanning Uttara Kannada (Karwar &amp; Gokarna) in the north through Udupi to Dakshina Kannada (Mangaluru
            &amp; Ullal) in the south.
          </p>
        </div>
      </Reveal>

      {/* Directory Lists */}
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <section className="glass-surface rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-white">
            Attractions &amp; Hidden Gems ({destinations.length})
          </h2>
          <ul className="mt-4 divide-y divide-white/10">
            {destinations.map(dest => (
              <li key={dest.id} className="flex items-center justify-between gap-4 py-3">
                <div>
                  <Link href={`/destination/${dest.id}`} className="text-sm font-medium text-white hover:text-[#ffb627]">
                    {dest.name}
                  </Link>
                  <p className="text-xs capitalize text-[#a1aab8]">
                    {dest.category.replace('-', ' ')} · {dest.bestTime}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-white/60">
                  {dest.lat.toFixed(2)}°N, {dest.lng.toFixed(2)}°E
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="glass-surface rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-white">
            Local Providers ({businesses.length})
          </h2>
          <ul className="mt-4 divide-y divide-white/10">
            {businesses.map(biz => (
              <li key={biz.id} className="flex items-center justify-between gap-4 py-3">
                <div>
                  <Link href={`/business/${biz.id}`} className="text-sm font-medium text-white hover:text-[#ffb627]">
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
        </section>
      </div>
    </div>
  );
}
