# Vancouver Long Weekend: trip pitch by Kyle Agee

A personal, single-page static site to help Kyle's friends vote for a Vancouver, BC long weekend. It is not a client site and is not affiliated with any business or tourism office. **Not published.**

- **Open:** double-click `index.html`, or serve the folder with any static host. No build step, no CDN, no external requests, vanilla JS.
- `<meta name="robots" content="noindex, nofollow">` is set.
- Files: `index.html`, `css/style.css`, `js/theme.js` (theme bootstrap), `js/app.js`, `images/` (WebP, with `-sm` versions for cards and mobile), `fonts/`, `favicon.svg`, `screenshot-full-desktop.png` (1440 px), `screenshot-full-mobile.png` (390 px).
- Site files are about 4.3 MB, mostly images. The large image versions load only when a gallery photo is opened in the lightbox; everything below the fold is lazy-loaded.

## v3 changes
- Premium travel-magazine look: Playfair Display (already stored locally, SIL OFL 1.1) is now the display font for all headings, paired with DM Sans for body text and labels. Larger editorial headings, outlined section numbers (01–07), inline SVG icons for every section, category tag and tip, and small mountain-line dividers.
- 16 new photos from Wikimedia Commons, stored locally as optimized WebP (full size up to 1600 px plus `-sm` copies up to 800 px), lazy-loaded below the fold. See the image credits.
- New savings note right under the hero: everyone should plan to save about $1,500–$2,000 each to be comfortable and have fun.
- New illustrated map, "Vancouver at a glance", placed after the intro and before Day trips. It is a hand-drawn inline SVG (no map tiles, API keys or trackers), labeled as not to scale, with numbered pins for Stanley Park, Downtown, Gastown, Granville Island, Capilano and Grouse Mountain, arrows for the Sea-to-Sky Highway to Whistler and the Tsawwassen ferry to Victoria, and a "Deep Cove → east" note. It has a title and description for screen readers and a matching numbered legend, and scales to the screen width.
- Sections reorganized, in order: hero, savings note, intro, map, Day trips, Nightlife, Water & coast, Food, Hikes, Trains & getting around (with the Rocky Mountaineer "someday" band), City life, Gallery, Good to know, Sources, Vote.
- The vibe tabs from v2 were replaced by these sections. The hike cards still flip. `js/app.js` skips the tab code when there are no tabs.
- The gallery gained 8 of the new photos (24 photos total) and still opens in the lightbox.
- Mobile bottom bar links: Map / Day trips / Vote. Header nav: Map, Day trips, Nightlife, Water, Food, Hikes, Trains, City life.
- The v2 QA fixes in `css/style.css` are kept (hero side padding, `.face.b` relative, scroll cue hidden under 899 px, `.approx` contrast). v3 styles are appended after them.
- The v2 site is backed up at `../vancouver-trip-v2-backup/`.

## v2 changes
- Removed the assumptions box, the cost section and the interactive trip calculator.
- Tone is now an inspiration showcase. Timing is mentioned lightly as "a Friday to Monday long weekend".
- Activities are grouped by vibe (Adventure, Views, Food, City nights) instead of a fixed itinerary, with "imagine us here" full-bleed photo bands.
- Added a "What a weekend could look like" sampler, labeled as ideas, not a plan.
- Day trips are their own section. The Rocky Mountaineer is a "someday" mention.
- Rough "about" price hints stay where helpful and are labeled approximate.
- Added a small "Good to know" ("Tiny tips") section.
- Bigger full-viewport cinematic photo hero (no video), parallax photo bands, scroll reveals, flip cards, lightbox gallery, dark mode, and a sticky mobile bar (Vibes / Day trips / Vote).
- Reused the v1 images, fonts, CSS and JS. No new images were added. The v1 site is kept at `../vancouver-trip-v1-backup/`.

## Sections (top to bottom, v3)
1. **Hero.** Full-viewport photo, "Imagine us in Vancouver.", Friday to Monday long weekend, Start exploring / Vote Vancouver.
2. **Savings note (#savings).** Save about $1,500–$2,000 each.
3. **Intro.** A big-trip feeling, close enough for a long weekend, with jump links to each section.
4. **Map (#map).** Vancouver at a glance, illustrated SVG map plus legend.
5. **Day trips (#daytrips).** Whistler feature, Victoria by ferry, Seattle by train, Deep Cove.
6. **Nightlife (#nightlife).** Dark photo-backed section: Gastown after dark, Granville Island at night, False Creek evenings, Downtown nights, plus a beach-evenings note.
7. **Water & coast (#water).** Stanley Park seawall by bike, kayaking at Deep Cove and on False Creek, False Creek ferries, Kitsilano Beach, English Bay, Spanish Banks, and a whale watching note.
8. **Food (#food).** Granville Island Public Market, Lee's Donuts, sushi and street food, Chinatown classics.
9. **Hikes (#hikes).** Flip cards: Grouse Grind, Lynn Canyon, Stawamus Chief, Quarry Rock; plus Garibaldi Lake and Joffre Lakes as "if we had more time".
10. **Trains & getting around (#trains).** Canada Line from YVR, SkyTrain, Sea-to-Sky shuttles and the Sea to Sky Gondola, Amtrak Cascades to Seattle, and a note that the Rocky Mountaineer Whistler route ("Rainforest to Gold Rush") is not operating for the 2027 season.
11. **Someday band.** The Rocky Mountaineer dream, for a future longer trip.
12. **City life (#city).** Photo mosaic: Canada Place, Gastown steam clock, Capilano Suspension Bridge, Granville Island, Chinatown Millennium Gate, Stanley Park seawall; plus photo-spot notes.
13. **Gallery (#gallery).** 24 photos in a lightbox with arrows, keyboard, swipe, Esc, and focus trap/return.
14. **Good to know (#goodtoknow).** Tiny tips, including bringing a passport for air travel.
15. **Sources (#sources).**
16. **Vote (#vote).** Local confirmation with confetti, plus a "Text Kyle my vote" `sms:` link with no number. Nothing collected.

## Prices
Any prices on the page are rough "about" hints in CAD or USD, labeled approximate. The cost breakdown and calculator from v1 were removed.

## Estimates and things not verified
- **All prices are estimates.** Official pages were checked on Dec 29, 2026, but summer 2027 prices are not published.
- **Skylynx fares** are the 2026–27 winter/spring rates; summer 2027 fares may differ.
- **Canada Line travel time** (~25 min) and **Squamish shuttle time** (~1 h) are estimates.
- **Capilano price** (about C$74 online) comes from a third-party guide.
- **Amtrak Cascades** schedule, duration and fares come from a third-party guide, not Amtrak.
- **Rocky Mountaineer prices** were not confirmed for 2027.
- **Joffre Lakes and Garibaldi day-use pass rules** are the 2026 rules; 2027 rules are not published yet.
- **NEXUS:** a passport book is the safest document for air travel.
- Trail distances and times come from trail guides and vary by source.

## Sources
- TransLink fares and YVR AddFare: https://www.translink.ca/transit-fares/pricing-and-fare-zones and https://www.translink.ca/transit-fares/transferring-and-addfare
- Sea to Sky Gondola: https://www.seatoskygondola.com/hours-and-prices/
- YVR Skylynx: https://yvrskylynx.com/prices/
- Epic Rides: https://epicrides.ca/
- Rocky Mountaineer route: https://www.rockymountaineer.com/blog/after-20-years-we-reflect-our-rainforest-gold-rush-route
- BC Parks day-use passes: https://bcparks.ca/reservations/day-use-passes/
- Joffre Lakes 2026 closures: https://www.vancouvertrails.com/blog/joffre-lakes-2026/
- Grouse Grind: https://www.vancouvertrails.com/trails/grouse-grind/ and https://www.grousemountain.com/grousegrind/download-ticket
- Quarry Rock: https://deepcovebc.ca/quarry-rock-hike/
- Stawamus Chief: https://www.outdoorvancouver.ca/trail-guide-the-chief/
- Garibaldi Lake: https://www.outdoorvancouver.ca/featured-trail-garibaldi-lake/
- Panorama Ridge: http://www.garibaldilake.com/hiking/panorama-ridge/
- Joffre Lakes stats: https://besthikesbc.ca/joffre-lakes/
- BC Ferries fares: https://www.bcferries.com/routes-fares/ferry-fares
- Bike rental: https://mybikesandblades.com/shop/
- Capilano price (third party): https://www.vancouvertourism.org/capilano-suspension-bridge/
- eTA exemption: https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta/eligibility.html
- US citizens visiting Canada: https://ca.usembassy.gov/services/visiting-canada/
- Exchange rate: https://www.bankofcanada.ca/rates/exchange/daily-exchange-rates/
- PHX–YVR flights: https://www.airlineinformation.com/PHX-YVR
- Amtrak Cascades (third party): https://www.vancouverplanner.com/vancouver-to-seattle-train/

## Image credits
All photos are from Wikimedia Commons, stored locally, resized and converted to WebP. `-sm` files are smaller copies of the same photo. Photos show the places, not the group.

| File(s) | Title (Commons) | Author | License | Source |
|---|---|---|---|---|
| images/hero-skyline.webp, images/hero-skyline-sm.webp | Vancouver Skyline and Mountains.jpg | Kyle Pearce/ DIY Genius | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0) | https://commons.wikimedia.org/wiki/File:Vancouver_Skyline_and_Mountains.jpg |
| images/skyline-flag.webp, images/skyline-flag-sm.webp | Skyline of Vancouver, BC.jpg | Quintin Soloviev | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) | https://commons.wikimedia.org/wiki/File:Skyline_of_Vancouver,_BC.jpg |
| images/stanley-seawall.webp, images/stanley-seawall-sm.webp | Stanley Park Seawall.jpg | GoToVan | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) | https://commons.wikimedia.org/wiki/File:Stanley_Park_Seawall.jpg |
| images/granville-island.webp, images/granville-island-sm.webp | Granville Island 01.jpg | Xicotencatl | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | https://commons.wikimedia.org/wiki/File:Granville_Island_01.jpg |
| images/capilano.webp, images/capilano-sm.webp | Capilano Suspension Bridge, Vancouver, Canada (July 2016) 1.jpg | Markus Säynevirta | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | https://commons.wikimedia.org/wiki/File:Capilano_Suspension_Bridge,_Vancouver,_Canada_(July_2016)_1.jpg |
| images/gastown-steam-clock.webp, images/gastown-steam-clock-sm.webp | Vancouver (BC, Canada), Gastown Steam Clock -- 2022 -- 1824.jpg | Dietmar Rabich | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | https://commons.wikimedia.org/wiki/File:Vancouver_(BC,_Canada),_Gastown_Steam_Clock_--_2022_--_1824.jpg |
| images/grouse-grind.webp, images/grouse-grind-sm.webp | Grouse grind steps.jpg | Exien | Public domain | https://commons.wikimedia.org/wiki/File:Grouse_grind_steps.jpg |
| images/stawamus-chief.webp, images/stawamus-chief-sm.webp | Stawamus Chief Provincial Park, BC (DSCF7644).jpg | Trougnouf | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) | https://commons.wikimedia.org/wiki/File:Stawamus_Chief_Provincial_Park,_BC_(DSCF7644).jpg |
| images/sea-to-sky-gondola.webp, images/sea-to-sky-gondola-sm.webp | Sea to Sky Gondola 05.jpg | DarkNight0917 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | https://commons.wikimedia.org/wiki/File:Sea_to_Sky_Gondola_05.jpg |
| images/lynn-canyon.webp, images/lynn-canyon-sm.webp | Lynn Canyon Suspension Bridge 2016.jpg | kallerna | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | https://commons.wikimedia.org/wiki/File:Lynn_Canyon_Suspension_Bridge_2016.jpg |
| images/kitsilano-beach.webp, images/kitsilano-beach-sm.webp | Kitsilano Beach (29357807772).jpg | GoToVan from Vancouver, Canada | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) | https://commons.wikimedia.org/wiki/File:Kitsilano_Beach_(29357807772).jpg |
| images/lions-gate.webp, images/lions-gate-sm.webp | Lions Gate Bridge (From Stanley Park).JPG | LeGrosJR | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) | https://commons.wikimedia.org/wiki/File:Lions_Gate_Bridge_(From_Stanley_Park).JPG |
| images/false-creek.webp, images/false-creek-sm.webp | Science World and Cambie Street Bridge from the False Creek 2.jpg | Ymblanter | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | https://commons.wikimedia.org/wiki/File:Science_World_and_Cambie_Street_Bridge_from_the_False_Creek_2.jpg |
| images/joffre-lakes.webp, images/joffre-lakes-sm.webp | Joffre Lakes.jpg | Madhumanti Mandal | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | https://commons.wikimedia.org/wiki/File:Joffre_Lakes.jpg |
| images/garibaldi-lake.webp, images/garibaldi-lake-sm.webp | Garibaldi Lake seen from Panorama Ridge.jpg | The Cosmonaut | [CC BY-SA 2.5 ca](https://creativecommons.org/licenses/by-sa/2.5/ca/deed.en) | https://commons.wikimedia.org/wiki/File:Garibaldi_Lake_seen_from_Panorama_Ridge.jpg |
| images/victoria-harbour.webp, images/victoria-harbour-sm.webp | The Empress and Inner Harbour, Victoria, southwest view 20240827 2.jpg | DXR | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | https://commons.wikimedia.org/wiki/File:The_Empress_and_Inner_Harbour,_Victoria,_southwest_view_20240827_2.jpg |
| images/canada-line.webp, images/canada-line-sm.webp | Canada Line SkyTrain pulling into station.JPG | Jeremy Andrews | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) | https://commons.wikimedia.org/wiki/File:Canada_Line_SkyTrain_pulling_into_station.JPG |
| images/deep-cove.webp, images/deep-cove-sm.webp | Deep Cove 1.jpg | Xicotencatl | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | https://commons.wikimedia.org/wiki/File:Deep_Cove_1.jpg |
| images/english-bay.webp, images/english-bay-sm.webp | Vancouver (BC, Canada), English Bay Beach -- 2022 -- 1946.jpg | Dietmar Rabich | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | https://commons.wikimedia.org/wiki/File:Vancouver_(BC,_Canada),_English_Bay_Beach_--_2022_--_1946.jpg |

Fonts (SIL Open Font License 1.1, self-hosted, from Google Fonts): Space Grotesk (Florian Karsten), DM Sans (Colophon Foundry, Indian Type Foundry, Jonny Pinhorn), Playfair Display (Claus Eggers Sørensen). The favicon is an original SVG.
New in v3:

| File(s) | Title (Commons) | Author | License | Source |
|---|---|---|---|---|
| images/night-skyline.webp, images/night-skyline-sm.webp | Night skyline - Vancouver, Canada - DSC00075.JPG | Daderot | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) | https://commons.wikimedia.org/wiki/File:Night_skyline_-_Vancouver,_Canada_-_DSC00075.JPG |
| images/gastown-night.webp, images/gastown-night-sm.webp | Gastown Steam Clock at Night.jpg | Vishaljawa | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | https://commons.wikimedia.org/wiki/File:Gastown_Steam_Clock_at_Night.jpg |
| images/granville-night.webp, images/granville-night-sm.webp | Night View - Granville Island (4393524277).jpg | GoToVan | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) | https://commons.wikimedia.org/wiki/File:Night_View_-_Granville_Island_(4393524277).jpg |
| images/aquabus.webp, images/aquabus-sm.webp | Vancouver - Aquabus on False Creek 01.jpg | Photo by Joe Mabel | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | https://commons.wikimedia.org/wiki/File:Vancouver_-_Aquabus_on_False_Creek_01.jpg |
| images/spanish-banks-pano.webp, images/spanish-banks-pano-sm.webp | Downtown Vancouver from Spanish Bank Beach October 2011.jpg | Steve from Austin, TX, USA | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0) | https://commons.wikimedia.org/wiki/File:Downtown_Vancouver_from_Spanish_Bank_Beach_October_2011.jpg |
| images/kayak-deep-cove.webp, images/kayak-deep-cove-sm.webp | Kayaking in Deep Cove (31673692778).jpg | Jennifer C. | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) | https://commons.wikimedia.org/wiki/File:Kayaking_in_Deep_Cove_(31673692778).jpg |
| images/kayak-false-creek.webp, images/kayak-false-creek-sm.webp | Vancouver - two-person kayak on False Creek 01.jpg | Photo by Joe Mabel | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | https://commons.wikimedia.org/wiki/File:Vancouver_-_two-person_kayak_on_False_Creek_01.jpg |
| images/whistler-village.webp, images/whistler-village-sm.webp | Whistler Village (2312325525).jpg | Kyle Pearce from Vancouver, Canada | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0) | https://commons.wikimedia.org/wiki/File:Whistler_Village_(2312325525).jpg |
| images/chinatown.webp, images/chinatown-sm.webp | Vancouver Chinatown Street View.JPG | Kyle Lawrence | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) | https://commons.wikimedia.org/wiki/File:Vancouver_Chinatown_Street_View.JPG |
| images/chinatown-gate.webp, images/chinatown-gate-sm.webp | Millennium Gate, Vancouver's Chinatown National Historic Site of Canada, WLM2012.jpg | MRDXII | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) | https://commons.wikimedia.org/wiki/File:Millennium_Gate,_Vancouver%27s_Chinatown_National_Historic_Site_of_Canada,_WLM2012.jpg |
| images/market.webp, images/market-sm.webp | Granville Island Public Market 1.jpg | Ymblanter | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | https://commons.wikimedia.org/wiki/File:Granville_Island_Public_Market_1.jpg |
| images/canada-place.webp, images/canada-place-sm.webp | Vancouver (BC, Canada), Canada Place -- 2022 -- 1852.jpg | Dietmar Rabich | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | https://commons.wikimedia.org/wiki/File:Vancouver_(BC,_Canada),_Canada_Place_--_2022_--_1852.jpg |
| images/tsawwassen.webp, images/tsawwassen-sm.webp | 2018-11-03 BC Ferries SALISH RAVEN - IMO 9750294 at Tsawwassen Terminal 18-08-28.jpg | Gordon Leggett | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | https://commons.wikimedia.org/wiki/File:2018-11-03_BC_Ferries_SALISH_RAVEN_-_IMO_9750294_at_Tsawwassen_Terminal_18-08-28.jpg |
| images/pacific-central.webp, images/pacific-central-sm.webp | Pacific Central Station, Vancouver (6875183013).jpg | Reg Natarajan from Vancouver, Bogotá | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) | https://commons.wikimedia.org/wiki/File:Pacific_Central_Station,_Vancouver_(6875183013).jpg |
| images/skytrain.webp, images/skytrain-sm.webp | SkyTrain Mark 2 326.jpg | Exp691 | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) | https://commons.wikimedia.org/wiki/File:SkyTrain_Mark_2_326.jpg |
| images/yaletown.webp, images/yaletown-sm.webp | Yaletown across the False Creek.jpg | Ymblanter | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | https://commons.wikimedia.org/wiki/File:Yaletown_across_the_False_Creek.jpg |

The map is an original hand-drawn SVG. The section icons are original inline SVGs.

## Self-check (v3)
Headless Chrome (Playwright) over HTTP at 1440 and 390 (touch at 390), each in light mode, dark mode and reduced motion: 192 checks, 192 passed, 0 failed. Covered: console errors and warnings, failed and external requests, broken images and alt text, horizontal overflow and unclipped elements past the viewport, body overflow-x clip, section order, savings note, map and legend, internal anchors, external links, button types, font preload crossorigin, lightbox touch-action, flip back face position, hero side padding and hidden scroll cue at 390, mobile bar and its links, header nav fit at 1440, hike flip cards (visible, flip and unflip by click or tap, back text not clipped, keyboard focus flip), lightbox (open, next/prev, image loads, mouse and touch swipe, Esc), dark mode toggle, vote confirmation and sms link, mobile bar hiding over the vote section, tap targets ≥ 44 px. Not tested on a real phone or in Safari.
