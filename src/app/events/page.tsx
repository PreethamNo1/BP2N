import Link from 'next/link';
import { getEvents } from '@/lib/api';

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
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

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {events.map(ev => (
          <article
            key={ev.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d1118] transition-colors hover:border-[#ffb627]/40"
          >
            <div className="relative h-52 w-full overflow-hidden">
              <img src={ev.image} alt={ev.title} className="h-full w-full object-cover" loading="lazy" />
              <span className="absolute left-3 top-3 rounded-full bg-[#07090d]/85 px-3 py-1 text-xs font-semibold text-[#ffb627] backdrop-blur-sm">
                {ev.date}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h2 className="text-xl font-semibold text-white">{ev.title}</h2>
              <p className="mt-1 text-xs font-medium text-white/70">{ev.place}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#cbd5e1]">{ev.blurb}</p>
              <div className="mt-auto pt-5">
                <Link
                  href="/listings?type=agency"
                  className="inline-flex items-center text-xs font-semibold text-[#ffb627] hover:underline"
                >
                  Plan a trip around this event →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
