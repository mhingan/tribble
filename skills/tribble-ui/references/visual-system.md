# Create a coherent visual system

## Read the product first

Inventory the actual font files, sample components, spacing values, icons and surfaces. Identify existing conventions a neighboring screen relies on. For a reference image, record broad regions, relative scale, reading order, density, boundaries, image crops and behavior you can infer. Separate assumptions about hidden states from visible evidence.

For a new product pick a direction the content can sustain. Consider a compact instrument panel for technical work, an editorial reading surface for considered decisions, a tactile catalog for browsing, a restrained feed for conversation or a spatial canvas for creation. A strong visual identity can come from an unusual type treatment, a characteristic crop, a route diagram or a distinctive transition. Derive it from a real object or action.

## Build a small set of roles

| Layer | Decide | Stress test |
| --- | --- | --- |
| Layout | Content width, reading width, gutters, edges shared between regions | A long title beside a primary action at the narrowest supported width |
| Type | Display, title, body, label, supporting text and numeric styles where needed | Long words, currency, dates, accented capitals, large text and fallback font |
| Space | Relationships inside controls, within groups and between sections | Strip away backgrounds and inspect group boundaries |
| Color | Canvas, surface, text, secondary text, boundary, accent, status and focus | Light and dark themes, grayscale, success and error beside selection |
| Shape | Corners, strokes, icon weight, image ratio and elevation | Nested corners, selected rows, open menu, overlay and empty content |
| Motion | Which change needs a transition, what stays fixed and how to interrupt it | Rapid taps, reversed navigation, reduced motion |

Start from the product's own scale. For a new compact web app, a possible spacing set in CSS pixels is 4, 8, 12, 16, 24, 32 and 48. A starting text hierarchy could use 1rem for body, 0.875rem for labels and a larger title appropriate to the view. Treat these numbers as experiments. Inspect with actual fonts and the user's text settings. Avoid fixed-height containers for wrapping text.

Name tokens by what they do. A small sequence might map a base blue into action, use action for a primary button and define a separate focus role for the outline. A destructive action needs its own meaning, label and feedback. Keep text and surface roles paired by actual contrast. Never assume a secondary or disabled treatment can be used interchangeably.

## Set type for the task

Choose typefaces with appropriate language coverage and available usage rights. Check the fallback during loading. Start with one family and a few weights. Reserve a second voice for a defensible distinction such as editorial titles or measurements. Use sentence case for actions, consistent units for changing numbers and tabular digits where values must line up. Align natural language to the reading edge and comparable amounts to the numeric edge. Avoid letter spacing on small body text that slows reading.

For reading, start around 55–75 characters per line in a Latin script and tune with the actual script and font. Short labels, data and editorial headings need different measures. Increase line height for long reading and larger text settings. Inspect ascenders, descenders and Romanian diacritics on dense rows.

## Build depth deliberately

Use whitespace and alignment to signal ownership. Try a divider for repeated rows, a tonal surface for selection and elevation for overlapping content. Reach for a card when a user can act on its object as a unit. Avoid nested decorative panels. Check the same composition without shadows. If all structure disappears, repair grouping first.

Use one coherent icon family with compatible stroke weight, viewbox and optical size. Pair ambiguous symbols with words. Treat badges as compact states and chips as meaningful selections or filters. Give photographs a content purpose, an intentional crop, a missing-media treatment and appropriate alternatives. Keep critical text out of decorative imagery.

## Polish without a universal house style

Try the screen in grayscale, at thumbnail size and with the most decorative layer disabled. Verify that hierarchy remains obvious. Then restore the distinctive treatment and ask what it communicates. Keep expressive gradients, texture, animation or illustration if the product calls for them. Remove visual flourishes that compete with the user's decision.
