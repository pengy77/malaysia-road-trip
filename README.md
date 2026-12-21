# Malaysia CNY road trip planner

Live at https://skylartan.com/malaysia-road-trip/

To work on it locally, open `site/index.html` in a browser. It needs internet for the map library and fonts.

| To change | Edit |
|---|---|
| Days, stops, times, alternatives, budget | `site/data/plan.js` |
| A place's hours, price, location | `site/data/places.js` |
| Hotels | `site/data/hotels.js` |
| Traffic, shop openings, car, checklist, weather, safety | `site/data/info.js` |

Edits you make on the page itself (stops, times, notes, ticks) are saved in that browser only and sit on top of these files. To change the plan for everyone, edit the files.

After changing `plan.js`:

- `node tools/routes.mjs` fetches drive times for new stops.
- `node tools/check.mjs` lists late arrivals, long drives and missing data for all combinations.
- `node tools/check.mjs A` prints the Langkawi plan hour by hour (`B` for Penang).

To publish, push to `main`. The site updates in a minute or two.
