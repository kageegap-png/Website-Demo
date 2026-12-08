# Feature Lab – demo by Kyle Agee

A single static page that lets you try 14 website features before choosing which to offer clients. **Nothing here is a real business, review, price, hours or phone number** – all sample content is labeled on the page.

- **Open:** double-click `index.html` (works from `file://`), or serve the folder with any static host. No build step, no CDN, no external requests, vanilla JS.
- `<meta name="robots" content="noindex, nofollow">` is set. Do not link it publicly unless you want clients to see it.
- Layout: `index.html`, `css/style.css`, `js/theme.js` (theme bootstrap), `js/lab.js` (all demos), `images/`, `images/thumbs/`, `media/`, `fonts/`.
- Screenshots: `screenshot-full-desktop.png` (1440 px) and `screenshot-full-mobile.png` (390 px).
- Size: about 2.6 MB of site files plus 2 MB of screenshots (hero video ≈ 140 KB WebM / 250 KB MP4).

## The 14 features and what to test
| # | Feature | Test |
|---|---|---|
| 1 | Scroll fade/slide-in (IntersectionObserver) | Scroll past the cards; press Replay |
| 2 | Looping video hero | Autoplays muted; pause/play button; reduced-motion shows the poster only |
| 3 | Parallax background | Scroll slowly; transform-based (no `background-attachment: fixed`, so iOS-safe); static with reduced motion |
| 4 | Before/after slider | Mouse drag, touch drag, click to jump, focus handle + ← → Home End |
| 5 | Hover lift / zoom / flip cards | Hover; tap flip cards on a phone (tap again to flip back) |
| 6 | Filterable menu tabs (Burgers/Drinks/Vegan) | Click tabs; ← → Home End; items are labeled example data |
| 7 | Live quote calculator | Move slider, change options; total updates instantly (example pricing) |
| 8 | "Open now" badge + closing countdown (America/Phoenix) | Live badge; "Preview another time" buttons show open / closing soon / closed states |
| 9 | Photo lightbox gallery | Click a photo; arrows, swipe, ← →, Esc; focus is trapped and returned |
| 10 | Auto-rotating reviews carousel (SAMPLE reviews) | Rotates every 5 s; pauses on hover/focus; dots, arrows, swipe, pause button |
| 11 | Sticky mobile call/text/directions bar | At ≤640 px width the real bar sticks to the bottom; desktop shows a phone preview. Placeholder number (555) 010-0000 |
| 12 | Booking/order buttons (Booksy-, Square-, DoorDash-style) | Click each: "Demo link" note, no navigation (placeholder `#` links, no official logos) |
| 13 | Instagram-style feed grid (MOCK posts) | Hover or tap a tile for likes; tap the heart |
| 14 | Dark mode + brand font pairings | Auto/Light/Dark (saved in localStorage; respects `prefers-color-scheme`); header sun/moon button; 3 font pairings, optional "apply to whole page" |

Extras: sticky jump nav (active section highlights), "☆ Shortlist" button per feature (saved locally so Kyle can note his picks), `prefers-reduced-motion` respected throughout, tap targets ≥ 44 px, focus states, alt text.

## Media credits (all local files, license-free)
Photos were downloaded from Wikimedia Commons, resized and compressed (thumbnails in `images/thumbs/` are square crops of the same photos). The "before" image in feature 4 is a CSS-filtered copy of `hero-smash.jpg` (a simulated "before").

| File | Title (Commons) | Author | License | Source |
|---|---|---|---|---|
| media/hero.webm, media/hero.mp4, media/hero-poster.jpg | Baking cookies.ogv (trimmed to 8 s, silent, re-encoded; poster is a frame) | Robert Cole (originally from Pexels via wedistill.io) | CC0 1.0 | https://commons.wikimedia.org/wiki/File:Baking_cookies.ogv |
| images/hero-smash.jpg | Double Smash Burger with Fries.jpg | Wiki.cullin | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Double_Smash_Burger_with_Fries.jpg |
| images/sriracha-smash.jpg | Sriracha Double Smash Burger.jpg | JIP | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Sriracha_Double_Smash_Burger.jpg |
| images/bacon-avocado.jpg | Avocado bacon cheeseburger and pineapple smoothie.jpg | Kyle T. Ramirez | Public domain | https://commons.wikimedia.org/wiki/File:Avocado_bacon_cheeseburger_and_pineapple_smoothie.jpg |
| images/classic.jpg | Cheeseburger.jpg | Renee Comet | Public domain | https://commons.wikimedia.org/wiki/File:Cheeseburger.jpg |
| images/steak-frites.jpg | Steak frites - San Francisco, CA.jpg | Daderot | CC0 | https://commons.wikimedia.org/wiki/File:Steak_frites_-_San_Francisco,_CA.jpg |
| images/chiles.jpg | Anaheim peppers.jpg | Eric Polk | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Anaheim_peppers.jpg |
| images/fries.jpg | Truffle oil french fries (33024792848).jpg | Tony Webster | CC BY-SA 2.0 | https://commons.wikimedia.org/wiki/File:Truffle_oil_french_fries_(33024792848).jpg |
| images/veggie.jpg | Plant-based Cheeseburger - Depot Cinema and Restaurant 2025-03-06.jpg | Andy Li | CC0 | https://commons.wikimedia.org/wiki/File:Plant-based_Cheeseburger_-_Depot_Cinema_and_Restaurant_2025-03-06.jpg |
| images/shake.jpg | Strawberry milk shake.jpg | Renee Comet | Public domain | https://commons.wikimedia.org/wiki/File:Strawberry_milk_shake.jpg |
| images/lemonade.jpg | Glass of red lemonade 01.jpg | Smirkybec | CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Glass_of_red_lemonade_01.jpg |
| images/cocktail.jpg | Elegant cocktail garnished with citrus twist presented in a stylish glass on a wooden bar.jpg | Shixart1985 | CC BY 2.0 | https://commons.wikimedia.org/wiki/File:Elegant_cocktail_garnished_with_citrus_twist_presented_in_a_stylish_glass_on_a_wooden_bar.jpg |
| images/phoenix-skyline.jpg | Phoenix Skyline, March 2014 - panoramio.jpg | Z Glyph | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Phoenix_Skyline,_March_2014_-_panoramio.jpg |

Fonts (SIL Open Font License 1.1, subset to Latin, self-hosted in `fonts/`, from Google Fonts): Playfair Display (Claus Eggers Sørensen), Inter (Rasmus Andersson), Oswald (Vernon Adams, Kalapi Gajjar, Cyreal), Lora (Cyreal), Space Grotesk (Florian Karsten), DM Sans (Colophon Foundry, Indian Type Foundry, Jonny Pinhorn). Source: https://fonts.google.com/

## Caveats
- The video clip is generic (cookies baking); swap in a client's own footage for real builds.
- Mobile "real" sticky bar and the touch features were verified with headless Chromium touch emulation, not on a physical iPhone/Android device.
- MP4 (H.264) is included for Safari; WebM is served first to browsers that support it.

## Self-check
Headless Chromium (Playwright) at 1440 and 390 wide (touch emulation at 390), plus reduced-motion and dark-scheme contexts: 170 automated checks cover no console errors, no failed requests, no broken images/video, no horizontal overflow, tap targets ≥ 44 px, and every demo above. Screenshots were taken after scrolling the whole page; the fixed mobile bar is hidden in the mobile screenshot so it doesn't float mid-page. Also confirmed to open cleanly from `file://`.
