# Visual review and acceptance

## Review the real task

Record the starting route, viewport, fixture state and most likely action. For an existing product capture the same state and size before and after the change. Use non-sensitive fixtures. Inspect the finished interface in the runtime as well as in stills. Scale this process to the request.

1. **First glance.** View the screen at thumbnail size and normal size. Identify the selected object, the deciding information and the next meaningful action. If a banner wins over urgent content, fix priority first.
2. **Comparison.** Scan three similar items. Look for misplaced units, jagged columns, inconsistent icon sizes, unintentional emphasis and duplicated cues. Inspect current component states against neighboring screens.
3. **Interaction.** Complete one primary task and verify its actual effect. Go back. Repeat with keyboard or an alternative input. Force an empty or error state with a safe fixture. Verify recovery, retained values and focus.
4. **Adaptation.** Test the smallest relevant width, a typical width, the layout transition and a large view. Try an unusually long localized value, zero, a missing value and larger text. Check sticky elements against the last item.
5. **Repair.** Fix blocked tasks and misleading information first, then broken structure and accessibility, then cosmetic inconsistencies. Repeat the exact case. Verify that the fix did not break the next screen.

## Optional browser check

From a web project with Node.js and Playwright installed, run the script with the path to your copy of the skill. Adjust the page and widths to fit. A local HTML path works too.

```sh
node .agents/skills/tribble-ui/scripts/check-ui.cjs http://localhost:3000/orders --widths 320,390,768,1440
node skills/tribble-ui/scripts/check-ui.cjs examples/departures.html --text-scale 2 --out ./ui-captures
```

Use only a trusted local page with safe test data. Loading an app runs its scripts and may trigger its usual network requests. The checker opens a clean Chromium context per width. It does not import cookies, click actions, submit forms or transmit its report. It waits briefly for fonts and layout, then samples visible top-level DOM elements. It writes JSON to standard output. Screenshots are optional and require a new directory. Keep them private unless approved for sharing.

Use `--text-scale 2` to double the computed root font size before inspection. This probes layouts that rely on relative units. It cannot reproduce browser zoom, user styles or OS text scaling. Check those separately.

The report includes page overflow, text exceeding its box, likely missing control names, small target candidates, conservative estimates for plain text on solid backgrounds and style counts. These are inspection leads. Inline links can qualify for target exceptions. Generated content, overlays, opacity, pseudo-elements, native widgets, iframes, shadow roots and complex color may defeat these heuristics. A low count of styles says nothing about whether they fit the product.

Use the project's own browser suite for signed-in states, delayed data, virtualized lists and interaction checks. For native apps use the simulator or device, accessibility inspector and platform tests. Describe gaps whenever a test cannot run.

## Report useful findings

For a review, use one entry per problem with the screen, condition, observed effect, recommended change and way to verify. Distinguish observation from inference. Do not prescribe a complete redesign for a local defect.

> **High impact · Address editor at 320 px.** The bottom bar covers the postcode error. A keyboard user returns to a field without seeing how to repair it. Reserve space below the form and scroll the invalid field and message into view. Retest with a long postal address and the software keyboard open.

For a build, keep the final response short. Name the completed flow, the most consequential design choice, verified behavior and remaining uncertainty.
