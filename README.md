# Lucky Table

The going-out sibling of Dinner Wheel. A shared shortlist of Melbourne
restaurants you want to try, narrowed to three, with an optional spin wheel to
break the tie. Two people, one table code, warm-paper look, plum accent.

**Live app:** https://marktran4.github.io/lucky-table/ (after first deploy)

## Put it on your phone

1. Open the link (with the table code, see below) in Safari.
2. Share button then **Add to Home Screen**.
3. Open it from the icon; it runs full-screen like a normal app.

## How it works

- **Home tab: one answer** (2026-12-26). Home names **one saved place that works for the next
  meal**, with two backups under it. It has to be open for the whole sitting, reachable in time
  (45 min drive at most), the right kind of place (a cake shop is not lunch) and, with **With a
  little one** on, marked kid-friendly. It says when to leave. **Go** opens Directions and marks
  the place as chosen, which shows on every phone at the table until the end of that day, with
  **We went** and **Change**. **Not today** puts a place away for a week on that phone, with
  Undo. Tap the meal to step to the next one, tap a backup to make it the answer, or **Spin for
  it** to draw a board. The filter chips narrow the answer like they narrow the draw.
  There is no randomness: the order is rating (discounted when reviews are few), drive, stars,
  notes and time on the list, plus a daily shuffle, so both phones agree. They can differ if one
  has skipped places or has the little-one switch set differently.
  The answer's hours are **checked with Google once per place per day** (public holidays), at
  most 12 lookups a session; if it is shut, the next one steps up. Places with unknown hours
  are never the answer but still turn up in draws. The old carousels are gone.
- **Your picks now lives at the top of the Places tab** — the tab that holds the list a
  draw actually runs over, so the action sits with its own data. The button carries **the
  table's own name for its picks** — "Our Picks" until someone renames it in Settings (this
  table calls it "Jenny's Picks") — and its subtitle is the live count in the running.
  Tapping it **hands off to the Home tab**, because that is where the option cards and
  the wheel render; the draw itself is unchanged. It is hidden only when nothing at all is
  saved (the Home tab is in build mode then anyway) — a filter or cuisine tile taking
  the count to zero still shows it, because it is the control that explains the emptiness.
- **Somewhere new lives under Add** (the green + in the tab bar, so it never covers the page), alongside *Add a place by name*. Tapping +
  opens a small sheet offering both: they are the two ways to put a new place in front of
  you, and one control for the pair beats two full-width buttons above the fold. **With no
  Places key there is only one of them**, so + skips the sheet and goes straight to
  add-by-name, exactly as it always did. The **build** and **relaxation** screens still
  offer Somewhere new as an inline button — those are dead-end states whose whole job is a
  way forward, and the Add button is too quiet a signal there.
- **The cuisine tile row** sits at the top of the Home tab: nine food categories
  (Burgers, Thai, Wings, Coffee, Japanese, Bubble tea, Sandwiches, Vietnamese, Greek) as
  pills you scroll sideways. **Tapping a tile opens that cuisine's own page** (single
  select — the lit tile, the ‹ Home link, or a Home re-tap closes it): your saved matches
  first, want-to-try before been, then **Nearby** — a fresh-daily range from Google — then
  a "More … nearby" door into the full discovery funnel. Matching against your list is
  local and free (word boundaries against cuisine label + name — "pho" must not match
  "photo"). The Nearby section costs **one Google call per cuisine per day**, cached like
  the popular rail (by day + home point + table); reopening pages all day is free. It uses
  discovery's 4.0★ floor, not the rail's 4.5/300 crowd-pleaser gate — a range beats a
  pedigree parade. Wings and Bubble tea have no Google place type, so their pages are
  saved-list-only and say so. Each Google find carries a one-tap **+** save; saving moves
  the card up into your-list on the spot. While a page is open the tile also narrows the
  picks draw, so Our Picks agrees with what you're looking at.
- Filter chips (Distance / Cuisine / Price / Rating / More) still exist, now **behind the
  ☰ Filters pill at the end of the tile row** — collapsed by default at every list size,
  since the tile row owns the top of the screen. The pill carries a **count badge** when
  any of them is on, and the row **opens itself automatically whenever a filter is active**,
  so it can never hide the reason results look thin. **No filters are selected by default**
  (and none carry over a reload), so the picks draw from the whole saved list — seeded and
  manually added places alike; a **Clear all** chip appears at the end of the row whenever
  any filter is active, and it drops the cuisine tile too. The chips govern **the
  saved-list picks only** — Somewhere new takes its constraints from the guided flow
  instead (see below), so a chip you set for the saved list never silently narrows a Google
  search.
- The **Popular in your area** rail, now shown only in build mode and when nothing matches (4.5★+, 300+ reviews) is a *discovery* suggestion —
  crowd-pleasers near your home point that you haven't saved yet, not places
  already on your list. It **rotates daily**: the day's pool of ~21 is fetched
  once and cached (in localStorage, by date + home point + table), then ordered by a
  date-seeded shuffle, so it's the same 6 all day and a different set tomorrow.
  Both phones usually land on the same 6 because the shuffle is deterministic and
  they ask Google the same question — but the cache is per-device, so each phone
  builds the day's pool once for itself; it is not shared through the table. Same-day reopens make zero Google calls (pool + photo
  URLs come from cache), which is cheaper than the old fetch-on-every-open. It
  shows 6 to start; each **Show more** tap reveals 5 more from the day's pool for
  up to 3 taps, then the button retires. It shows even when the saved list is
  empty, and it sits **below** the two entry points — it is a suggestion, not the
  main event, and above them it pushed the primary button toward the fold.
  Its cards each print their own rating and review count, which is where the
  4.5★/300+ gate is visible rather than spelled out in the heading.
- **The picks button** puts 12 from the saved list on the board, live pool count on it.
  **Tick up to 8, then Spin these N**; the wheel picks among your ticks, and **Show me others**
  draws a fresh 12. The draw is **weighted**: places shown in the last few draws come up
  less often, while places that have been waiting come up more. Nothing is ever excluded.
  The wheel landing is the decision: the result opens straight on **Directions / Call /
  Mark visited**, and a saved winner sits out the next 14 days of draws. (Lock it in and
  Show 3 others were retired 2026-10-24.)
  **Somewhere new** is Google discovery of new nearby spots. Tap a card or
  **Spin the wheel** for the 3-wedge tie-breaker; a discovery result has **Save to your
  list**. Mega fast-food franchises (McDonald's, KFC,
  Hungry Jack's, Subway, Pizza Hut, Domino's and similar — list in `BANNED_NAME`,
  global product policy, not a per-table setting)
  are kept out of every suggestion, saved list and discovery alike. Other chains
  that aren't banned are **collapsed to one location** in discovery + the rail
  (`brandKey`): you won't see El Jannah from two suburbs. It keys on the first two
  words (brand, not suburb); chains whose branches differ earlier — "Brunetti Oro"
  vs "Brunetti Classico", or single-word brands like "Grill'd" — go in
  `DEDUP_BRANDS` to force one result.
- **Somewhere new: the guided flow.** Tapping it does not fire a search. It opens a
  bottom sheet that asks four questions, one per screen, with a back arrow and a
  step counter: **How far?** (the distance rings), **What are we feeling?** (cuisines,
  multi-select, plus a **🎲 Surprise me** that spins the old cuisine roulette and fills
  the answer in), **What are we spending?** (price levels, multi-select) and
  **How good does it need to be?** (rating floor). Every step has a **Skip**, and
  skipping means *no constraint* — never a quiet default. The answers then run the
  same nearby search as before. They are **session-local**: they never write to the
  filter chips and never survive a reload.
  The results list carries the answers on **one tappable line** at the top
  ("< 5 km · Thai, Viet · $$ · 4.0★+"); tapping a segment reopens the flow at that
  question. Open now / meal window are not flow questions, so they still come from
  the chip bar — and they appear on that line too, tinted, so nothing narrows the
  search invisibly. If a combination returns nothing, the empty state offers to
  loosen the tightest answer (cuisine first, then rating, price, distance) or to
  widen the ring, rather than dead-ending.
- **Discovery variety (Somewhere new + the rail).** Google's `searchNearby` returns at
  most 20 results with no pagination, so a fixed centre + ranking always returns
  the same ~20. To keep surfacing *new* restaurants, each batch is varied: batch 0
  is ranked by POPULARITY at your home point (the best spots), and every later
  batch is ranked by DISTANCE from a search centre that rotates around home and
  expands outward each full rotation. Results accumulate into a growing pool with
  a "seen" set, so "show a different 15" and repeated Somewhere new searches only show
  places you haven't seen this session (verified live: ~15 all-new per tap). When
  Google is genuinely tapped out it recycles the pool rather than dead-ending.
  A **30-day seen ledger** on the phone carries that across reloads too, so reopening the
  app no longer re-serves the same top-20 it showed yesterday; it is a preference, not a
  filter, so a thin result list fills up with already-seen places rather than dead-ending.
  Discovery also skips whatever the rail is showing on the same screen, as long as there
  are enough others to fill the list. Each day rotates which *direction* the later batches
  search, without changing how far out they go.
- **Places tab** holds the shortlist (Want to try / Been). Tap **+** to add a place
  by name (Google fills the details). **We went** moves it to Been and out of the
  pool. **Swipe a row right to remove it** (a 5-second Undo snackbar appears);
  the row's detail sheet still has a Remove button too.
  **Compact rows** (2026-12-26): small photo, name, cuisine and suburb, then rating, drive
  time and whether it is open now. Tap a row for the big photo and everything else.
  **Pick, then spin:** on Want to try, tick the circle on up to 8 rows and a
  **Spin these N** bar appears; the wheel picks among just those. Ticks are per-phone and
  clear once you tap Done on the winner.
  **Filters:** Want to try has the same chips as Home (distance, cuisine, price, rating,
  favourites, more) and they are one shared setting: narrow it on either tab and both the
  list and the draw follow. "Showing X of Y · filters on" says when the list is cut down.
  Been is never filtered, and the Home cuisine tile doesn't apply to the list.
  **Search** and a **sort** control sit above the segments (open now then
  nearest by default; also recently added, longest-on-list, nearest, rating, cuisine, name).
  Open now uses saved hours, or today's from Google where Home has already checked the place. Sort order is
  remembered on the phone; the search box is not, so reopening never shows you a
  filtered list you forgot about.
- **Map tab** pins every saved place that has coordinates: green for want-to-try,
  saffron with a star for favourites, dim grey for Been, blue for home. Tapping a
  pin opens the same detail sheet as the list. Google Maps loads **only on first
  open of this tab**, never at app boot, and the view makes zero Places calls.
- **Settings** (gear, top right) covers the home point and distance rings, who this
  phone is, **what this table calls its picks**, **Never suggest**, the masked table
  code + copy-invite-link, sync status, and the Places API state. Most of this used
  to be reachable once at first launch and never again.
- **Never suggest** is per table and starts empty. Add a word (say `indian`, or
  `oyster`) and it is matched anywhere in a place's cuisine, on every phone at the
  table, for both the saved list and Google discovery. This used to be a hardcoded
  list in the source, which was fine as one household's preference and wrong the
  moment a second table existed — an invisible exclusion nobody could see or undo.
  The mega fast-food block (`BANNED_NAME`) is deliberately **not** part of this: it
  is a product stance about what the app is for, not a taste, so it stays global.
- **People at the table are data.** Each member has a name they typed and a colour;
  bylines and visit logs use them. Records written before this still render, falling
  back to the original two names. A new person joins by opening the invite link and
  tapping **Someone else** on the "who's on this phone?" step.
- **A new table starts in build mode.** Below **five** saved places the Home tab is a
  progress screen, not a picker: "Build your table — save 5 places you'd actually eat at",
  a progress bar, the Popular in your area rail, and *Add one by name*. Every rail card has a
  one-tap **+** that saves it straight to the list with no sheet in between (the card body
  still opens the detail sheet). At five it celebrates and the normal home screen appears.
  Five is the single number used by the copy, the bar and the unlock alike — at three every
  draw returns the identical three cards and the wheel is decorative, which is a worse first
  impression than one more tap of saving.
  Build mode needs a home point and a Places key, because without them the rail is empty and
  it would be a progress bar over nothing; that case gets **Set your area** instead, and
  adding by name works with neither.
- **First run is one sheet, not three.** Joining a table, saying who you are and
  setting a home point are three steps of a single flow, and only the ones actually
  missing are asked. Entering a code connects in place — no reload. The home step is
  required here, because discovery and the Popular in your area rail both need it and
  skipping it strands a brand-new table on an empty screen; the same sheet opened
  later from Settings still has **Skip**. Adding a place by name never needs a home
  point or a Places key.
- **The tab bar behaves like a phone app's.** Re-tapping **Home** while already home
  abandons an in-progress discovery funnel or drawn set and returns to the answer
  (switching back from another tab does NOT — a half-fetched funnel is billable state).
  Scrolling down hides the tab bar; any upward scroll, or being near the
  top, brings them back.

- **Photos repair themselves.** Google hands back a *signed, time-limited* photo URL, so a
  place saved months ago eventually loses its picture and falls back to the cuisine emoji.
  Saved places now also store `photoName` — the stable resource id — so a lapsed photo can
  be re-resolved with a cheap Photo call instead of a full Details call. A card whose image
  fails to load repairs itself on the spot, and any place on screen without a picture gets
  one. **Places saved before this** have no `photoName`, so they cost one Details call each
  to learn it; that path is rationed to 8 per session while browsing, one attempt per place,
  and only for cards actually on screen. Photos load as they come near the screen, and repairs
  that finish within a second of each other are saved as one change. **Settings → Google Places
  API → Missing photos** shows how many have been found broken so far (one never scrolled to has
  not been checked) and how many lookups fixing them would cost, and *Fetch* lifts the cap. A
  place added by name only has no Google record, so it keeps the emoji and costs nothing.

- **A star** marks a favourite. `★ Favourites` (behind the ☰ Filters pill) draws only
  from starred places; it clears with **Clear all** like every other filter, and it
  never silently weights the odds.
- **Visits are a log, not a flag.** Each visit records a date, an optional 1-5
  personal rating, optional notes, and whether it's worth going back. Repeat visits
  append. Editing or deleting an old visit never moves a place between Want to try
  and Been — that's decided only by "We went" and "Move back to Want to try".
- **Keyboard, screen reader and Back.** Cards, discovery rows and filter rows are rendered as
  divs but carry real roles, labels and tab stops, and answer Enter/Space; checkbox rows report
  their state. Sheets are modal dialogs that take focus on open, return it on close, and trap
  Tab (so `aria-modal` is true rather than a promise). **Escape** closes the top sheet, and so
  does the **Back button** — via one history sentinel pushed when the first sheet opens, not one
  entry per sheet, so Back never gets trapped and closing the last sheet by tap gives the entry
  back. The onboarding sheets are deliberately excluded: they can't be dismissed, so Back there
  leaves the app, which is correct. Pinch-zoom is no longer blocked.
- **Somewhere-new and add-a-place search follow the table**, biasing to your home point rather
  than Melbourne's CBD; MEL is only the fallback before a home point exists.
- **Anything that reaches an href or src is filtered** (`safeUrl`): a place's website is stored
  on the table and editable, so a `javascript:` URL parked there would otherwise fire from the
  other phone. Non-http(s)/tel schemes are dropped, not sanitised.
- **An unsent edit outranks everything else on the phone.** Storage is shared with every other app
  on the same web address. When it is full the app gives up, in order, 64KB it keeps aside for this,
  other tables' caches, saved Google results, then its own saved list (all of it can be fetched
  again). If an edit still can't be stored, the banner says to keep the app open.
- **An edit is sent once.** It stays in this phone's queue until the server confirms it, and is
  handed to Firebase once per page load, again only if it was refused or an older one must go first.
- **Sync is silent when it's fine.** A banner appears only when you're offline, when
  changes are queued, or when the table code is rejected. It reconnects and re-sends
  by itself, including when the app was opened with no connection at all.
- **Opens on the phone's saved copy.** The list is drawn at once from the copy this phone already
  holds and the live table replaces it when it arrives. Until then edits are queued, and the
  billed checks (hours, photo repairs) wait. With no saved copy the app says it is still loading,
  or that it can't reach the table, and keeps trying: it never shows an empty table or asks for home.
  The app's own files come from the phone too (`sw.js`), so a new deploy shows on the second open.

---

# What's left for Mark (one-time setup)

Roughly 20 minutes, all in the browser console. Nothing here is committed to git.

## 1. Firebase rule (about 2 min, no new project)

Lucky Table reuses the existing **dinner-wheel** Firebase project, just a new
top-level node. In the Firebase console for `dinner-wheel-7de5f`:

- **Build > Realtime Database > Rules**, add the `luckytable` block alongside the
  existing `mealwheel` one, then **Publish**:

  ```json
  {
    "rules": {
      "mealwheel":  { "$house": { ".read": true, ".write": true } },
      "luckytable": { "$table": { ".read": true, ".write": true } }
    }
  }
  ```

Same open-under-an-unguessable-code model Dinner Wheel already uses.

## 2. Google Cloud: Places API (New) key (about 15 min)

This is the only real prerequisite. Without it the add-flow still works by manual
name entry, but there's no autocomplete or live open-check.

1. In the same Google Cloud project (or any project with billing), **enable the
   Places API (New)**. Billing must be on even though expected spend is $0.
2. **APIs & Services > Credentials > Create credentials > API key.** Leave it
   **unrestricted for now** (the seed script can't use a referrer-locked key).
3. **Set the guardrails before you share the app:**
   - Budget: **$5/month** budget with alerts at 50% and 100%.
   - Quota: **per-SKU** daily caps on Places API (New) — a single "requests/day"
     number does not exist, each request type has its own row:
     `SearchNearby` **500**, `GetPlace` **500**, `AutocompletePlaces` **500**,
     `GetPhotoMedia` **1,000**. Google's defaults are 75,000-175,000/day, i.e.
     effectively uncapped. Two phones use well under 100/day in total, so these
     leave roughly 15x headroom while capping a runaway at about US$36/day
     instead of US$2,600. **Verified 2026-08-28: these were never applied** —
     the caps this file prescribed had only ever been written down.
     Quotas reset at midnight US Pacific, so a tripped cap means the rail,
     discovery and add-search are dead until then; the saved-list draw, the
     wheel and everything else keep working, because they make no API calls.
4. After seeding (step 5) come back and lock the key down:
   - **API restriction:** Places API (New) only.
   - **Application restriction:** HTTP referrers, `https://marktran4.github.io/*`
     (add `http://localhost:*` only while developing, remove after).

## 3. Paste the keys

- **Firebase web config** is already in `firebase-config.js` (reused from
  dinner-wheel, public by design). Nothing to do.
- **Places key** goes in `places-config.js`, replacing `REPLACE_ME_PLACES_KEY`:

  ```js
  window.PLACES_API_KEY = "your-key-here";
  ```

  Or just paste the key to Claude and it will drop it in.

## 4. Generate and share the table code

The table code is the private room key. It is **never committed** and lives only
in the URL hash.

- Pick any random string, 8+ letters/numbers/dashes (e.g. `lucky-EXAMPLE1` — pick your own; anything printed in this public README must never be the real code).
- Open the app once with it in the hash:
  `https://marktran4.github.io/lucky-table/#k=YOUR-CODE`
- Send Jenny the same link. Both phones now share one list.

## 5. Seed the list (about 1 min + Jenny)

Order matters: run the seed while the key is still **unrestricted**, then lock it.

1. Build/confirm `seed.csv` (already has ~18 real Melbourne candidates; Jenny
   reviews before seeding). Columns: `name, suburb, cuisine, price, mode, why`.
   `mode` = `family` sets kid-friendly true, `date` sets it false.
2. Run it (key and code as env vars so nothing secret is printed):

   ```bash
   LUCKY_PLACES_KEY="your-unrestricted-key" \
   LUCKY_TABLE_CODE="YOUR-CODE" \
   python3 ../seed.py            # add --dry-run first to preview matches
   ```

3. **Now apply the HTTP-referrer + API restriction** from step 2.4.
4. Open the app, run the kid-friendly pass in-app (2 min), and take the first
   real spin on a weekend.

## 6. Deploy

From `~/side-projects/lucky-table/`:

```bash
python3 deploy.py "Lucky Table v1"
```

Creates the `marktran4/lucky-table` repo (if needed), uploads `app/`, and enables
GitHub Pages. First build can take a minute.

---

## Dev notes

- One static page: `index.html` (all CSS/JS inline), `sw.js` offline shell,
  `manifest.webmanifest` + icons. Cloned from Dinner Wheel: Firebase Realtime
  Database (compat CDN), path-patch writes, `on('value')` listener, localStorage
  mirror drawn first at boot, 4s offline fallback, `#k=` table-code pairing, who-is-this-phone
  overlay.
- Google Places (New) calls, in full: the add flow (autocomplete + details + photo), an
  open-check when you open a *saved* place's result card and one for the Home answer, "Refresh details", the daily
  **Most popular nearby** pool (once per day per phone, then free from cache), one photo lookup
  per card shown (kept in memory for the session, `askPhoto`; one that fails is tried again on a
  later repaint, at least 30 seconds on, three tries in all), a **Somewhere new** search per batch, and a dish-notes lookup the
  first time a place's result card is opened (cached for 30 days, deduped in flight).
  Drawing from the saved list and spinning the wheel still cost nothing — opening hours
  are stored and checked client-side.
- The nearby search deliberately does **not** request `reviews`/`editorialSummary`: they
  are Atmosphere-tier fields that would bill the whole 20-result call at the top rate to
  show dish notes on the one or two places anyone opens. Those are fetched per place
  instead. Don't add them back to that field mask.
- Icons are generated by `../make_icons.py` (pure stdlib, plum plate + cutlery).
- Source of truth lives in `~/side-projects/lucky-table/`; the
  `marktran4/lucky-table` repo is the GitHub Pages deploy target.
