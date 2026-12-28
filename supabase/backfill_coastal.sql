-- Backfill Kannada names & #4 info fields for the 33 older coastal destinations
-- Prerequisite: Run supabase/expand_schema.sql FIRST.
-- Safe to re-run. Preserves existing verified entry_and_timings values.

update public.destinations as d set
  kannada_name = v.kannada_name,
  distance_from_centre = coalesce(nullif(d.distance_from_centre, ''), 'Check locally'),
  timings = coalesce(nullif(d.timings, ''), d.entry_and_timings, 'Check locally'),
  entry_fee = coalesce(nullif(d.entry_fee, ''), 'Check locally'),
  safety_notes = coalesce(nullif(d.safety_notes, ''), v.safety_notes),
  nearby_places = case when array_length(d.nearby_places, 1) is null then v.nearby_places else d.nearby_places end,
  how_to_reach = case
    when d.how_to_reach ? 'bus' then d.how_to_reach
    else d.how_to_reach || '{"bus":"Check locally"}'::jsonb
  end
from (values
  ('malpe-beach', 'ಮಲ್ಪೆ ಬೀಚ್', 'Follow lifeguard flags; monsoon ferry services to St. Mary''s Islands may be suspended.', array['st-marys-island','padukere-beach','sri-krishna-matha']),
  ('st-marys-island', 'ಸೇಂಟ್ ಮೇರೀಸ್ ದ್ವೀಪಗಳು', 'Ferry access suspended during monsoon (June–September); rocky shoreline can be slippery.', array['malpe-beach','padukere-beach']),
  ('sri-krishna-matha', 'ಉಡುಪಿ ಶ್ರೀ ಕೃಷ್ಣ ಮಠ', 'Heavy crowds during Paryaya and Janmashtami; traditional dress norms apply.', array['malpe-beach','manipal-end-point','hasta-shilpa-heritage-village']),
  ('kaup-beach-lighthouse', 'ಕಾಪು ಬೀಚ್ ಮತ್ತು ದೀಪಸ್ತಂಭ', 'Rocky headlands and strong swells during monsoon; check lighthouse hours locally.', array['mattu-beach','padubidri-beach','padukere-beach']),
  ('maravanthe-beach', 'ಮರವಂತೆ ಬೀಚ್', 'Busy NH-66 traffic directly beside the shoreline; avoid swimming in rough monsoon surf.', array['trasi-beach','kodi-beach-kundapura','anegudde-temple']),
  ('padubidri-beach', 'ಪಡುಬಿದ್ರಿ ಬ್ಲೂ ಫ್ಲಾಗ್ ಬೀಚ್', 'Follow lifeguard flags and Blue Flag beach guidelines; rough seas during monsoon.', array['kaup-beach-lighthouse','sasihithlu-beach']),
  ('kollur-mookambika', 'ಶ್ರೀ ಮೂಕಾಂಬಿಕಾ ದೇವಸ್ಥಾನ, ಕೊಲ್ಲೂರು', 'Crowded on Navaratri and weekends; follow temple dress norms.', array['anejhari-butterfly-camp','belkal-theertha-falls','ottinene-kshitija']),
  ('barkur-heritage', 'ಬಾರ್ಕೂರು', 'Heritage ruins scattered across town; carry water and check temple hours locally.', array['malpe-beach','kodi-bengre-delta']),
  ('manipal-end-point', 'ಮಣಿಪಾಲ ಎಂಡ್ ಪಾಯಿಂಟ್', 'Stay away from cliff edges, especially during rain and dusk.', array['hasta-shilpa-heritage-village','sri-krishna-matha']),
  ('kudlu-theertha-falls', 'ಕೂಡ್ಲು ತೀರ್ಥ ಜಲಪಾತ', 'Forest checkpost permits apply; slippery rocks and strong plunge currents during/after rain.', array['varanga-kere-basadi','someshwara-wildlife-hebri']),
  ('kodi-bengre-delta', 'ಕೋಡಿ ಬೆಂಗ್ರೆ (ಡೆಲ್ಟಾ ಬೀಚ್)', 'Swimming is discouraged due to shifting estuary currents at the river mouth.', array['barkur-heritage','malpe-beach']),
  ('ottinene-kshitija', 'ಒತ್ತಿನೇನೆ (ಕ್ಷಿತಿಜ ನೆಸರ ಧಾಮ)', 'Cliffside viewpoints can be windy and slick in monsoon; follow forest signage.', array['maravanthe-beach','kollur-mookambika']),
  ('anejhari-butterfly-camp', 'ಆನೆಝರಿ', 'Inside Mookambika Wildlife Sanctuary — forest entry rules and seasonal restrictions apply.', array['kollur-mookambika','belkal-theertha-falls']),
  ('belkal-theertha-falls', 'ಬೆಲ್ಕಲ್ ತೀರ್ಥ ಜಲಪಾತ', 'Remote forest trek with local guidance recommended; monsoon closure rules may apply.', array['kollur-mookambika','anejhari-butterfly-camp']),
  ('padukere-beach', 'ಪಡುಕೆರೆ ಬೀಚ್', 'Quiet unguarded shoreline; avoid swimming in rough monsoon surf.', array['malpe-beach','mattu-beach']),
  ('someshwara-wildlife-hebri', 'ಸೋಮೇಶ್ವರ ವನ್ಯಜೀವಿ ಅಭಯಾರಣ್ಯ', 'Protected wildlife area; check locally for forest department permissions and gate hours.', array['kudlu-theertha-falls','varanga-kere-basadi']),
  ('panambur-beach', 'ಪಣಂಬೂರು ಬೀಚ್', 'Follow lifeguard zones and monsoon advisories; busy port-adjacent beach.', array['tannirbhavi-beach','sultan-battery','sasihithlu-beach']),
  ('tannirbhavi-beach', 'ತಣ್ಣೀರುಬಾವಿ ಬೀಚ್', 'Verify ferry timings at Sultan Battery locally; follow Blue Flag & lifeguard signage.', array['sultan-battery','panambur-beach']),
  ('sultan-battery', 'ಸುಲ್ತಾನ್ ಬತ್ತೇರಿ', 'Historic riverside watchtower; check ferry timings to Tannirbhavi locally.', array['tannirbhavi-beach','panambur-beach','st-aloysius-chapel']),
  ('mangaladevi-temple', 'ಮಂಗಳಾದೇವಿ ದೇವಸ್ಥಾನ, ಮಂಗಳೂರು', 'Crowded during Navaratri; observe temple customs.', array['kadri-manjunatha-temple','st-aloysius-chapel']),
  ('someshwara-beach-ullal', 'ಸೋಮೇಶ್ವರ ಬೀಚ್, ಉಳ್ಳಾಲ', 'Strong undercurrents and rocky boulders — swimming is strongly avoided.', array['mangaladevi-temple','tannirbhavi-beach']),
  ('murdeshwar', 'ಮುರ್ಡೇಶ್ವರ ದೇವಸ್ಥಾನ', 'Busy coastal shrine; check monsoon sea conditions and temple hours locally.', array['netrani-island','idagunji-temple','apsarakonda']),
  ('gokarna-beaches', 'ಗೋಕರ್ಣ', 'Strong monsoon waves and rip currents at coves; check local advisories before swimming.', array['mirjan-fort','yana-caves']),
  ('yana-caves', 'ಯಾಣ', 'Forest trail can be slippery and leech-prone during monsoon; wear sturdy footwear.', array['mirjan-fort','gokarna-beaches']),
  ('karwar-coast', 'ಕಾರವಾರ', 'Check monsoon beach advisories before entering the water.', array['devbagh-beach','gokarna-beaches']),
  ('jamalabad-fort', 'ಜಮಾಲಾಬಾದ್ ಕೋಟೆ (ಗದಾಯಿಕಲ್ಲು)', 'Steep rock-cut steps; seasonal monsoon closures, footfall limits & forest rules apply — check locally.', array['dharmasthala-temple','sowthadka-temple']),
  ('sasihithlu-beach', 'ಸಸಿಹಿತ್ಲು ಬೀಚ್', 'Strong currents near the river mouth — avoid swimming in unguarded areas.', array['panambur-beach','padubidri-beach']),
  ('sowthadka-temple', 'ಸೌತಡ್ಕ ಶ್ರೀ ಮಹಾಗಣಪತಿ ದೇವಸ್ಥಾನ', 'Open-air shrine; follow temple customs and keep surroundings clean.', array['dharmasthala-temple','kukke-subramanya-temple']),
  ('karinjeshwara-temple', 'ಶ್ರೀ ಕಾರಿಂಜೇಶ್ವರ ದೇವಸ್ಥಾನ', 'Exposed stone steps can be slippery in rain; watch for monkeys.', array['saavira-kambada-basadi','pilikula-nisargadhama']),
  ('sathodi-falls', 'ಸಾತೋಡಿ ಜಲಪಾತ', 'Forest checkpost access; slippery rocks, strong currents & monsoon closures possible — check locally.', array['magod-falls','syntheri-rocks','dandeli-kali-river']),
  ('syntheri-rocks', 'ಸಿಂಥೇರಿ ರಾಕ್ಸ್', 'Inside Kali Tiger Reserve; swimming prohibited due to deep gorges & currents — check locally.', array['dandeli-kali-river','sathodi-falls']),
  ('apsarakonda', 'ಅಪ್ಸರಕೊಂಡ', 'Slippery waterfall rocks during monsoon; follow standard beach safety.', array['idagunji-temple','murdeshwar']),
  ('mirjan-fort', 'ಮಿರ್ಜಾನ್ ಕೋಟೆ', 'Laterite walls and moat edges can be slick in monsoon; respect heritage preservation rules.', array['gokarna-beaches','yana-caves','unchalli-falls'])
) as v(id, kannada_name, safety_notes, nearby_places)
where d.id = v.id;
