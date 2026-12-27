# Accessibility checks for real interfaces

Use the project's applicable accessibility target. For web work, the following are selected [WCAG 2.2](https://www.w3.org/TR/WCAG22/) checks at levels A and AA. They are a starting point for testing, not a complete conformance evaluation. Platform conventions and product goals may be stronger.

## Visual and layout checks

| What | Practical check | Source |
| --- | --- | --- |
| Text contrast | Aim for at least 4.5:1 for ordinary text and 3:1 for large text, subject to the criterion's exceptions. Large text starts at 18 pt regular or 14 pt bold, roughly 24 or 18.67 CSS pixels respectively. Check the actual background including image overlays. | [1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) |
| Non-text contrast | Check for 3:1 against adjacent colors for visual cues needed to identify controls and their states, and necessary graphical information, with applicable exceptions. A decorative rule does not automatically need this treatment. | [1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) |
| Use of color | Add a label, icon, shape, pattern or persistent text when color carries meaning. | [1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) |
| Reflow | For ordinary vertically scrolling content, test at 320 CSS pixels wide. Retain function without having to scroll the page both ways. Protect essential two-dimensional regions such as maps or tables in a local viewport. | [1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) |
| Text resizing | Test text enlarged to 200% without losing content or functionality. Check real text scaling separately from narrow-width layout. | [1.4.4](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html) |
| Pointer targets | Check 24 × 24 CSS pixels or an applicable exception, including the spacing rule. For frequent touch controls aim for more generous hit areas. Distinguish the icon from the interactive area. | [2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) |
| Focus | Make focus visible and keep focused elements clear of sticky headers, footers and overlays. At AA a focused control must not be entirely obscured by author-created content. Prefer full visibility. | [2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html) · [2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) |

## Interaction checklist

1. Reach the main task by keyboard. Check forward and reverse order, activation, escape and a visible focus indication on each surface. Avoid positive tabindex and focus traps. Provide an alternative for path-based gestures or dragging where needed.
2. Use semantic headings, landmarks, lists, tables, labels and native controls. Ensure short, meaningful accessible names. Keep the visible label in the accessible name. Hide decorative icons from assistive technology. Provide text equivalents for meaningful non-text content.
3. For a modal, move focus into it, keep focus inside while active, support a visible close action and Escape, and restore focus to the invoker or the next logical item. Ensure background content is inert. Match the [APG dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/). Choose a simpler disclosure if a blocking decision is unnecessary.
4. Identify errors with useful text. Associate the explanation with the affected input. Announce status changes that would otherwise be missed. Avoid moving focus on every keystroke. Test [form notifications](https://www.w3.org/WAI/tutorials/forms/notifications/) with actual assistive technology where available.
5. Check reduced motion, forced colors where supported, large text, zoom, touch, keyboard and screen reader output. Make sure essential information survives each change. Report which modalities were actually tested.

When a tool flags something, inspect the rendered state. Transparent backgrounds, images, overlays, complex widgets and platform-specific controls require judgment. Avoid claiming compliance from an automated score.
