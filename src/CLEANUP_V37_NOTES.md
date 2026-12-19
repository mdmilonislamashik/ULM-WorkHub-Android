# ULM WorkHub v37 cleanup

This build removes the legacy ULMFlix/OTT migration files and unused legacy movie assets from the project package.

Removed migration files:
- 20260805000000_base_ulmflix.sql
- 20260805000001_secure_ulmflix.sql
- 20260806000000_production_ott.sql
- 20260808000000_catalog_payment_upgrade.sql

Removed unused legacy files:
- api/movies.js
- api/catalog-sync.js
- assets/data/movies.json
- assets/images/placeholder-movie.svg
- js/movies.js
- js/supabase-movies.js

Code Lab:
- games.html keeps the modal UI.
- js/code-lab.js is now the single Code Lab implementation.
- The 3-dot menu opens Code Lab on games.html.
- games.html#code-lab also opens it directly.

Ads:
- games.html now exposes data-ad-slot-key=GAMES_BOTTOM.
- Add the real Google-issued ad unit ID in js/config.js under ADSENSE_SLOTS.GAMES_BOTTOM.
- Do not invent an ad unit ID and do not reward users for ad clicks/views.

Database note:
Deleting migration files from this package does not roll back migrations already applied in Supabase. Do not delete live tables/functions just because their historical migration file was removed.

Reward note:
The games page continues to use server-authorized monetary reward RPCs. Any 30% reward pool should be funded from verified, distributable platform revenue, not from incentivized AdSense viewing/clicking.
