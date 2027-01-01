# Changelog

All notable changes to Fuel Log AI are documented here.  
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).  
Versioning follows [Semantic Versioning](https://semver.org/).

---

## [Unreleased]

### Added
- `npm test`: page lint, backend and screen checks, kept in `tests/`.
- `AGENTS.md`: a handover guide for AI agents.

### Documentation
- README rewritten for people who use the app, with new screenshots, setup steps, privacy notes and common questions.
- Setup now starts from a ready-made Google Sheet to copy, instead of pasting four files.
- New `docs/DEVELOPERS.md` for developers. The PRD and technical review moved to `docs/`.

---

## [3.3.0] – 2027-01-01 · GAS @174

### Added
- **What's new:** one sentence in Stats about the biggest lasting change in mileage, comparing up to six recent tanks with the ones before.
- **Next refill forecast:** a fuel dial for each vehicle with the expected date and cost, from the usual gap between its last refills.
- **Best pump for your money:** stations ranked by how much more they cost than the cheapest price paid within 30 days, and what dearer fills cost over 12 months.
- Tap a point on the mileage chart to see that refill and edit it.

---

## [3.2.0] – 2027-01-01 · GAS @173

### Added
- The Save button fills like a tank: odometer, litres and price each add a third. An estimated odometer does not count until it is typed.
- The odometer is a row of number wheels that roll as you type or switch vehicle, on the Add, receipt check and edit screens. An estimate looks faded.
- Litres, price and total look like a petrol pump display, and the total runs up when litres change.
- The chosen vehicle drives in on a strip of road; the others are parked.
- A fuel gauge beside each mileage in Logs. Half full is that vehicle's average; 25% better fills it.
- A race in Stats comparing km driven by each vehicle in the last 30 days, estimated from odometer readings.

### Changed
- **Stats is the first screen**, with the Scan receipt button on top, then the race and mileage, then spending. Tab order: Stats, Add, Logs, Market.
- Gauges and the race move only when a screen is opened, and not at all when the phone asks for reduced motion.

---

## [3.1.0] – 2027-01-01 · GAS @172

### Added
- The vehicle drives in on the "Refill saved" screen and the mileage counts up.
- A beam sweeps over the receipt photo while it is read.
- **Needs a look:** a card in Stats lists entries whose date does not fit the odometer, with a suggested date to accept, and entries without an odometer reading. Nothing changes until it is tapped, and date fixes can be undone.
- Hollow points on the mileage chart where a missing reading joins two tanks.
- New refills ask for confirmation when the date is over 60 days old, and the receipt check suggests a corrected date when one was probably misread.
- Version number at the bottom of Stats.
- A cheer with confetti for a vehicle's best tank (after at least three earlier ones) and for each 10,000 km passed.

### Changed
- Receipt check starts on Full Tank, like the Add screen.
- Location is added to the note after every scan. For a receipt not from today it is marked "Scanned at GPS", since the phone may no longer be at the station. Falls back to an approximate position, and says so when none is available.
- Notes are multi-line, so long ones can be read in full.
- Animations are off when the phone asks for reduced motion.
- Receipt prompt tells the AI that Indian dates are day first, and what today's date is.

### Fixed
- Cost per km left out fills that had no odometer reading.

---

## [3.0.0] – 2027-01-01 · GAS @171

### Added
- **Check your receipt:** scanned values are reviewed before saving. Warns when litres × price does not match the printed total, when numbers could not be read, and when the receipt looks already saved. Asks for the odometer and fill type.
- **Edit and delete:** `updateEntry()` and `deleteEntry()` in `Code.gs`, with Undo in the app. Each first confirms that the sheet row is still the entry the user saw, and writes only the cells that changed.
- **Odometer checks:** estimates are marked and need a second tap to save; readings that do not fit the vehicle's history ask for confirmation.
- Market: comparison with the last price paid, and a Refresh button.

### Changed
- All screens redesigned: large Scan receipt button on Add and a small one on other screens, Save always visible, dates as "01 Jan 2027", fuel type remembered per vehicle, vehicle colours and icons.
- Stats: 30-day spend, six-month bars, cost per km, and mileage against the vehicle's own average. Replaces the S–C grade and the "STABLE" trend, which never changed.
- Cost per km no longer counts the first fill, which paid for distance that was never tracked.
- Sheet writes use a lock, and text starting with `=` or `+` is stored as text rather than run as a formula.

- Fuel type is a small drop-down beside Litres and price; Total shares a row with Date.
- Full / Partial buttons look like fuel tanks and fill when tapped.
- Dark mode follows the phone. It can be fixed to Light or Dark at the bottom of Stats.

### Removed
- Tailwind CDN and Chart.js, and the dark mode button in the top bar.

---

## [2.11.0] – 2027-01-01 · GAS @170

### Added
- **Editable total:** typing a rupee amount fills in the litres from the price. Changing the price keeps whichever value was typed and recalculates the other.
- Receipt scan fills in the Station field.

### Fixed
- Notes box grows to show all of its text.
- Quantity no longer keeps its "empty" border after a scan.
- GPS is added to a scanned entry only when the receipt is from today.

### Changed
- **Fill Type:** the `✓ Full / Partial` toggle beside the Odometer label is now two buttons, Full Tank and Partial, in their own field.

---

## [2.10.0] – 2027-01-01 · GAS @169

### Fixed
- **Failed saves looked successful:** `submitEntry()` now checks the backend result, shows the error, and keeps the form contents.
- **Odometer carried over between vehicles:** `predictOdometer()` replaces auto-filled readings when the vehicle changes, and keeps typed ones.
- **Log dates one day early:** `getFuelData()` formats dates in the spreadsheet's time zone instead of UTC. The form's default date is now the local date.
- **Scanned date not shown:** the form's date label updates after a receipt scan; dates not in `YYYY-MM-DD` format are ignored.
- **Mobile layout:** calendar icon no longer covers the date; two vehicle buttons fit without clipping; Station field no longer loses space to the suggestion arrow; Vehicle and Fuel Type rows line up.

### Changed
- AI model moved from `gemini-3.1-flash-lite` (earliest shutdown 2027-05-07) to `gemini-3.5-flash-lite`.
- Dev dependencies updated; `npm audit` reports 0 vulnerabilities.
- README and PRD: removed the deleted AppSheet hook, corrected the image size to 1200px, and added the missing install files.

---

## [2.9.0] – 2026-06-07 · GAS @165

### Fixed
- **Font sizes:** `0.55rem` and `0.58rem` secondary labels bumped to `0.65rem` minimum (WCAG 2.1 SC 1.4.4) across `Index.html` and `Scripts.html` template strings.
- **Screenshots moved to `assets/`:** `ScreenShots.png` and `ScreenShots2.jpg` relocated from repo root; README image URL updated.

### Added
- **ARIA accessibility pass:** Full semantic markup for screen readers and keyboard navigation —
  - `<nav role="tablist">`, nav buttons get `role="tab"` + `aria-selected` + `aria-controls`
  - Tab panels get `role="tabpanel"` + `aria-labelledby`
  - Vehicle radio group gets `role="radiogroup"` + `aria-label`; individual items get `role="radio"` + `aria-checked` + `tabindex="0"` + `onkeydown` (Enter / Space activation)
  - Log filter pills get `aria-pressed`
  - `setTab()`, `selectVehicle()`, and `setLogFilter()` keep all ARIA state in sync
- **Pre-commit lint hook:** husky v9 installed; `.husky/pre-commit` runs `npm run lint` on every commit. `"prepare": "husky"` added to `package.json` so hooks install automatically on `npm install`.
- **`.clasp.json.example` verified** — file confirmed present with correct template.

### Closed as architectural constraints (not defects)
- `getMarketData` two-API-call pattern — Gemini cannot combine `google_search` grounding with `response_mime_type: application/json` in a single request.
- `showMissionReport` efficiency duplication — the HUD runs on the just-submitted entry before it exists in `state.logs`; refactor requires optimistic state management.
- Tailwind CDN `!important` — `@layer components` requires a local Tailwind CLI build; not available with CDN.

---

## [2.8.0] – 2026-06-07 · GAS @164

### Fixed
- **Function naming:** Renamed all cryptic short-form functions to readable names — `ref()` → `syncData()`, `rend()` → `renderLogs()`, `sub()` → `submitEntry()`, `calc()` → `calculateTotal()`, `stats()` → `renderStats()`. Updated all call sites in `Index.html` and `Scripts.html`.
- **`confirmVehicle()` missing radio rebuild:** Adding a new vehicle now correctly re-renders the radio button selector via the extracted `renderVehicleSelector()` helper, so the new vehicle appears immediately without waiting for the next sync.
- **Efficiency key collision:** `state.efficiencies` no longer silently overwrites an earlier full-tank entry when two occur on the same date for the same vehicle — the first result is kept.
- **Post-save sync delay reduced:** `setTimeout(syncData, 3000)` reduced to 1 000 ms; the GAS success handler already confirms the write is committed before firing.
- **`lastPrice` fragile column index:** `getFuelData()` now resolves `fuel_price` by header name instead of hardcoded column index 4.
- **API key missing silent failure:** `processReceiptWithAI()` and `getMarketData()` now return `{ success: false, error: "GEMINI_API_KEY not configured…" }` immediately if the key is absent, instead of sending a request with `?key=null`.
- **Error response shape inconsistency:** All backend functions now return `{ success: false, error: "…" }` consistently (`message` key removed).
- **Dead `processAppSheetReceipt` stub removed** from `Code.gs`.
- **`transition: all` on body** replaced with `transition: background-color 0.3s ease, color 0.3s ease` in `Styles.html`.
- **Dead CSS classes removed:** `.log-date`, `.log-vehicle`, `.log-cost`, `.log-details`, `table`, `th`, `td` definitions were never applied to rendered HTML — removed from `Styles.html`.
- **Strict equality:** `!=` → `!==` in `predictOdometer()`.
- **Stale BUG-06 comment removed** from `confirmVehicle()`.
- **`sessionStorage` errors now logged** instead of silently swallowed in `loadMarket()`.
- **AI scan error message improved:** failure toasts now show the actual `res.error` string from the backend.

### Changed
- **`GEMINI_URL` extracted as module-level constant** in `Code.gs` — model name appears once; future migrations require a single edit.
- **`getDataProtocol()` renamed to `getFuelData()`** for clarity.
- **`state.buttonColors` replaced with `state.vehicleColorCount: 4`** — the array values were never read; only the length was used to mod the CSS class index. Removes the misleading parallel color definition.
- **Backend input validation added in `saveEntryDirect()`:** numeric fields are coerced to `parseFloat`, `full_tank` is coerced to boolean before writing to the sheet.
- **`renderVehicleSelector()` extracted as shared helper** called by both `syncData()` and `confirmVehicle()`.
- **`package.json` version bumped to `2.8.0`**, lint script fixed (`src/**` → `src/`), `deploy` and `push:force` scripts added.

---

## [2.7.0] – 2026-06-07

### Changed
- Migrated AI model from deprecated `gemini-2.0-flash` to `gemini-3.1-flash-lite` in both `processReceiptWithAI()` and `getMarketData()` (`src/Code.gs`).

### Fixed
- Receipt image upload now works again — Google shut down the `gemini-2.0-flash` alias on 2026-05-25, causing a "model no longer available" error on every scan.

---

## [2.6.0] – 2026-04-28

### Added
- **Fuel Type Chips:** Petrol / Diesel / CNG rendered as tap-friendly segmented buttons; AI scanner calls `selectFuelType()` to update chip state with yellow highlight.
- **Odometer Toggle:** Full Tank moved to an inline `✓ Full / Partial` pill beside the Odometer label; odometer input promoted to full width.
- **Scan Menu:** Two header scanner buttons merged into a single 📷 dropdown with Camera / Gallery options; closes on outside tap.
- **Notes Collapse:** Notes textarea defaults to 1 row, expands to 4 on focus, collapses if empty on blur.

### Changed
- **Semantic Element IDs:** All single-letter form IDs renamed (`k`→`km-reading`, `q`→`fuel-qty`, `p`→`fuel-price`, `n`→`notes`, `l`→`pump-location`, `d`→`refill-date`, `t`→`refill-total`).
- **Dynamic Vehicle Colors:** Hardcoded brand color classes replaced with 4 index-based `btn-color-N` classes driven by `state.buttonColors`.
- **Precise Lifetime Average:** Stats card efficiency computed as mean of `state.efficiencies` interval values instead of inflated `(max_km − min_km) / total_fuel`.

### Fixed
- **GPS Layout:** Station Location input and 📍 GPS button are now proper flex siblings — no more text clipping.
- **Quantity Emphasis:** Dashed yellow border on empty Qty field; clears on input and resets after save.

### Performance
- **Market Cache:** `sessionStorage` cache (4-hour TTL) added to `loadMarket()`; `renderMarket()` helper extracted to eliminate redundant `getMarketData` API calls.

---

## [2.5.0] – 2026-03-15

### Added
- Moved core files (`Code.gs`, `Index.html`, `appsscript.json`) to `src/` directory for `clasp` compatibility.

### Changed
- Standardised border widths to 2px and shadow depths to 3px across Neo-Brutalist components.
- Refined Cyber Yellow palette (`#FFDE03`) across all interactive elements.
- Refined Smart Vehicle Selector logic for radio ↔ dropdown switching based on vehicle count.

### Fixed
- Mission Report HUD redesigned as a non-blocking bottom-sheet with `slideUp` animation.
- Loading overlay opacity and blur reduced for less intrusive UX.

---

## [2.4.0] – 2026-02-10

### Added
- **GPS-Appended Notes:** After AI scan, GPS coordinates are fetched and appended to the Notes field (`| GPS: lat, lon`).
- **Image Compression:** Client-side resize to max 800px + JPEG quality 0.7 before Gemini API call.
- **CNG Support:** Added CNG as a third fuel type alongside Petrol and Diesel.
- **AppSheet Hook:** `processAppSheetReceipt(rowId)` stub in `Code.gs` for external automation.
- **Neo-Brutalist 2.0:** Standardised class-based design system (`neo-card`, `neo-btn`, `neo-input`).

### Fixed
- Mission Report HUD z-index elevated to prevent overlay stacking issues.

---

## [2.3.0] – 2026-01-20

### Added
- **Granular AI Extraction:** Prompt updated to extract separate `vendor`, `city`, and `area` fields; backend combines into a descriptive `notes` string.
- **AI Success Highlight:** AI-populated fields receive a yellow ring (`ring-yellow-400`) for 3 seconds post-scan.

---

## [2.2.0] – 2025-12-05

### Added
- Custom "Fuel Log AI" menu in Google Sheets with **Initialize Database** option.
- `initializeDatabase()` called defensively before every read/write operation.

---

## [2.1.0] – 2025-11-12

### Added
- Card-based Log View replacing mobile-unfriendly table layout.
- Live Efficiency Gauge dots on log cards (Green ≥15 KM/L / Yellow ≥10 / Red <10).
- Smart Vehicle Selector: Radio Buttons for ≤4 vehicles, Dropdown for ≥5.
- Tab switch fade-in animation and SVG bottom-nav icons.
- Silent GPS prefetch on app load.

---

## [2.0.0] – 2025-10-08

### Added
- Dark Mode with `localStorage` persistence and CSS variable theming system.
- Toast notification system replacing native `alert()`.
- Price Memory: auto-fills last recorded fuel price on new entry.
- `inputmode="decimal"` on all numeric fields for correct mobile keypad.

---

## [1.2.0] – 2025-09-01

### Added
- Full Neo-Brutalist UI redesign: high-contrast borders, hard drop-shadows, uppercase Inter typography.
- Compact vehicle header, Math Row layout, floating Total Cost card.
- Mechanical input focus states.

---

## [1.1.0] – 2025-08-15

### Added
- `100svh` height for correct mobile browser chrome handling.
- 16px minimum font size on all inputs to prevent iOS auto-zoom.
- Mission Report HUD with Efficiency Grade (S–C scale).
- Dual-Trigger scanner: 📸 Camera vs. 📁 File.

---

## [1.0.0] – 2025-07-20

### Added
- Initial release: Google Apps Script web app with Gemini-powered receipt scanning.
- Global error management for all `google.script.run` calls.
- Fail-safe loading overlay dismissal on backend errors.
- Gemini API key moved to `PropertiesService.getScriptProperties()`.
