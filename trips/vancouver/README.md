# Vancouver Long Weekend: trip pitch by Kyle Agee

A personal, single-page static site to help Kyle's friends vote for a Vancouver, BC long weekend. It is not a client site and is not affiliated with any business or tourism office. **Not published.**

- **Open:** double-click `index.html`, or serve the folder with any static host. No build step, no CDN, no external requests, vanilla JS.
- `<meta name="robots" content="noindex, nofollow">` is set.
- Files: `index.html`, `css/style.css`, `js/theme.js` (theme bootstrap), `js/app.js`, `images/` (WebP, with `-sm` versions for cards and mobile), `fonts/`, `favicon.svg`, `screenshot-full-desktop.png` (1440 px), `screenshot-full-mobile.png` (390 px).
- Site files are about 4.3 MB, mostly images. The large image versions load only when a gallery photo is opened in the lightbox; everything below the fold is lazy-loaded.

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

## Sections (top to bottom)
1. **Hero.** Full-viewport photo, "Imagine us in Vancouver.", Friday to Monday long weekend, Explore the vibes / Vote Vancouver.
2. **Intro.** A big-trip feeling, close enough for a long weekend, plus vibe chips.
3. **Vibes (#vibes).** Tabs for Adventure, Views, Food and City nights. Cards flip on hover, tap or keyboard focus. Arrow keys move between tabs.
4. **Imagine us here band.** Full-bleed parallax photo.
5. **What a weekend could look like (#weekend).** Sampler ideas for arrival and wander, chase the views, and go full adventure, plus one last taste. Ideas, not a plan.
6. **Day trips (#daytrips).** Go a little further: Whistler, Victoria and nearby.
7. **Someday band.** The Rocky Mountaineer dream, for a future longer trip.
8. **Gallery (#gallery).** "Picture it", lightbox with arrows, keyboard, swipe, Esc, and focus trap/return.
9. **Good to know (#goodtoknow).** Tiny tips, including bringing a passport for air travel.
10. **Sources (#sources).** Links to the sources used.
11. **Vote (#vote).** "I'm in for Vancouver" with a local confirmation and confetti, plus a "Text Kyle my vote" `sms:` link. No form, nothing collected.

Also: sticky header, dark mode toggle (saved in localStorage, follows the device setting by default), scroll reveals, sticky mobile bottom bar (Vibes / Day trips / Vote, hides over the vote section).

No video. Parallax and animations turn off with `prefers-reduced-motion`.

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

## Self-check (v2)
Headless Chrome (Playwright) over HTTP at 1440 and 390 (touch at 390), plus dark color scheme: 150 checks, 142 passed. The 8 failures are 2 test-script issues repeated across the 4 runs, not site bugs:
- "no element extends past viewport" flagged the hero parallax image, which is 2 px wider than the viewport but clipped by its `overflow:hidden` parent. Page scroll width equals the viewport at both 1440 and 390.
- "flip card flips on keyboard focus" tabbed once from the vibe tab, which lands on the tab panel, not a card. Tabbing on to the first card does flip it (`:focus-visible`).
Passed: console errors, failed/external requests, broken images, horizontal overflow, header behavior, vibe tabs, flip cards on click and tap (including flipping back), lightbox open/next/prev/swipe/Esc, vote, mobile bar and its links, tap targets ≥ 44 px, internal anchors, external links, button types, and no remaining calculator/assumptions/cost references. Not tested on a real phone or in Safari.
