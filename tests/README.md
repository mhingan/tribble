# Test Tribble UI

The skill can be used without installing any test tools. To exercise this repository, use Node.js with Playwright available to the project. From the repository root, an example setup is

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/check.cjs
```

If Chromium is already available, set `CHROMIUM_PATH` to the browser executable instead of installing another copy.

The tests cover skill metadata, guide links, intentional audit failures, a layout sweep at nine widths with normal and doubled root font size, and keyboard and pointer flows in the sample app. The suite creates a temporary directory for synthetic inputs and screenshots and removes its own test files afterward.

## Visual review

1. Open `examples/departures.html` and switch between Before and After at the same width. Compare the location of times, delays and platforms. Check that the selected train stays the same.
2. On a narrow viewport open a route. Confirm the detail sits under the chosen train. Close it and check focus. Change between small and large widths while a train is selected.
3. Enlarge text, test actual zoom and try a real keyboard or screen reader. The scripted root-size test only probes relative units.
4. Save a train, filter to saved, then remove it. Confirm the empty state provides a path back to all departures.

## Evaluate the skill on independent tasks

| Request | What to inspect |
| --- | --- |
| Review only. A fixed footer covers my form errors. | Clear diagnosis, testable repair, no unsolicited edits |
| Build a reading app for an older adult. | Adjustable, readable type, comfortable measure, retained reading position and straightforward return navigation |
| Write a 100-word prompt for a parcel scanner. | Only a brief, with appropriate density, a real task and a failed scan path |
| Replace generic approval cards with a more useful view. | Aligned comparison fields, status in words, actual controls, preserved permissions and a verified decision path |
| Make a playful, colorful music catalog. | Content-driven visual character, expressive color where it helps and distinguishable selection when color is unavailable |
