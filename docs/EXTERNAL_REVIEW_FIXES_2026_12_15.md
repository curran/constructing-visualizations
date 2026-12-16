# Plan: course fixes for the December 15 external book review

Status: proposed. Documentation only; no example, test or dataset changes in this pull request.

Written 2026-12-15 against course `main` at `ba83c6e` (after #244). The review itself, and the book side of this plan, are in the book repository: `reviews/2026_12_15_external_review.md` and `reviews/2026_12_15_external_review_scope.md` in `curran/constructing-visualizations-book`.

Examples are named by title. Paths are under `src/examples/`.

## What the review asked for, and what this plan takes on

The review is positive overall and lists five critiques. This plan takes the parts that are wrong or inconsistent in the course code, and that the book prints. Book-only items (Chapter 1 wording, a note on shared primitives, page-adding sidebars) are in the book scope.

| # | Review critique | Course work | In this plan |
| --- | --- | --- | --- |
| 1 | Quantized Voronoi: the hook stores raw `[x, y]` pointer coordinates, so React renders on every pointer move. The book leaves the fix to an exercise. | Store the cell key instead. | Yes: C1 |
| 2 | Drift across local copies: `useLand.ts` initializes `error` to `''` instead of `string \| null`. | Same fix in every hook that does it (29 files, not just `useLand`). | Yes: C2 |
| 3 | Drift across local copies: Chapter 8 imports have explicit `.ts` extensions; Chapters 1–7 and 9–10 omit them. | One import convention for every example. Needs a decision (see C3). | Yes: C3 |
| 4 | Section 8.1 explains that World Bank data sits in a directory named `un-wpp-2024`. Rename the directory instead. | Rename the dataset and correct its README. | Yes: C4 |
| 5 | Chapter 1 hints at Canvas later; nothing uses it. | None in this plan. The book changes its wording and adds a short paragraph in Section 9.3. A Canvas version of the overlay is deferred. | Book only |
| 6 | Pacing: Sections 7.3 and 9.3 summarize unprinted modules in dense prose. | None. Book decision (more listings cost pages). | Deferred |
| 7 | A sidebar on when CSS or React transitions beat D3 transitions. | None. | Deferred |

One implementation PR, one commit per item, in the order C1, C2, C4, C3. C3 touches the most files and is purely mechanical, so it goes last to avoid conflicts.

## C1. Quantized Voronoi Tooltip: store the cell, not the pointer

**Review:** Section 9.3 motivates grid quantization as a lookup optimization, then admits that storing raw `[x, y]` coordinates in `useGridLookup` still renders on every pointer move, and leaves storing the cell key to the Build exercise. Storing the key in the main text avoids modeling a needless render loop.

**Current code** (`quantized-voronoi-tooltip/useGridLookup.ts`):

```ts
const [cursor, setCursor] = useState<[number, number] | null>(null);
// ...
sample: cursor && lookup ? lookup(...cursor) : null,
onPointerMove: (event) => setCursor(pointer(event.nativeEvent, event.currentTarget)),
```

`grid.ts` builds `makeLookup(points, width, height, size)`, a single function `(x, y) => Sample | null` that computes the cell key internally and caches each cell's answer in a `Map`. The key never leaves the function, so the hook cannot store it.

**Proposed change:**

1. **`grid.ts`: expose the two steps.** Replace `makeLookup` with `makeGrid`, which returns two functions:
   - `cellAt(x, y): number | null`, the cell key (`row * columns + col`), or `null` outside the plot or when the plot has no size;
   - `sampleIn(key): Sample | null`, the sample nearest the cell's center, computed on first request and cached in the same `Map`.

   The cell geometry, the clipped edge cells and the `delaunay.find` call stay exactly as they are. Export a `Grid` type for the pair.

2. **`useGridLookup.ts`: store the cell, tied to its grid.** A cell key only means something for the grid that produced it; a new size, cell size or set of samples (toggling a legend entry) makes a new grid. Store both, as Chapter 2's `useDataset` stores its request alongside its result:

   ```ts
   const [hover, setHover] = useState<{ grid: Grid; cell: number } | null>(null);
   const grid = useMemo(() => dimensions && makeGrid(points, plotWidth, plotHeight, cellSize), [/* same deps */]);
   const sample = hover && grid && hover.grid === grid ? grid.sampleIn(hover.cell) : null;
   return {
     sample,
     onPointerMove: (event) => {
       if (!grid) return;
       const cell = grid.cellAt(...pointer(event.nativeEvent, event.currentTarget));
       setHover((previous) =>
         cell === null ? null
         : previous?.grid === grid && previous.cell === cell ? previous
         : { grid, cell });
     },
     onPointerLeave: () => setHover(null),
   };
   ```

   Returning `previous` unchanged keeps the same object, so React's `Object.is` comparison sees no change and skips the render while the pointer stays in one cell. Keep the final code within the example's line budget; the sketch above is for intent, not a listing.

3. **`overlayCells.ts`** answers every cell "by the same rule as the lookup". Leave it alone unless sharing the cell geometry with `makeGrid` makes both shorter; the book does not depend on it.

4. **`LookupLayer.tsx`, `QuantizedRatePlot.tsx`, `useQuantizedRates.ts`:** no change beyond the renamed import, since the hook still returns `sample`, `onPointerMove` and `onPointerLeave`.

5. **Tests.** `tests/unit/review-n09-grid.test.mjs` and `tests/unit/n23-overlay.test.mjs` import `makeLookup`. Port them to `makeGrid` (the same cases: invalid sizes and an empty grid return `null`; clipped boundary cells; a position on the far edge is outside). Add one case: two positions in the same cell return the same key, and a position one cell over returns a different one.

6. **Example README** (`quantized-voronoi-tooltip/README.md`): update any description of the hook's state.

**Book impact:** Section 9.3's `useGridLookup.ts` listing, the prose around it and the Build exercise change (book scope, item B1). The figure does not change.

**Verification:** `npm run test:unit` passes. In the running example, the readout and circle behave as before at 4, 12 and 40 pixels; with React DevTools' "Highlight updates" on, moving within one 40-pixel cell does not re-render the chart, and crossing into the next cell does. Changing the cell size or toggling a legend entry while the pointer is still clears or refreshes the readout rather than showing a stale sample.

## C2. Error state is `string | null` in every loader hook

**Review:** `useLand.ts` in Section 10.1 initializes its error state to `''` instead of `string | null`.

**Scope is wider than the review says.** Chapter 2's `useDataset` uses `error: string | null`, and every `DataStatus` copy types its `error` prop as `string | null`. But 29 hooks start with `useState('')`, which works only because `''` is falsy:

`simple-world-map/useLand.ts`, `palmer-penguins-islands/useLand.ts`, `palmer-penguins-islands/useDetail.ts`, `ranked-population-bar-chart/usePopulationDataset.ts`, `treemap/usePopulationDataset.ts`, `circle-packing/usePopulationDataset.ts`, `dendrogram/useHierarchyDataset.ts`, `tree-of-world-countries/useHierarchyDataset.ts`, `simple-line-chart/useMacroDataset.ts`, `multi-line-chart/useMacroDataset.ts`, `quantized-voronoi-tooltip/useMacroDataset.ts`, `grouped-bar-chart/useReligionDataset.ts`, `stacked-bar-chart/useReligionDataset.ts`, `normalized-stacked-bar-chart/useReligionDataset.ts`, `county-choropleth/useCountyIncome.ts`, `county-choropleth/useCountyGeometry.ts`, `simple-county-map/useCountyGeometry.ts`, `choropleth-color-design/useCountyIncome.ts`, `choropleth-color-design/useCountyGeometry.ts`, `color-scale-laboratory/useUnemployment.ts`, `color-scale-laboratory/useCountyGeometry.ts`, `force-directed-network/useStarWarsDataset.ts`, `interactive-star-wars-network/useStarWarsDataset.ts`, `scatterplot-matrix/useCountyIndicatorsDataset.ts`, `stacked-area-and-streamgraph/useActivityDataset.ts`, `coordinated-map-time-histogram/useStormDataset.ts`, `parallel-coordinates-with-brushing/useOpenRouterModels.ts`, `language-population-grouped-bars/useLanguageCensusDataset.ts`, `ranked-languages-by-census-population/useLanguageCensusDataset.ts`.

(From a code search at `ba83c6e`; rerun `grep -rn "useState('')" src/examples` when implementing.)

**Proposed change:**

1. In each hook, `const [error, setError] = useState<string | null>(null);`. `setError(String(err))` stays.
2. Check each consumer for code that relies on the empty string: `error !== ''`, `error.length`, string concatenation, or a prop typed `string` (not `string | null`). Fix the type at the consumer rather than coercing.
3. **Guard it.** Add a unit test (or a rule in `scripts/validate-source-readability.mjs`) that fails when an example declares an error state initialized to `''`, so the next copy cannot drift back.

**Book impact:** every printed listing of these hooks changes by one line. The `listing-reuse` manifest in the book records hashes of duplicated files; the book's refresh updates them (book scope, B5).

**Verification:** `npm run build` (type check), `npm run lint`, `npm run validate:examples`. Spot-check one loader per chapter with a broken dataset URL: the error message still appears.

## C3. One import convention for every example

**Review:** Chapter 8's imports include explicit `.ts` extensions while the other chapters omit them.

**Scope is wider than the review says, and the extensions are load-bearing.** A code search finds relative imports ending in `.ts` in about 113 files across Chapters 3 and 8–13 (for example `ranked-population-bar-chart/usePopulationDataset.ts` imports `./parsePopulation.ts`; also the grouped and stacked bar charts, treemap, circle packing, dendrogram, force-directed network, scatterplot matrix and the color examples). `tsconfig.app.json` sets `allowImportingTsExtensions: true`. The reason is the unit tests: `npm run test:unit` runs `node --test` on `.mjs` files that import example `.ts` modules directly (for example `review-n09-grid.test.mjs` imports `grid.ts`). Node strips the types but resolves specifiers literally, so any module a test reaches, and everything that module imports, needs the extension. Removing extensions without replacing that mechanism breaks the tests.

**Decision needed.** Two consistent options:

- **Option B (recommended): no extensions in example source; a resolver for the tests.**
  1. Codemod `src/examples/**/*.{ts,tsx}`: remove `.ts` and `.tsx` from relative import specifiers.
  2. Set `allowImportingTsExtensions` to `false` in `tsconfig.app.json`. TypeScript then rejects any `.ts` specifier (error TS5097), which is the guard: no new lint rule needed.
  3. Add `tests/support/register.mjs`, which registers a small `resolve` hook (`node:module` `register` or `registerHooks`): for a relative specifier with no extension that fails to resolve, retry with `.ts`, then `/index.ts`. Change `test:unit` to `node --import ./tests/support/register.mjs --test "tests/unit/**/*.test.mjs"`. Test files keep their own explicit `.ts` imports of example modules.
  4. Check every other Node entry point that imports example source: `scripts/validate-examples.mjs`, `scripts/package-vizhub-example.mjs`, `scripts/compare-vizhub-example.mjs`, `scripts/validate-source-readability.mjs`, and the book's direct exporter (which runs this repository's package script). Give them the same hook if they load `.ts` modules.

  Why B: Chapters 1–7 are already printed this way, so the book changes in fewer places and the listings get shorter. Extensionless imports are what readers of Vite and React code expect. VizHub already runs the extensionless Chapter 1–7 examples.

- **Option A: explicit extensions on every relative import** (`./Marks.tsx`, `./useDimensions.ts`). No tooling change; matches how Node and browsers resolve ESM. Guard with an ESLint `no-restricted-syntax` rule on `ImportDeclaration` sources under `src/examples` that start with `.` and lack an extension. Cost: nearly every listing in Chapters 1–7 changes, and import lines get longer, with some risk of new wraps at the 72-column print width.

Either way, also check `docs/DATA_VISUALIZATION_CODING_STYLE.md` and `AGENTS.md`, and add the rule there.

**Book impact:** listings refresh (book scope, B5). With B, Chapter 8 and later listings lose their extensions; Chapters 1–7 are unchanged.

**Verification:** `npm run build`, `npm run lint`, `npm run test:unit`, `npm run validate:examples`, `npm run vizhub:validate`, and the CI "Example packaging" job. Package one Chapter 8 example for VizHub and confirm it runs.

## C4. Rename the `un-wpp-2024` dataset after its real source

**Review:** Section 8.1 explains to readers that World Bank figures sit in a directory named `un-wpp-2024`. Renaming the directory is cleaner.

**The mismatch goes beyond the name.** `public/datasets/un-wpp-2024/README.md` is titled "UN World Population Prospects 2024" and describes UN WPP coverage from 1950, then notes that the data actually comes from the World Bank API (World Development Indicators), 1960–2024, with `median_age` empty and ISO-3166 rather than M49 regions. `public/datasets/README.md` lists its source as "World Bank API" but its Notes say it "uses the UN World Population Prospects 2024 estimates". The license line says "© United Nations".

**Proposed change:**

1. Rename `public/datasets/un-wpp-2024/` to `public/datasets/world-bank-population/` and `un_wpp_2024.csv` to `world_bank_population.csv`. Columns and rows unchanged. Rename `fetch-unwpp.mjs` and `fetch-unwpp-v2.mjs` to match (or drop the older one if it is unused), and update their output path.
2. Rewrite the dataset README's title, summary and coverage to describe what the file is: World Bank WDI indicators by country and aggregate, 1960–2024. Keep the methodology. Correct the license line to the World Bank's terms for WDI (verify the current terms; WDI is generally published under CC BY 4.0).
3. Fix the index row and the contradictory note in `public/datasets/README.md`.
4. Update every reference (code search at `ba83c6e`):
   - `ranked-population-bar-chart`, `treemap`, `circle-packing`: `datasets.json` and `usePopulationDataset.ts`;
   - tests: `n16-circle-packing`, `n51-population-parity`, `circle-packing-labels`, `n5-treemap`;
   - docs: `data-reviews/m49-population.md`, `DATASET_EXAMPLE_MATRIX.md`.
   Then `grep -rn "un-wpp\|un_wpp\|UN WPP\|World Population Prospects"` across the repository for anything the search missed, including chart titles and `desc` text.
5. **VizHub.** The three examples' `datasets.json` lists the files packaged for VizHub. Follow `docs/VIZHUB_SYNC.md` to republish them, and confirm that the published vizzes the book's QR codes open still load their data.

**Book impact:** Section 8.1 drops its explanatory sentence (book scope, B2). Printed `usePopulationDataset.ts` listings, if any, show the new path.

**Verification:** `npm run validate:examples`, `npm run vizhub:validate`, and the three examples render the same bars, rectangles and circles as before.

## Done when

- [ ] C1: the Quantized Voronoi Tooltip stores a cell key; tests cover `cellAt` and `sampleIn`.
- [ ] C2: no example initializes an error state to `''`, and a check enforces it.
- [ ] C3: one import convention, chosen and enforced.
- [ ] C4: no path, title or note calls the World Bank table UN WPP.
- [ ] CI green on the PR and on `main` after merge. (The check runs on #244's head failed Lint and Example validation; #243 merged just before it. Confirm `main` is green before starting.)
- [ ] The merged SHA is recorded for the book's export refresh.

## Out of scope

- A Canvas rendering path for the grid overlay or any other example (review critique 1). Worth a separate example if the book wants to pay off Chapter 1's mention; see the book scope.
- Consolidating `useDimensions`, `useDataset` and `DataStatus` into a shared module. The examples stay independently runnable on purpose; the book explains why.
- New listings or source maps for Sections 7.3 and 9.3 (pacing).
