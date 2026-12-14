# Lost in London — Where + When

A free, mobile-friendly London-only photo-geography game, inspired by location guessing and the date-estimation mechanic in TimeGuessr. It works as a **static website** — no database, API key or player account required.

Live game: [Lost in London](https://chronophobian.github.io/LostInLondon/) · **Beta 0.27**

See the [privacy notice](https://chronophobian.github.io/LostInLondon/privacy.html) and [pre-launch audit and testing guide](PRE_LAUNCH_AUDIT.md).

## Play

1. Choose a hunting ground: **Greater London**, **Inner London** (roughly a 7 km radius), **North of the River**, or **South of the River**. North/South modes cover Greater London on the selected side of the Thames.
2. Choose **Where** or **Where + When**, a difficulty, and 5 or 10 rounds.
3. Optionally set a 90-second round timer.
4. Inspect a real London photo. In **Adventurer**, you can also search the map by area or landmark. The local place list responds instantly; for less familiar London locations, select **Search all London** from the suggestions to look up OpenStreetMap places via Photon on demand. This re-centres the map without placing a guess pin. In **Where + When** mode, estimate the photo year; in **Where**, guess the location without a date prompt. On mobile, pinch with two fingers to zoom (up to 4×) and drag the photo to pan; on desktop, use the mouse wheel or +/− buttons. Map pan and zoom work on all difficulties. On the keyboard, focus the guessing map, use the arrow and +/− keys to position it, then press Enter to place a pin at its centre.
5. Lock in to see the scoring pin and location points. **Where + When** also shows the capture year and separate year points.
6. Share your game link and your score with mates.

Each location guess can earn up to **5,000 points**. In Where + When mode, the year is worth up to another **5,000 points**, so a 5-round game has a maximum of **50,000 points**. Scores are calculated by distance (haversine) and the absolute number of years off. Personal bests are stored only in the player's browser and are tracked separately by difficulty; existing bests stay with Adventurer.

## Difficulty and photo coverage

| Difficulty | How the clues are selected | Map search |
| --- | --- | --- |
| **Explorer (Easy)** | Prominent, recognisable subjects such as major stations, museums, famous streets or landmarks. In Where + When, the scene also needs a visible period clue, such as distinctive transport, signage, a dated event, or a recent rebuild. | Off |
| **Adventurer (Normal)** | The existing complete curated collection for each mode. This is the default. | On |
| **Expert (Hard)** | Lesser-known streets, neighbourhood buildings or geographical features with enough visual context to investigate. In Where + When, the year is also less apparent: long-lived buildings, generic modern scenes, or archives without an obvious date anchor. | Off |

Location and date are assessed separately by reviewing the images and their source context. A dated photo qualifies for Explorer or Expert only when both assessments match that tier. A location can be immediately recognisable without giving away its year. These are editorial judgements, not player-calibrated ratings.

| Difficulty | Mode | Greater London | Inner London | North of the River | South of the River | Outer London* |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Explorer | Where | 52 → **108** | 20 → **31** | 33 → **66** | 19 → **42** | 32 → **77** |
| Explorer | Where + When | 46 → **106** | 31 → **55** | 33 → **72** | 13 → **34** | 15 → **51** |
| Adventurer | Where | 250 → **289** | 63 → **78** | 164 → **184** | 85 → **104** | 187 → **211** |
| Adventurer | Where + When | 250 → **306** | 100 → **117** | 174 → **203** | 76 → **103** | 150 → **189** |
| Expert | Where | 49 → **105** | 15 → **31** | 33 → **63** | 16 → **42** | 34 → **74** |
| Expert | Where + When | 80 → **103** | 36 → **39** | 65 → **70** | 15 → **33** | 44 → **64** |

*Outer London is descriptive only; it is not a selectable fifth hunting ground. For the borough-by-borough audit, source register, licence distribution and rejected examples, see [the Beta 0.24 catalogue review](CATALOGUE.md).

All 24 game/mode/tier combinations support both 5 and 10 rounds. The game never fills shortfalls from another area or tier: if a future pool has fewer than 10 clues, setup explains why only five rounds are offered; below five, play is unavailable. Adventurer remains the full pool. Beta 0.27 excludes one previously shipped dated image, Cockspur Street (circa 1923); see the [excluded-photo register](excluded-photos.json). The basemap is unchanged.

The ID overlays are in `difficulty-photos.js`. Use Chrome/Firefox dev tools at `/?debug` (or add `?debug` to the Pages URL); after choosing an area, mode and difficulty, `LondonGameDebug.eligibleReviewedPhotos().length` shows the live eligible count. To regression-test, play both modes for each tier and region, check that the photo source doesn't repeat, and compare exact-location/year scores to the unchanged 5,000-point scale per answer. Verify map pan/zoom, search on Adventurer only, and keyboard access to the settings.

## Make a public shareable website with GitHub Pages

These steps take only a few minutes, assuming you have a GitHub account.

1. At https://github.com/new, create a **public** repository called `lost-in-london`. You can leave it empty.
2. Copy the site files and their dependencies at the same relative paths: HTML, CSS, scripts and photo catalogues, the Thames data and landing SVG, `vendor/` and `.nojekyll`.
3. In your repository select **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, then choose branch **main** and folder **/(root)**, and save.
5. GitHub Pages will publish the game at `https://YOUR_GITHUB_USERNAME.github.io/lost-in-london/` once its deployment finishes. Replace `YOUR_GITHUB_USERNAME` with your own GitHub login; confirm the URL works before sharing it.

You can also upload the files to Netlify, Cloudflare Pages or another static-site host.

## Run locally

Open `index.html` in your browser with an internet connection, or use a local server such as:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Where the photographs come from

- **Where (default):** 289 individually reviewed photographs from all 32 boroughs and the City of London. `reviewed-photos.js` records each Commons source, photographer, licence and answer pin in WGS 84 (EPSG:4326). Pins may represent the photographed landmark, camera position, or a source geotag whose type was not specified. Rounds draw from this list only, respect the selected area, and do not repeat within a game. Images are loaded from Wikimedia Commons as needed, with the original as a fallback if the preview fails. The curated list is not replaced by the weekly catalogue refresh.
- **Where + When:** 306 individually reviewed location-and-year clues, including 49 retained from the 50-photo archive addition (1897–1991). The curated list in `dated-photos.js` records the source’s explicit original capture date/year, never the upload/submission timestamp. Conflicting dates are excluded. One archive labels its traffic photograph “circa 1927”; the reveal shows that uncertainty and guesses within one year receive full year points. See the source link on each round for evidence. The same selection, image-loading and region rules as Where apply.
- **Credits and licences:** Each loaded photo includes the creator attribution, a link to its Commons file page and, when supplied, its licence. The round result also displays the work title or named source credit and Geograph provenance where available. Please keep these credits accessible when modifying the game.
- With thanks to [Geograph Britain and Ireland](https://www.geograph.org.uk/) and its contributing photographers for helping document Britain's geography and history. This acknowledgement is separate from individual photo credits and is not an endorsement.
- **OpenStreetMap:** Maps are rendered with Leaflet and OpenStreetMap data/tiles and retain the required copyright credit.

### Limitations

- **Photo loading:** The game uses the reviewed local metadata catalogues, not live photo discovery. It prefers unseen images between games, preloads one next photo, and can try the original when a Commons preview fails. Commons image outages or slowness can still affect play.

- **North of the River / South of the River** use the shipped Thames centreline derived from OpenStreetMap. Pins within 50 metres of the line are treated as ambiguous and excluded from the two river playlists. The final photo coordinates, not the place name, determine which side a clue belongs to.

- **Map-area search:** An offline shortlist of boroughs and well-known neighbourhoods appears as you type. To find less familiar places and landmarks, the user can explicitly select **Search all London**. This sends that one query to [Photon](https://photon.komoot.io/) (using OpenStreetMap geocoding data) and returns London-bounded point results. The lookup is not automatic autocomplete; results are cached in memory for the session, and the search can fail if the public demo server is busy. Photon permits modest use but does not guarantee availability; high traffic needs a dedicated instance or paid provider. Search query text is shared with that external service only when the user selects the option. Selecting a result moves the map without placing a guess pin. OSM place data has [Open Database Licence](https://www.openstreetmap.org/copyright) obligations; attribution is displayed beside online search results.

- This is a **photo-guessing game**, not navigable Google Street View. You can zoom/pan each photograph; you cannot walk around the street. Google Street View integration would require additional implementation, credentials and terms review.
- Curated pins are checked against London borough polygons. The legacy discovery code uses an approximate Greater London outline. The inner-London option uses a 7 km radius rather than exact fare zones.
- Commons photo coordinates, captions and dates are community-supplied and may occasionally be imperfect. The date recorded for a scanned historical photograph may not reflect the shutter date. This is an exploratory game, not a certified historic GIS dataset.
- Both modes use their curated lists. Photos still load from Commons and may fail on slow or restricted networks; use **Try another location** to retry.
- **Share Game** shares the canonical game link. **Share Your Score** includes your points, maximum, mode, difficulty and the link. **Copy Score** stays available on the results screen, even when native sharing is supported. Players receive random rounds, not the same seeded/daily challenge. Scores are local to each browser, not posted to a leaderboard.
- This is a small personal/demo site. Before high-traffic promotion, review the Wikimedia Commons API etiquette/terms and both map tile policies: [OSM France](https://www.openstreetmap.fr/usage/) for primary HOT tiles and [OpenStreetMap Foundation](https://operations.osmfoundation.org/policies/tiles/) for the fallback. Consider a suitable tile provider before wider promotion.


**Additional place search attribution:** Landmark and place search is provided by [Photon (komoot)](https://photon.komoot.io/) using © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), under ODbL. Place search is separate from the Commons image metadata and the shipped Thames geometry. The public Photon endpoint is provided on a best-effort basis with fair-use limits.

### Legacy uncurated photo index

Before BETA 0.18, Where + When first checked `photo-catalog.js`, a **metadata-only index** of validated Wikimedia Commons photos. Photographs themselves remain on Wikimedia Commons, with their original creators and licences.

The index is generated outside gameplay by `scripts/build_photo_catalog.py` and refreshed through `.github/workflows/refresh-photo-catalog.yml`. The workflow can run manually or weekly. The generator makes a modest number of sequential, identified Wikimedia API requests and replaces the catalogue only after minimum validation checks. It stores Commons IDs, coordinates, capture year where known, image URL, source, author, licence and licence link — never image files.

Before the curated pools took over, cached and indexed records were filtered by game area and original capture date; a failed indexed image could fall back to live Commons search. That path is not used to select rounds in the open beta. Image downloads still depend on Wikimedia and the player's connection. The game does not mirror or proxy photos. The legacy index and scheduled workflow do not change either curated list.

**First build:** In GitHub, open **Actions → Refresh London photo catalogue → Run workflow** if the initial push has not triggered an automatic build. The legacy file is not used to select rounds in the open beta. Both playable modes use only the reviewed catalogues, even if every attempted image in a round fails.

## Geograph API pilot (manual, secure)

Geograph provides [official APIs](https://www.geograph.org.uk/help/api) for modest on-demand photo searches and [bulk metadata dumps](https://data.geograph.org.uk/dumps/) for larger indexing work. The manual pilot does **not** scrape pages, download photographs, or change the live game.

To run the small two-location API smoke test:

1. In GitHub, open **Settings → Secrets and variables → Actions → New repository secret**.
2. Set the name to `GEOGRAPH_API_KEY` and paste your personal Geograph API key into GitHub's secret-value field. **Never commit the key** to `app.js`, `index.html`, the README, or `photo-catalog.js`.
3. Open **Actions → Test Geograph API (small-scale pilot) → Run workflow → main**.
4. Check the job log for the HTTP response status, metadata field names and number of returned entries. The logs deliberately omit the key, any query URL containing it, and response values.

Source: `scripts/test_geograph_api.py`. Workflow: `.github/workflows/test-geograph-api.yml`. It tests two London centres with a maximum of five entries per query and makes no automatic scheduled calls.

**Important:** This confirms only whether small-scale Geograph metadata queries are working. It does *not* authorise hotlinking or copying Geograph photographs into the game. Before serving photographs, obtain approval for image delivery/hosting and maintain per-photo photographer attribution, source links and CC BY-SA 2.0 licensing. Geograph's official bulk dataset is preferred for a sizeable London catalogue.

## Geograph Greater London quality pilot (read-only)

The approved small-scale API key has passed two smoke tests (Central London and South London). The **next stage** is a **12-centre, manually repeatable metadata audit** spanning inner and outer Greater London. It is deliberately not an exhaustive 33-borough survey or bulk collection: use [Geograph's official data dumps](https://data.geograph.org.uk/dumps/) for that.

- Workflow: `.github/workflows/validate-geograph-london.yml` (**Actions → Validate Geograph London coverage (read-only)**).
- Script: `scripts/validate_geograph_london.py`. It uses the existing private `GEOGRAPH_API_KEY` Actions secret. It runs automatically once when the workflow is introduced and can subsequently be invoked manually.
- Request limits: twelve distinct sample centres, at most six results per location, two seconds between queries. No page scraping, photograph downloads, API keys in logs, or repeated scheduled calls.
- Output: job-step summary plus a 14-day `geograph-london-metadata-report` artifact with aggregate counts by sampled area, distinct-record coordinate/date/credit/licence checks, and approximate London-envelope matches.
- Date validity is based on the **`imageTaken` capture date**, never submission date. Missing dates are potentially fine for **Where**, not **Where + When**.
- **Coordinate precision is not yet validated**: Geograph coordinates can represent a 1 km grid-square centre rather than an exact camera position. The existing game's London guide polygon is a simplified approximation; the audit is a screening tool, not a substitute for official boundaries or camera-position quality flags.
- A returned licence name and thumbnail URL do not prove permission to hotlink or rehost a photo. Before integration, clarify image delivery/hosting rights with Geograph, preserve individual photographer credits and comply with the photo's actual CC licence.

The pilot is isolated from production: `app.js`, `index.html`, existing Wikimedia discovery, and scoring are unchanged.

## Code and photo licences

The game code in this folder is released under MIT (see `LICENSE`). Photographs are **not** distributed with the code: they are served directly from Commons and retain their own independent licences and attribution requirements. OpenStreetMap data and Leaflet have separate terms and copyright notices. See [Third-party notices](THIRD_PARTY_NOTICES.md) for the bundled Leaflet terms.

## Deployment check

This static site is published with GitHub Pages from the root of the `main` branch.


### Landing-page boundary attribution
The decorative Greater London outline was simplified from Ordnance Survey Boundary-Line geometry distributed in [utisz/compound-cities](https://github.com/utisz/compound-cities/blob/master/greater-london.geo.json), under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Contains Ordnance Survey data © Crown copyright and database right. The landing-page Thames artwork and Tube-inspired lines are illustrative, not official GIS layers or official Transport for London route maps.

**Game-mode river source:** The shipped `thames-geometry.js` uses [OpenStreetMap Thames relation 2263653](https://www.openstreetmap.org/relation/2263653), © OpenStreetMap contributors, under ODbL. The separate decorative Thames artwork uses Ordnance Survey OS OpenMap–Local data under OGL v3. Gameplay uses the shipped geometry and does not query a river API. The older OS-based generation workflow is not the provenance of the shipped file.


## Beta 0.25: sharing and preview compatibility

The public URL is always <https://chronophobian.github.io/LostInLondon/>, including when played from a cached link, a fork or a development copy. **Share Game** uses a native URL payload. **Share Your Score** uses one plain-text payload (including the link once), so the browser doesn't have to merge separate score and URL fields. For example:

> I scored 36,210 / 50,000 in Lost in London (Where + When · Adventurer). Can you beat me?<br>
> https://chronophobian.github.io/LostInLondon/

When native sharing isn't available, the button copies the payload. If clipboard access is denied, it opens a focused, selectable field with the full message. A native share failure also opens that field with a new Copy click: [the Web Share API](https://www.w3.org/TR/web-share/#share-method) consumes the original click's transient activation. Closing the native sheet is quiet. The API also reports `AbortError` when it finds no targets, so the game cannot distinguish that from cancellation; **Copy Score** remains available in both cases. The game doesn't track or confirm an external send.

### Browser and receiving-app assessment

| Environment | Expected path when supported; not a device test |
|---|---|
| Android Chrome, Samsung Internet, Firefox Android | Native share with an installed, eligible target; otherwise clipboard/manual copy. Android receiving apps may get both link and score as plain text. |
| iPhone/iPad Safari | Native share with eligible extensions; clipboard access requires a direct tap. |
| Windows Chrome and Edge | Native share where enabled and the OS supplies a target; clipboard/manual path otherwise. |
| macOS Safari, current Chrome and Edge | Native share where the browser and OS expose it; clipboard/manual path otherwise. |
| Desktop Firefox, embedded browsers or restricted contexts | Clipboard or selectable text is the dependable fallback if Web Share isn't exposed. |

See [MDN browser compatibility data](https://github.com/mdn/browser-compat-data/blob/main/api/Navigator.json), [WebKit clipboard guidance](https://webkit.org/blog/10855/async-clipboard-api/) and [Chrome's Android share target notes](https://developer.chrome.com/docs/capabilities/web-apis/web-share-target). Share targets and preview rendering are controlled by the receiving apps. WhatsApp, Messenger, Telegram, Discord, email and SMS may offer a compose draft where the platform exposes them; confirm text and link there, or paste from **Copy Score**. Facebook, X and Reddit can apply their own rules about prefilled copy and link previews, and may only offer a link, a preview or no target at all. If the native route drops the score, paste it into the app's own composer. No platform-specific target is called by the game. Native OS sheets and these receiving apps were not verified on physical devices in this release.

The static page includes canonical, Open Graph and X large-card metadata, along with a 1200 × 630 PNG made from the existing landing artwork (Tube and Thames map attribution on the card and in the footer). Apps can cache previews; a correct published image and tags do not prove that any one app has refreshed its cache.

### Re-run browser checks

`share.test.cjs` exercises the real game in Playwright with the real Leaflet library and substituted network images. Install Playwright in a separate development workspace or locally without saving it as a project dependency, install its browsers, then run `node share.test.cjs`, `BROWSER=firefox node share.test.cjs` and `BROWSER=webkit node share.test.cjs`. Chromium runs all 12 mode/difficulty/round-count combinations; other engines default to three smoke games. Set `FULL_MATRIX=1` for the full matrix in those engines. `LEAFLET_JS` can point to a locally downloaded Leaflet 1.9.4 JS file. These tests check the app paths and payloads, including simulated native success/cancel/failure, unsupported sharing, clipboard denial, full-text selection and dismissal. Profiles are browser viewports, not physical phones or native receiving apps.
