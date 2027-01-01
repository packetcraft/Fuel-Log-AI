# ⚡ Fuel Log AI // Protocol v3.3

> **Status:** UPLINK_ACTIVE  
> **Theme:** Neo-Brutalist // Cyber-Yellow  
> **Engine:** Google Apps Script + Gemini 3.5 Flash-Lite

## 🌌 Overview

Fuel Log AI — Mobile Receipt Scanning & Analytics

**Version:** 3.3.0 (Smarter Stats)  
**Engine:** Gemini 3.5 Flash-Lite

An AI-powered vehicle expense tracker built on **Google Apps Script** + **Gemini**.
This application uses AI to scan fuel receipts and provide location-aware market insights.

### 🌟 New in v3.3.0
- **Smarter Stats:** What's new in one sentence, a next-refill forecast for each car, the best pump for your money, and chart points you can tap.

### v3.2.0
- **Fun everywhere:** An odometer with rolling number wheels, a petrol pump display, cars on a road, a Save button that fills up, fuel gauges in Logs, and a 30-day race between your cars.
- **Stats is the first screen**, with Scan receipt on top.

### v3.1.0
- **Playful touches:** Your car drives in when a refill is saved, a beam sweeps over the receipt while it is read, and best tanks and every 10,000 km get a cheer.
- **Receipt check:** Same Full / Partial tanks as the Add screen, a full-size note, and your location added to it.

### v3.0.0
- **Check your receipt:** After a scan, review what was read, see warnings for mismatched totals or receipts already saved, then add the odometer and fill type.
- **Edit and delete:** Tap any entry in Logs. Both can be undone.
- **Odometer checks:** Estimates are marked, and readings that don't fit the vehicle ask for confirmation.
- **Clearer Stats:** 30-day spend, cost per km, and mileage against each vehicle's own average.
- **New layout:** Scan from any screen, Save always visible, and each vehicle in its own colour.
- **Lighter:** No longer loads Tailwind or Chart.js.

### v2.11.0
- **Fill Type buttons:** Full Tank and Partial are two clear buttons beside the odometer.
- **Editable total:** Type the rupee amount and the app fills in the litres, or type litres as before.

### v2.10.0
- **Safer saves:** A failed save now shows an error and keeps the form, instead of showing "Log Confirmed".
- **Correct odometer per vehicle:** Switching vehicles replaces an auto-filled reading; a reading you typed is kept.
- **Correct dates:** Logs use the sheet's time zone, and scanned receipt dates appear on the form.
- **Mobile layout:** No calendar icon over the date, both vehicle buttons fit, and the Station field has more room.
- **AI model:** Gemini 3.5 Flash-Lite.

### v2.9.0
- **Accessibility (ARIA):** Full semantic markup — tabs, vehicle radio group, and log filter pills now have correct `role`, `aria-selected`/`aria-checked`/`aria-pressed` attributes, and keyboard activation (Enter / Space) on radio items.
- **Font sizes:** Secondary labels raised to 0.65rem minimum (WCAG 2.1 SC 1.4.4).
- **Pre-commit hook:** husky v9 runs `npm run lint` automatically before every commit.
- **Screenshots** moved from repo root to `assets/`.

### v2.8.0
- **Security hardening**: XSS patched across all `innerHTML` injection points — `esc()` helper sanitizes all user/AI data; `safeUrl()` blocks `javascript:` hrefs; vehicle names removed from inline `onclick` strings.
- **Readable codebase**: Core functions renamed from single-letter abbreviations (`ref`, `rend`, `sub`, `calc`, `stats`) to descriptive names (`syncData`, `renderLogs`, `submitEntry`, `calculateTotal`, `renderStats`).
- **`confirmVehicle()` fix**: Adding a new vehicle now immediately re-renders the radio button selector.
- **API key guard**: Missing `GEMINI_API_KEY` now returns a clear error instead of silently sending `?key=null`.
- **Backend hardening**: Numeric fields coerced server-side in `saveEntryDirect()`; `lastPrice` resolved by header name, not column index.
- **CSS cleanup**: Dead utility classes removed; `transition: all` on `body` replaced with specific properties.

### v2.7.0
- **AI Model Upgrade**: Migrated from deprecated `gemini-2.0-flash` to `gemini-3.1-flash-lite` for receipt scanning and market price grounding — faster inference, larger context window (1M tokens), and multimodal improvements.

### v2.6.0
- **Fuel Type Chips**: Petrol / Diesel / CNG now displayed as tap-friendly segmented buttons instead of a dropdown.
- **Odometer Toggle**: Full Tank is now an inline `✓ Full / Partial` pill beside the Odometer label, freeing a full grid column.
- **Smarter Add Form**: Quantity field highlights with a dashed yellow border when empty; Notes collapses to 1 row by default.
- **Scan Menu**: Two scanner buttons merged into a single 📷 button with a Camera / Gallery sub-menu.
- **GPS Fix**: Station Location input no longer clips text behind the 📍 pin button.
- **Dynamic Vehicle Colors**: Vehicle radio buttons use index-based colors instead of hardcoded brand names.
- **Market Cache**: Live market data is cached in `sessionStorage` with a 4-hour TTL — no redundant API calls per session.
- **Precise Efficiency**: Stats lifetime average now derived from correctly-calculated interval efficiencies, not inflated `max−min` odometer math.
- **Semantic IDs**: All single-letter form element IDs renamed to readable names (`km-reading`, `fuel-qty`, `fuel-price`, etc.).

![UI Screenshot](https://raw.githubusercontent.com/packetcraft/Fuel-Log-AI/refs/heads/main/assets/ScreenShots2.jpg)

---

## 🚀 Core Features

| Feature | Description |
| :--- | :--- |
| 📷 **Scan Receipt** | Main button on Add, and in the top bar of other screens; take a photo or choose from the gallery, then check the result before saving |
| 🤖 **AI Receipt Decoding** | Gemini 3.5 Flash-Lite extracts Qty, Price, Vendor, City & Area from receipt images |
| 📍 **GPS in Notes** | Coordinates are added to the note after a scan; for an older receipt they are marked "Scanned at" |
| 🗜️ **Image Compression** | Client-side resize to max 1200px + 0.7 JPEG quality before API call |
| ✅ **Saved Summary** | Shows the km per litre for the tank and how it compares with the vehicle's average |
| ✏️ **Edit & Delete** | Tap a log entry to change or remove it, with Undo |
| 🚗 **Vehicle Selector** | Buttons (up to 4 vehicles) or drop-down (5+). Colours are set in `KNOWN_CARS` in `Scripts.html` |
| 💰 **Live Market Scan** | GPS-based city lookup → Gemini fetches today's Petrol/Diesel prices with sources; cached 4 hrs in `sessionStorage` |
| 📊 **Stats & Chart** | 30-day spend, six-month bars, per-vehicle mileage and cost per km, and a mileage line chart |
| 🃏 **Logs** | Refills grouped by month with monthly totals, 50 at a time |
| 🌙 **Dark Mode** | Follows the phone; can be fixed to Light or Dark at the bottom of Stats |
| 📝 **Station Autocomplete** | `<datalist>` suggests previously used pump locations |
| ⚡ **Price Memory** | Auto-fills last recorded fuel price on new entry |
| ⛽ **Fuel Types** | Petrol / Diesel / CNG |

---

## 🛠️ Deployment (How to Use)
Since this project runs on Google's serverless infrastructure, you don't need to install Node.js or run a local server.

### 1. Initialize Database
- Create a new empty [Google Sheet](https://sheet.new). This will act as your database.
- The sheet header row and formatting are created automatically on first use.
- Alternatively, use the **Fuel Log AI > Initialize Database** spreadsheet menu after installing the script.

### 2. Install Engine
- In your Sheet, go to **Extensions > Apps Script**.
- **Code.gs:** Paste the contents of `src/Code.gs` into the editor (replacing the default `myFunction` stub).
- **Index.html:** Click the `+` button > **HTML**, name the file `Index`, and paste the contents of `src/Index.html`.
- **Scripts.html and Styles.html:** Repeat for `Scripts` and `Styles`. The app will not load without them.

### 🛠️ Local Development (Advanced)
For power users, it is recommended to use **[clasp](https://github.com/google/clasp)** (Command Line Apps Script Projects). This allows you to develop locally using VS Code, use Git for version control, and push code without copy-pasting.

> [!TIP]
> This project is configured to use the `src/` directory as the source root. All `.gs` and `.html` files **must** reside in `src/` to be correctly synced.

**1st Time Setup:**
```bash
# 1. Install clasp globally
npm install -g @google/clasp

# 2. Enable Apps Script API
# Visit: https://script.google.com/home/usersettings and toggle to "ON"

# 3. Login to your Google account
clasp login

# 4. Link the project
# Copy the template and paste your Google Apps Script Project ID
cp .clasp.json.example .clasp.json

# (Or alternatively, use clasp clone which overwrites the config)
# clasp clone "your_script_id_here" --rootDir src
```

**Regular Maintenance:**
```bash
# Pull remote changes from Google Drive to local /src
clasp pull

# Push local changes from /src to the cloud
clasp push

# Force push (bypasses clasp's change-detection — use if push skips unexpectedly)
clasp push --force

# Open the Apps Script IDE in your browser
clasp open-script

# Open the deployed web app in your browser
clasp open-web-app
```

**Deploying a New Version:**
```bash
# Create a new deployment (generates a new version number)
clasp deploy --description "v2.x.x — short description of changes"

# List all existing deployments and their IDs
clasp deployments

# List all saved script versions
clasp versions

# Remove a specific deployment by its ID
clasp undeploy <deploymentId>
```

> [!TIP]
> Always run `clasp push` (or `clasp push --force`) before `clasp deploy` to ensure the latest local code is live in the new version.

### 3. Inject Intelligence (API Key)
- Get your free API Key from [Google AI Studio](https://aistudio.google.com/).
- In Apps Script, go to **Project Settings** (⚙️) > **Script Properties**.
- Add a new property:
  - **Property:** `GEMINI_API_KEY`
  - **Value:** `your_actual_api_key_here`

### 4. Deploy
- Click **Deploy** > **New Deployment**.
- **Select type:** Web App.
- **Execute as:** Me.
- **Who has access:** Anyone (for family sharing) or Only Myself.
- Click **Deploy** and grant the requested permissions.

### 5. Launch
- Copy the **Web App URL**.
- Open it on your phone's browser.
- Tap **Share > Add to Home Screen** for a full-screen, app-like experience.

---

## 📱 Mobile Optimization
- **`100svh`** height handles mobile browser chrome transitions smoothly.
- **16px min font size** on all inputs prevents iOS auto-zoom on focus.
- **`inputmode="decimal"`** triggers the correct numeric keypad on mobile.
- **`viewport-fit=cover`** fills the screen edge-to-edge on notched devices.

---

## 💾 Database Schema
All data is stored in the `Log` sheet tab. Headers are auto-created on first run:

| Column | Type | Notes |
| :--- | :--- | :--- |
| `vehicle_name` | String | Selected vehicle |
| `km_reading` | Float | Odometer at refill |
| `fuel_qty` | Float | Liters added |
| `refill_amount` | Float | Total cost (₹) |
| `fuel_price` | Float | Price per liter |
| `refill_date` | Date | `YYYY-MM-DD` |
| `pump_location` | String | Station name or GPS coords |
| `full_tank` | Boolean | Whether tank was filled to full |
| `notes` | String | AI vendor+location + optional GPS coords |
| `fuel_type` | String | Type of fuel (petrol, diesel, cng) |

---

## 👥 Multi-User (Bro Sharing)
1. **Share the Sheet:** Click **Share** on the Google Sheet and add collegues/family members as **Editors**.
2. **Web App Access:** Set **"Who has access"** to **"Anyone"** during deployment.
3. **The Link:** Send them the Web App URL. Each user selects their vehicle from the Smart Vehicle Selector.

---

**Developed by:** [Packetcraft](https://github.com/packetcraft)  
**License:** MIT  
*"Drive optimized. Log AI."*
