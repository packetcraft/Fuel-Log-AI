# Start here (for any AI agent working on this project)

Fuel Log AI is a phone web app on Google Apps Script, with a Google Sheet as its database. The owner and their family use it for real refills.

Read next:

1. [docs/DEVELOPERS.md](docs/DEVELOPERS.md): how it works, commands, and how to release. It is the source of truth for the code.
2. [CHANGELOG.md](CHANGELOG.md): what changed in each version, and which Apps Script version is live (`GAS @N`).
3. `private/HANDOVER.md`, if it exists: links, IDs and open items for the owner's own setup. Git ignores it, so it is only on the owner's PC.

## Working with the owner

- The owner isn't a developer. Explain in plain language, lead with the result, and show screenshots for design work.
- Suggest first, then build when they agree.
- The usual order is: build on a branch, test, upload to the **test link**, let the owner try it on their phone, then release when they say so. Releasing, and pushing to GitHub, each need their approval.
- They like a playful look, with yellow fuel and black tanks. Animations should be short, happen only when something is tapped or opened, and never get in the way of reading or typing.
- The main action is **Scan receipt**. Keep it one tap away.

## Rules

- **This repository is public.** Never commit deployment IDs, script IDs, app links, keys, email addresses, real refills, station names from the owner's sheet, or coordinates. Use made-up data in tests and screenshots. The link of the public template sheet in the README is the one exception.
- **The test link writes to the real sheet.** Test with `npm test`, which uses a fake sheet. Don't save test entries online.
- **Never change or delete the owner's refills.** Point out a problem and let them fix it in the app.
- **Release in place** with `clasp deploy --deploymentId`. `npm run deploy` makes a new link and strands the family on the old one.
- Before `clasp push`, run `bash tests/compare-online.sh <last uploaded commit>` to make sure nobody edited the code online. Run it again afterwards without a commit.
- After a release, update the public template too (step 5 under Release in the developer guide).

## Checks

`npm test` runs everything at the same time in about 20 seconds: page lint, backend, and every screen in Chrome. It needs Google Chrome. Screenshots land in `tests/output/`; look at them after any visual change, in light and dark.

The tests can't cover a real Gemini scan, Google sign-in, or the phone's own keyboard. Ask the owner to try those.

## Easy to get wrong

- `clasp pull` overwrites `src/` and saves `Code.gs` as `Code.js`. Pull into another folder.
- The Add screen must fit a 411 × 759 px viewport without scrolling. The `add form` test prints `fit`, and the first two numbers should be equal.
- A receipt date like `21-08-26` is day first. The AI once read it as 2021, which is why `repairDate()` and the day-first prompt exist.
- The odometer is a hidden text field with number wheels drawn over it. After setting its value from code, call `paintOdometer()`.
- Animated numbers, such as the pump total, are drawn over the field. The field itself always holds the final value, so saving mid-animation is safe.
- `mileage()` joins tanks when a full fill has no odometer reading. That is intended.
- The Market page needs a Gemini key with billing turned on, because free keys have no Google Search grounding.
- The VERSION in `src/Scripts.html` and the one in `package.json` must match.

## Ideas not started

- **Year in review:** a card to share with the family, with km driven, spending, best tank and favourite pump. It would replace "All time" in Stats.
- Badges, and a monthly budget shown as a tank.
- **GitHub tidy-up:** three open pull requests and ten branches from early 2026, and two unused screenshots (`assets/ScreenShots.png`, `assets/ScreenShots2.jpg`). Show the owner what is in each, and ask before closing or deleting.
- `docs/PRD.md` is out of date in places.
