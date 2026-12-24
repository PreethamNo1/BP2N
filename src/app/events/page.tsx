import Link from 'next/link';
import { getEvents } from '@/lib/api';
import Reveal from '@/components/ui/Reveal';
import RevealGroup from '@/components/ui/RevealGroup';
import SupabaseNotice from '@/components/ui/SupabaseNotice';

export const dynamic = 'force-dynamic';

export default async function EventsPage() {
  let events;
  try {
    events = await getEvents();
  } catch (err) {
    return <SupabaseNotice error={err instanceof Error ? err.message : 'Unable to load events.'} />;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Reveal>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffb627]">
            Culture &amp; Festivals
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
            Udupi Cultural Calendar
          </h1>
          <p className="mt-2 text-sm text-[#a1aab8]">
            Seasonal traditions, folk theatre, and coastal celebrations across Tulunadu and the Udupi region.
          </p>
        </div>
        <Link href="/listings?type=cultural" className="text-sm font-medium text-[#ffb627] hover:underline">
          Find cultural workshops →
        </Link>
        </div>
      </Reveal>

      <RevealGroup stagger={75} className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {events.map(ev => (
          <article
            key={ev.id}
            className="glass-surface flex flex-1 flex-col overflow-hidden rounded-2xl transition-colors hover:border-[#ffb627]/40"
          >
            <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-[#101827] via-[#0d1522] to-[#07090d]">
              {ev.image ? (
                <img src={ev.image} alt={ev.title} className="h-full w-full object-cover" loading="lazy" />
              ) : (
                <div className="flex h-full w-full items-end p-4">
                  <span className="text-xs font-medium text-white/60">
                    {ev.district} · {ev.state}
                  </span>
                </div>
              )}
              <span className="absolute left-3 top-3 rounded-full bg-[#07090d]/85 px-3 py-1 text-xs font-semibold text-[#ffb627] backdrop-blur-sm">
                {ev.recurrence}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h2 className="text-xl font-semibold text-white">{ev.title}</h2>
              <p className="mt-1 text-xs font-medium text-white/70">{ev.place}</p>
              <p className="mt-1 text-[11px] text-[#ffb627]/85">{ev.dateNote}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#cbd5e1]">{ev.blurb}</p>
              <div className="mt-auto flex items-center justify-between pt-5">
                <div className="flex flex-wrap gap-2">
                  {ev.sources.map(src => (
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
                <span className="text-[11px] text-white/45">Verified {ev.lastVerified}</span>
              </div>
            </div>
          </article>
        ))}
      </RevealGroup>
    </div>
  );
}
