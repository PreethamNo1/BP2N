# Data Sources & Verification Log — Kadalu

All records in `src/data/` cover **coastal Karnataka only** (`Udupi`, `Dakshina Kannada`, and `Uttara Kannada`) and were verified against official and public reference sources on **2026-12-25** (with additional event photos verified on **2026-12-28**). Fields that could not be verified from published official sources are stored as `null` or marked as announced by organisers. No fictional businesses, ratings, reviews, or phone numbers are seeded.

## Official Tourism & District Portals
- **Department of Tourism, Government of Karnataka:** https://karnatakatourism.org (coastal destinations and regional festivals)
- **Karnataka State Tourism Development Corporation (KSTDC):** https://kstdc.co (Hotel Mayura Phalguni River Resort, Dharmasthala–Kukke Subramanya coach tour package, central helpline `080-4334 4334`)
- **Incredible India (Ministry of Tourism, Govt. of India):** https://www.incredibleindia.org
- **Udupi District Official Portal:** https://udupi.nic.in (Malpe, St. Mary's Islands, Kaup, Maravanthe, Barkur, Kollur, Padubidri, coastal/hidden gem attractions)
- **Dakshina Kannada District Official Portal:** https://dk.nic.in (Panambur, Tannirbhavi, Sultan Battery, Mangaladevi, Someshwara Beach Ullal, Jamalabad Fort, Sasihithlu, Sowthadka, Karinjeshwara, Karavali Utsav)
- **Uttara Kannada District Official Portal:** https://uttarakannada.nic.in (Sathodi Falls, Syntheri Rocks, Apsarakonda, Mirjan Fort)
- **Sri Krishna Matha, Udupi (Official):** https://shrikrishnamatha.org (daily darshan windows, Kanakana Kindi, Anna Dasoha, Paryaya)

## Geographic Coordinates & Freely Licensed Media
- **English Wikipedia / Wikidata / OpenStreetMap:** Coordinates for Malpe, St. Mary's Islands, Maravanthe, Barkur, Kollur, Panambur, Tannirbhavi, Sultan Battery, Ullal, Padubidri, Byndoor, Hebri, Someshwara Wildlife Sanctuary, Murdeshwar, Gokarna, Yana, Karwar, Jamalabad Fort (`13.0331, 75.3667`), Sasihithlu Beach (`12.9097, 74.7911`), Sowthadka (`12.8724, 75.3974`, OSM), Karinjeshwara (`12.9142, 75.0597`), Sathodi Falls (`14.948, 74.586`), Syntheri Rocks (`15.1608, 74.6096`), Apsarakonda (`14.2311, 74.4461`), and Mirjan Fort (`14.4889, 74.4175`).
- **Wikimedia Commons (CC BY-SA / CC0 / Public Domain):**
  - `File:Malpe_beach_2.jpg` (KshitizBathwal, CC BY-SA 4.0)
  - `File:St._Mary's_Island,_Udupi.jpg` (Shravan Kamath94, CC BY-SA 4.0)
  - `File:Udupi_Sri_Krishna_Matha_Temple.jpg` (Ashok Prabhakaran, CC BY-SA 2.0)
  - `File:Kaup_beach,_Udupi,_Karnataka_01.jpg` (Subhashish Panigrahi / Psubhashish, CC BY-SA 3.0)
  - `File:Kaup_beach,_Udupi,_Karnataka_16.jpg` (Subhashish Panigrahi / Psubhashish, CC BY-SA 3.0)
  - `File:Floating_bridge,_Malpe_beach.jpg` (Nativeplants garden, CC BY-SA 4.0)
  - **Batch 1 Place Photos (saved locally under `public/images/places/<place-id>/`, resized to max 1600px wide):**
    - `kudlu-theertha-falls`: `File:Koodlu_theertha.jpg` (Balaji Rakonda, CC BY 2.5 IN), `File:Koodlu_Theertha_Falls_-_Seetha_Falls_-_Seethanadi_-_Agumbe_(15).jpg` (Vinayaraj, CC BY-SA 4.0), `File:Kudlu_theertha_falls.jpg` (Sushmitha.S Poojari, CC BY-SA 4.0)
    - `padukere-beach`: `File:Padukere_Beach.jpg_01.jpg` & `File:Padukere_Beach.jpg_02.jpg` (Arpitha05, CC BY-SA 4.0)
    - `maravanthe-beach`: `File:Maravanthe_Beach.jpg` (Bharath Badakere, CC BY-SA 4.0), `File:Maravanthe_Beach_7.jpg` (JosephAssisFernandes, CC BY-SA 4.0)
  - **Batch 2 Place Photos (saved locally under `public/images/places/<place-id>/`, resized to max 1600px wide):**
    - `padubidri-beach`: `File:Blue_Flag_Beach_Padubidri1.jpg` (Wikimedia Commons contributor — exact handle pending file-page verification, CC BY-SA 4.0)
    - `kollur-mookambika`: `File:Kollur_Sri_Mookambika_Temple_(4465798056).jpg` (Ashok Prabhakaran, CC BY-SA 2.0), `File:Kollur,_a_village_at_the_foot_of_the_Western_Ghats.jpg` (Frozenivy, CC BY-SA 4.0)
    - `barkur-heritage`: `File:Kattale_Bassadi_Temple_complex_in_Barkur.jpg` & `File:Barkur_Fort_ruins.jpg` (Rudolph.A.furtado, CC0)
    - `manipal-end-point`: `File:Manipal_End_Point_Park.jpg` (SWE-Yaatrik, CC BY-SA 4.0), `File:End_point_002.jpg` (ISD, MAHE Manipal, CC BY-SA 4.0)
    - `panambur-beach`: `File:Panambur_Beach,_Mangalore_-_24792281798.jpg` (Avinash Bhat, CC BY-SA 2.0)
    - `tannirbhavi-beach`: `File:Tannirbhavi_Beach.jpg` (Lpp3535, CC0), `File:Near_the_entrance_of_Tannirbhavi_Beach_in_Mangalore.jpg` (Aviator423, CC BY-SA 4.0)
    - `sultan-battery`: `File:Suthan_Battery_Mangaluru,.jpg` (Bharathesha Alasandemajalu, CC BY-SA 4.0), `File:Sultan_battery.JPG` (Shuba, Public Domain)
    - `mangaladevi-temple`: `File:Mangaladevi_Temple_Mangalore_1.jpg` (Vinay bhat / Akasmita, CC BY-SA 4.0)
  - **Batch 3 Place Photos (saved locally under `public/images/places/<place-id>/`, resized to max 1600px wide):**
    - `someshwara-beach-ullal`: `File:Rudra_Padhe_at_Someshwara_Beach,_Ullal,_Mangalore.jpg` (Raghavan2010, CC BY-SA 4.0)
    - `murdeshwar`: `File:Murudeshwar_Shiva_Statue.jpg` (Joygopal008, CC BY-SA 4.0), `File:Murudeshwara_Temple_1.jpg` (Ishwar from Bangalore, CC BY 2.0)
    - `gokarna-beaches`: `File:1-Halfmoon_beach_Gokarna_Karnatak_India.jpg` — captioned "Half Moon Beach, Gokarna" (Photos Worldwide, CC0)
    - `yana-caves`: `File:Yana_Karnataka.jpg` (Siddaramu, CC BY-SA 4.0), `File:Yana_Rocks_Karnataka_India.jpg` (Photos Worldwide, CC0)
    - `karwar-coast`: `File:Beach_at_Karwar,_Karnataka,_India.jpg` (Sankara Subramanian, CC BY 2.0), `File:Karwar_Beach,_Karnataka.jpg` (DeepakBerwal12, CC BY-SA 4.0)
  - **Event Photos (max 1600px wide where verified):**
    - `yakshagana-season`: `File:Kamsa_in_Yakshagana.jpg` (Hegades, CC BY-SA 4.0)
    - `karavali-utsav`: `File:Kadri_Park_in_Mangalore_-_3.jpg` (Aviator423, CC BY-SA 4.0)
    - `krishna-janmashtami-udupi`: `File:Celebrations_of_Krishna_Janmashtami.jpg` — Udupi Sri Krishna Matha, 19 Aug 2022 (KrishnaKumarKarthik, CC BY-SA 4.0)
    - `kambala-coastal`: `File:Kadri_Kambala.jpg` — captioned "Kadri Kambala, Mangaluru" (Karunakar Rayker / wildxplorer, CC BY 2.0), `File:Kambala_The_big_splash.jpg` (Karunakar Rayker / wildxplorer, CC BY 2.0)
  - **Coastal Hidden Gems — Dakshina Kannada & Uttara Kannada (2026-12-29, max 1600px wide):**
    - `jamalabad-fort`: `File:Gadaikallu_entrance.JPG` (Shashidharus, CC BY-SA 3.0), `File:JamalabadFortPassage.jpg` (Sheki nitk, CC BY-SA 3.0), `File:ViewFromJamalabad.jpg` (Sheki nitk, CC BY-SA 3.0)
    - `karinjeshwara-temple`: `File:Karinjeshwara_Temple_Karinja_(2)_-_Bantwala.jpg` (ChiK, CC BY-SA 4.0), `File:Sri_Karinjeshwara_Temple_front_view.jpg` (Kiran Vati K, CC BY-SA 4.0)
    - `sathodi-falls`: `File:Sathodi_Falls.JPG` (Hema Priyadharshini / Hemaonmail, CC BY-SA 3.0), `File:Sathodi_Falls_-_Yellapur.jpg` (Rohan Dhule, CC BY-SA 4.0), `File:Sathodi_Falls_in_Monsoon.jpg` (Subramanya C K, CC BY-SA 4.0)
    - `syntheri-rocks`: `File:Syntheri_Rock_Dandeli.jpg` (Narayan21, CC BY-SA 4.0), `File:Water_Channel_at_Syntheri_Rocks.jpg` (Parag Bahl, CC BY-SA 4.0)
    - `apsarakonda`: `File:Apsarakonda_falls,Honavar.jpg` & `File:Apsarkonda_Beach.jpg` (Akasmita, CC BY-SA 4.0)
    - `mirjan-fort`: `File:Mirjan_Fort,_Uttara_Kannada,_Karnataka.JPG` (Sydzo, CC BY-SA 3.0), `File:Mirjan_Fort_-01.JPG` (VikasHegde, CC BY-SA 4.0), `File:Mirjan_Fort_(2).jpg` (Wins10, CC BY-SA 4.0)
    - `sasihithlu-beach` & `sowthadka-temple`: kept on placeholder (`images: []`) until exact verified photos are approved.
  - **Batch 1 — Udupi Expansion (2026-12-29, max 1600px wide; Koosalli Falls & Arbi Falls held):**
    - `anegudde-temple`: `File:Anegudde.jpg` (Raghavendra Nayak Muddur, CC BY 3.0), `File:Anegudde_Sri_Vinayaka_Temple_22_08_26_260000.jpeg` (Yakshitha, CC BY-SA 4.0)
    - `karkala-gomateshwara`: `File:Gomateswara_Bahubali_Karkala_Karnataka_03.jpg` (Subhashish Panigrahi, CC BY-SA 3.0)
    - `chaturmukha-basadi-karkala`: `File:Chaturmukha_Basadi,_Karkala.jpg` (Kuldeep S., CC BY-SA 4.0), `File:Chaturmukha_Basadi.jpg` (Anoopratnaker, CC BY-SA 3.0)
    - `varanga-kere-basadi`: `File:Kere_Basadi_-_Varanga.jpg` (Chetankumar K R, CC BY-SA 4.0)
    - `kodi-beach-kundapura`: `File:Kodi_beach_kundapura.jpg` (Akshay S A, CC BY-SA 4.0), `File:Kodi_beach.jpg` (Raghavendra Nayak Muddur, CC BY 3.0)
    - `trasi-beach`: `File:Trasi_beach_1.jpg` (Raksha.1234, CC BY-SA 4.0)
    - `mattu-beach`: `File:Mattu_Beach,_Udupi,_Karnataka,_India,_(2017).jpg` (Ashwin Bhat Kemthuru, CC BY-SA 4.0), `File:Mattu_beach_1.jpg` (Rakshitha b kulal, CC0)
    - `hasta-shilpa-heritage-village`: `File:Hasta_Shilpa_Heritage_Village,Manipal.jpg` (Kavya.S.M, CC BY-SA 4.0) — fees/timings rechecked at https://www.heritagevillagemanipal.org/ on 2026-12-29.
  - **Batch 2 — Dakshina Kannada & Uttara Kannada Expansion (2026-12-29, max 1600px wide):**
    - `dharmasthala-temple`: `File:Dharmasthala_temple,_karnataka.jpg` (Venkatakrishna.K, CC BY-SA 4.0), `File:Dharmasthala_1.jpg` (Naveenbm, CC BY-SA 3.0)
    - `kukke-subramanya-temple`: `File:Kukke_subramanya_temple.jpg` (Lnvsagar, CC BY-SA 4.0), `File:Kukke_Shree_Subrahmanya_Temple_(4).jpg` (Vinayaraj, CC BY-SA 4.0)
    - `kadri-manjunatha-temple`: `File:Kadri_Manjunatha_temple_Mangalore.jpg` (Ssriram mt, CC BY-SA 4.0), `File:Kadri_temple.JPG` (Vaikoovery, CC BY 3.0)
    - `saavira-kambada-basadi`: `File:Saavira_Kambada_Basadi,_1000_pillar_temple_Moodabidri,_Mudbidri_2025_(151).jpg` (Vinayaraj, CC BY-SA 4.0), `File:Saavira_Kambada_Basadi_decorated_pillars.jpg` (Arya Joshi, CC BY-SA 4.0)
    - `pilikula-nisargadhama`: `File:Pilikula_Nisargadhama.jpg` (Firozrahiman, Public Domain), `File:Near_the_entrance_of_the_Pilikula_Biological_Park_in_Mangalore.jpg` (Aviator423, CC BY-SA 4.0)
    - `st-aloysius-chapel`: `File:St.Aloysius_Chapel,Mangalore.jpg` (Vinay bhat, CC BY-SA 4.0), `File:St._Aloysius_Church_Mangalore.jpg` (Haydn Blackey, CC BY-SA 2.0)
    - `dandeli-kali-river`: `File:Kali_river_dandeli,_india.jpg` (PiolAtif, CC BY-SA 4.0), `File:Dandeli_river_rafting.jpg` (sarangib, CC0 1.0 — verified Ganeshgudi to Maulangi near Dandeli)
    - `sirsi-marikamba-temple`: `File:Marikamba_TempleinSirsi.jpg` (Rajen.bhat, CC BY-SA 4.0), `File:Sri_Marikamba_Temple_SIRSI.jpg` (Amey777, CC BY-SA 3.0) — biennial Jatre confirmed Feb 24–Mar 4, 2026
    - `sahasralinga-sirsi`: `File:Countless_-_Linga.jpg` (Unique.creator, CC BY-SA 3.0), `File:Sahasralinga_-_Rupesh_Sarkar_-_1.jpg` (Rupeshsarkar, CC BY-SA 4.0)
    - `unchalli-falls`: `File:Unchallifalls.jpg` (Balaji Narayanan, CC BY-SA 2.0), `File:Unchalli.jpg` (Sachin Bv, CC BY-SA 4.0) — 116 m (381 ft) height confirmed on Wikipedia & karnatakatourism.org
  - **Batch 3 — Final Uttara Kannada Expansion (2026-12-29, max 1600px wide):**
    - `magod-falls`: `File:Magod_Falls.jpg` (Tiruka.yatrika, CC BY-SA 3.0), `File:Magod_Falls_Karnataka.JPG` (Prad.gk, CC BY-SA 3.0), `File:Kuli_magod_falls.jpg` (Mr Sangamesh pallakki, CC BY-SA 4.0)
    - `devbagh-beach`: `File:Devbagh.jpg` (Agnel3, CC BY-SA 3.0) — coordinates confirmed on OpenStreetMap node `2587877141` (`14.85605, 74.11225`)
    - `netrani-island`: `File:NETRANI_ISLAND(Arabian_sea).jpg` (Subhas nayak, CC BY-SA 4.0), `File:Netrani_Island,_India.jpg` (Chetansv, Public Domain)
    - `banavasi-madhukeshwara`: `File:Madhukeshwara_Temple,_Banavasi.jpg` (JR.ramya / Ramya R Joshi, CC BY-SA 4.0), `File:Banavasi_Madhukeshwara_temple.JPG` (Shashidhara halady, CC BY-SA 3.0)
    - `idagunji-temple`: `File:Idagunji_Ganesh_Temple's_Entrance_-_panoramio.jpg` (Deepak Patil, CC BY-SA 3.0) — coords cross-checked across Wikipedia (`14.23025, 74.49441`), `idagunji.org` Plus Code (`6FJV+4P7`), and Commons metadata (`14°13'49.77"N, 74°29'39.5"E`)

## Local Business Listings (Pending / Official Public Info)
- **Diana Homes (Brahmagiri, Udupi):** Address verified on 2026-12-25 via https://www.makemytrip.com/hotels/poi-homestays-near-shree_krishna_temple-udupi.html (`verified: false`, `priceFrom: null`, `phone: null`, `images: []` pending owner confirmation and `/admin` approval).
- **KSTDC listings (`kstdc-mayura-phalguni-pilikula`, `kstdc-tour-operations`):** Shown strictly as **Official public info** with no photos until written permission is obtained.
