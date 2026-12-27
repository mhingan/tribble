# Tribble UI

**An AI skill for app design, frontend implementation and UI/UX review.** Works with Codex, Claude Code and GitHub Copilot. Use it when a screen looks generic, a flow feels awkward or you need to build a new interface from a short brief.

[Install](#install) · [See the comparison](#same-data-different-decisions) · [27 design terms](skills/tribble-ui/references/vocabulary.md) · [Copy a prompt](examples/prompts.md) · [Read the skill](skills/tribble-ui/SKILL.md)

## Same data, different decisions

A passenger has six minutes to catch a train. They need a departure time, destination and platform. Which layout makes those three facts easiest to compare?

| Before · Centered cards | After · Departure board |
| --- | --- |
| ![Centered cards break the alignment of departure times and platforms](docs/before.png) | ![Aligned rows keep the times and platforms comparable beside a route detail view](docs/after.png) |

[Download the interactive example](https://raw.githubusercontent.com/mhingan/tribble/main/examples/departures.html) or open [the source](examples/departures.html). Save the HTML file and open it locally. Switch **Before** and **After**, filter by stop, inspect a delayed departure and save a train. Both views use the same fictional timetable. Saved trains last for the current page session.

The main change is structural. Repeated times line up. Delays retain the original departure. The selected route stays beside the board on a wide screen and opens under its train on a phone. Enlarge the text and the rows reorganize again.

## Install

Run this in the project where you want the skill. You need Node.js for the [skills CLI](https://github.com/vercel-labs/skills). Choose your agent if prompted.

```sh
npx skills add mhingan/tribble --skill tribble-ui
```

### Manual installation

Copy the entire [tribble-ui folder](skills/tribble-ui) to the relevant project directory. Keep the references and scripts with `SKILL.md`. The instructions themselves have no runtime dependency.

| Agent | Project path | Try it in a fresh session |
| --- | --- | --- |
| [Codex](https://developers.openai.com/codex/skills/) | `.agents/skills/tribble-ui/` | `$tribble-ui Improve the order editor and verify keyboard use.` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills/tribble-ui/` | `/tribble-ui Redesign the mobile booking flow.` |
| [GitHub Copilot](https://docs.github.com/en/copilot/concepts/customizations/agent-skills) | `.github/skills/tribble-ui/` | `Use tribble-ui to build a settings screen with failure recovery.` |

If your tool can read project files, tell it to follow `skills/tribble-ui/SKILL.md` and the relevant guides. For a chat without file access, paste a [standalone example](examples/prompts.md). To remove a manual installation, delete only the folder you copied.

## What to ask for

> Use Tribble UI to improve the appointments screen in my existing app. Staff need to spot an unconfirmed booking and call the right person. Keep our components, routes and API. Test a long name, a failed save and the smallest phone layout. Implement the changes and show what you verified.

Use **review only** for prioritized findings without edits. Use **prompt only** for a handoff to another builder. For implementation, give the agent access to the project and its normal preview tools. A [short brief](skills/tribble-ui/assets/brief.md) helps when starting from scratch.

### Turn design terms into instructions

| Term | Tell the agent what to change | What to check |
| --- | --- | --- |
| Visual hierarchy | Let the next appointment lead. Quiet the account metadata. | What catches the eye first? |
| Gestalt proximity | Keep each error beside its field. | Can you remove a divider without losing the grouping? |
| Tabular numerals | Align changing numbers in the same column. | Does a timer shift when the digits change? |
| Progressive disclosure | Put occasional settings beside the object they affect. | Can the common task finish without opening them? |
| Semantic tokens | Define text, surface, action and focus roles. | Do both themes preserve meaning and contrast? |
| Adaptive layout | Replace a side pane with inline detail as the layout tightens. | Is the selected item still clear after resize? |

The skill uses the product's task and existing visual language to choose a direction. A photo library can use a grid. A finance tool can use a compact ledger. An editor can devote most of the window to the work itself.

### Guides

- [Design vocabulary](skills/tribble-ui/references/vocabulary.md) ties 27 terms to visible decisions and checks.
- [Screen patterns](skills/tribble-ui/references/patterns.md) maps common app tasks to structure and difficult states.
- [Visual system](skills/tribble-ui/references/visual-system.md) covers type, spacing, density, color, imagery and visual identity.
- [Interactions](skills/tribble-ui/references/interactions.md) covers forms, feedback, loading, errors, empty states and undo.
- [Platform conventions](skills/tribble-ui/references/platforms.md) covers web, desktop, iOS, Android, Flutter and React Native.
- [Accessibility](skills/tribble-ui/references/accessibility.md) links to the relevant WCAG 2.2 criteria and interaction patterns.
- [Visual review](skills/tribble-ui/references/review.md) explains how to inspect a real flow, fix a defect and repeat the check.

## Optional browser check

From a project with Playwright and its Chromium browser installed, point the [checker](skills/tribble-ui/scripts/check-ui.cjs) at a trusted local page. Adjust the script path to match the installation.

```sh
node .agents/skills/tribble-ui/scripts/check-ui.cjs http://localhost:3000/orders
```

From a clone of this repository, try the included example with larger text.

```sh
node skills/tribble-ui/scripts/check-ui.cjs examples/departures.html --widths 320,390,768,1440 --text-scale 2
```

The checker returns JSON with possible overflow, text fit, missing names, small targets and contrast issues. Add `--out ./ui-captures` for screenshots in a new directory. Text scaling changes the root font size only. Inspect the result with actual zoom, input devices and assistive technology where possible. The checker cannot establish usability or certify accessibility.

[Run the tests](tests/README.md) before contributing. For a new recommendation, include a real task, an observable issue, a specific repair and a way to verify it.
