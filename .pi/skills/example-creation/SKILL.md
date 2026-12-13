---
name: example-creation
description: How to create a new example in this course repo (src/examples), including updating the examples index, numbering conventions, and the React + D3 code organization preferences. Use whenever adding, scaffolding, or refactoring an example visualization.
---

# Example Creation Skill

This skill describes how examples are structured in this repo and the house
style for organizing React + D3 code. Follow it whenever you add a new example
or refactor an existing one. **First read the
[Data Visualization Coding Style Guide](../../../docs/DATA_VISUALIZATION_CODING_STYLE.md)**;
it contains the authoritative coding conventions, including dataset loading,
accessors, `null` loading states, local hooks, and D3 rendering.

## Where examples live

- All examples live under `src/examples/`.
- Each example is its own directory named with a unique descriptive kebab-case slug (e.g. `hovering`, `tooltips`).
- Each directory contains its needed components, render functions, hooks,
  optional config, and a `datasets.json` manifest. Examples are intentionally
  self-contained: never import source code from another example. If a
  new example builds on an earlier helper such as `useDimensions` or
  `usePenguinsDataset`, copy that helper into the new example.

## Dataset manifest

- Every example has a `datasets.json` file, even when it uses no external data.
- Use `[]` when there is no external data.
- List every data file fetched by the visualization.
- Dataset paths are relative to `public/`, with no leading `/` or `public/`
  (e.g. `datasets/palmer-penguins/penguins.csv`).

## Numbering

- Allocate the next unused numeric ID from `docs/example-registry.json`, not directory names. Preserve existing IDs.
- Use the padded ID (`012`) in the registry and the plain ID (`'12'`) in the runtime index. Directory names are independent of IDs.

## Always update the index

The examples index is `src/examples/index.ts`. **Every new example must be
registered there or it will not appear in the app.** Make two edits:

1. Add an import at the top (imports are ordered by example number):
   ```ts
   import { MyExample } from './my-example/MyExample';
   ```
2. Add an entry to the `examples` array (same order as the imports):
   ```ts
   {
     id: '12',
     name: 'My Example',
     component: MyExample,
   },
   ```

The `examplesMap` and `defaultExample` are derived from `examples`, so no
further index changes are needed. `src/App.tsx` renders the sidebar and the
selected example from this index.

## React + D3 organization preferences

For a simple chart, start with **`basic-histogram`**. For
interactive, multi-layer charts, see **`hovering`** and
`tooltips` (axes, labels, and tooltip). Read the relevant example
before implementing a new one.

### SVG groups for layers; extract components where useful

- Organize visual layers as named SVG groups (marks, axes, labels, overlays).
  In simple examples, the entry component can own the groups and their
  effects, as in `basic-histogram`. Extract `Circles`, `Axes`,
  `Labels`, or other React layer components when that improves clarity
  or isolates interactive logic; do not require a wrapper for every group.
- When a layer has its own component, render a container group with a ref
  and a descriptive class name:
  ```tsx
  const groupRef = useRef<SVGGElement>(null);
  // ...
  return <g ref={groupRef} className="circles" />;
  ```
- React owns the SVG structure and the `<g>` elements (mounting, ordering,
  layering, className, and static transforms). React draws marks that change
  only by re-rendering; D3 fills a group only when it must own the marks
  (see below).
- The parent (e.g. `Hovering.tsx`, `Tooltips.tsx`) composes the layers inside
  one responsive `<svg>`. Prefer the simplest organization that keeps
  the responsibilities clear.

### JSX for marks that re-render, D3 selections for marks D3 must own

- **D3 computes; React draws by default.** Scales, bins, stacks, symbol and
  path strings come from D3. When marks change only because React renders
  again, map the data to elements in JSX with stable keys, as in
  `ranked-population-bar-chart/Marks.tsx`:
  ```tsx
  <g className="marks">
    {rows.map((row) => (
      <rect key={country(row)} x={x(0)} y={y(country(row)) ?? 0} />
    ))}
  </g>
  ```
- **Hand a group to D3** when D3 generates the content (axes), when the
  marks animate with interruptible or staged transitions, or when a behavior
  attaches to them (brush, zoom, drag, force). A sequence of examples that
  later animates (the scatter plot from `scatterplot-basic`, the histograms
  from `single-histogram`) keeps its joins from the first stage.
- The standard D3-owned pattern is:
  - An entry component or `Component.tsx` owns a group `useRef` and calls the
    render helper from `useEffect`, listing its changing inputs as dependencies.
  - `renderMarks.ts`, `renderBars.ts`, `renderCircles.ts`, etc. takes the
    D3 `selection` and an options object and performs the data join:
    ```ts
    export function renderCircles(
      selection: Selection<SVGGElement, unknown, null, undefined>,
      options: RenderCirclesOptions,
    ) {
      const { data, xScale, yScale, xValue, yValue } = options;
      selection
        .selectAll('circle')
        .data(data)
        .join('circle')
        .attr('cx', (d) => xScale(xValue(d)))
        .attr('cy', (d) => yScale(yValue(d)))
        // ...
    }
    ```
  - Export shared types/interfaces (e.g. `CircleDataPoint`,
    `RenderCirclesOptions`) from the render file and import them in the
    component.
- **Rendering static, non-dynamic content: use JSX directly.** If there is
  nothing dynamic about it, plain JSX inside the `<g>` is preferred over a D3
  selection. Text overlays are the canonical case — see
  `tooltips/Labels.tsx`, which renders the title and axis labels as JSX
  `<text>` elements. Do not spin up a D3 data join just to draw fixed text.
- Rule of thumb: if D3 would only set attributes that React could set on the
  next render, render it with JSX instead. Axes are a legitimate D3 case
  because `d3-axis` generates many ticks dynamically.

### Responsive layout

- **Always put `ResizeObserver` in a dedicated local `useDimensions.ts`
  hook** when measuring a container; never inline the resize effect in the
  chart component. Copy the established hook into the example directory
  (for example from `single-histogram`).
- Set up the container as `<div ref={divRef} className="relative w-full h-full">`
  and the `<svg className="absolute inset-0 w-full h-full">`.
- Guard rendering until dimensions are non-zero and scales exist.
- Derive scales from data and dimensions with `useMemo` / a `useScales` hook so
  they are not rebuilt on unrelated state changes.

### Other conventions

- Keep tweakable values (margins, titles, axis labels, font sizes, tick counts,
  bin gaps) in named constants near the top of the component. Use `config.ts`
  when several files share substantial configuration, not as a requirement
  for a handful of constants.
- The dataset hook must preserve all source rows and columns; define named
  accessors (e.g. `xValue`, `yValue`, `binValue`) for fields used in
  visual encodings, filters, or bins.
- Represent missing/not-yet-loaded dataset values with `null`, distinct
  from a loaded empty array. Guard `null` before deriving scales or marks;
  don't hide loading with `?? 0` or placeholder data.
- Use `useMemo` to derive filtered/processed data rather than recomputing it
  inline every render; call filtered subsets `filteredData` and leave
  the source `data` intact.
- Keep a single piece of interaction state (e.g. `hoveredIndex`) in the parent;
  overlays set it and layers derive their appearance from it.
- Memoize comment-worthy logic, but prefer clear, short comments explaining
  intent over narrating the code.
- Add `role="img"` and an `aria-label` to the top-level `<svg>`.
- Use named exports for example entry components (e.g. `export function Hovering`).

## Checklist for a new example

0. Read the [coding style guide](../../../docs/DATA_VISUALIZATION_CODING_STYLE.md).
1. Allocate the next registry ID and create a unique descriptive slug directory.
2. Copy required reusable helpers locally, including `useDimensions.ts`
   when observing container size.
3. Do not import another example.
4. Create `datasets.json`.
5. Register the example in `src/examples/index.ts`, `docs/example-registry.json`, and `docs/course-curriculum.json`.
6. Run `npm run validate:examples`.
7. Run lint, build, and Prettier.
8. Verify the example visually.

## Whole-file publication

Target 20–40 physical lines, a 50-line ceiling and 80 columns. Include
imports, comments and blank lines. Extract coherent responsibilities and
keep examples self-contained. Run `npm run validate:source-readability`.
Shrink existing path budgets as violations improve. Record the owner,
rationale and whole-file multipage treatment for any exception.
