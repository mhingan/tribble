---
name: tribble-ui
description: Design, implement, redesign and critique user interfaces for web, desktop and mobile apps. Use for app screens, UI/UX, frontend work, design systems, forms, dashboards, data tables, settings, onboarding, responsive layouts, accessibility, interaction polish and requests to fix generic, template-like or AI-generated design. Also use for UI implementation prompts. Adapt to the product, its actual tasks, existing components and platform conventions.
---

# Tribble UI

Make the most important task obvious, the interface specific to its product and the next state predictable. Respond in the user's language. Use the product's locale for visible copy. Preserve the requested style, scope and level of fidelity.

## Choose a mode

- **Build or redesign** — inspect the project, implement the working flow and check it in the target runtime. For a small fix, limit changes to the failing behavior and its neighbors.
- **Review** — start with the requested screen or flow. Use [the review guide](references/review.md). Lead with observed problems, their impact and a practical fix. Keep a review-only request read-only.
- **Prompt or spec** — use [the vocabulary](references/vocabulary.md) and [brief](assets/brief.md). Return the requested text only. Translate terms into visible choices, interactions and acceptance checks.
- **Design system** — inventory real components and states. Use [the visual system guide](references/visual-system.md). Deliver named roles, examples, migration boundaries and a way to verify adoption.

The implementation and repair steps below apply to build and redesign work. For a prompt, express relevant checks as instructions for the builder. For a review, describe repairs without applying them and distinguish reported symptoms from direct observations.

Read only the guides relevant to this task. Paths are relative to the skill folder. Treat project guidance, the user's explicit direction and real product constraints as stronger than any default below.

## 1. Understand the work

Inspect any project rules, design references, nearby screens, shared components, tokens, navigation, permissions, data shapes and test commands. Run the existing view first when possible. For an existing UI, capture a baseline at the same size, state and content used for comparison. Preserve working routes, public APIs, business logic and branding outside scope.

Privately complete this sentence before drawing the screen.

> When ___ happens, this person needs to ___, using ___ to decide. Success means ___.

Use realistic, non-sensitive content. Include a difficult value such as a long title, missing field or delayed result. Do not invent user statistics, real transactions, endorsements or working backend integrations. For a demo, label fixtures and make local state honest. Ask only when an unresolved choice changes the flow materially.

## 2. Choose a structure before a style

Pick the nearest task in [screen patterns](references/patterns.md). Decide what deserves the first glance, what should remain visible during action and what can wait. A repeated action belongs beside its object. A screen that exists for browsing may need no prominent call to action.

For an open-ended design, consider two different arrangements and choose the one that best supports the task. Avoid showing alternatives unless requested. For a supplied design, match its hierarchy, layout and behavior instead of introducing a competing direction.

Give the design one recognizable decision rooted in the product. A timetable can align departure minutes with platforms. An editor can put revision history beside the selected passage. A recipe can keep quantities visible while instructions advance. Check that removing the logo still leaves a recognizable job.

## 3. Establish visual rules

Use [visual system](references/visual-system.md) for type, color, spacing, surfaces and motion. Reuse existing primitives. Define missing values by role and apply them consistently. Choose density according to use frequency and input. Align the elements people compare. Separate groups with spacing before adding backgrounds and outlines.

Inspect for the following habits and keep a treatment only when it serves this screen.

| Symptom | Better decision |
| --- | --- |
| The first view is a welcome banner, fake numbers and a grid of identical cards | Put the user's next task or real work surface first. |
| Every line gets a badge, icon, gradient or shadow | Reserve emphasis for meaning, priority or affordance. |
| The main navigation appears twice | Choose a route structure appropriate to the available space. |
| Everything is centered or rounded into pills | Align long content to its reading edge. Match shape to function. |
| Every product gets the same neutral SaaS dashboard | Choose form, typography and visual rhythm from the actual content. |
| Helpers describe the UI to the viewer | Write real labels, consequences, units and recovery actions. Remove design commentary. |

These are diagnostic clues. Respect deliberate maximalism, expressive color, flat interfaces or card collections when the context supports them.

## 4. Build the whole path

Implement the entry point, main action, visible outcome and a way back. Follow [interaction states](references/interactions.md) for loading, empty, partial, denied, error, success and undo as applicable. Preserve typed values, filters, focus and scroll where users expect continuity. Use specific verbs and name the affected object. Remove decorative controls that cannot act.

Choose [platform conventions](references/platforms.md) for web, iOS, Android, desktop and cross-platform UI. Apply [accessibility checks](references/accessibility.md) throughout. Recompose for narrow widths and large text. Preserve essential information, reading order, touch reach and keyboard access. Respect reduced motion. Do not force a new framework or design library onto a functioning project.

## 5. Inspect and repair

Use [the review guide](references/review.md). Exercise the main flow and a realistic failure or edge case. Inspect wide and narrow renders when relevant, including an in-between size where the layout changes. Test focus and recovery. Fix the most consequential defect and repeat that check. Static code review alone cannot establish visual quality.

On web projects with Playwright, the optional [browser check](scripts/check-ui.cjs) can collect layout, naming, contrast and size clues. Use only a trusted local page. Verify findings by hand. Keep private captures out of published files.

Deliver the working result, a brief account of the important design decision, what you actually tested and any remaining limitation. Skip process narration and unmeasured claims of usability or accessibility conformance.
