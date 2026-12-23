# Constructing Visualizations (2026)

[YouTube Playlist](https://www.youtube.com/watch?v=Exdnvbm8uQ8&list=PL9yYRbwpkykt6c23sKt8yJ-vhaSU6eXIK)

## Repository guide

This repository accompanies the **2026 Constructing Visualizations** teaching materials. The weekly reading and video links below are course content; they are not a release plan or a guarantee that every chapter is implemented.

The checked-in `package.json` provides a Vite development workflow:

```bash
npm ci
node scripts/check-book-data.mjs
npm run dev
npm run validate:examples
npm run lint
npm run build
```

- [`src/`](src/) contains the application and examples; [`docs/`](docs/) contains supporting material.
- [`scripts/validate-examples.mjs`](scripts/validate-examples.mjs) is the repository-specific example validation entry point; it does not replace visual inspection of individual examples.
- [`AGENTS.md`](AGENTS.md) contains repository development guidance.
- See [VizHub](https://vizhub.com/) for the visualization platform; this source repository is a separate educational project.

CI runs on every PR targeting `main` and before deploying `main`. See the [CI runbook](docs/COURSE_CI.md) for required checks and deployment recovery.

### Running the book examples

Run the check above from the course root. It lists absent or empty files without downloading anything. For §9.4 run `node public/datasets/riaa-us-revenue/fetch-riaa-us-revenue.mjs`. For §10.5 run `node public/datasets/migrant-deaths/fetch-migrant-deaths.mjs`. To prepare both snapshots and atlas files together run `npm run validate:datasets:prepare`. Repeat the check and reload. Expect a labeled music streamgraph and an incident map above a monthly histogram. Offline, use Figures 9.7 and 10.7 for interpretation and defer the interaction exercises.

## Week 1

Read:

- Visualization Analysis and Design, Chapter 1
- https://d3js.org/what-is-d3
- https://react.dev/learn
- https://tailwindcss.com/docs/styling-with-utility-classes

Read/Skim:

- https://vite.dev/guide/
- https://opencode.ai/docs
- https://openrouter.ai/
- https://reactrouter.com/home

Watch:

- [CV26 Episode 1: Course Intro](https://www.youtube.com/watch?v=Exdnvbm8uQ8&list=PL9yYRbwpkykt6c23sKt8yJ-vhaSU6eXIK)
- [CV26 Episode 2: Chapter 1 VAD](https://www.youtube.com/watch?v=PnhYp_fRe1s&list=PL9yYRbwpkykt6c23sKt8yJ-vhaSU6eXIK&index=2)
- [CV26 Episode 3: Setting Up the Repo](https://www.youtube.com/watch?v=myzVpobkP-Q&list=PL9yYRbwpkykt6c23sKt8yJ-vhaSU6eXIK&index=3)
- [CV26 Episode 4: Pseudo Visualizations](https://www.youtube.com/watch?v=JVP6hmkvYAQ&list=PL9yYRbwpkykt6c23sKt8yJ-vhaSU6eXIK&index=4)
- CV26 Episode 5: Adopting Tailwind
- CV26 Episode 6: Adopting Tailwind
- CV26 Episode 7: React Router Examples Navigation

## Book and VizHub synchronization

See [example registry](docs/example-registry.json), [synchronization workflow](docs/VIZHUB_SYNC.md), and [expanded course plan](docs/BOOK_COURSE_RECONCILIATION.md). AI tools are optional.

## Example source paths

Examples use descriptive kebab-case directories under `src/examples/`; their stable numeric IDs, navigation order, and `?example=ID` links are unchanged. See [the directory migration mapping](docs/example-directory-migration.json) for older paths.
