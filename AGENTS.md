# Agent Instructions

This repository contains the **Constructing Visualizations** course examples,
built with React, TypeScript, SVG, and D3.

## Required guidance for visualization work

When creating or modifying a example under `src/examples/`,
**read and follow both**:

1. [Data Visualization Coding Style Guide](docs/DATA_VISUALIZATION_CODING_STYLE.md)
2. [Example Creation Skill](.pi/skills/example-creation/SKILL.md)

Treat the coding style guide as the source of truth for React–D3 division of
responsibility, dataset/loading conventions, accessors, dimensions hooks,
rendering helpers, naming, and simplicity. Use the example-creation skill for
stable registry IDs, descriptive directory slugs, `datasets.json`, index registration, and the creation checklist.
If their recommendations appear to conflict, prefer the style guide for code
organization and update the stale guidance rather than silently diverging.

## Core conventions

- Keep each example self-contained. Copy reusable hooks into that
  example; never import source from a different example.
- Load and preserve the **entire dataset**: all rows and columns. Define
  named accessors for fields used in calculations or encodings, and name
  filtered subsets `filteredData`.
- Represent datasets that have **not yet loaded** with `null`, not fabricated
  empty arrays or zero-valued placeholders. Keep successfully loaded `[]`
  distinct from the loading state.
- Keep `ResizeObserver` logic in a per-example `useDimensions.ts` hook.
- D3 computes scales, bins, stacks, paths and layouts. React owns SVG
  structure and fixed labels, and draws marks in JSX when they change only
  by re-rendering. D3 owns a `<g>` (via a ref and a `renderMarks`,
  `renderBars` or similarly named helper with typed options) when it
  generates the content (axes), animates the marks with transitions, or
  attaches a behavior (brush, zoom, drag, force). A sequence of examples
  that later animates keeps its D3 joins from the first stage.
- Prefer the simplest code that conveys the visualization. Use named
  constants, direct expressions, clear names, and boundary checks instead
  of buried magic numbers or repeated defensive fallbacks.

## Verification

For new or changed examples, run `npm run validate:examples`,
`npm run lint`, `npm run build`, formatting, and a visual check when
the environment supports them. Report any checks that were not run.

GitHub Actions runs required checks on every pull request targeting `main` and on `main` before Pages deployment. Do not merge with failing or missing required checks. See [CI runbook](docs/COURSE_CI.md). Browser/visual verification is tracked separately.

## Whole-file publication

Target 20–40 physical lines, a 50-line ceiling and 80 columns. Include
imports, comments and blank lines. Extract coherent responsibilities and
keep examples self-contained. Run `npm run validate:source-readability`.
Shrink existing path budgets as violations improve. Record the owner,
rationale and whole-file multipage treatment for any exception.
