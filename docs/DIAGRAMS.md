# Conceptual diagrams

The Diagrams entry is a separate page, not a numbered runnable example. The
registry defines gallery order, descriptive slugs, chapter associations and
accessible descriptions. The SVGs under `public/diagrams/` are canonical,
except those listed in [vizhub-exports.json](vizhub-exports.json).

## Diagrams edited in VizHub

VizHub is the source of truth for the diagrams in
[vizhub-exports.json](vizhub-exports.json). Edit them there, not here. Then run:

```bash
npm run vizhub-export
npm run test:unit
```

The export copies the latest saved version of each public viz over the SVG in
this repository. It needs no API key. Review the diff before committing. If you
change a title or description in VizHub, update the registry to match.

To add one, keep the SVG in its own file in the viz, then add its viz ID, file
name and destination to `vizhub-exports.json`, and an entry to the registry.

## Asset history

Initial assets were extracted from the five inline SVGs at
https://vizhub.com/curran/textbook-diagrams (saved revision
`w83hbqxvgmOz7BJ2KuiPa`). The expanded collection redraws these concepts with small worked examples.

Use a stable filename, viewBox, standalone styles, local marker definitions,
and no scripts or external resources. Use the semantic roles in [diagram-style.json](diagram-style.json).
Test printed label sizes and alignment before approving publication changes.

Open `?page=diagrams` or `?page=diagrams#channel-choice` on the course site.
Download the SVG or open its permalink from the gallery.

Validation: run the existing unit tests and the Playwright diagrams spec.
Verify the deployed base path, keyboard traversal, and SVG image rendering.
No example IDs or curriculum nodes are allocated by this feature.

## Authoring a figure

1. Decide what the reader should be able to predict. Draw the marks, scales,
   boundaries or intermediate values that let them check the prediction.
2. Add a chapter-ordered entry with a unique lowercase slug, title, chapter,
   description and matching slug.svg filename. Keep published slugs stable.
3. Write standalone UTF-8 SVG with a 400-unit wide, content-height viewBox and matching dimensions.
   A diagram may be wider if its text still meets the minimum sizes once it is
   scaled down to 400 units.
   Use title and desc elements referenced by aria-labelledby. Match their text
   to the registry. Use inline presentation attributes, no CSS, active content,
   embedded images, links, remote fonts or other resource references.
4. At 33 picas wide, 10 SVG units give roughly 10 pt labels. Use 9 for notes.
   Label text uses Epigrafica at 10, annotations 9, code and identifiers
   Inconsolata 9.5, math CMU Serif (Computer Modern Unicode) 10.5.
   These sizes are minimums. Larger text is allowed for emphasis.
   Set data-role, font-family and font-size on every text element.
   Use 1-unit primary lines, 0.75 secondary lines, 0.6 guides, 4–5 unit
   arrowheads, and 2-unit radii on grouping panels. Keep about 5 units
   above and below visible ink. Keep the canvas transparent on white.
   Use ink for text, secondary for notes, muted for inactive marks,
   border for guides and surface for grouping. Only marks-and-channels,
   channel-choice, categorical-color-mapping and color-channel-perception
   use hue to convey data. Repeat distinctions in labels or geometry.
5. Check the arithmetic, read the description independently, and review the
   vector conversion in grayscale for overlaps, clipping and missing glyphs.
   Leave enough space for font substitution and keep bounds close to the art.

Open ?page=diagrams&diagram=ownership for one asset. The preview limits
width to 33 CSS picas or the available space on narrow devices. Check the
actual page proof for physical dimensions. Update the inventory assertion
when adding a chapter or figure.

## Proofing

Run `npm run test:unit` and, with Playwright Chromium installed,
`node scripts/proof-diagrams.mjs`. Inspect diagram-proof.png at 33 picas
in color and grayscale for mark collisions, correct arrow endpoints and
legibility. Repeat with fallback fonts. The script checks text collisions
and visible bounds. Keep the generated proof out of commits.
Install the named families locally for exact typography. Keep generic
fallbacks for offline readers. Do not bundle font binaries without first
checking redistribution rights for those specific files.
