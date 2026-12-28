-- ============================================================================
-- Kadalu — Security, Media & Data Fixes Migration (supabase/fixes.sql)
-- Run this ONCE in the Supabase SQL Editor (no text selected).
-- Safe to re-run (idempotent).
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. SECURITY: Never accept 'admin' from signup metadata
-- ----------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  requested_role text;
begin
  requested_role := coalesce(new.raw_user_meta_data->>'role', 'tourist');
  if requested_role not in ('tourist', 'agency', 'homestay', 'guide') then
    requested_role := 'tourist';
  end if;

  insert into public.profiles (id, role, name, email, phone, location)
  values (
    new.id,
    requested_role,
    coalesce(new.raw_user_meta_data->>'name', split_part(coalesce(new.email, 'User'), '@', 1)),
    coalesce(new.email, ''),
    new.raw_user_meta_data->>'phone',
    new.raw_user_meta_data->>'location'
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

-- ----------------------------------------------------------------------------
-- 2. SECURITY: Block signed-in non-admins from changing profiles.role
--    (SQL Editor runs with auth.uid() is null, so manual SQL updates still work.)
-- ----------------------------------------------------------------------------
create or replace function public.protect_profile_role()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role is distinct from old.role
     and auth.uid() is not null
     and not public.is_admin() then
    raise exception 'Only administrators can change user roles.';
  end if;
  return new;
end;
$$;

drop trigger if exists trg_protect_profile_role on public.profiles;
create trigger trg_protect_profile_role
  before update on public.profiles
  for each row execute function public.protect_profile_role();

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- ----------------------------------------------------------------------------
-- 3. SECURITY: New enquiries must start as 'pending'
-- ----------------------------------------------------------------------------
drop policy if exists "Tourists can create own enquiries" on public.enquiries;
create policy "Tourists can create own enquiries"
  on public.enquiries for insert
  with check (
    auth.uid() = tourist_id
    and status = 'pending'
  );

-- ----------------------------------------------------------------------------
-- 4. SECURITY: Business owners cannot review their own business
-- ----------------------------------------------------------------------------
drop policy if exists "Authenticated users can insert own review" on public.reviews;
create policy "Authenticated users can insert own review"
  on public.reviews for insert
  with check (
    auth.uid() = user_id
    and not exists (
      select 1 from public.businesses b
      where b.id = business_id and b.owner_id = auth.uid()
    )
  );

drop policy if exists "Users can update own review" on public.reviews;
create policy "Users can update own review"
  on public.reviews for update
  using (auth.uid() = user_id)
  with check (
    auth.uid() = user_id
    and not exists (
      select 1 from public.businesses b
      where b.id = business_id and b.owner_id = auth.uid()
    )
  );

-- ----------------------------------------------------------------------------
-- 5. SCHEMA: Ensure jsonb images columns exist
-- ----------------------------------------------------------------------------
alter table public.destinations
  add column if not exists images jsonb not null default '[]'::jsonb;

alter table public.businesses
  add column if not exists images jsonb not null default '[]'::jsonb;

-- ----------------------------------------------------------------------------
-- 6. PHOTOS: Remove all "prototype reference" / "permission required" images
-- ----------------------------------------------------------------------------
update public.destinations
set image = null, image_credit = null, image_license = null, images = '[]'::jsonb
where id in (
  'kodi-bengre-delta',
  'ottinene-kshitija',
  'anejhari-butterfly-camp',
  'belkal-theertha-falls',
  'someshwara-wildlife-hebri'
);

update public.businesses
set image = null, image_credit = null, image_license = null, images = '[]'::jsonb
where id in (
  'kstdc-mayura-phalguni-pilikula',
  'kstdc-mayura-valleyview-madikeri'
);

-- ----------------------------------------------------------------------------
-- 7. PHOTOS: Exact Wikimedia Commons authors & licenses for images.ts rows
-- ----------------------------------------------------------------------------
update public.destinations set
  image = 'https://commons.wikimedia.org/wiki/Special:FilePath/Malpe_beach_2.jpg?width=800',
  image_credit = 'KshitizBathwal',
  image_license = 'CC BY-SA 4.0',
  images = '[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Malpe_beach_2.jpg?width=800","alt":"Malpe Beach shoreline, Udupi","credit":"KshitizBathwal","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Malpe_beach_2.jpg","lastVerified":"2026-12-25"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Floating_bridge,_Malpe_beach.jpg?width=800","alt":"Floating bridge at Malpe Beach","credit":"Nativeplants garden","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Floating_bridge,_Malpe_beach.jpg","lastVerified":"2026-12-25"}]'::jsonb
where id = 'malpe-beach';

update public.destinations set
  image = 'https://commons.wikimedia.org/wiki/Special:FilePath/St._Mary%27s_Island,_Udupi.jpg?width=800',
  image_credit = 'Shravan Kamath94',
  image_license = 'CC BY-SA 4.0',
  images = '[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/St._Mary%27s_Island,_Udupi.jpg?width=800","alt":"Columnar basalt formations at St. Mary''s Islands, Udupi","credit":"Shravan Kamath94","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:St._Mary''s_Island,_Udupi.jpg","lastVerified":"2026-12-25"}]'::jsonb
where id = 'st-marys-island';

update public.destinations set
  image = 'https://commons.wikimedia.org/wiki/Special:FilePath/Udupi_Sri_Krishna_Matha_Temple.jpg?width=800',
  image_credit = 'Ashok Prabhakaran',
  image_license = 'CC BY-SA 2.0',
  images = '[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Udupi_Sri_Krishna_Matha_Temple.jpg?width=800","alt":"Sri Krishna Matha Temple, Udupi","credit":"Ashok Prabhakaran","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Udupi_Sri_Krishna_Matha_Temple.jpg","lastVerified":"2026-12-25"}]'::jsonb
where id = 'sri-krishna-matha';

update public.destinations set
  image = 'https://commons.wikimedia.org/wiki/Special:FilePath/Kaup_beach,_Udupi,_Karnataka_01.jpg?width=800',
  image_credit = 'Subhashish Panigrahi (Psubhashish)',
  image_license = 'CC BY-SA 3.0',
  images = '[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Kaup_beach,_Udupi,_Karnataka_01.jpg?width=800","alt":"Kaup Beach & Lighthouse, Udupi","credit":"Subhashish Panigrahi (Psubhashish)","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Kaup_beach,_Udupi,_Karnataka_01.jpg","lastVerified":"2026-12-25"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Kaup_beach,_Udupi,_Karnataka_16.jpg?width=800","alt":"Kaup Beach shoreline view, Udupi","credit":"Subhashish Panigrahi (Psubhashish)","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Kaup_beach,_Udupi,_Karnataka_16.jpg","lastVerified":"2026-12-25"}]'::jsonb
where id = 'kaup-beach-lighthouse';

update public.destinations set
  image = 'https://commons.wikimedia.org/wiki/Special:FilePath/Stone_chariot,_Hampi.jpg?width=800',
  image_credit = 'Ankit Darsi',
  image_license = 'CC BY-SA 4.0',
  images = '[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Stone_chariot,_Hampi.jpg?width=800","alt":"Stone Chariot at Vittala Temple, Hampi","credit":"Ankit Darsi","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Stone_chariot,_Hampi.jpg","lastVerified":"2026-12-25"}]'::jsonb
where id = 'hampi-monuments';

-- ----------------------------------------------------------------------------
-- 8. EVENTS: Exact Wikimedia Commons authors & licenses
-- ----------------------------------------------------------------------------
update public.events set
  image = 'https://commons.wikimedia.org/wiki/Special:FilePath/Udupi_Sri_Krishna_Matha_Temple.jpg?width=800',
  image_credit = 'Ashok Prabhakaran',
  image_license = 'CC BY-SA 2.0'
where id = 'udupi-paryaya';

update public.events set
  image = 'https://commons.wikimedia.org/wiki/Special:FilePath/Stone_chariot,_Hampi.jpg?width=800',
  image_credit = 'Ankit Darsi',
  image_license = 'CC BY-SA 4.0'
where id = 'hampi-utsav';

-- ----------------------------------------------------------------------------
-- 8b. DESTINATIONS & EVENTS: Sync all verified local photo paths & credits
-- ----------------------------------------------------------------------------
update public.destinations set image='/images/places/maravanthe-beach/maravanthe-1.jpg', image_credit='Bharath Badakere', image_license='CC BY-SA 4.0', images='[{"src":"/images/places/maravanthe-beach/maravanthe-1.jpg","alt":"Maravanthe Beach along NH-66 and the Souparnika River","credit":"Bharath Badakere","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Maravanthe_Beach.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"},{"src":"/images/places/maravanthe-beach/maravanthe-2.jpg","alt":"Wide shoreline view of Maravanthe Beach","credit":"JosephAssisFernandes","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Maravanthe_Beach_7.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"}]'::jsonb where id='maravanthe-beach';
update public.destinations set image='/images/places/padubidri-beach/padubidri-1.jpg', image_credit='Wikimedia Commons contributor', image_license='CC BY-SA 4.0', images='[{"src":"/images/places/padubidri-beach/padubidri-1.jpg","alt":"Blue Flag Beach at Padubidri, Udupi","credit":"Wikimedia Commons contributor","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Blue_Flag_Beach_Padubidri1.jpg","lastVerified":"2026-12-25","note":"Resized to max 960px wide"}]'::jsonb where id='padubidri-beach';
update public.destinations set image='/images/places/kollur-mookambika/kollur-1.jpg', image_credit='Ashok Prabhakaran', image_license='CC BY-SA 2.0', images='[{"src":"/images/places/kollur-mookambika/kollur-1.jpg","alt":"Sri Mookambika Temple exterior in Kollur","credit":"Ashok Prabhakaran","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Kollur_Sri_Mookambika_Temple_(4465798056).jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"},{"src":"/images/places/kollur-mookambika/kollur-2.jpg","alt":"Kollur village nestled at the foot of the Western Ghats","credit":"Frozenivy","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Kollur,_a_village_at_the_foot_of_the_Western_Ghats.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"}]'::jsonb where id='kollur-mookambika';
update public.destinations set image='/images/places/barkur-heritage/barkur-1.jpg', image_credit='Rudolph.A.furtado', image_license='CC0', images='[{"src":"/images/places/barkur-heritage/barkur-1.jpg","alt":"Kattale Basadi temple complex in Barkur","credit":"Rudolph.A.furtado","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Kattale_Bassadi_Temple_complex_in_Barkur.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"},{"src":"/images/places/barkur-heritage/barkur-2.jpg","alt":"Historic Barkur Fort ruins in Udupi district","credit":"Rudolph.A.furtado","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Barkur_Fort_ruins.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"}]'::jsonb where id='barkur-heritage';
update public.destinations set image='/images/places/manipal-end-point/manipal-1.jpg', image_credit='SWE-Yaatrik', image_license='CC BY-SA 4.0', images='[{"src":"/images/places/manipal-end-point/manipal-1.jpg","alt":"Manipal End Point Park overlooking the valley","credit":"SWE-Yaatrik","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Manipal_End_Point_Park.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"},{"src":"/images/places/manipal-end-point/manipal-2.jpg","alt":"Swarna River valley panorama from End Point, Manipal","credit":"ISD, MAHE Manipal","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:End_point_002.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"}]'::jsonb where id='manipal-end-point';
update public.destinations set image='/images/places/kudlu-theertha-falls/kudlu-1.jpg', image_credit='Balaji Rakonda', image_license='CC BY 2.5 IN', images='[{"src":"/images/places/kudlu-theertha-falls/kudlu-1.jpg","alt":"Kudlu Theertha Falls cascading into forest pool","credit":"Balaji Rakonda","license":"CC BY 2.5 IN","licenseUrl":"https://creativecommons.org/licenses/by/2.5/in/deed.en","sourceUrl":"https://commons.wikimedia.org/wiki/File:Koodlu_theertha.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"},{"src":"/images/places/kudlu-theertha-falls/kudlu-2.jpg","alt":"Koodlu Theertha Falls along Seetha River near Agumbe","credit":"Vinayaraj","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Koodlu_Theertha_Falls_-_Seetha_Falls_-_Seethanadi_-_Agumbe_(15).jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"},{"src":"/images/places/kudlu-theertha-falls/kudlu-3.jpg","alt":"Kudlu Theertha Falls surrounded by Western Ghats greenery","credit":"Sushmitha.S Poojari","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Kudlu_theertha_falls.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"}]'::jsonb where id='kudlu-theertha-falls';
update public.destinations set image='/images/places/padukere-beach/padukere-1.jpg', image_credit='Arpitha05', image_license='CC BY-SA 4.0', images='[{"src":"/images/places/padukere-beach/padukere-1.jpg","alt":"Padukere Beach shoreline south of Malpe","credit":"Arpitha05","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Padukere_Beach.jpg_01.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"},{"src":"/images/places/padukere-beach/padukere-2.jpg","alt":"Calm coastal view at Padukere Beach, Udupi","credit":"Arpitha05","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Padukere_Beach.jpg_02.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"}]'::jsonb where id='padukere-beach';
update public.destinations set image='/images/places/panambur-beach/panambur-1.jpg', image_credit='Avinash Bhat', image_license='CC BY-SA 2.0', images='[{"src":"/images/places/panambur-beach/panambur-1.jpg","alt":"Panambur Beach shoreline in Mangaluru","credit":"Avinash Bhat","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Panambur_Beach,_Mangalore_-_24792281798.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"}]'::jsonb where id='panambur-beach';
update public.destinations set image='/images/places/tannirbhavi-beach/tannirbhavi-1.jpg', image_credit='Lpp3535', image_license='CC0', images='[{"src":"/images/places/tannirbhavi-beach/tannirbhavi-1.jpg","alt":"Tannirbhavi Beach coastline in Mangaluru","credit":"Lpp3535","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Tannirbhavi_Beach.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"},{"src":"/images/places/tannirbhavi-beach/tannirbhavi-2.jpg","alt":"Entrance path to Tannirbhavi Beach in Mangaluru","credit":"Aviator423","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Near_the_entrance_of_Tannirbhavi_Beach_in_Mangalore.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"}]'::jsonb where id='tannirbhavi-beach';
update public.destinations set image='/images/places/sultan-battery/sultan-1.jpg', image_credit='Bharathesha Alasandemajalu', image_license='CC BY-SA 4.0', images='[{"src":"/images/places/sultan-battery/sultan-1.jpg","alt":"Sultan Battery stone watchtower in Boloor, Mangaluru","credit":"Bharathesha Alasandemajalu","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Suthan_Battery_Mangaluru,.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"},{"src":"/images/places/sultan-battery/sultan-2.jpg","alt":"Historic Sultan Battery coastal watchtower","credit":"Shuba","license":"Public Domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Sultan_battery.JPG","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"}]'::jsonb where id='sultan-battery';
update public.destinations set image='/images/places/mangaladevi-temple/mangaladevi-1.jpg', image_credit='Vinay bhat (Akasmita)', image_license='CC BY-SA 4.0', images='[{"src":"/images/places/mangaladevi-temple/mangaladevi-1.jpg","alt":"Mangaladevi Temple in Mangaluru","credit":"Vinay bhat (Akasmita)","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Mangaladevi_Temple_Mangalore_1.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"}]'::jsonb where id='mangaladevi-temple';
update public.destinations set image='/images/places/someshwara-beach-ullal/ullal-1.jpg', image_credit='Raghavan2010', image_license='CC BY-SA 4.0', images='[{"src":"/images/places/someshwara-beach-ullal/ullal-1.jpg","alt":"Rudra Padhe rock formation at Someshwara Beach, Ullal","credit":"Raghavan2010","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Rudra_Padhe_at_Someshwara_Beach,_Ullal,_Mangalore.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"}]'::jsonb where id='someshwara-beach-ullal';
update public.destinations set image='/images/places/murdeshwar/murdeshwar-1.jpg', image_credit='Joygopal008', image_license='CC BY-SA 4.0', images='[{"src":"/images/places/murdeshwar/murdeshwar-1.jpg","alt":"Shiva statue overlooking the Arabian Sea at Murdeshwar","credit":"Joygopal008","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Murudeshwar_Shiva_Statue.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"},{"src":"/images/places/murdeshwar/murdeshwar-2.jpg","alt":"Murdeshwar Temple Raja Gopura and complex","credit":"Ishwar from Bangalore","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Murudeshwara_Temple_1.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"}]'::jsonb where id='murdeshwar';
update public.destinations set image='/images/places/gokarna-beaches/gokarna-1.jpg', image_credit='Photos Worldwide', image_license='CC0', images='[{"src":"/images/places/gokarna-beaches/gokarna-1.jpg","alt":"Half Moon Beach, Gokarna","credit":"Photos Worldwide","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:1-Halfmoon_beach_Gokarna_Karnatak_India.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"}]'::jsonb where id='gokarna-beaches';
update public.destinations set image='/images/places/yana-caves/yana-1.jpg', image_credit='Siddaramu', image_license='CC BY-SA 4.0', images='[{"src":"/images/places/yana-caves/yana-1.jpg","alt":"Yana karst limestone rock formations in Uttara Kannada","credit":"Siddaramu","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Yana_Karnataka.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"},{"src":"/images/places/yana-caves/yana-2.jpg","alt":"Yana Rocks monolithic spires","credit":"Photos Worldwide","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Yana_Rocks_Karnataka_India.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"}]'::jsonb where id='yana-caves';
update public.destinations set image='/images/places/karwar-coast/karwar-1.jpg', image_credit='Sankara Subramanian', image_license='CC BY 2.0', images='[{"src":"/images/places/karwar-coast/karwar-1.jpg","alt":"Beach at Karwar, Karnataka","credit":"Sankara Subramanian","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Beach_at_Karwar,_Karnataka,_India.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"},{"src":"/images/places/karwar-coast/karwar-2.jpg","alt":"Karwar Beach coastline in Uttara Kannada","credit":"DeepakBerwal12","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Karwar_Beach,_Karnataka.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"}]'::jsonb where id='karwar-coast';
update public.destinations set image='/images/places/kodachadri-peak/kodachadri-1.jpg', image_credit='Anand Arunkumar', image_license='CC BY-SA 4.0', images='[{"src":"/images/places/kodachadri-peak/kodachadri-1.jpg","alt":"Kodachadri peak ridge in Shivamogga, Karnataka","credit":"Anand Arunkumar","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Kodachadri,_Karnataka_IMAG0573.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"}]'::jsonb where id='kodachadri-peak';
update public.destinations set image='/images/places/agumbe-rainforest/agumbe-1.jpg', image_credit='Shashidhara halady', image_license='CC BY-SA 4.0', images='[{"src":"/images/places/agumbe-rainforest/agumbe-1.jpg","alt":"Agumbe View Point in the Western Ghats","credit":"Shashidhara halady","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Agumbe_View_point.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"},{"src":"/images/places/agumbe-rainforest/agumbe-2.jpg","alt":"View from sunset point, Agumbe","credit":"Dinesh Valke","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:View_from_sunset_point,_Agumbe_(16017939927).jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"}]'::jsonb where id='agumbe-rainforest';
update public.destinations set image='/images/places/kudremukh-national-park/kudremukh-1.jpg', image_credit='Satya swami kiran bandi', image_license='CC BY-SA 4.0', images='[{"src":"/images/places/kudremukh-national-park/kudremukh-1.jpg","alt":"Kudremukh National Park shola grasslands","credit":"Satya swami kiran bandi","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Kudremukh_National_Park.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"},{"src":"/images/places/kudremukh-national-park/kudremukh-2.jpg","alt":"Mountains of Kudremukh, Western Ghats","credit":"Vikas.rumale","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Mountains_of_Kudremukh.jpg","lastVerified":"2026-12-25","note":"Resized to max 1600px wide"}]'::jsonb where id='kudremukh-national-park';
update public.destinations set image='/images/places/mullayanagiri-chikmagalur/mullayanagiri-1.jpg', image_credit='Bhonsley', image_license='Public Domain', images='[{"src":"/images/places/mullayanagiri-chikmagalur/mullayanagiri-1.jpg","alt":"View from Mullayanagiri, Chikkamagaluru","credit":"Bhonsley","license":"Public Domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:View_From_Mullayanagiri.JPG","lastVerified":"2026-12-25","note":"Resized to max 960px wide"},{"src":"/images/places/mullayanagiri-chikmagalur/mullayanagiri-2.jpg","alt":"Mullayanagiri Peak ridge in Chikkamagaluru","credit":"Ravichandra","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Mullayanagiri_Peak.jpg","lastVerified":"2026-12-25","note":"Resized to max 960px wide"}]'::jsonb where id='mullayanagiri-chikmagalur';
update public.destinations set image='/images/places/madikeri-coorg/madikeri-1.jpg', image_credit='Prof tpms', image_license='CC BY-SA 4.0', images='[{"src":"/images/places/madikeri-coorg/madikeri-1.jpg","alt":"Madikeri town in Kodagu, Karnataka","credit":"Prof tpms","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Madikeri_Town.jpg","lastVerified":"2026-12-25","note":"Resized to max 960px wide"}]'::jsonb where id='madikeri-coorg';
update public.destinations set image='/images/places/jog-falls/jog-1.jpg', image_credit='Naveen R Gowda', image_license='CC BY-SA 4.0', images='[{"src":"/images/places/jog-falls/jog-1.jpg","alt":"Jog Falls on the Sharavati River, Karnataka","credit":"Naveen R Gowda","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Jog_Falls_Karnataka_India.jpg","lastVerified":"2026-12-25","note":"Resized to max 960px wide"},{"src":"/images/places/jog-falls/jog-2.jpg","alt":"Jog Falls in full monsoon flow","credit":"Debaditya 1","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Jog_Falls_in_full_monsoon.jpg","lastVerified":"2026-12-25","note":"Resized to max 960px wide"}]'::jsonb where id='jog-falls';
update public.destinations set image='/images/places/badami-caves/badami-1.jpg', image_credit='Ms Sarah Welch', image_license='CC BY-SA 4.0', images='[{"src":"/images/places/badami-caves/badami-1.jpg","alt":"7th-century Cave 2 pillars at Badami Cave Temples","credit":"Ms Sarah Welch","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:7th_century_Cave_2_pillars,_Badami_Hindu_cave_temple_Karnataka.jpg","lastVerified":"2026-12-25","note":"Resized to max 960px wide"}]'::jsonb where id='badami-caves';
update public.destinations set image='/images/places/pattadakal-monuments/pattadakal-1.jpg', image_credit='McKay Savage', image_license='CC BY 2.0', images='[{"src":"/images/places/pattadakal-monuments/pattadakal-1.jpg","alt":"Virupaksha Temple at Pattadakal UNESCO site","credit":"McKay Savage","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Pattadakal,_Virupaksa_Temple_(9842959473).jpg","lastVerified":"2026-12-25","note":"Resized to max 960px wide"}]'::jsonb where id='pattadakal-monuments';
update public.destinations set image='/images/places/aihole-temples/aihole-1.jpg', image_credit='Manjunath Doddamani, Gajendragad', image_license='CC BY-SA 3.0', images='[{"src":"/images/places/aihole-temples/aihole-1.jpg","alt":"Aihole temple complex monument grouping","credit":"Manjunath Doddamani, Gajendragad","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Aihole,_near_Badami_and_Pattadakal.jpg","lastVerified":"2026-12-25","note":"Resized to max 960px wide"}]'::jsonb where id='aihole-temples';
update public.destinations set image='/images/places/mysuru-palace/mysuru-1.jpg', image_credit='Muhammad Mahdi Karim (micro2macro.net)', image_license='CC BY-SA 3.0', images='[{"src":"/images/places/mysuru-palace/mysuru-1.jpg","alt":"Mysuru Palace (Amba Vilas) morning view","credit":"Muhammad Mahdi Karim (micro2macro.net)","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Mysore_Palace_Morning.jpg","lastVerified":"2026-12-25","note":"Resized to max 960px wide"}]'::jsonb where id='mysuru-palace';
update public.destinations set image='/images/places/belur-chennakeshava/belur-1.jpg', image_credit='Arian Zwegers', image_license='CC BY 2.0', images='[{"src":"/images/places/belur-chennakeshava/belur-1.jpg","alt":"Chennakeshava Temple gopuram in Belur, Karnataka","credit":"Arian Zwegers","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Belur,_Chennakeshava_Temple,_gopuram_(9882147265).jpg","lastVerified":"2026-12-25","note":"Resized to max 960px wide"}]'::jsonb where id='belur-chennakeshava';
update public.destinations set image='/images/places/halebidu-hoysaleswara/halebidu-1.jpg', image_credit='SHIVAPRAKASH', image_license='CC BY-SA 4.0', images='[{"src":"/images/places/halebidu-hoysaleswara/halebidu-1.jpg","alt":"Hoysaleswara Temple in Halebidu, Karnataka","credit":"SHIVAPRAKASH","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Hoysaleswara_temple,_Halebidu.jpg","lastVerified":"2026-12-25","note":"Resized to max 960px wide"}]'::jsonb where id='halebidu-hoysaleswara';
update public.destinations set image='/images/places/shravanabelagola/shravanabelagola-1.jpg', image_credit='Kuldeep S. (Kuldeeps10)', image_license='CC BY-SA 4.0', images='[{"src":"/images/places/shravanabelagola/shravanabelagola-1.jpg","alt":"Gommateshwara statue at Shravanabelagola","credit":"Kuldeep S. (Kuldeeps10)","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Gommateshwara,_Shravanabelagola.jpg","lastVerified":"2026-12-25","note":"Resized to max 960px wide"}]'::jsonb where id='shravanabelagola';
update public.destinations set image='/images/places/gol-gumbaz/gol-gumbaz-1.webp', image_credit='BENKITESH PAWAR', image_license='CC BY-SA 4.0', images='[{"src":"/images/places/gol-gumbaz/gol-gumbaz-1.webp","alt":"Gol Gumbaz mausoleum in Vijayapura, Karnataka","credit":"BENKITESH PAWAR","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Gol_Gumbaz_Vijayapur_Karnataka.webp","lastVerified":"2026-12-25","note":"Resized to max 960px wide"}]'::jsonb where id='gol-gumbaz';

update public.events set image='/images/events/yakshagana-1.jpg', image_credit='Hegades', image_license='CC BY-SA 4.0' where id='yakshagana-season';
update public.events set image='/images/events/karavali-1.jpg', image_credit='Aviator423', image_license='CC BY-SA 4.0' where id='karavali-utsav';
update public.events set image='/images/events/mysuru-dasara-1.jpg', image_credit='Kalyan Kumar', image_license='CC BY-SA 2.0' where id='mysuru-dasara';
update public.events set image='/images/events/kadalekai-1.jpg', image_credit='KaustubhShrm', image_license='CC BY-SA 4.0' where id='kadalekai-parishe';

update public.destinations set image='/images/places/kemmangundi/kemmangundi-1.jpg', image_credit='Vijay Sawant', image_license='CC BY 2.0', images='[{"src":"/images/places/kemmangundi/kemmangundi-1.jpg","alt":"Clouds, mountains and rural landscape in Kemmangundi, Karnataka","credit":"Vijay Sawant","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:A_view_of_clouds_mountains_and_rural_life_Kemmangundi_Karnataka_India_2014.jpg","lastVerified":"2026-12-28","note":"Resized to max 1600px wide"},{"src":"/images/places/kemmangundi/kemmangundi-2.jpg","alt":"Hebbe Falls in Kemmangundi, Karnataka","credit":"Photos Worldwide","license":"CC0 1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Hebbe_falls_in_Kemmangundi_Karnataka_India.jpg","lastVerified":"2026-12-28","note":"Resized to max 1600px wide"}]'::jsonb where id='kemmangundi';
update public.events set image='/images/events/krishna-janmashtami-udupi/janmashtami-1.jpg', image_credit='KrishnaKumarKarthik (Dharwad)', image_license='CC BY-SA 4.0' where id='krishna-janmashtami-udupi';
update public.events set image='/images/events/kambala-coastal/kambala-1.jpg', image_credit='Karunakar Rayker (wildxplorer) — Kadri Kambala, Mangaluru', image_license='CC BY 2.0' where id='kambala-coastal';

-- ----------------------------------------------------------------------------
-- 9. PACKAGES: Remove unrelated panambur-beach & mangaladevi-temple links
-- ----------------------------------------------------------------------------
update public.packages
set destinations = array[]::text[]
where id = 'kstdc-dharmasthala-kukke';

-- ----------------------------------------------------------------------------
-- 10. DATA: Ensure Diana Homes exists as unverified listing (idempotent)
-- ----------------------------------------------------------------------------
insert into public.businesses (
  id, owner_id, type, name, location, district, region, state,
  price_from, verified, image, image_credit, image_license, images,
  description, phone, email, website, tags, sources, last_verified
) values (
  'diana-homes-udupi', null, 'homestay', 'Diana Homes',
  '2nd Floor, Diana Chambers, Court Back Road, Brahmagiri, Udupi, Karnataka 576101',
  'Udupi', 'Coastal Karnataka', 'Karnataka',
  null, false, null, null, null, '[]'::jsonb,
  'Homestay located at Diana Chambers, Court Back Road, Brahmagiri in central Udupi. Verification and owner photos pending.',
  null, null, null, array[]::text[],
  array['https://www.makemytrip.com/hotels/poi-homestays-near-shree_krishna_temple-udupi.html'],
  '2026-12-25'
)
on conflict (id) do nothing;

-- ----------------------------------------------------------------------------
-- 11. AUDIT: List existing admin accounts (review output carefully!)
-- ----------------------------------------------------------------------------
select id, name, email, role, created_at
from public.profiles
where role = 'admin'
order by created_at asc;
