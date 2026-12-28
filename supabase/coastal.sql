-- Coastal Karnataka scope cleanup for Kadalu
-- Keeps ONLY: Udupi, Dakshina Kannada, and Uttara Kannada.
-- Removes: 16 non-coastal destinations, 3 non-coastal events,
--          4 non-coastal KSTDC hotels, and 1 non-coastal package.
--
-- IMPORTANT: Run PART 1 (SELECT preview) FIRST in a fresh SQL Editor tab
-- to verify whether any real enquiries or reviews would be deleted by cascade.
-- Only after checking, run PART 2 (DELETE/UPDATE statements).

-- ============================================================================
-- PART 1: PREVIEW AFFECTED ENQUIRIES & REVIEWS (READ-ONLY — RUN THIS FIRST)
-- ============================================================================

select e.id, e.business_id, e.tourist_name, e.status, e.created_at
from public.enquiries e
where e.business_id in (
  'kstdc-mayura-valleyview-madikeri',
  'kstdc-mayura-bhuvaneshwari-hampi',
  'kstdc-mayura-chalukya-badami',
  'kstdc-mayura-hoysala-mysuru'
);

select r.id, r.business_id, r.author, r.rating, r.created_at
from public.reviews r
where r.business_id in (
  'kstdc-mayura-valleyview-madikeri',
  'kstdc-mayura-bhuvaneshwari-hampi',
  'kstdc-mayura-chalukya-badami',
  'kstdc-mayura-hoysala-mysuru'
);

-- ============================================================================
-- PART 2: DELETE NON-COASTAL RECORDS & UPDATE KSTDC TOUR OPERATIONS
-- (Select and run Part 2 only after reviewing Part 1 results above.)
-- ============================================================================

begin;

-- 1. Remove 16 non-coastal destinations
delete from public.destinations
where id in (
  'kodachadri-peak',
  'agumbe-rainforest',
  'kudremukh-national-park',
  'kemmangundi',
  'mullayanagiri-chikmagalur',
  'madikeri-coorg',
  'jog-falls',
  'hampi-monuments',
  'badami-caves',
  'pattadakal-monuments',
  'aihole-temples',
  'mysuru-palace',
  'belur-chennakeshava',
  'halebidu-hoysaleswara',
  'shravanabelagola',
  'gol-gumbaz'
);

-- 2. Remove 3 non-coastal events
delete from public.events
where id in (
  'mysuru-dasara',
  'hampi-utsav',
  'kadalekai-parishe'
);

-- 3. Remove 1 non-coastal package
delete from public.packages
where id in (
  'kstdc-mysuru-hampi'
);

-- 4. Remove 4 non-coastal KSTDC hotels
-- (Cascades to any enquiries/reviews linked to those business_id values.)
delete from public.businesses
where id in (
  'kstdc-mayura-valleyview-madikeri',
  'kstdc-mayura-bhuvaneshwari-hampi',
  'kstdc-mayura-chalukya-badami',
  'kstdc-mayura-hoysala-mysuru'
);

-- 5. Update KSTDC Package Tours listing to reflect coastal Karnataka scope
update public.businesses
set
  location = 'Coastal Temple Circuits',
  district = 'Dakshina Kannada',
  region = 'Coastal Karnataka',
  description = 'Official Karnataka State Tourism Development Corporation coach tour division operating coastal Karnataka temple circuits including Dharmasthala – Kukke Subramanya.',
  tags = array['KSTDC Official', 'AC Deluxe Coach', 'Coastal Tours']
where id = 'kstdc-tour-operations';

commit;
