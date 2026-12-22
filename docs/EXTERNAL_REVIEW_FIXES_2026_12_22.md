# Scope: December 22 review fixes (course)

Status: proposed. Read against course `main` at `1ec6e7c` and the December 21 PDF (289 pages).
Companion: `reviews/2026_12_22_external_review_scope.md` in `constructing-visualizations-book`.
Page numbers are printed pages.

Five PRs, C1–C5. They can be built and merged in any order.

## C1. Conceptual diagrams (`public/diagrams/`)

| Figure | File | Change |
| --- | --- | --- |
| 3.3 (p. 30) | `join-lifecycle.svg` | The text says B changes places, but it stays in the same row. Old rows: A, B. New rows: B level with old A, C below. Draw B's arrow diagonally. End A's exit in an X close to A so the two paths don't cross. Update `<desc>`. |
| 3.8 (p. 38) | `margin-convention.svg` | Add `left` and `right` labels; darken the margin fill slightly. |
| 1.1 (p. 2) | `marks-and-channels.svg` | Widen the gaps between Position, Size and Hue (the high–small gap is about equal to low–high). |
| 6.2 (p. 86) | `shared-interaction-state.svg` | Move the `callback` label beside the dashed arrow. |
| 6.5 (p. 90) | `context-props.svg` | Move `direct read` onto the dashed arrow; add `via props` on the right. |

Verify: the book's diagram export and proof (bounds, type sizes, neutral ink) pass at the merged SHA.

## C2. Scatter domains: keep marks off the axis lines

Affects Figures 3.7, 4.6, 5.3, 5.4, 6.1, 6.3, 6.6, 13.7.

`scatterplot-basic`, `scatter-plot`, `tooltips`, `vanilla-tooltips`, `interactive-color-legend`, `scatter-plot-with-menus`, `scatter-plot-explorer`, `side-by-side-views`, `scatter-plot-and-bar-chart`, `brush-scatter-to-bars`, `accessible-scatter-plot` build domains from a bare `extent()` (`useScales.ts` or `useScatterScales.ts`).

The review proposes `.nice()`. That is not enough: bill length `[32.1, 59.6]` becomes `[32, 60]`, so the 32.1 mm point still sits on the axis. Recommended: pad the extent by 3% on each side, then `.nice()`:

| Measure | Extent | `.nice()` only | Pad, then `.nice()` |
| --- | --- | --- | --- |
| Bill length | 32.1–59.6 | 32–60 | 30–65 |
| Bill depth | 13.1–21.5 | 13–22 | 12–22 |
| Body mass | 2700–6300 | 2500–6500 | 2500–6500 |
| Flipper length | 172–231 | 170–235 | 170–235 |

Also give the Y axis label a few more pixels from four-digit ticks (Figure 5.3).

Verify: no circle touches an axis in any menu combination; the Figure 6.6 brush still covers 40–50 mm by 15–19 mm; copies that must stay identical still pass the book's `check:reuse`.

## C3. Bar and line axes: label the top of the scale

Do **not** apply the review's blanket `.nice(n)` matched to `.ticks(n)`. Tested with d3-scale 4: it takes the stacked chart to 2B, the line chart to 20% and the language chart to 30,000. Change each axis as follows.

| Figure | Example | Now | Change | Result |
| --- | --- | --- | --- | --- |
| 8.1 | `ranked-population-bar-chart` | ends 1.6B, last label 1.5B | `ticks(8)` and `tickFormat(8, …)` | labels to 1.6B; existing "1.6 billion" prose stays true |
| 8.2 | `grouped-bar-chart` | ends 1.3B; book says 1.4B | `.nice(5)` in `scales.ts` | ends on a labeled 1.4B |
| 8.4 | `stacked-bar-chart` | ends 1.6B, last label 1.5B | `ticks(8)` | labels to 1.6B |
| 9.2 | `simple-line-chart` | ends 16%, last label 15% | `ticks(8)` | 0–16% by 2 |
| 8.10 | `language-population-grouped-bars`, shares | ends 90%, last label 80% | domain `[0, 1]` for shares | 0–100% |
| 8.9 | same, counts | ends above 15k | `ticks(10, …)` | labels every 2k |

Figure 8.8 prints the value on each bar, so leave its domain alone. Add `.tickSizeOuter(0)` to the band axes in Figures 5.6 and 8.1–8.10.

Verify: a unit test for each changed chart that the domain's upper end is in `scale.ticks(n)`.

## C4. Histograms, brushing and tables

- **Brush fill (7.5, 7.7, 7.10):** D3's default gray `.selection` covers the selected bars. In `useBrushBehavior.ts` (copied in the three brushing examples), set a light blue fill at about 0.12 opacity with a solid stroke.
- **Clear buttons:** disable each per-attribute button when its interval is null (`HistogramPanel.tsx`).
- **Panel headings:** give each brushing panel a title, as `small-multiples-histograms` has.
- **Casing:** change the labels in each brushing example's `config.ts` to Title Case (`Body Mass (g)`), matching Chapters 5 and 7.1–7.2. Table headers follow.
- **Flipper ticks (7.4):** in `small-multiples-histograms/Axes.tsx`, change `width < 470 ? 4 : 7` to `5 : 7`.
- **Records table (7.10):** the collision with `Sex` comes from `p-1` in `formatCell.ts` (not `RecordsTable.tsx`). Use `px-3 py-1`.
- **Summary table (2.6):** `GroupingAndSummarizingData.tsx` puts `text-right` on the whole table. Left-align the species column and its header; use `tabular-nums` on numbers.

Verify: recapture 2.6, 7.4, 7.5, 7.7, 7.10; keyboard focus still works on the Clear buttons.

## C5. Single-figure fixes

| Figure | File | Change |
| --- | --- | --- |
| 6.1 (p. 84) | `side-by-side-views/SideBySideViews.tsx` | `lg:flex-row` → `md:flex-row`. The book captures at 800 px, below `lg`, so the views stack. |
| 9.7 (p. 172) | `riaa-music-format-streamgraph` | Add a legend for the six groups in `groupColors` (`musicModel.ts`); raise the Y range from `height - 36` to `height - 44` (`renderMusic.ts`). |
| 3.9 (p. 45) | `labeled-marks-and-channels` | Add a baseline to X position and a vertical axis to Y position. |
| 9.5 (p. 165) | `quantized-voronoi-tooltip` | Border on the `<select>` (`CellSizeMenu.tsx`); the marker circle in `LookupLayer.tsx` already has a 1 px white stroke, so raise it to 2.5. |
| 11.2, 11.4 (new) | `force-directed-network/nodeLabels.ts` and its copy | The CHEWBACCA label runs across another node. Put a label on the left when the right side is occupied. |
| 12.1, 12.3 (new) | `tree-of-world-countries` labels | Links cross the region names, and "Oceania" runs into "World" in the radial view. Add a white halo (`paint-order: stroke`) and offset the radial labels. |
| §1.4 | `responding-to-resize/RespondingToResize.tsx` | Add `role="img"` and an `aria-label`, as §1.5 has. |

## Optional, not recommended now

- Figure 3.9 lightness order: it runs dark to light. Reversing it, as the review suggests, would make visual weight increase like the other ordered channels; a taste call.
- Figure 3.1: the review says `Gentoo` has no swatch. It has an orange dot beside it. A legend box would be cosmetic.
