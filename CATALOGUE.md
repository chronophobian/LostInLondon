# Photo catalogue audit: Beta 0.24

**Beta 0.27 update:** One dated photograph, Cockspur Street (circa 1923), was excluded with no replacement. See the [excluded-photo register](excluded-photos.json) and [current coverage](PRE_LAUNCH_AUDIT.md#beta-027-freeze-update). The Beta 0.24 snapshots below are historical.

Baseline commit: `e2bf6a47f1b47e59fe0320d2263f471d19cf0971`. WGS 84 latitude/longitude (EPSG:4326); coordinate columns are not ordered GeoJSON positions.

## Before → after

| Difficulty | Mode | Greater London | Inner London | North of the River | South of the River | Outer London* |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Explorer | Where | 52 → **108** | 20 → **31** | 33 → **66** | 19 → **42** | 32 → **77** |
| Explorer | Where + When | 46 → **107** | 31 → **56** | 33 → **73** | 13 → **34** | 15 → **51** |
| Adventurer | Where | 250 → **289** | 63 → **78** | 164 → **184** | 85 → **104** | 187 → **211** |
| Adventurer | Where + When | 250 → **307** | 100 → **118** | 174 → **204** | 76 → **103** | 150 → **189** |
| Expert | Where | 49 → **105** | 15 → **31** | 33 → **63** | 16 → **42** | 34 → **74** |
| Expert | Where + When | 80 → **103** | 36 → **39** | 65 → **70** | 15 → **33** | 44 → **64** |

*Outer London is the complement of the game's 7 km Inner London circle, not a selectable mode or a set of boroughs. Areas overlap. Right on the Thames centreline, the existing 50 m ambiguity exclusion still applies to the two river modes. No eligibility rules were relaxed.

## What changed

- **523 distinct photographs** across both catalogues, up from **453**; **70** new unique files. Where: **250 → 289**. Where + When: **250 → 307**. The modes share some files; do not add their totals to obtain unique photographs.
- Existing mode rows newly eligible for a named difficulty: **100**. Existing files introduced into the other mode: **22** mode rows. New photo files account for **74** mode rows. No existing mode rows deleted and no previous eligible tier membership removed or switched.
- **41** of the new unique files are Geograph-origin, served through Commons. No new image host or runtime discovery. Photographer attribution, Commons description URLs, individual licence URLs and Geograph provenance are recorded in [the change register](catalogue-review-0.24.csv). Captures are checked independently of upload dates.
- Licence distribution, new unique files: CC BY 2.0: 2, CC BY 2.5: 2, CC BY 4.0: 3, CC BY-SA 2.0: 44, CC BY-SA 3.0: 2, CC BY-SA 4.0: 15, Public domain: 2.
- Licence distribution, all distinct catalogue files (as recorded in Commons metadata): CC BY 1.0: 1, CC BY 2.0: 25, CC BY 2.5: 4, CC BY 3.0: 3, CC BY 4.0: 5, CC BY-SA 2.0: 347, CC BY-SA 2.5: 1, CC BY-SA 3.0: 36, CC BY-SA 4.0: 76, CC0: 10, No known copyright restrictions: 1, Public domain: 14.
- [Rejection register](catalogue-rejections-0.24.csv): **52** distinct shortlisted files with a documented exclusion in at least one proposed mode/tier (**54** decisions). This is not the number of all images screened out in discovery: other candidates stayed in reserve for weaker clues, repetition, or geography and weren't advanced to individual source review.

## Borough coverage

Pins checked against the GLA/Ordnance Survey [Statistical GIS Boundary Files for London](https://data.london.gov.uk/dataset/statistical-gis-boundary-files-london/), London Borough Excluding Mean High Water, using WGS 84 point-in-polygon. Counts use the scoring pin, not the subject's caption or nearest place name. Inner/river totals use the shipped game definitions and centreline. Adventurer covers every authority in each mode.

| Borough / City | Where Explorer | Where Adventurer | Where Expert | Where + When Explorer | Where + When Adventurer | Where + When Expert |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Barking and Dagenham | 3 | 9 | 1 | 2 | 10 | 5 |
| Barnet | 1 | 10 | 3 | 1 | 9 | 3 |
| Bexley | 4 | 13 | 6 | 2 | 8 | 3 |
| Brent | 4 | 7 | 1 | 1 | 6 | 3 |
| Bromley | 1 | 6 | 4 | 1 | 5 | 4 |
| Camden | 4 | 9 | 3 | 6 | 15 | 6 |
| City of London | 6 | 8 | 1 | 8 | 17 | 6 |
| Croydon | 4 | 7 | 2 | 4 | 9 | 3 |
| Ealing | 2 | 13 | 6 | 4 | 10 | 4 |
| Enfield | 1 | 7 | 5 | 2 | 7 | 3 |
| Greenwich | 6 | 12 | 5 | 2 | 7 | 3 |
| Hackney | 4 | 10 | 5 | 3 | 8 | 2 |
| Hammersmith and Fulham | 4 | 9 | 4 | 5 | 11 | 3 |
| Haringey | 4 | 7 | 1 | 3 | 6 | 1 |
| Harrow | 2 | 8 | 3 | 1 | 9 | 2 |
| Havering | 3 | 7 | 2 | 1 | 6 | 1 |
| Hillingdon | 1 | 4 | 1 | 3 | 5 | 2 |
| Hounslow | 4 | 9 | 4 | 1 | 6 | 2 |
| Islington | 3 | 9 | 4 | 1 | 6 | 3 |
| Kensington and Chelsea | 3 | 7 | 1 | 2 | 7 | 5 |
| Kingston upon Thames | 1 | 4 | 1 | 3 | 7 | 2 |
| Lambeth | 3 | 8 | 1 | 7 | 12 | 1 |
| Lewisham | 2 | 8 | 3 | 4 | 10 | 3 |
| Merton | 5 | 11 | 4 | 2 | 8 | 3 |
| Newham | 4 | 10 | 4 | 5 | 10 | 4 |
| Redbridge | 1 | 6 | 2 | 1 | 7 | 1 |
| Richmond upon Thames | 5 | 10 | 2 | 2 | 9 | 4 |
| Southwark | 6 | 12 | 6 | 6 | 13 | 4 |
| Sutton | 2 | 9 | 6 | 1 | 7 | 4 |
| Tower Hamlets | 3 | 12 | 5 | 4 | 10 | 3 |
| Waltham Forest | 4 | 9 | 1 | 3 | 10 | 2 |
| Wandsworth | 6 | 11 | 4 | 2 | 14 | 2 |
| Westminster | 2 | 8 | 4 | 14 | 23 | 6 |

Every tier/mode has a playable photo in all 32 boroughs and the City.

## Review notes

- Catalogue entries were considered before reserve or newly discovered files. A photo had to retain helpful, visible scene context at desktop and mobile widths. Identical Commons IDs, sources and exact or near-identical views were screened. Repeated subjects only earned a new place when a genuinely different scene or period improved play.
- Explorer location requires a prominent, distinctive or readily recognisable local subject. Explorer date requires an independently visible era anchor. Examples: purple Elizabeth line branding at Abbey Wood, the exposed Centre Court roof during the 2007 rebuild, Buses at Croydon under the old signage, the Festival of Britain structures, and Waterloo's uncompleted international roof. These are often clues to a period, not necessarily to an exact day or year.
- Expert location requires usable evidence such as street signs, shop names, bridge layout, architecture, transit or a distinctive street junction. Expert date retains cases where streetscape, rolling stock, or shopfronts are informative without giving away a narrow exact year. A capture date is still required. Unresolvable geotags, no-context images and questionable historical dates were held back.
- New Geograph-origin pins use available Commons camera/subject fields (structured P1259/P9149 or the source coordinate template), not a borough centroid. For a verified landmark view, the answer can be the depicted landmark. File coordinates can be coarse or approximate; dates and difficulty classifications remain subject to source corrections and player feedback. No claim that legacy catalogue metadata underwent a complete fresh provenance investigation in this release.
