# EventHub step by step

Every folder in `steps/` holds `index.html` and the `src` folder exactly as they are after that step in the video.

**How to use a step:** copy its `index.html` and its `src` folder into your own project (for example `eventhub-starter`) and replace the ones you have. Keep your `package.json` and `node_modules`. If the dev server is running, the page updates by itself.

Steps 02, 05, 08, 12 and 15 contain the bug we hit on purpose in the video; the next step is the fix.

| Step | Video chapter | What changes | Error you see → fix |
|---|---|---|---|
| 01_hello | 30:11 | `App` returns `<h1>🎟️ EventHub</h1>`; `index.html` gets the Pico CSS link and `<main id="root">` | — |
| 02_two_elements_error | 33:25 | a `<p>` next to the `<h1>` | "Adjacent JSX elements must be wrapped in an enclosing tag" |
| 03_fragment_fix | 33:25 | both wrapped in a fragment `<> </>` | fixed |
| 04_first_card | 33:25 | `events.js` (6 events), `EventCard({ event })`, one card | — |
| 05_list_no_key_warning | 33:25 | `events.map(e => <EventCard event={e} />)` in a grid | console: Each child in a list should have a unique "key" prop |
| 06_list_key_fix | 33:25 | `key={e.id}` | fixed |
| 07_sold_out | 37:00 | `soldOut ? <mark>Sold out</mark> : <button>` | — |
| 08_state_too_many_rerenders | 37:00 | `useState` + `onClick={setIsInterested(!isInterested)}` | blank page, "Too many re-renders" |
| 09_state_fix | 37:00 | `onClick={() => setIsInterested(!isInterested)}` | fixed, the button switches ☆ / ★ |
| 10_search | 39:40 | search box with state, filtered list, "No events found." | — |
| 11_categories | 39:40 | category buttons: All, Music, Tech, Food, Sport | — |
| 12_lift_push_bug | 39:40 | state lifted up to `App`, count in the header, `interested.push(id)` | click → nothing changes (same array) |
| 13_lift_fix | 43:13 | `[...interested, id]` and `filter` | fixed, the count goes up |
| 14_save | 43:13 | `useState(() => JSON.parse(localStorage…) ?? [])` + `useEffect` that saves | reload keeps the stars |
| 15_countdown_no_cleanup_bug | 43:13 | `Countdown.jsx` with `setInterval`, no cleanup | in Strict Mode two timers run, the seconds drop 2 at a time |
| 16_countdown_cleanup_fix | 46:35 | `return () => clearInterval(id)` | fixed, 1 second at a time |
| 17_final_focus_ref | 46:35 | `useRef` puts the cursor in the search box on load = the finished app | — |
