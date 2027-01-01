# Developer guide

For using the app, see the [README](../README.md). This page covers how it is built, changed and released.

## How it works

```text
Phone browser ── google.script.run ──> Code.gs ──> Google Sheet ("Log" tab)
                                          ├─────> Gemini API (receipts, market prices)
                                          └─────> Maps geocoder (city for market prices)
```

There is no build step and no front-end framework. Google Apps Script serves the page and runs the backend.

| File | Purpose |
| :--- | :--- |
| `src/Code.gs` | Serves the page, reads and writes the sheet, calls Gemini |
| `src/Index.html` | Page markup; includes the two files below |
| `src/Scripts.html` | All browser code: state, calculations, screens |
| `src/Styles.html` | All CSS, including dark mode and animations |
| `src/appsscript.json` | Apps Script manifest: time zone, permissions, web app access |

### Backend functions

| Function | Notes |
| :--- | :--- |
| `getFuelData()` | All refills, each with its sheet row (`_row`), plus the vehicle list. Dates use the sheet's time zone |
| `saveEntryDirect(entry)` | Adds a refill |
| `updateEntry(row, original, entry)`, `deleteEntry(row, original)` | Refuse, with `stale: true`, if the row no longer matches `original` |
| `processReceiptWithAI(base64)` | Reads a JPEG into structured JSON |
| `getMarketData(lat, lon, lastPrice)` | City prices through Gemini with Google Search |
| `addVehicle(name)` | Saves a name in the `SAVED_VEHICLES` script property |

Writes take a script lock, so two people saving at once don't overwrite each other.

### How numbers are worked out

- **Mileage:** full tank to full tank. Partial fills count towards the next full tank. If a full fill has no odometer reading, the tanks are joined.
- **Cost per km:** everything paid after the first reading, divided by the distance since then.
- **What's new:** up to six recent tanks against all earlier ones. Needs at least three on each side, and a change of 8%.
- **Next refill:** the median gap in days between the last refills.
- **Best pump:** each price against the cheapest paid for the same fuel within 30 days.
- **Needs a look:** entries whose date doesn't rise with the odometer.

## Database

One row per refill in the `Log` tab. The header row is created on first use, and columns are found by name.

| Column | Type | Notes |
| :--- | :--- | :--- |
| `vehicle_name` | Text | |
| `km_reading` | Number | Odometer. May be empty |
| `fuel_qty` | Number | Litres |
| `refill_amount` | Number | Total in ₹ |
| `fuel_price` | Number | ₹ per litre |
| `refill_date` | Date | `YYYY-MM-DD` |
| `pump_location` | Text | Station name or coordinates |
| `full_tank` | Boolean | |
| `notes` | Text | Station and area from the receipt, and coordinates |
| `fuel_type` | Text | `petrol`, `diesel` or `cng` |

## Set up for development

You need [Node.js](https://nodejs.org/), a Google Sheet with an Apps Script project, and a Gemini key in the `GEMINI_API_KEY` script property (see the README).

```bash
npm install                            # also installs the pre-commit lint hook
npm install -g @google/clasp
clasp login
cp .clasp.json.example .clasp.json     # then paste in your script ID
```

Turn on the Apps Script API at [script.google.com/home/usersettings](https://script.google.com/home/usersettings). `.clasp.json` is ignored by Git; keep it that way.

| Command | What it does |
| :--- | :--- |
| `npm run lint` | Runs ESLint on `Code.gs`. Warnings about unused functions are expected, because the page calls them by name |
| `clasp push --force` | Uploads `src/`. Changes only the `/dev` test link |
| `clasp pull` | Downloads the online code. It **overwrites local files**, so commit first |
| `clasp deployments` | Lists deployments and their IDs |

The test link uses the same sheet as the live app, so test entries are real entries.

## Tests

`npm test` runs these at the same time. It needs Google Chrome, and uses made-up data.

| File | What it checks |
| :--- | :--- |
| `tests/lint-page.cjs` | The script inside `Scripts.html`, which `npm run lint` doesn't cover |
| `tests/backend.cjs` | `Code.gs` against a fake sheet |
| `tests/ui.cjs` | Every screen in Chrome at phone size. Screenshots go to `tests/output/` |

`node tests/readme-screenshots.cjs` retakes the README pictures. `bash tests/compare-online.sh [commit]` checks that the code online matches a commit, and changes nothing. AI scans and Google sign-in are replaced with stand-ins, so try those on a phone.

## Release

1. Raise the version in `package.json`, and in `VERSION` in `src/Scripts.html`.
2. Add an entry to `CHANGELOG.md`.
3. Run `npm test`, then `clasp push --force`, and check the `/dev` link on a phone.
4. Update the live deployment **in place**, which keeps its link:

   ```bash
   clasp deploy --deploymentId <live deployment ID> --description "vX.Y.Z - summary"
   ```

5. Update the public template, so new users get this version. Keep a second folder whose `.clasp.json` holds the **template's** script ID, copy `src/` into it, and run `clasp push --force` there. Don't deploy the template, and never put a key or refills in it.

> [!WARNING]
> `npm run deploy`, or `clasp deploy` without an ID, creates a **new link**. People using the old one won't get the update.

## Common changes

- **Car colours and shapes:** `KNOWN_CARS` in `src/Scripts.html`. Other cars use the `OTHER_CARS` colours in turn.
- **AI model:** `GEMINI_URL` in `src/Code.gs`. Check Google's [deprecation dates](https://ai.google.dev/gemini-api/docs/deprecations) first.
- **Another country:** change the two prompts in `Code.gs` that mention India and day-first dates, then ₹ and `en-IN` in `Scripts.html`.

## Keep in mind

- The layout is made for phones, up to 440 px wide.
- Put any text from users or the AI through `esc()`, and links through `safeUrl()`, before adding them to the page.
- Animations must respect `prefers-reduced-motion`.
- Inputs stay at 16 px or larger, so iPhones don't zoom in on focus.

## More documents

- [Changelog](../CHANGELOG.md)
- [Product requirements](PRD.md): earlier plans, partly out of date
- [Technical review](TECHNICAL_REVIEW.md): a review of v2.7.0, with fixes up to v2.9.0
