# Malaysia CNY road trip planner

Live at https://skylartan.com/malaysia-road-trip/

To work on it locally, open `site/index.html` in a browser. It needs internet for the map library, street map, fonts and Google photos.

| To change | Edit |
|---|---|
| Days, stops, times, alternatives, budget | `site/data/plan.js` |
| What a stop says: title, description, cost, hours, photos, Google listing | `site/data/places.js` |
| Photos of activities, straight from their Google listings | `site/data/gphotos.js` |
| Our own photos and their credits | `site/data/photos.js`, files in `site/img` (960 px) and `site/img/t` (320 px) |
| Other places to eat, for each meal | `site/data/food.js` |
| Hotels: only stays rated well by many guests, at most S$160 a night for all four | `site/data/hotels.js` |
| Traffic, shop openings, car, checklist, weather, safety | `site/data/info.js` |

Every stop reads the same way: a title that says what you do (`do`), the place on Google Maps (`name`, `cid`), a description (`what`), a warning to act on (`note`), then cost and hours. The day page shows the title, then the place with a pin and its rating, then the description and a photo; the rest opens with a click. Every stop and photo is the same size. Hotel stops and places with `kind:"go"` (rest stops, ferry, car pickup) show as one plain line, the place after the title, and get a dot on the map instead of a number. A stop in `plan.js` only carries `name`, `what`, `cost` or `open` when that visit differs from the place's own words.

A stop drawn as a red lantern is a New Year event; every other stop is a blue circle. Put `fest:1` on a stop in `plan.js` only if it happens, or looks different, because of New Year. The lantern in the day's heading, on the map and on the overview follows from that.

The overview picks one main stop for each morning, afternoon and evening by itself: festival first, then sights, then food, weighed by how long you stay. To choose or name it yourself, add `top:'Headline'` to that stop in `plan.js`.

`cid` is the number in a Google Maps link such as `google.com/maps?cid=123`. Clicking a stop opens its panel, with a link to that listing's live rating and reviews. An activity shows the cover photo of that listing. To use our own photo instead, empty its line in `gphotos.js`. Without a `cid`, the page searches Google for `find` or the name. `g` is the rating and review count seen between 21 and 24 Dec 2026.

A stop's panel keeps the day's route on the map, so you can see where the place sits in the day. Only that stop's pin and the two trips around it keep their colour; every other pin and road goes grey. The strip right above the map says the same in words, its two lines drawn like those two trips: the stop before, the trip, this stop, the trip, the stop after. Its two ends, and the left and right arrow keys, step to those stops. Beside the photo the panel says only what fits the photo's height, so the map keeps its size from stop to stop. More shows the rest and stays on until Less is pressed. On a phone the sheet runs photo, strip, map, then all the details. The map opens on the whole day. Close-up zooms to the stop and the stops next to it on OpenStreetMap's streets, and follows the route as you step. A stop more than 25 km away is left out of the close-up unless the stop stands alone on the road. A day's own map stays the drawn one; streets also appear when you zoom in by hand. If the streets cannot load, the drawn map is used everywhere.

Opening a meal shows its first choice and two or three other places in a row. Tapping one shows its own page; “Eat here instead” swaps it into that day, with its drive times, and Undo or the first tile brings the first choice back. The list is `alts` in `food.js`, keyed by stop, or by date and stop. Each place carries `veg` (2 all vegetarian, 1 some, 0 few). House rules: no beef, always look for a vegetarian one, Indian food only when nothing else is open. Its hours and ratings were read between 21 and 24 Dec 2026, and most kitchens have not confirmed New Year opening.

The day photos stay pinned on top, with each stay as a bar under the nights it covers. A photo always opens that day and a bar always opens that stay's hotels. Only the one that is open keeps its colour: a day is one photo with every bar grey, a stay is one violet bar with every photo grey. Violet means where you sleep everywhere on the page. Route alternatives are on the overview and under a day's Change route, not on the hotels page. A bar shows the picked hotel and its price (only the price when it covers one narrow night), and a ✓ once booked. Every hotel price on the page is for one night, all four of you, both rooms or the whole flat, before tourism tax. `#feb-9` links to a day, `#feb-9-3` to a stop on it, `#stay-9` to that night's stays.

What you choose on the page (alternatives, places to eat, hotels, booked, to-do ticks) is saved in that browser only. Stops and times change only in the files.

After changing `plan.js`:

- `node tools/routes.mjs` fetches drive times for new stops.
- `node tools/food-routes.mjs` does the same for the other places to eat. Run it after that one, and after changing `food.js`.
- `node tools/check.mjs` lists meals with fewer than two other places, or with one that is shut, far or makes you late, plus late arrivals, long drives, stops outside opening hours, hotel breaks over an hour, idle gaps over 45 minutes, and stops with no title, cost, photo, Google listing or Google photo, for all combinations.
- `node tools/check.mjs B` prints the plan hour by hour. `node tools/check.mjs B,north=b-five` prints it with five Penang nights, `B,north=b-three` with the Taiping option. The first option in a stage's `opts` is the one the page opens with, and the budget and checklist follow it.

To publish, push to `main`. The site updates in a minute or two.
