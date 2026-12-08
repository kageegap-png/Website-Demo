# La Hamburguesa – preview homepage mockup (revamp, Dec 8, 2026)

**Preview mockup by Kyle Agee – not the business's live site.** Single-page homepage for La Hamburguesa, 2333 N 7th St, Phoenix, AZ 85006. The business has not been contacted.

- Open `index.html`. Static files, relative paths only. Fonts (Bebas Neue, Inter – SIL OFL) are stored locally in `fonts/`; no external dependencies.
- `<meta name="robots" content="noindex, nofollow">` is in the head. Preview banner at top and note in footer.
- Backups: `../la-hamburguesa-v1-backup/` = my original v1 build. `../la-hamburguesa-wip-other-20261208/` = the in-progress replacement found in `la-hamburguesa/` on Dec 8 (index.html + images + font, but its `css/` and `js/` folders were empty, so that page was unstyled/broken). It was replaced by this revamp.
- Screenshots: `screenshot-full-desktop.png` (1440), `screenshot-full-mobile.png` (390, 2x), `screenshot-mobile-menu.png`.

## Design
Cream paper background, brand red (#b3121b) and near-black, condensed Bebas Neue display type, red square "LH" stamp wordmark (text only, not their logo), a round "Four Burgers" seal, printed-menu style list for the four burgers. Built around the red-and-white motif the owner says he is keeping (Phoenix New Times, Oct 20, 2026) and the boxer-owner story.

## CTAs / things to test
- Call: `tel:+16023391525` – header, hero, visit, footer, mobile bottom bar.
- Get directions: Google Maps search link for 2333 N 7th St Phoenix AZ 85006 (new tab, noopener noreferrer).
- Instagram: https://www.instagram.com/lahamburguesaaz/ (new tab).
- Press / review-source links (new tab): Phoenix New Times, Axios Phoenix, USA Today, Burger Wranglers, Postcard, Restaurantji.
- Mobile menu (button type="button"): opens, closes on Escape / outside click / link click.
- No form on the page.

## Facts used and their sources
- Address 2333 N 7th St (7th St & Sheridan), phone (602) 339-1525: Lead Finder leads.csv; New Times; Postcard.
- Menu: four Wagyu double-smash burgers – The Signature (grilled onions, homemade pickles, signature sauce), Viva México (Anaheim chile, jalapeños, garlic aioli, pepper jack, chiltepín), Classic, Bacon Avocado; beef tallow fries; steak frites (bavette, tallow fries, green hatch molcajete salsa, garlic aioli); Wagyu from Bonafide Beef, milk bread buns from Chaconne Patisserie. Sources: https://www.phoenixnewtimes.com/food-drink/popular-phoenix-food-truck-settles-into-its-own-restaurant-space-40708863/ , https://www.axios.com/local/phoenix/2026/10/27/phoenix-la-hamburguesa-review
- Fries $5 extra: Axios Phoenix (Oct 27, 2026) and a public review on Postcard. Labeled "confirm".
- Story (former pro boxer, Japan trip, food truck, soft opening, grand opening early 2027): Phoenix New Times Oct 20, 2026.

## Placeholder / unverified (labeled on the page)
- Burger prices: none published anywhere found – shown as "Price: confirm".
- Classic and Bacon Avocado toppings: PLACEHOLDER.
- Hours: Mon–Tue closed, Wed–Sun 11 AM–9 PM per listings (burgerwranglers / restaurantji); one listing says Sunday closes 8 PM and another shows odd Wed/Thu times. Labeled "confirm".
- Google rating 4.7: review count differs by source (137 lead file, 142–155 elsewhere). Labeled "verify".
- Owner photo/quotes: PLACEHOLDER. Reviews: PLACEHOLDER block; only summarized themes with source links, no quotes.
- Map: placeholder.

## Image credits (free-license stock via Wikimedia Commons; resized). Generic stock, not the restaurant's own photos.
| File | Commons title | Author | License | Source |
|---|---|---|---|---|
| images/hero-smash.jpg | Sriracha Double Smash Burger.jpg | JIP | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Sriracha_Double_Smash_Burger.jpg |
| images/fries.jpg | Truffle oil french fries (33024792848).jpg | Tony Webster | CC BY-SA 2.0 | https://commons.wikimedia.org/wiki/File:Truffle_oil_french_fries_(33024792848).jpg |
| images/steak-frites.jpg | Steak frites - San Francisco, CA.jpg | Daderot | CC0 | https://commons.wikimedia.org/wiki/File:Steak_frites_-_San_Francisco,_CA.jpg |
| images/chiles.jpg | Anaheim peppers.jpg | Eric Polk | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Anaheim_peppers.jpg |
