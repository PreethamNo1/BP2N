# Kadalu — Discover Karnataka's coast and beyond.

A centralized web platform connecting travellers with verified travel agencies, homestays, tour guides, and cultural businesses across **Udupi and Karnataka**.  
Built by **Team BP²N (SMVITM, Bantakal)**.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router) + TypeScript
- **Styling:** Tailwind CSS v4 + glass surfaces over a single site-wide WebGL2 `LineSpiral` backdrop
- **Fonts:** `Bricolage Grotesque` (`--font-display`), `Manrope` (`--font-body`), `Noto Sans Kannada` fallback
- **Backend & Auth:** Supabase (PostgreSQL + Auth + Row Level Security)
- **Interactive Components:** React Bits (`LineSpiral`, `FolderFloat`, `SpecularButton`, `CircularCarousel`, `AccordionGallery`, `PeekRating`, `LogoLoop`, `TechText`, `CircularText`, `DepthCarousel`)

---

## Supabase Setup

1. Create a free project at [supabase.com](https://supabase.com).
2. In the Supabase **SQL Editor**, run [`supabase/schema.sql`](supabase/schema.sql) to create all tables (`profiles`, `destinations`, `businesses`, `packages`, `events`, `enquiries`, `reviews`), triggers, and Row Level Security (RLS) policies.
3. Run [`supabase/seed.sql`](supabase/seed.sql) in the SQL Editor to populate the verified Karnataka destinations, KSTDC public listings/packages, and recurring events (all provenance is documented in [`docs/DATA_SOURCES.md`](docs/DATA_SOURCES.md)).
4. Copy `.env.example` to `.env.local` and fill in your project credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
   ```

---

## Replacing Placeholder Images

Verified freely licensed Wikimedia Commons photos are referenced in [`src/data/images.ts`](src/data/images.ts) and [`supabase/seed.sql`](supabase/seed.sql).  
To add your own local photos:
1. Place images inside `public/images/`.
2. Update the corresponding `image` column in Supabase (or `supabase/seed.sql`).

---

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.
