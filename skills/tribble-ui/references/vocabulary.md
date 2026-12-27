# Design vocabulary that changes the result

Choose two to four terms that solve the current problem. State the affected element, what changes and how to inspect it. A pile of style adjectives gives the builder little guidance.

## Composition and attention

| Term | Instruction you can give a builder | Check |
| --- | --- | --- |
| Information architecture | Group destinations by the objects and actions users recognize. Give each destination one clear home. | Can someone predict where a saved item lives? |
| Task-first design | Put the next useful decision in the first view. | What can a returning user do immediately? |
| Visual hierarchy | Let the current object lead. Give metadata and global navigation less emphasis. | Blur the screenshot. Which region still dominates? |
| Gestalt proximity | Keep a label closer to its field than to the previous group. | Remove separators. Are the groups still apparent? |
| Common region | Bound controls that operate together, such as a filter group. | Does each enclosing panel explain ownership? |
| Figure–ground | Keep the active layer visually distinct from its surroundings. | Is a dialog clearly in front on light and dark themes? |
| Alignment and visual rhythm | Reuse a few shared edges and align comparable row content. | Can the eye scan a column without zigzagging? |
| Optical alignment | Adjust for icon mass, type baselines and curved edges. | Do text and icons look centered at normal size? |
| Negative space | Reserve open space around the focal task and compress repetitive metadata. | Does the gap signal a change of topic? |
| Information density | Set row height and detail to match scan frequency and input. | Can the right amount of work be compared at once? |

## Type, color and identity

| Term | Instruction | Check |
| --- | --- | --- |
| Type scale | Assign a role to every size. Use weight, spacing and line height before adding another size. | Can you distinguish title, action, body and supporting text? |
| Measure | Constrain long reading lines independently of the page width. | Can the reader find the next line without losing their place? |
| Tabular numerals | Give changing digits equal advance widths. Align precision, units and currency. | Does a timer or total shift as the digits change? |
| Semantic tokens | Give values names such as text-muted, surface-raised and focus-ring. | Can a theme change preserve the meaning of each role? |
| Tonal hierarchy | Establish contrast between surfaces before adding elevation shadows. | Can the current selection be found without hue? |
| Art direction | Translate a reference into type voice, image treatment, geometry and density. | Is there a consistent decision beyond the palette? |
| Affordance and signifier | Make the possible action understandable through shape, labels or conventional controls. | Can someone recognize a control without hovering? |

## Behavior and resilience

| Term | Instruction | Check |
| --- | --- | --- |
| Progressive disclosure | Keep advanced choices close to the context that needs them. Leave required costs and consequences visible. | Can a novice complete the task without opening advanced options? |
| Direct manipulation | Show the result as the object moves and provide an equivalent button or keyboard action. | Can someone reorder an item without dragging? |
| Recognition over recall | Keep selected filters, item names and relevant previous values visible. | Does a user need to remember information from a prior screen? |
| Fitts's law | Enlarge frequent targets and keep related controls near the action. | Can a thumb reliably hit the intended control? |
| Feedback and system status | Show pending work, completion and failures near their cause. | Can a user tell whether pressing again would submit twice? |
| Error prevention and recovery | Validate at the right moment. Preserve valid input and offer a specific repair. | Can a user recover without starting over? |
| Adaptive layout | Change the structure when content needs more space. | Is the most important field still visible at narrow widths? |
| Focus management | Track where keyboard focus enters, moves and returns. | After closing a dialog, can a person continue where they left off? |
| Spatial continuity | Preserve the relationship between selected item, destination and return state. | Does Back restore the right position? |
| Motion choreography | Let motion explain origin, destination or state. Provide a reduced-motion path. | With animation disabled, is the outcome still clear? |

## Replace vague feedback

- “Make it premium” → “Use fewer type roles, align prices by their decimal point and reserve the accent for committing a selection.”
- “Make it modern” → “Keep the current task visible while editing, reveal advanced controls on demand and return focus after saving.”
- “It looks AI-generated” → “Replace the generic dashboard with the actual pending work, show the next deadline, and group actions by the item they change.”
- “Make it feel native” → “Use platform navigation, familiar back behavior, text scaling, safe-area layout and standard selection controls.”
