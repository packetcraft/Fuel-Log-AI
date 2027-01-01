# ⛽ Fuel Log AI

**Take a photo of your fuel receipt. See your real mileage, what you spend, and which pump is cheapest.**

A free, open-source web app for your phone. It keeps everything in a Google Sheet that you own.

| Your car at a glance | Check the scan | Or type it in | Every refill |
| :---: | :---: | :---: | :---: |
| <img src="assets/screen-stats.png" width="200" alt="Stats screen with a mileage message, a 30-day race between two cars, and mileage and cost per km"> | <img src="assets/screen-receipt.png" width="200" alt="Receipt check screen with the station, date, litres, price and total read from a photo"> | <img src="assets/screen-add.png" width="200" alt="Add screen with an odometer, full or partial tank buttons, and a petrol pump display"> | <img src="assets/screen-logs.png" width="200" alt="Logs screen listing refills by month, each with a small mileage gauge"> |

*The cars, pumps and numbers in these pictures are made up.*

## What it does for you

- 📷 **No typing.** Photograph the receipt and it fills in the litres, price, total, date and pump. You check it, add the odometer, and save.
- 📉 **Spots trouble early.** It tells you when a car's mileage has dropped and stayed down.
- 💰 **Finds your cheapest pump.** It ranks the pumps you use, and shows what the dearer ones cost you.
- 📅 **Predicts your next refill.** You see roughly when it is due and what it will cost.
- 🚗 **Handles more than one car.** Each has its own mileage and cost per km, and a race shows which one drove furthest in the last 30 days.
- 🩹 **Catches mistakes.** It warns you about a wrong date, a total that doesn't add up, or a receipt you already saved. Edits and deletes can be undone.

## Is it for me?

It suits you if:

- you drive in **India**. The app uses ₹, km and litres, and reads dates as day-month-year.
- you have a **Google account** and are 18 or older, which Google requires for the AI key.
- you have a **computer** for the one-time setup. There is no coding.

**What does it cost?** Scanning receipts works with a free Google AI key. Only the **Market** page, which looks up today's fuel prices, needs a key with billing turned on. Everything else works without it. Google can change its limits, so check the [current prices](https://ai.google.dev/gemini-api/docs/pricing).

## Set it up

Do this once, on a computer.

### 1. Get a free AI key

Open [Google AI Studio](https://aistudio.google.com/), sign in, and choose **Get API key**. Copy the key and keep it private, like a password.

### 2. Make your own copy

**[➡️ Make a copy of Fuel Log AI](https://docs.google.com/spreadsheets/d/1Ch8I0aEtIpkNu95lXw-8s14wpYyob6Glt3foBM2EFwY/copy)**

Sign in if asked, then press **Make a copy**. You now have your own private Google Sheet with the app inside. Google mentions an attached Apps Script file: that is the app.

### 3. Add your AI key

1. In your new sheet, open **Extensions > Apps Script**, then **Project Settings** (the gear).
2. Under **Script Properties**, choose **Add script property**.
3. Set the property to `GEMINI_API_KEY` and the value to your key, then save.

### 4. Turn it on

1. At the top right of the same page, press **Deploy > New deployment**. Press the gear and choose **Web app**.
2. Set **Execute as** to **Me**.
3. Set **Who has access** to **Only myself**, or to **Anyone with Google account** if you want to share it with family.
4. Press **Deploy**, then **Authorize access**, and choose your account.

> [!NOTE]
> Google may warn that it **hasn't verified this app**. That is expected, because this is your own private copy and Google has not reviewed it. To continue, choose **Advanced**, then **Go to (your project name)**. The app asks for access to your sheets so it can save refills, and to the internet so it can reach the AI.

### 5. Put it on your phone

Copy the **Web app URL** and open it on your phone. Then add it to your home screen:

- **Android (Chrome):** menu **⋮ > Add to Home screen**
- **iPhone (Safari):** **Share > Add to Home Screen**

Allow the location when asked if you want it saved in your notes. The app works without it.

## Everyday use

1. Fill up, then tap **Scan receipt**.
2. Check the numbers, pick the car, and enter the odometer.
3. Choose **Full** if you filled the tank to the top, or **Partial** if you didn't. Then save.

**Mileage appears after your second full tank.** The app measures from one full tank to the next, and counts any partial fills in between.

## Sharing and privacy

> [!IMPORTANT]
> **Anyone who can open your app link can see, change and delete your refills.** Send it only to people you trust, and don't post it publicly.

- **Your refills** stay in your Google Sheet. The makers of this project cannot see them.
- **Your receipt photo** is sent to Google's AI to be read. The app doesn't keep a copy.
- **With a free AI key,** Google may use what you send to improve its products, and people may review it. Cover card numbers or phone numbers before you take the photo. With a paid key, Google says it doesn't use your content this way. See [Google's terms](https://ai.google.dev/gemini-api/terms).
- **Your location,** if you allow it, is saved in the refill's note. The Market page also uses it to find your city.

Family members need only the link, not access to the sheet.

## Common questions

<details>
<summary><b>The scan got something wrong</b></summary>

Correct it on the check screen before you save. If you have already saved it, tap the refill in **Logs** to edit it. A flat, well-lit photo of the whole receipt works best.
</details>

<details>
<summary><b>I forgot to note the odometer</b></summary>

The app suggests an estimate, which looks faded. Replace it with the real reading if you can, because mileage depends on it. If you have an old entry with no reading, you can leave it. The app works out the mileage across both tanks.
</details>

<details>
<summary><b>It says GEMINI_API_KEY is not configured</b></summary>

The key is missing or its name is misspelt. Go back to step 3. The name must be exactly `GEMINI_API_KEY`.
</details>

<details>
<summary><b>The Market page shows no prices</b></summary>

Allow the location for the page, and check that your AI key has billing turned on. Free keys don't include the price search.
</details>

<details>
<summary><b>The location is not added</b></summary>

Check that location is on for your phone and allowed for your browser. Indoors, it can take a few seconds or fail.
</details>

<details>
<summary><b>Can I use it for diesel or CNG?</b></summary>

Yes, choose the fuel on the Add screen. CNG is sold by the kilogram, so enter kilograms where it says litres. The mileage is then km per kg.
</details>

<details>
<summary><b>How do I get a newer version?</b></summary>

Your copy does not update by itself. In your sheet, open **Extensions > Apps Script**, and replace what is in these four files. To copy each new one, open its link and press the **Copy raw file** button at the top right of the code.

| Copy from | Paste into |
| :--- | :--- |
| [Code.gs](src/Code.gs) | `Code.gs` |
| [Index.html](src/Index.html) | `Index.html` |
| [Scripts.html](src/Scripts.html) | `Scripts.html` |
| [Styles.html](src/Styles.html) | `Styles.html` |

Press **Save**. Then choose **Deploy > Manage deployments**, press the pencil, set **Version** to **New version**, and press **Deploy**. Your link and your refills stay the same. The [changelog](CHANGELOG.md) lists what is new, and the version you have is shown at the bottom of Stats.
</details>

<details>
<summary><b>How do I stop using it?</b></summary>

Your refills are already in your Google Sheet, so there is nothing to export. To turn the app off, choose **Deploy > Manage deployments** and archive it.
</details>

<details>
<summary><b>Can I set it up without the ready-made copy?</b></summary>

Yes. Create a new Google Sheet, set its time zone to India in **File > Settings**, and open **Extensions > Apps Script**. Paste in [Code.gs](src/Code.gs), then press **+ > HTML** to add files named `Index`, `Scripts` and `Styles`, and paste in [Index.html](src/Index.html), [Scripts.html](src/Scripts.html) and [Styles.html](src/Styles.html). Then carry on from step 3.
</details>

## Need help?

[Open an issue](https://github.com/packetcraft/Fuel-Log-AI/issues) and say what you did and what you saw. Issues are public, so leave out your app link, your AI key and your location.

**Developer?** Start with the [developer guide](docs/DEVELOPERS.md).

---

Made by [Packetcraft](https://github.com/packetcraft). Free to use under the [MIT License](LICENSE).
