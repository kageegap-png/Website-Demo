# Vancouver Long Weekend: trip pitch by Kyle Agee

A personal, single-page static site to help Kyle's friends vote for a Vancouver, BC long weekend. It is not a client site and is not affiliated with any business or tourism office. **Not published.**

- **Open:** double-click `index.html`, or serve the folder with any static host. No build step, no CDN, no external requests, vanilla JS.
- `<meta name="robots" content="noindex, nofollow">` is set.
- Files: `index.html`, `css/style.css`, `js/theme.js` (theme bootstrap), `js/app.js`, `images/` (WebP, with `-sm` versions for cards and mobile), `fonts/`, `favicon.svg`, `screenshot-full-desktop.png` (1440 px), `screenshot-full-mobile.png` (390 px).
- Site files are about 4.3 MB, mostly images. The large image versions load only when a gallery photo is opened in the lightbox; everything below the fold is lazy-loaded.

## Assumptions (shown on the page so Kyle can correct them)
5 people · flying from Phoenix (PHX) · long weekend (about 2–3 days on the ground, costed as 3 nights) · summer 2027 · mid-range budget.

## Sections (top to bottom)
1. **Hero: Why Vancouver.** Parallax photo hero, headline, two CTAs, quick stats.
2. **Assumptions strip.** The five assumptions plus the exchange rate.
3. **Why Vancouver.** Six reason cards, plus three flip cards (hover, tap, or keyboard focus).
4. **Day-by-day itinerary.** Tabs for Day 1 (arrive + city), Day 2 (Sea-to-Sky / Squamish) and Day 3 (North Shore + fly home), each split into morning, afternoon and evening. Arrow keys, Home and End move between tabs. Includes an optional add-on day (Whistler or Victoria).
5. **Trains, gondolas and shuttles.** Canada Line from YVR with the YVR AddFare, local transit, Skylynx and Epic Rides shuttles, Sea to Sky Gondola, and a note that the Rocky Mountaineer Whistler route is not running in 2027. Price, duration and a "worth it?" verdict for each. Table on desktop, cards on phones.
6. **Hikes.** Filterable by difficulty: All, Easy, Moderate, Hard, Stretch / more time. Lynn Canyon, Quarry Rock, Grouse Grind, Stawamus Chief, Joffre Lakes (stretch), Garibaldi Lake / Panorama Ridge (stretch). Each lists difficulty, distance, time and how to get there without a car.
7. **City things to do.** Hover cards (seawall bikes, Granville Island, Gastown, Capilano, food spots, Whistler/Victoria) and a 16-photo lightbox gallery with category filters, arrows, keyboard, swipe, Esc, and focus trap/return.
8. **If we had more time.** Rocky Mountaineer, Amtrak Cascades to Seattle, Garibaldi / Panorama Ridge.
9. **Costs.** Airbnb vs hotel comparison, a breakdown table per person and for the group of 5, and an interactive calculator (people, nights, Airbnb vs hotel, editable Airbnb and hotel nightly rates, flight price, daily food, activity toggles, buffer). Client-side only; nothing is sent or saved.
10. **What to bring.** Checklist: passport / NEXUS, no eTA for US citizens, money and phone, packing, booking deadlines. Progress counter; in-memory only.
11. **Sources.** Links to the sources used.
12. **Vote for Vancouver.** "I'm in for Vancouver" button with a local confirmation and confetti, plus a "Text Kyle my vote" `sms:` link with the message prefilled and no phone number. No form, nothing collected.

Also: sticky header with section nav, dark mode toggle (saved in localStorage, follows the device setting by default), scroll-reveal animations, sticky mobile bottom bar (Itinerary / Costs / Vote, hides over the vote section), and a footer noting this is a trip pitch, prices are estimates, and photos are credited here.

No video is used. The hero is a parallax photo, which keeps the page light; parallax and animations turn off with `prefers-reduced-motion`.

## Key cost numbers (estimates, USD)
Exchange rate: **1 USD = 1.4339 CAD**, Bank of Canada daily rate for **Dec 24, 2026** (latest published when checked on Dec 29, 2026).

| Plan | Per person | Group of 5 | Lodging per person |
|---|---|---|---|
| 3 nights, Airbnb for 5 (default) | ~$1,091 | ~$5,454 | ~$195 |
| 3 nights, hotels (3 rooms) | ~$1,428 | ~$7,142 | ~$502 |
| 2 nights, Airbnb for 5 | ~$964 | ~$4,821 | ~$139 |
| 2 nights, hotels (3 rooms) | ~$1,179 | ~$5,895 | ~$335 |

Default breakdown per person (3 nights, Airbnb): flights $450, lodging $195, transit $26, activities $83, food $237, 10% buffer $99.

Calculator assumptions (all estimates): Airbnb C$400/night + C$200 fees (lowered at Kyle's suggestion); both Airbnb and hotel nightly rates can be edited in the calculator, and Reset restores the defaults; hotel C$400/room/night, 2 people per room; flights US$450 round trip; transit C$37.70 per person (Canada Line from YVR C$11.60 incl. AddFare, back C$5.10, six 1-zone trips at C$3.50); food C$85 per person per day for nights + 1 days; activities default to bike C$25, Grouse download C$20, Sea to Sky Gondola C$73.95.

## Estimates and things not verified
- **All prices are estimates.** Official pages were checked on Dec 29, 2026, but summer 2027 prices are not published.
- **Flights PHX–YVR:** the US$350–$650 summer range and US$450 default are estimates, not quotes. Nonstop service by WestJet, Air Canada and Porter (about 3 h 10 m–3 h 25 m) comes from a schedule site.
- **Lodging:** Airbnb and hotel nightly rates are estimates. A third-party site lists summer downtown hotel rates around C$395–$480+.
- **Food:** C$85 per person per day is an estimate.
- **Skylynx fares** are the 2026–27 winter/spring rates; summer 2027 fares may differ.
- **Canada Line travel time** (~25 min) and **Squamish shuttle time** (~1 h) are estimates.
- **Capilano price** (C$76.95 online) comes from a third-party guide; the official page did not show prices in the fetched text.
- **Amtrak Cascades** schedule, duration and fares come from a third-party guide, not Amtrak.
- **Rocky Mountaineer prices** are only described as "thousands of dollars per person"; no official 2027 price was confirmed.
- **Joffre Lakes and Garibaldi day-use pass rules** are the 2026 rules; 2027 rules are not published yet.
- **Summer weather** description is general, not from a climate table.
- **NEXUS:** the US Embassy says NEXUS card holders may enter Canada by air through certain airports. A passport book is the safest document.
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

## Self-check
Headless Chrome (Playwright) at 1440 and 390 wide (touch emulation at 390), plus `file://`, dark color scheme and reduced motion: 286 checks. All checks passed when served over HTTP. The only failures were 3 checks when opening the file directly with `file://`, where Chrome blocks font preloads; serve the folder over HTTP to load the fonts. Covered: console errors, failed requests, broken images, horizontal overflow, sticky header, day tabs and keyboard, hike and gallery filters, lightbox (including mouse and touch swipes), flip cards on focus, click and tap (including flipping back), calculator math and editable lodging rates, dark mode and persistence, checklist, vote and sms link, mobile bar, tap targets ≥ 44 px, external links, button types. Not tested on a real phone or in Safari.
