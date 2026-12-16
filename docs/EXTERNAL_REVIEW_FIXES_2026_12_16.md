# Plan: course fixes for the December 16 external review

Status: proposed. Documentation only; no example or test changes in this pull request.

Written 2026-12-16 against course `main` at `b6a0466`. The review, a distilled summary of it, and the book side of this plan are in `curran/constructing-visualizations-book`: `reviews/2026_12_16_external_review.md` and `reviews/2026_12_16_external_review_scope.md`. Examples are named by title; paths are under `src/examples/`.

## Scope

This round takes the review's pre-publication code findings that hold up against the source. Items marked **confirmed** were checked in the code for this plan. Second-edition ideas (a Canvas example, uncertainty, task abstraction, OKLCH, new datasets) are out of scope; see the book scope's Deferred section.

| # | Finding | Status | Plan |
| --- | --- | --- | --- |
| C1 | Hover restarts in-flight geometry transitions (Sections 5.3, 6.2) | confirmed | Split geometry and highlight into separate effects |
| C2 | Brush hooks rebuild the brush when `onChange` changes identity (Sections 10.5, 13.1) | confirmed | Keep the callback in a ref, as Section 7.3 does |
| C3 | Scatter scale hooks don't guard a collapsed plot area (Section 3.2 and its copies) | confirmed | Return `null` when the inner plot has no room |
| C4 | Accessibility defaults: tree links at about 2.1:1 contrast; labels under 12 px | confirmed in source | Darker link color; 12 px labels |
| C5 | Scatter Plot: `Marks` rendered without narrowing `filteredData` (Section 3.2) | not a compile error (Build passes) | Optional readability guard |

Not in this plan, by decision: the `.ts` import extensions stay as they are (decided 2026-12-15). Index-keyed joins in Chapter 5 are handled in the book (one explanatory sentence); see the book scope.

One implementation PR, one commit per item.

## C1. Hover must not restart geometry transitions

**Review:** Section 5.3 says that because the transitions are named `'position'` and `'appearance'`, hovering during a menu change does not stop the circles mid-flight. It does.

**Confirmed in the code.** In the Scatter Plot Explorer, `Marks.tsx` runs `renderMarks` in one effect whose dependencies include `hoveredSpecies` and `hoveredIndex`. `renderMarks` schedules both `.transition('position')` and `.transition('appearance')`. A hover therefore re-runs the whole function and starts a new `'position'` transition, which interrupts the one in flight and restarts its stagger. Named transitions only keep the two *names* from interrupting each other; a new transition with the same name still interrupts the old one.

In the Scatter Plot and Bar Chart, `renderBars` calls `growBars` (the bars' geometry transition) on every run, and `Bars.tsx` re-runs it when `hoveredSpecies` changes, so hovering a bar restarts the bars' growth.

**Pattern to follow:** the Single Histogram already separates the two: `renderBars.ts` for geometry and `renderBarHighlight.ts` for the hover state, in separate effects.

**Proposed change:**

1. **Scatter Plot Explorer.** Split `renderMarks.ts` into two functions:
   - `renderMarks`: the join, fill, and the `'position'` transition. Its effect depends on the data, scales, color scale and accessors, not on hover state.
   - `renderMarkHighlight` (new file `renderMarkHighlight.ts`): selects the existing circles and runs only the `'appearance'` transition (`r`, `opacity`). Its effect depends on the hover state (and on the data, so new circles get the right appearance).
   `Marks.tsx` gets two effects, geometry first. `markAppearance.ts` is unchanged.
2. **Scatter Plot and Bar Chart.** Move the `'appearance'` opacity transition out of `renderBars.ts` into a `renderBarHighlight.ts`, and give `Bars.tsx` a second effect for it. The geometry effect no longer depends on `hoveredSpecies`. Do the same on the scatter side of this example if its `Marks.tsx` has the same single-effect shape.
3. **Brush Scatter to Bars** carries the same bar code (`growBars`); apply the same split so the two examples stay alike.
4. **Check the other Chapter 5 examples** (Interactive Color Legend, Scatter Plot with Menus) for the same pattern: any effect that both moves marks and depends on hover state. Fix them the same way so Section 5.3's claim holds for every example that makes it.
5. Keep the event wiring (focus, blur, pointer handlers) in the geometry join; it does not schedule transitions.

**Book impact:** the Section 5.3 and 6.2 listings change, and the prose there must describe two effects (book B2).

**Verification:** in each example, change a menu, then hover while the circles or bars are moving. They keep moving to their targets without restarting the stagger. `npm run lint`, `npm run build`, `npm run validate:examples`.

## C2. Brush hooks keep the change callback in a ref

**Review:** `useTimeBrush` (Migrant Deaths Explorer, Section 10.5) and `useValueBrush` (Color-Scale Laboratory, Section 13.1) list `onChange` as an effect dependency, so a caller that passes an inline function tears the brush down on every render, including during a drag. Section 10.5 warns about this; Section 13.1 does not.

**Confirmed.** Both hooks build the brush in an effect with `[layer, scales, onChange]`. `useBrushBehavior` in Histogram with Brushing already avoids this by keeping the callback in a ref.

**Proposed change:** in both hooks, store `onChange` in a ref that an effect updates after each render (the `useBrushBehavior` pattern), call `onChangeRef.current(...)` from the brush listener, and drop `onChange` from the build effect's dependencies. In `useValueBrush`, the throttle wraps a function that calls the ref, so the throttle survives renders too. Keep everything else (the `dragging` ref, the sync effect, cleanup) as it is.

**Book impact:** Section 10.5's paragraph that starts "One trap is worth naming" describes the old contract and must change (book B3); check Section 13.1's prose for the hook's dependencies.

**Verification:** temporarily pass an inline arrow function as `onChange` in each parent: dragging still works and the brush is built once per size. Then restore the state setter.

## C3. Scale hooks return `null` when the plot has no room

**Review:** Section 3.2's `useScales` sets ranges `[margin.left, width - margin.right]` and `[height - margin.bottom, margin.top]` without checking that the plot area is positive. In a pane narrower than 88 px or shorter than 120 px the ranges invert and the plot mirrors. Later chapters add the guard (Chapter 8's `makeScales`, Chapter 9).

**Confirmed** for `scatter-plot/useScales.ts`.

**Proposed change:**

1. In `useScales.ts`, after reading `width` and `height`: return `null` when `width <= margin.left + margin.right || height <= margin.top + margin.bottom`. Callers already handle `null` (they wait for data the same way).
2. Apply the same guard to every scale hook that builds ranges from margins without one. A code search for `width - margin.right` lists the candidates: the `useScales.ts` copies in Tooltips, Vanilla Tooltips, Species Scatter Plot, Interactive Color Legend, Scatter Plot with Menus, Scatter Plot Explorer, Accessible Scatter Plot, Basic Histogram, Single Histogram, Species Bar Chart; the `useScatterScales.ts`/`useBarScales.ts` pairs in Side-by-Side Views, Scatter Plot and Bar Chart, Brush Scatter to Bars; and the `useHistogramScales.ts` copies in Chapter 7. Skip any that already guard. Keep copies that are byte-identical today byte-identical afterwards.
3. Hooks that measure from a parent passing a guaranteed minimum size can stay as they are, but say why in the PR.

**Book impact:** the printed `useScales.ts` listings gain one or two lines; Section 3.2's prose can say what the guard prevents in one sentence (book B4).

**Verification:** narrow the browser window below 88 px of plot width (or resize the example's pane) in a few examples: the chart disappears instead of mirroring, and returns when widened.

## C4. Accessibility defaults: link contrast and label size

**Review:** WCAG 2.2 SC 1.4.11 asks for 3:1 contrast for graphics needed to understand a chart; Chartability flags chart text under 12 px.

**Confirmed in the source:**

- Tree links use `#aab4bd` on white (about 2.1:1): `tree-of-world-countries/treeLinks.ts` and `dendrogram/renderDendrogram.ts` (`linkColor`).
- Force-Directed Network (and its byte-identical copy in Interactive Star Wars Network) draws the six character names in 11 px type.
- The Dendrogram's leaf labels are one pixel smaller than the leaf spacing, at most 11 px, and appear from a spacing of 8 px, so they can be 7 px.

**Proposed change:**

1. **Link color:** `#7f8b96` in both files (about 3.5:1 on white by the WCAG luminance formula; confirm with a checker). It stays recognizably the same blue-gray. Dimmed states during highlighting are deliberate de-emphasis and stay as they are.
2. **Network labels:** 12 px in `nodeLabels.ts` (both copies). Check that the six labels still clear their circles and each other in the capture.
3. **Dendrogram leaf labels:** a fixed 12 px, shown only when the spacing is at least 13 px; raise `leafSpacing` from 12 to 14 so the default drawing shows them (249 leaves × 14 = 3,486 px tall). Internal-node labels: check their size and raise to 12 px if smaller.
4. Search the other examples for SVG text below 12 px (`font-size` attributes and Tailwind `text-[11px]`-style classes) and list what remains, with a reason if it stays (for example, axis ticks generated by `d3-axis` at its default 10 px). Fixing tick size book-wide is out of scope for this round.

**Book impact:** Section 11.2 says "11-pixel type"; Section 12.2 gives the dendrogram's spacing, label rule, 2,988-pixel height, caption height and an exercise value (book B6). Captures change for the tree, dendrogram and network figures.

**Verification:** contrast checker on `#7f8b96`/`#ffffff` ≥ 3:1. Captures of Tree of World Countries, Dendrogram, Force-Directed Network and Interactive Star Wars Network look right at print size.

## C5. Optional: narrow `filteredData` before rendering `Marks` (Scatter Plot)

**Review:** Section 3.1 guards `Marks` with `filteredData?.length && scales`; Section 3.2 guards only with `dimensions && scales`, which does not narrow `filteredData` for TypeScript.

**Status:** not a type error (CI Build passes, so `Marks` accepts the type it gets). It is a readability point: a reader comparing the two listings sees one guard drop out. If `Marks` takes `PenguinRow[]`, add `filteredData &&` to the guard; if it takes `PenguinRow[] | null`, leave it. Decide when implementing.

## Done when

- [ ] C1–C4 merged with CI green; C5 decided.
- [ ] The merged SHA is recorded for the book's export refresh.

## Out of scope

A runnable Canvas example, uncertainty visualization, OKLCH and color-vision-deficiency simulation, redundant shape encoding in Section 13.4, new datasets (Census TopoJSON, IOM CSV), automated accessibility testing, and import-extension changes.
