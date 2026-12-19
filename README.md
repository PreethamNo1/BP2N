# Udupi Explorer — Smart Local Tourism Business Portal

A centralized web platform prototype connecting travellers with local travel agencies, homestays, tour guides, and cultural businesses across the **Udupi / Coastal Karnataka** region.  
Built by **Team BP²N (SMVITM, Bantakal)**.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router) + TypeScript
- **Styling:** Tailwind CSS v4 + component CSS (dark coastal night theme `#07090d`)
- **Interactive Components:** React Bits (`LineSpiral`, `FolderFloat`, `SpecularButton`, `CircularCarousel`, `AccordionGallery`, `PeekRating`, `LogoLoop`) powered by WebGL2, GSAP, Matter.js, and Hugeicons.

---

## Folder Structure

```text
src/
├── app/
│   ├── page.tsx                  # Landing page (/)
│   ├── explore/page.tsx          # Category & destination chooser (/explore)
│   ├── listings/page.tsx         # Filterable directory + Compare tray (/listings)
│   ├── business/[id]/page.tsx    # Provider profile, packages, enquiry & reviews
│   ├── destination/[id]/page.tsx # Destination details & nearby businesses
│   ├── events/page.tsx           # Cultural calendar (/events)
│   ├── map/page.tsx              # Interactive map placeholder (/map)
│   ├── login/page.tsx            # Demo sign-in (/login)
│   ├── register/page.tsx         # 5-role registration (/register)
│   ├── dashboard/page.tsx        # Provider enquiry management (/dashboard)
│   └── admin/page.tsx            # Admin verification skeleton (/admin)
├── components/
│   ├── reactbits/                # Provided React Bits components + CSS
│   ├── layout/                   # Navbar & Footer
│   ├── home/                     # LandingClient
│   ├── explore/                  # ExploreClient
│   ├── listings/                 # ListingsClient
│   ├── business/                 # BusinessDetailClient
│   └── ui/                       # Reveal scroll-animation wrapper
├── data/
│   ├── images.ts                 # Centralized placeholder image URLs
│   ├── destinations.ts           # 13 Udupi destinations (including hidden gems)
│   ├── businesses.ts             # 12 fictional local providers
│   ├── packages.ts               # 6 travel packages
│   └── events.ts                 # 5 Udupi cultural events
├── lib/
│   └── api.ts                    # Async Promise data layer (mock + localStorage)
└── types/
    └── index.ts                  # Shared TypeScript interfaces
```

---

## Replacing Placeholder Images

All placeholder colour photos are defined in [`src/data/images.ts`](src/data/images.ts) under `PLACEHOLDER_IMAGES`.  
To use your own local images:
1. Place images inside `public/images/` (e.g., `public/images/malpe.jpg`).
2. Update the corresponding URL in `src/data/images.ts` to `/images/malpe.jpg`.

---

## Swapping `src/lib/api.ts` for a Real Backend

Every page and component reads data through the async Promise-based functions in [`src/lib/api.ts`](src/lib/api.ts) (`getDestinations`, `getBusinesses`, `getPackages`, `getEvents`, `submitEnquiry`, `getEnquiries`, `updateEnquiryStatus`, `getReviews`, `submitReview`, `updateBusinessVerification`).  
To connect a real REST/GraphQL or Supabase/PostgreSQL backend, replace the function bodies in `src/lib/api.ts` with `fetch(...)` calls while keeping the same exported function signatures and TypeScript types in `src/types/index.ts`.

---

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.
