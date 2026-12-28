import Link from 'next/link';

export default function SupabaseNotice({ error }: { error: string }) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20">
      <div className="glass-surface rounded-3xl p-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffb627]">
          Database Connection Required
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-white">Supabase is not connected yet</h1>
        <p className="mt-3 text-sm text-[#cbd5e1]">{error}</p>
        <div className="mt-6 rounded-2xl border border-white/10 bg-[#07090d]/70 p-4 text-left text-xs text-[#a1aab8]">
          <p className="font-semibold text-white">Setup steps:</p>
          <ol className="mt-2 list-inside list-decimal space-y-1">
            <li>Create a free Supabase project and run <code className="text-white">supabase/schema.sql</code> in SQL Editor.</li>
            <li>Run <code className="text-white">supabase/seed.sql</code> to load the verified coastal Karnataka destinations, listings, and events.</li>
            <li>Copy <code className="text-white">.env.example</code> to <code className="text-white">.env.local</code> and add your project URL &amp; anon key.</li>
          </ol>
        </div>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-block rounded-xl bg-[#ffb627] px-4 py-2 text-xs font-semibold text-[#07090d]"
          >
            Retry Home
          </Link>
        </div>
      </div>
    </div>
  );
}
