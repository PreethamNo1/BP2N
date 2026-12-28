# Data Sources & Verification Log — Kadalu

All records in `src/data/` were verified against official and public reference sources on **2026-12-25**. Fields that could not be verified from published official sources (such as unpublished entry fees, unpublished timings, or unconfirmed festival dates) are stored as `null` or marked as announced by organisers. No fictional businesses, ratings, reviews, or phone numbers are seeded.

## Official Tourism, District & Heritage Portals
- **Department of Tourism, Government of Karnataka:** https://karnatakatourism.org (destinations, coastal/ghat/heritage overviews, state festivals)
- **Karnataka State Tourism Development Corporation (KSTDC):** https://kstdc.co (Hotel Mayura properties, published base tariffs, coach tour packages, central helpline `080-4334 4334`)
- **Incredible India (Ministry of Tourism, Govt. of India):** https://www.incredibleindia.org
- **Udupi District Official Portal:** https://udupi.nic.in (Malpe, St. Mary's Islands, Kaup, Maravanthe, Barkur, Kollur, Padubidri, coastal/hidden gem attractions)
- **Dakshina Kannada District Official Portal:** https://dk.nic.in (Panambur, Tannirbhavi, Sultan Battery, Mangaladevi, Someshwara Beach Ullal, Karavali Utsav)
- **Sri Krishna Matha, Udupi (Official):** https://shrikrishnamatha.org (daily darshan windows, Kanakana Kindi, Anna Dasoha, Paryaya)
- **Archaeological Survey of India (ASI):** https://asi.nic.in (Badami, Pattadakal, Aihole, Hampi, Gol Gumbaz, Halebidu museum timings/entries)
- **UNESCO World Heritage Centre:** https://whc.unesco.org (Hampi, Pattadakal, Belur/Halebidu Sacred Ensembles, Western Ghats)
- **Department of Archaeology, Museums and Heritage, Karnataka:** https://archaeology.karnataka.gov.in

## Geographic Coordinates & Freely Licensed Media
- **English Wikipedia:** Coordinates for Malpe, St. Mary's Islands, Maravanthe, Barkur, Kollur, Panambur, Tannirbhavi, Sultan Battery, Ullal, Padubidri, Byndoor, Hebri, Someshwara Wildlife Sanctuary, Agumbe, Kudremukh, Kemmangundi, Mullayanagiri, Madikeri, Jog Falls, Murdeshwar, Gokarna, Yana, Karwar, Hampi, Badami, Pattadakal, Aihole, Mysuru Palace, Belur, Halebidu, Shravanabelagola, and Gol Gumbaz.
- **Wikimedia Commons (CC BY-SA / CC0 / Public Domain):**
  - `File:Malpe_beach_2.jpg` (KshitizBathwal, CC BY-SA 4.0)
  - `File:St._Mary's_Island,_Udupi.jpg` (Shravan Kamath94, CC BY-SA 4.0)
  - `File:Udupi_Sri_Krishna_Matha_Temple.jpg` (Ashok Prabhakaran, CC BY-SA 2.0)
  - `File:Kaup_beach,_Udupi,_Karnataka_01.jpg` (Subhashish Panigrahi / Psubhashish, CC BY-SA 3.0)
  - `File:Kaup_beach,_Udupi,_Karnataka_16.jpg` (Subhashish Panigrahi / Psubhashish, CC BY-SA 3.0)
  - `File:Floating_bridge,_Malpe_beach.jpg` (Nativeplants garden, CC BY-SA 4.0)
  - `File:Stone_chariot,_Hampi.jpg` (Ankit Darsi, CC BY-SA 4.0)
  - **Batch 1 Place Photos (saved locally under `public/images/places/<place-id>/`, resized to max 1600px wide):**
    - `kudlu-theertha-falls`: `File:Koodlu_theertha.jpg` (Balaji Rakonda, CC BY 2.5 IN), `File:Koodlu_Theertha_Falls_-_Seetha_Falls_-_Seethanadi_-_Agumbe_(15).jpg` (Vinayaraj, CC BY-SA 4.0), `File:Kudlu_theertha_falls.jpg` (Sushmitha.S Poojari, CC BY-SA 4.0)
    - `padukere-beach`: `File:Padukere_Beach.jpg_01.jpg` & `File:Padukere_Beach.jpg_02.jpg` (Arpitha05, CC BY-SA 4.0)
    - `maravanthe-beach`: `File:Maravanthe_Beach.jpg` (Bharath Badakere, CC BY-SA 4.0), `File:Maravanthe_Beach_7.jpg` (JosephAssisFernandes, CC BY-SA 4.0)
  - **Batch 2 Place Photos (saved locally under `public/images/places/<place-id>/`, resized to max 1600px wide):**
    - `padubidri-beach`: `File:Blue_Flag_Beach_Padubidri1.jpg` (Wikimedia Commons, CC BY-SA 4.0)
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
    - `kodachadri-peak`: `File:Kodachadri,_Karnataka_IMAG0573.jpg` (Anand Arunkumar, CC BY-SA 4.0)
    - `agumbe-rainforest`: `File:Agumbe_View_point.jpg` (Shashidhara halady, CC BY-SA 4.0), `File:View_from_sunset_point,_Agumbe_(16017939927).jpg` (Dinesh Valke, CC BY-SA 2.0)
    - `kudremukh-national-park`: `File:Kudremukh_National_Park.jpg` (Satya swami kiran bandi, CC BY-SA 4.0), `File:Mountains_of_Kudremukh.jpg` (Vikas.rumale, CC BY-SA 4.0)
  - **Batch 4 & 5 Place & Event Photos (max 960px wide for faster load):**
    - `mullayanagiri-chikmagalur`: `File:View_From_Mullayanagiri.JPG` (Bhonsley, Public Domain), `File:Mullayanagiri_Peak.jpg` (Ravichandra, CC BY-SA 4.0)
    - `madikeri-coorg`: `File:Madikeri_Town.jpg` (Prof tpms, CC BY-SA 4.0)
    - `jog-falls`: `File:Jog_Falls_Karnataka_India.jpg` (Naveen R Gowda, CC BY-SA 4.0), `File:Jog_Falls_in_full_monsoon.jpg` (Debaditya 1, CC BY-SA 4.0)
    - `badami-caves`: `File:7th_century_Cave_2_pillars,_Badami_Hindu_cave_temple_Karnataka.jpg` (Ms Sarah Welch, CC BY-SA 4.0)
    - `pattadakal-monuments`: `File:Pattadakal,_Virupaksa_Temple_(9842959473).jpg` (McKay Savage, CC BY 2.0)
    - `aihole-temples`: `File:Aihole,_near_Badami_and_Pattadakal.jpg` (Manjunath Doddamani, Gajendragad, CC BY-SA 3.0)
    - `mysuru-palace`: `File:Mysore_Palace_Morning.jpg` (Muhammad Mahdi Karim / micro2macro.net, CC BY-SA 3.0)
    - `belur-chennakeshava`: `File:Belur,_Chennakeshava_Temple,_gopuram_(9882147265).jpg` (Arian Zwegers, CC BY 2.0)
    - `halebidu-hoysaleswara`: `File:Hoysaleswara_temple,_Halebidu.jpg` (SHIVAPRAKASH, CC BY-SA 4.0)
    - `shravanabelagola`: `File:Gommateshwara,_Shravanabelagola.jpg` (Kuldeep S. / Kuldeeps10, CC BY-SA 4.0)
    - `gol-gumbaz`: `File:Gol_Gumbaz_Vijayapur_Karnataka.webp` (BENKITESH PAWAR, CC BY-SA 4.0)
    - Events: `File:Kamsa_in_Yakshagana.jpg` (Hegades, CC BY-SA 4.0), `File:Kadri_Park_in_Mangalore_-_3.jpg` (Aviator423, CC BY-SA 4.0), `File:Mysore_Dasara_procession.jpg` (Kalyan Kumar, CC BY-SA 2.0), `File:Kadlekai_Parishe.jpg` (KaustubhShrm, CC BY-SA 4.0)
  - **Additional Approved Photos (2026-12-28, max 1600px wide):**
    - `kemmangundi`: `File:A_view_of_clouds_mountains_and_rural_life_Kemmangundi_Karnataka_India_2014.jpg` (Vijay Sawant, CC BY 2.0), `File:Hebbe_falls_in_Kemmangundi_Karnataka_India.jpg` (Photos Worldwide, CC0 1.0)
    - `krishna-janmashtami-udupi`: `File:Celebrations_of_Krishna_Janmashtami.jpg` — Udupi Sri Krishna Matha, 19 Aug 2022 (KrishnaKumarKarthik, CC BY-SA 4.0)
    - `kambala-coastal`: `File:Kadri_Kambala.jpg` — captioned "Kadri Kambala, Mangaluru" (Karunakar Rayker / wildxplorer, CC BY 2.0), `File:Kambala_The_big_splash.jpg` (Karunakar Rayker / wildxplorer, CC BY 2.0)

## Local Business Listings (Pending / Verified)
- **Diana Homes (Brahmagiri, Udupi):** Address verified on 2026-12-25 via https://www.makemytrip.com/hotels/poi-homestays-near-shree_krishna_temple-udupi.html (`verified: false`, `priceFrom: null`, `phone: null`, `images: []` pending owner confirmation and `/admin` approval).
