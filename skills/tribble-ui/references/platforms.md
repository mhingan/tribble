# Adapt to the platform

Inspect the project's pinned framework, supported devices, input model and existing component library before proposing implementation. Validate a change in the runtime it will ship in. A resized desktop browser can test web layout. It cannot certify native gestures, virtual keyboards or screen reader behavior.

## Web and desktop

- Use semantic elements in the natural reading order. Prefer native controls where possible. Make URLs, history, back, refresh and opening a link in a new tab work where expected.
- Give resizable panes sensible minimums. Choose breakpoints at the point where real content collides. Allow grid and flex children to shrink. Wrap long strings appropriately. Clip a secondary identifier only if the full value remains available.
- Keep fixed toolbars from covering focus. Design nested scrolling deliberately. A comparison table may need its own scroll region. Avoid masking a broken page with global overflow clipping.
- Preserve hover as a supplement. Ensure pointer, keyboard and touch reach the same actions. Show shortcut hints near their commands in repetitive desktop tools. Avoid overriding browser or operating system shortcuts.
- On a wide screen use simultaneous views when they reduce repeated navigation. Keep prose at a readable width. Empty space can be justified without filling it with widgets.

## iOS and iPadOS

Use familiar navigation stacks, tab destinations and sheet behavior when the app follows those conventions. Respect the safe area, interactive back gesture, keyboard, text size preferences, assistive labels and focus. Preserve the system's gesture regions. Use 44 × 44 pt as a starting touch area on iPhone and iPad. A small glyph can live inside a larger target. Recheck compact and large accessibility text sizes. A split view on a tablet needs a clear selection and a predictable collapse into a smaller window.

## Android

Follow the project's Material or custom system, system back behavior and window inset handling. Keep navigation destinations stable across bars, rails and large-window layouts. Start with a touch area of 48 × 48 dp for interactive elements. Respect font scaling and screen reader traversal. Exercise system back while a keyboard, sheet or confirmation is open. Check split-screen and a small usable window.

## Cross-platform implementation cues

| Stack | Prefer | Inspect |
| --- | --- | --- |
| React, Vue, Angular or server-rendered HTML | Existing primitives, shared CSS variables, semantic forms and state-driven components | Hydration layout shifts, keyboard access, deep links, focus after route changes |
| SwiftUI or UIKit | System text styles, adaptive layout, semantic colors and standard navigation | Large text, VoiceOver order, safe areas and modal return |
| Compose or Android Views | Existing theme roles, semantic properties and platform navigation | Font scale, TalkBack, insets and system back |
| Flutter | Shared theme and text roles, responsive constraints, accessible semantics | Large text, overflow warnings, safe areas, input focus and back |
| React Native or Expo | Native text and input behavior, platform-aware navigation and accessibility properties | Virtual keyboard, font scaling, touch regions and screen reader ordering |
| Electron, Tauri or desktop shells | App menus, native shortcuts, resizable panes and predictable window behavior | Smallest window size, scaling across monitors, focus between panes |

## A useful adaptation exercise

Start with a wide departures screen showing a list and a selected route side by side. At the first width where destinations wrap into platforms, show the selected route below the relevant row or in a drill-down. Keep time, destination, status and platform comparable. Preserve the selected service, query and keyboard focus when crossing that threshold. Use an actual long place name and a delayed train to find the point of failure.

For platform guidance consult [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/accessibility), [Apple touch target guidance](https://developer.apple.com/videos/play/wwdc2024/10085/) and [Android accessibility](https://developer.android.com/guide/topics/ui/accessibility/apps). Keep platform points, density-independent pixels and CSS pixels distinct.
