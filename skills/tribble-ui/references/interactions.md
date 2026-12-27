# Interaction, state and product language

## Define a complete path

Write entry → decision → action → visible result → next action or return. For each transition identify the source of truth, what persists, what can fail and where focus moves. Connect controls to existing handlers, data and navigation. In a prototype keep fixtures and local-only effects explicit. Avoid a success message that implies data was sent when no service exists.

| State | Useful response | What to exercise |
| --- | --- | --- |
| First use | Show the most useful first action and why it matters. | Can someone begin without dismissing a tour? |
| Initial load | Reserve space for expected content. Give a clear loading message when the delay matters. | Slow connection, no layout jumps or fake metrics |
| Refresh or partial data | Keep valid context visible and distinguish stale or missing values. | Fail one section while the rest works. |
| Empty collection | Explain what belongs here and offer a next step when one exists. | A brand-new account |
| Empty search | Keep the query, state what did not match and offer to clear the right constraint. | An uncommon search with a second filter active |
| Edit or draft | Explain the save model. Retain entered values and relevant selections. | Back navigation, interruption, a second edit during save |
| Pending write | Guard against duplicate intent and show which item is changing. | Repeated activation and a slow response |
| Failure | State what failed, what was retained and what can be done. | Offline, rejected value, conflict and retry |
| Permission denied | Explain the available action without exposing restricted data. | A user who can view but cannot edit |
| Success | Update the affected object. Use a short status message only if the result is otherwise unclear. | A screen reader, navigating away and returning |
| Removal | Prefer undo for a truly reversible operation. For irreversible actions, name the affected object and consequence. | Cancel, confirm, delayed result and focus after removal |

Choose the rows that apply. Do not invent extra workflows to fill this table.

## Controls and form design

Use a button for an action and a link for navigation. Use checkboxes for independent choices, radio groups for exclusive selections and switches for changes that take effect immediately. Distinguish selected, focused, pressed, busy and unavailable. A missing permission and an invalid form have different remedies. Explain why a necessary action is unavailable where people can find the explanation.

Use persistent labels, sensible input types, appropriate autocomplete and a visible example when format is unusual. Preserve paste, autofill and password managers. Validate when the error is actionable. Associate the message with the field, explain a correction and keep valid entries. On submission of a long invalid form, make the first error or a linked summary easy to reach. Avoid reordering fields while someone is typing.

## Write for a person doing the task

| Weak copy | Change it to |
| --- | --- |
| Submit | Save delivery address |
| Something went wrong | We couldn't save the address. Your changes are still here. Try again. |
| No data | No trains match “East”. Clear the search to see all departures. |
| Are you sure? | Delete the draft “Summer route”? This cannot be undone. |
| Request completed | Reminder set for Monday at 09:00. |

Use these claims only when the underlying behavior is true. Format names, dates, time zones, decimal separators, currencies and plurals for the product locale. Keep a consistent voice. Never use hype, internal variable names or meaningless helper copy to fill a gap.

## Motion and continuity

Tie each transition to a state change. Keep the interaction target stable during input. An opening drawer can reveal its origin. A selected item can keep its position while details appear. Stop or retarget movement on rapid input. Avoid staggered entrances that delay access to repeated work. Preserve scroll, selection and context across return navigation. When reduced motion is requested, choose a direct state change or a small crossfade that keeps the same information.
