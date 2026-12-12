# Design Review of Example Screenshots

Source: `sreenshots/example-NNN.png` (1920×1080, full page, sidebar closed).
Each section reviews one screenshot and ends with concrete suggestions.

## 001 Pseudo Scatter Plot
Seven black dots on white, centered in a small cluster with large empty margins.
- Fill more of the viewport or constrain the SVG to a visible frame so the
  composition feels intentional rather than floating.
- Pure black (#000) is harsh; use a single ink color (e.g. `#1f2933`) shared
  by all "pseudo" examples. Add a one-line caption ("Pseudo = no scales yet").

## 002 Pseudo Bar Chart
Four black bars with no baseline, labels or axis; bars are heavy and flat.
- Add a thin baseline so bars read as anchored, not as floating rectangles.
- Reduce bar mass (rounded 2px corners, a mid-tone fill) and use the shared
  accent color instead of black.

## 003 Pseudo Line Chart
Thick black polyline with round caps; the stroke weight (~20px) dominates.
- Reduce stroke to 3–4px and add small point markers so the data
  vertices are legible.
- Match the stroke color to the accent used in other line examples (030/031).

## 004 Responding to Resize
Two translucent grey diagonals spanning the whole viewport, edge to edge.
- Lines are clipped at the corners; inset by a margin so the demonstration of
  resizing is visible (show a bordered rectangle with its dimensions).
- Print the current width × height as text, since that is the lesson.

## 005 Responsive Pseudo Scatter Plot
Seven large dots spread to the viewport edges; the top-right dot nearly
touches the edge (≈70px margin) while left/bottom margins differ.
- Apply a consistent, named margin on all four sides.
- Same dot size/color tokens as 001; shrink radius slightly at large sizes.

## 006 Loading and Summarizing Data
Only the text "Rows: 344, Columns: 8" centered in a blank page.
- Largest weakness in the set for first impression: a bare sentence in the
  middle of nothing. Add a title ("Palmer Penguins"), a small table preview of
  the first rows, and column names/types.
- Use a heading/subtext hierarchy rather than one 28px line.

## 007 Basic Scatter Plot
344 tiny (≈3px) dots with no axes, labels, or title; fills edge to edge.
- Dots are too small and touch the viewport edges (e.g. x≈55, y≈30).
- Add margins, axes and axis labels (as in 008), and increase radius to
  4–5px with ~0.7 opacity to handle overplotting.

## 008 Scatter Plot
First complete chart: title, axes, labels. Reasonable, but:
- Plot nearly fills the whole page; the title is small (≈18px) and centered
  over the plot rather than aligned to the left of the axes.
- Tick labels (~11px) and axis titles are too small at 1080p; raise to 13–14px.
- Add light gridlines, and offset the axes so dots don't overlap the axis line.
- All points are black: no way to distinguish species (introduced later);
  use lower opacity to reveal density.

## 009 Clickable Circles
Visually identical to 005 (same seven dots); the interaction is invisible.
- Show affordance: pointer cursor, hover ring, and a selected state with
  accent fill. Add instruction text "Click a circle".
- Screenshot should capture a selected state to demonstrate the behavior.

## 010 Hovering
Ten large black dots, no hover state shown, no text.
- Capture the screenshot with one dot hovered (highlight + label).
- Same margin/size tokens as 005/009 to feel like one family.

## 011 Tooltips
Pixel-identical to 008: no tooltip is visible, so the screenshot does not
show the topic.
- Hover a point before capture (and pin the mouse) so the tooltip shows.
- Tooltip should have a white card, 1px border, 12–13px text with a bold
  species/title line, and a small pointer offset from the dot.

## 012 Vanilla Tooltips
Also pixel-identical to 008/011.
- Same capture fix. Consider a visible difference (e.g. a "DOM tooltip"
  badge) so students can distinguish it from 011.

## 013 Interactive Color Legend
Species colors (blue/orange/green) appear; legend floats at far right,
vertically centered, with a "Species" heading.
- Good: categorical palette is legible and the legend is well separated.
- The legend is outside the plot yet the x axis extends under it
  (axis ends at ~1770px), leaving an uneven right margin; align the legend
  top with the plot top.
- Dots (~3px) are small; raise to 4–5px with 0.8 opacity.
- Show one species dimmed to prove the legend is interactive.

## 014 Scatter Plot with Menus
First toolbar: "X Axis"/"Y Axis" selects at top-left with a hairline
divider. Layout is clean.
- Selects use native OS styling and 12px grey labels; style them to match
  the rest of the course (shared control component).
- Black dots again—color by species like 013, since the data supports it.
- Title is centered while controls are left-aligned; left-align the title.

## 015 Scatter Plot Explorer
Combines menus (left) and species legend (right) in the toolbar.
- Legend items are spread wide with uneven gaps ("Species ● Adelie  ● Gentoo
  ● Chinstrap"); tighten spacing and put swatches directly before labels.
- Good consistent toolbar; this should be the canonical control bar for all
  later interactive examples.
- Dots are small; Gentoo/Chinstrap overlap—add opacity.

## 016 Species Bar Chart
Three solid-black bars filling the page with a "Measure" select.
- Bars are far too heavy; use species colors from 013/015 for consistency
  (species is the category) and narrow the bar width (padding 0.3).
- No value labels; add counts above bars (152, 124, 68).
- Y axis title "Count" and tick labels are tiny relative to the bar mass.
- Title again centered; left-align.


## 017 Scatter Plot and Bar Chart
Two-panel layout: scatter (left) and species bar chart (right), shared
species colors, one toolbar with three selects. Best composition so far.
- Panels are unequal in width but titles are centered over each, which looks
  balanced; however the bar chart's Y axis title ("Count") sits tight against
  the tick labels while the scatter's is far from its ticks—standardize.
- Add a thin divider/card around each panel (as in 021) for grouping.
- Bar chart has no value labels; the scatter has no legend even though the
  bars act as one—say so in a subtitle.

## 018 Brush Scatter to Bars
Pixel-identical to 017: no brush rectangle, no filtered state.
- Capture with an active brush so the linked bars show the subset
  (selected vs. total in two tones: full-color for selected, grey for rest).
- Dim unbrushed dots to ~0.2 opacity and show "n of 344 selected".

## 019 Interactive Histogram
Light-grey bars, a bin slider and attribute select, summary text at the
top right ("342 penguins · 19 bins").
- Grey bars (#d0d0d0) are low contrast against white and look disabled; use
  a saturated single-hue fill (e.g. the accent blue).
- Slider uses default browser blue, which clashes with the palette; set
  `accent-color` to the shared accent.
- The stats text is aligned to the bottom of the toolbar while controls are
  top-aligned; align baselines.
- Bars touch the plot edges at left and right; add inner padding.

## 020 Basic Histogram
Solid black bars with white hairline separators; only a title and axes.
- Black is too heavy for large filled areas; use accent fill.
- Plot fills the page with ~20px margins, and the tick text is ~11px.
- Gridlines every 10 counts would help read values.

## 021 Small Multiples of Histograms
2×2 grid of cards, each with a title and axes. Good use of cards with
hairline borders.
- Y axes are shared (0–40), good, but only the first column needs the Y
  label; remove duplicated "Count" labels to reduce clutter.
- Title and x-axis title repeat the same text ("Body Mass" / "Body Mass (g)");
  drop one.
- Black bars again; switch to accent fill. The bill-length chart has a gap
  bin near 56–58 that is not visually flagged (fine) but x-domain ends
  abruptly at 60.

## 022 Histogram with Brushing
Different header style from 019–021: bold left title, record count, and two
outlined "Clear" buttons, one stacked beneath the other on the right.
- Two clear buttons on separate rows at the right edge is confusing;
  combine into one or show "Clear" only when a brush exists.
- Header typography (bold 14px) does not match the centered 18px titles in
  neighboring examples; pick one title style.
- Capture the brushed state (selection overlay and dimmed bars).
- Bars black; counts at 344 of 344 only communicates "nothing selected".

## 023 Crossfiltered Histograms
2×2 histograms with per-chart "Clear …" buttons, all at 344 of 344.
- Four outlined buttons, plus "Clear filters", plus a count is a lot of chrome
  in an unfiltered state; hide per-chart buttons until a brush exists.
- Y axes differ (30, 40, 40, 60 max) so bars across charts are not
  comparable; acceptable for crossfilter but note it in a caption.
- Black bars: use grey for context bars and accent for the selection so
  brushing is visible. Capture a brushed state.
- Chart gutters are tight (~10px between the two columns); give panels
  card borders like 021.

## 024 Matching Records Table
Same four histograms plus a records table below the fold, truncated at the
bottom of the viewport.
- Table columns are spread unevenly across 1900px: numeric columns have
  large gaps and right-aligned values sit far from their headers. Set a
  max-width (~1200px) and align headers to the numbers they sit above.
- Row separators are full-black 1px lines; use light grey (#e5e7eb).
- Missing values are shown as "—" in numeric columns and "NA" in Sex;
  use one convention.
- Zebra/hover rows and a sticky header would help.

## 025 Labeled Marks and Channels
Eight small cards (2 columns) in a narrow centered column (~660px) with
hundreds of pixels of whitespace to the left, right and below.
- Strongest card design in the set: clear labels, consistent mark colour.
- Content occupies only ~50% of the viewport; scale cards up (larger marks,
  larger labels) or lay them out in a 4×2 grid across the width.
- Card heights are inconsistent (Y position is taller than the others);
  use a fixed row height.
- Grey (#333) marks vs. blue in Saturation: fine, but add a short caption
  per channel (e.g. "ordered / quantitative").

## 026 Ranked Population Bar Chart
Horizontal bars, black, labeled by country; population in billions.
- India/China dominate the scale, which is the point, but there are no value
  labels. Direct-label bars (e.g. "1.45B") to remove the need for the axis.
- Country labels are small (11px) against very thick bars; thin the bars
  (padding 0.35) and increase label size to 13px.
- "Country" axis title is redundant for a categorical axis with names;
  remove it. Left margin has a large dead gap between title and labels.
- Black bars again; use accent.

## 027 Grouped Bar Chart
Religious populations grouped by country, seven series, legend on top.
- Legend is a four-column grid whose columns are spread across the full
  width, leaving the first two rows unevenly filled (4 + 3). Make it a
  compact inline row near the title.
- Legend text is ~10px, too small; swatches are tiny.
- The CHN/IND bars dwarf everything else; the remaining 8 countries are
  unreadable. Consider a log/sqrt scale option or small multiples.
- Many near-zero bars create visual noise; omit or label them.
- Palette (blue, orange, red, teal, green, yellow, purple) mixes similar
  warm hues; check against CVD (see 049).

## 028 Stacked Bar Chart
Same data stacked; reads much better than 027.
- Order stack segments consistently with the legend (Buddhism first = bottom,
  OK) and add thin white separators between segments.
- Same legend issues as 027. Y axis labels "1.5B" are small.
- Bars are very wide (padding ≈0.2); increase padding to 0.35.

## 029 Normalized Stacked Bar Chart
Percent-stacked bars; effective at showing composition.
- Same legend problems as 027/028 (tiny, widely spread, two ragged rows).
- Y label "Share of represented population (%)" is long; shorten to "Share".
- Segment order differs visually from legend left-to-right reading
  (legend reads rows; stack is bottom→top); order the legend to match the
  stack or label the large segments directly (e.g. "Islam" inside PAK).
- Add white gaps (1px) between segments and a direct % label for big
  segments.

## 030 Simple Line Chart
Black 2px line of US unemployment; spike in 2020 is dramatic.
- Y domain runs from 0% to 16% leaving the top of the chart partially empty;
  fine, but add light horizontal gridlines at 5% steps.
- Line ends with an unexplained gap near 2025 (a short detached segment at
  the right edge) — either a missing-data gap that should be annotated or a
  rendering bug; investigate.
- Annotate the 2008–09 and 2020 peaks (direct labels).
- Date axis label "Date" is obvious; remove. Use accent color, not black.

## 031 Multiple-Line Chart
Blue/orange lines with a legend centered at the very bottom edge of the
page (≈y=1067), almost clipped.
- Move legend to the top or label lines directly at their right ends.
- Lines overlap heavily; reduce stroke width to 1.5px for dense series and
  consider a thin gridline set.
- Legend swatches are circles for lines; use short line swatches.
- Consistent palette with the species colors (blue/orange) is nice, but
  the same blue/orange mean different things here—see unification notes.

## 032 Stacked Area and Streamgraph
A 100% stacked area with 18 categories; legend at right is clipped
("Caring for and helping household me…", "Government services and civic obligat…").
- Legend overflows the viewport; truncate with ellipsis plus tooltip, or use
  direct labels on the large bands.
- Stairstep edges (hourly bins) look jagged; use `curveBasis`/`curveStep`
  intentionally and make bins smaller than the steps.
- A bare "Streamgraph" checkbox sits at the top-left with default styling
  and is not aligned with the title; use the shared toolbar (as in 014/015).
- 18 hues is beyond categorical limits (similar blues and greens);
  group into ~6–8 families or highlight top categories and grey the rest.
- Title is centered over the chart but not over the page, which feels off.

## 033 Simple County Map
Light-grey county polygons with thin grey borders, no title or legend.
- Good: Albers-USA projection with insets for Alaska/Hawaii.
- Borders are as dark as the fill and create texture noise; lighten
  county strokes (white 0.5px) and add a darker state outline.
- Add a title and the data source. The map hugs the viewport edges;
  add margins.

## 034 County Choropleth
Blue sequential choropleth with a binned legend and a grey "No income data".
- Strong: clear title, source and binned legend at the top.
- Legend swatches are small circles (~12px) with 12px labels; use larger
  rectangular swatches that sit directly adjacent to the bins so the scale
  reads as a continuous ramp.
- Bin steps ($25k/$50k/…) are labelled by upper bound only; label ranges
  ("$50–75k").
- Light end (≤$25k) is nearly white and disappears against the page and
  the white state-less county borders; start the ramp at a visible tint.
- Add state borders for orientation. Missing-data counties (grey) are
  barely distinguishable from the lightest bin; use a hatch pattern.

## 035 Force-Directed Network
Black nodes sized by degree with grey weighted links; "Reset view" text at
the top and a long data credit at the bottom-left.
- Network occupies ~30% of the canvas centered; zoom to fit.
- "Reset view" is plain text with no button styling; make it a button.
- No node labels in the static state; label the top 3–5 characters.
- Black nodes with grey edges are fine but disconnected from the palette;
  use accent for nodes, with edge opacity mapped to weight.
- The credit is 11px edge-aligned at x=8; use the shared footer style.

## 036 Tree of World Countries
Cartesian tree with 4 levels; leaf nodes drawn as tiny dots with no labels.
- Labels collide at the right ("Taiwan, Province of China" overlaps
  "Americas"/"Antarctica"); stagger or rotate labels, or collapse tiny
  branches.
- The tree overflows its box on the bottom (Africa and Americas branches
  hang below others), and leaf level is not aligned (leaves at y=800 and
  y=1045); use a uniform depth or `tree().separation`.
- Controls (radio buttons) share a line with the instruction text; separate
  into toolbar and caption.
- Edge strokes are very light grey-blue on white; increase contrast a bit.

## 037 Treemap
Continent-colored rectangles with country labels.
- Treemap is clipped on the bottom and right (Americas/Oceania/Europe rows
  cut off at the viewport): size to container.
- Colors: green/blue/orange/red/purple are saturated and heavy, and white
  labels on orange/green have low contrast. Use lighter fills with dark text
  or a darker saturation step.
- Many tiny cells show no labels; that's OK but add a tooltip.
- Group labels ("Asia", "Africa") are 11px outside their blocks; add padding
  and make them 14px bold.

## 038 Scatterplot Matrix
3×3 grid; diagonal cells hold variable names; off-diagonal cells show
translucent scatter. Good transparency use.
- Diagonal labels are 11px black text centered in empty boxes; promote
  with 14px bold and add a small histogram on the diagonal.
- No axis ticks anywhere; at least show scales on the outer cells.
- "n = 3,144" repeated in six cells is redundant; show once in the title.
- Matrix is only ~1000px wide with large empty side margins; scale to the
  available height and center.
- The cells touch the bottom of the viewport (clipped at 1070); reduce size.

## 039 Parallel Coordinates with Brushing
Three axes: context (log), input $, output $. Lines converge at $0.
- The picture is dominated by one outlier ($600) and a bunched cluster at
  $0 → unreadable. Use log scales for both price axes.
- Axis labels sit at the bottom ("Context (tokens, log)") but are
  left-aligned to axes and tiny; move above axes, bold.
- Only 3 axes: this is a weak parallel-coordinates demo; add more
  dimensions (e.g. output limit, release date).
- Lines are 1px black with alpha; add highlight on hover and a brush
  rectangle in the screenshot.
- Axis tick labels "$0" overlap near the bottom right.

## 040 Coordinated Map and Time Histogram
County map shaded by state storm count + monthly histogram below.
- Map is Alaska/Hawaii-insetted but those insets float outside the lower
  left, nearly invisible due to very pale fill.
- Light end of the blue ramp is almost white; start at a visible tint.
- Month ticks are 1–12; use "Jan…Dec".
- Y axis for bars has no title; add "Reports".
- The header "NOAA 2024 storm reports by state — 69801 / 69801 All months"
  is a run-on sentence; split into a title and a status line plus a button.
- The county borders visible within states confuse the "by state" message.

## 041 Quantized Voronoi Tooltip
Interest-rate line chart again with a title, legend and a "Grid cell size
12 px" select stacked in the center above the plot.
- The Voronoi/grid interaction (the topic) is invisible; capture a hover
  with the nearest-point highlight and tooltip.
- Centered stacking of title, legend and select pushes the plot down ~110px;
  move the select to the shared toolbar and the legend to the plot.
- Chart is nearly identical to 031, which is fine as a teaching pair, but the
  legend and Y-label styling differ from 031 (legend now at top, ylabel at the
  far left edge, x=10): unify.
- Y label is clipped against the viewport edge.

## 042 Ranked Languages by Census Population
Three black bars for Åland languages with value labels (25,986 etc.).
- Direct labels are good. Bars are huge (240px tall) for only three
  categories; reduce bar thickness and use a single accent.
- "Language" label is at the extreme left edge (x=14) while tick labels
  start at x=70; the title in the middle fights the long gap.
- "Other (residual category)" should be last by convention even if
  larger, and visually muted (grey).
- Plot width stretches to 1850px for 3 bars; constrain to ~900px max width.

## 043 Language Population Grouped Bars
Male/female grouped bars, toolbar with two selects, legend top right.
- Good: consistent toolbar and legend swatches adjacent to labels, same blue
  and orange as other grouped charts.
- Legend is flush right while selects are flush left; the title between is
  centered, creating three alignment axes. Align all to the left grid.
- Bar spacing between groups is wide and bars are very thick; narrow.
- Sex coded blue/orange is a poor choice (stereotyping aside, orange/blue
  is also the species palette); see unification notes.
- Add value labels on the shorter bars (Finnish).

## 044 Dendrogram
Horizontal dendrogram, cut off at the bottom and right (long labels like
"Saint Helena, Ascension and Tristan da Cunh…" are clipped).
- Layout is far taller than the viewport; the screenshot only shows
  Africa and part of the Americas. Either scale to fit or capture the
  scroll area (full page already requested).
- Leaf labels at 10px with 11px row spacing are dense and clipped.
- The left spine at x=16 is a long empty line; trim left margin.
- The caption runs as a 14px sentence in the top-left; use the shared
  caption style.

## 045 Circle Packing
Nested circles by continent with matching hues; very attractive and the
most visually distinct example.
- The outer root circle is clipped at the top and bottom of the viewport.
- Many countries are unlabeled; show labels for the top ~20 only.
- Group labels (Europe, Oceania) overlap their own circles and have low
  contrast; add a white halo (paint-order stroke).
- Continent colors again use the saturated categorical palette; keep, but
  tie to the shared continent palette used in 037.

## 046 Interactive Star Wars Network
Visually identical to 035 (same layout and positions).
- Capture a hover/selected-node state with labels and a neighbor highlight.
- The "Reset view" heading is the only title; add a real title
  ("Star Wars Episode IV character co-occurrence").
- Nodes are all black; color by faction or community.

## 047 D3 Color Scale Types
Five stacked color ramps in a narrow 375px column at the top center of an
otherwise empty 1920×1080 canvas.
- Only ~28% of the height is used; the strips are 14px tall with 8px tick
  labels. Scale up: taller swatches (32px+), tick labels ≥12px.
- Monospace scale names are a nice touch; keep them as the code-label style.
- Ordinal uses Category10 and the sequential uses Viridis, while the
  quantize/quantile bars use plain Blues: the quantile bar is mostly one
  dark blue, which communicates the idea but needs thresholds drawn on it.
- Caption is a long unbroken sentence; break into two lines with the
  thresholds as tick marks on the quantile strip.

## 048 D3 Color Scheme Gallery
Three columns (categorical, sequential, diverging) with 3 strips each.
- Good use of a 3-column grid and bold column headers.
- Strips are 10px tall and the descriptor text ("7 classes") is ~8px:
  unreadable. Increase strip height to ≥24px, descriptor to 12px.
- Content occupies the top 15% of the canvas; add vertical rhythm
  (24px gaps) and consider adding more schemes to fill the space.
- Scheme names in code font vs. headers in bold sans: acceptable, but
  keep the same pairing across 047/054/055.
- Categorical row mixes Category10, Set3 and Pastel1 without noting which
  is safe for text/marks.

## 049 Color Vision Deficiency Simulation
2×2 grid of mini scatterplots with Original, Protanopia, Deuteranopia and
Tritanopia, plus a checkbox for an alternative palette.
- Clear concept, well-bordered cards, and caption that honestly
  qualifies the simulation.
- Cards are small (~318×180) in a 1920 canvas; enlarge and use the width.
- The checkbox is bare, top left, with no label hierarchy; use the shared
  toolbar control. Capture the checked state too (shapes) to show the fix.
- Axes have no ticks or labels (fine for a demo) but the point colors
  have no legend naming what red/green/blue encode.
- Caption is 11px; raise to 12–13px.

## 050 Species Scatter Plot
Palmer penguins scatter with a top legend, centered title and
color+shape encoding (circle, square, triangle).
- Strong: redundant coding via shape and a colorblind-safe blue, orange,
  green palette.
- Plot spans edge to edge: points clip at the left (x=80) and right
  (x=1900) edges, and the title sits close to the legend. Add a 40px
  right margin and "nice" the x domain.
- Legend above the title is an unusual order; put title first, legend
  below or inline, left aligned.
- Dots are small (3px radius) with 1,000px of white between clusters; use
  r≈4–5 and 0.8 opacity to reveal overlap.
- Tick labels are 11px; y axis title is at x=35, far from the axis.

## 051 Accessible Scatter Plot
Same penguin scatter in black with an instruction line at top-left and
"No record selected." status at the bottom.
- Instruction text is 12px, left-aligned at the page edge, and detached
  from the title; move it into a caption below the title.
- All points are black, so species cannot be distinguished: this is the
  accessible version, so it should at least reuse the 050 encodings, and
  show a focus ring on a selected point (capture that state).
- The status bar at the bottom with a rule above is a good pattern;
  style it like a shared footer and give it a minimum height so the
  layout does not jump when a record is selected.
- Axis margins have the same edge clipping as 050.

## 052 Migrant Deaths Explorer
Natural Earth map with translucent black dots above a monthly bar chart.
- Strong composition: the map and timeline share a story. Dot overlap
  forms dense black clumps in the Sahara and Mexico; use additive/low
  opacity or a single warm accent (e.g. dark red) for incidents.
- No title, subtitle, or data source, and no legend for dot size
  (number dead/missing).
- Bars are mid-grey and fill nearly edge to edge; the x labels alternate
  between years and month names, which is confusing. Label years only.
- Chart is not linked visually to the map (no brush or highlight);
  capture a brushed state if the brush exists.
- Antarctica occupies ~8% of the map; drop it.

## 053 RIAA Music Format Streamgraph
Bold, large direct labels on a saturated streamgraph.
- Most expressive example in the set; the direct labels are great, but
  "CD" and "Cassette" are 150px+ and visually overpower the data. Cap font
  size around 48–64px and scale to the stream's thickness.
- Small streams (pink slivers, grey-purple) are unlabeled; the legend-less
  design relies on color matching that fails for the thin layers.
- Pink/orange/blue/purple/green are saturated, off-palette with the
  other examples; adopt the shared categorical palette or intentionally
  mute for the older formats and use brand-ish color only for streaming.
- Title is bold 14px top-left and subtitle 12px: this is the best
  title pattern in the collection and should be the shared standard.
- No y scale; add a faint dollar reference or annotate the 1999 peak.

## 054 Color-Scale Laboratory
County unemployment choropleth with histogram, Scale/Classes/Palette
selects and quantile classes in Inferno.
- Map and histogram share colors, a great linked pair. Histogram bars
  are colored by class, and the black lowest class is nearly invisible
  against the map's borders.
- Inferno's black end plus pale yellow reads as hostile; four classes also
  flatten the range. Use a lighter sequential like YlGnBu as the default
  and show Inferno as a selectable alternative.
- No legend: the histogram doubles as one but has no class boundary
  labels. Add break values.
- X axis runs 2–25 but data ends at ~17; trim the domain.
- Controls are centered, borderless and 12px; use the shared toolbar.
- The map touches the histogram (Florida tip near axis); add 24px gap.

## 055 Choropleth Color Design
County median income in Blues with a legend row and a select.
- Clean, legible; the nicest legend (circle swatches in one row) plus
  a "No income data" entry in grey. Make this the shared legend design.
- The select's arrow is detached from its text (wide empty select);
  size to content.
- Lightest class (<$25k) is nearly white and disappears into the page
  and into the white county borders; start the ramp at a 10–15% tint.
- Alaska/Hawaii inset is tucked bottom-left with no frame, and Alaska's
  Aleutians run off the left edge (x≈115); scale the inset.
- The map consumes the full height, touching the bottom edge.

## 056 Visual Encoding Laboratory
Grid of position, length, area, lightness rows for values A–H.
- Concept is clear and consistent: one blue throughout. The best use of
  a single hue in the collection.
- Controls ("Values", "Show values") are crammed in the top-left over the
  column labels, and the checkbox overlaps the "A" header. Add a header
  row with real spacing.
- Row labels are right-aligned small 12px text; the chart frame has
  extra left margin of 90px, so use a bolder label.
- The H circle nearly touches the right frame edge (x=1892 vs 1900).
- Lightness swatches use the same width as the bars, which is good; but the
  light end (A) is too pale against white: raise its floor.
- Capture "Show values" on so the numeric differences are visible.

---

# Unifying the collection visually

The examples show a clear stylistic evolution: early charts are bare black
SVG marks, mid-collection charts add a toolbar, legends and palette, and
late examples (053, 055, 056) are the most polished. The following steps
would make the set feel like one course.

## 1. Design tokens (one copy per example, same values)
- **Ink:** replace pure `#000` with `#1f2933` (text) and `#52606d`
  (secondary), with `#d9dee3` for rules/gridlines.
- **Accent:** a single default mark color (e.g. `#4e79a7`, already used in
  056/050) for charts with no categorical encoding; never default to black.
- **Categorical palette:** one 7-color CVD-safe palette (e.g. Okabe–Ito or
  the 050 blue/orange/green). Assign meaning once: species always keeps
  the same colors; continents always keep theirs (037/045); don't reuse
  species colors for sex (043) or rates (031/041).
- **Sequential ramp:** one blue ramp whose lightest step is visibly
  tinted (≥10%), reused in 034, 040, 055, 056.
- **Missing data:** a single grey (`#cfd4d9`) and one label ("No data").

## 2. Typography scale
- Title: bold 16–18px, left aligned, at the top-left (as in 053);
  subtitle 13px regular, muted; no centered titles.
- Axis tick labels ≥12px, axis titles 13px, annotations 12px; nothing
  at 8–11px (047, 048, 044, 031).
- Monospace only for code names (047, 048, 054).

## 3. Shared controls and legends
- A `Toolbar` pattern (flex row, 12px muted labels above or inline,
  bordered selects sized to content, consistent checkbox/radio style)
  replacing the bare controls in 032, 036, 041, 046, 049, 056.
- A single legend pattern: row of circle or square swatches (055's style),
  placed under the title, left aligned; no clipping (032) and never at
  the page bottom (031).
- A footer pattern: data source + credit at 12px muted at the bottom
  left, in every example (currently only some have it).

## 4. Layout and margins
- A common frame: 24–32px outer padding, title block, toolbar, plot, then
  footer; max plot width of ~1100px for 1–3 category charts (042, 043)
  so bars don't balloon.
- Standard margins `{top: 24, right: 32, bottom: 48, left: 64}` so axis
  titles are never flush with the viewport edge (001–003, 041, 042, 050).
- Fit-to-viewport sizing: nothing should be clipped at 1920×1080
  (024, 037, 038, 044, 045) or touch the bottom edge (054, 055).
- Bar padding ~0.2–0.3 and dot radius 4–5 across examples.

## 5. Interaction states in screenshots
- Extend `scripts/capture-screenshots.mjs` with per-example setup
  steps (hover a point, open a tooltip, check "Show values", brush)
  so interactive examples (009–012, 018, 022, 023, 041, 046, 049, 051)
  show their topic. Consider two captures for toggle examples.
- Fix the typo'd `sreenshots` output directory when convenient.

## 6. Implementation approach
- Because numbered examples must be self-contained, ship the tokens as a
  small `theme.css` / `theme.ts` that is **copied** into each example
  (like `useDimensions.ts`) from a template in the example-creation
  skill, rather than imported across examples.
- Add a visual checklist to `.pi/skills/example-creation/SKILL.md`
  (tokens used, title style, tick size ≥12px, no clipping, legend/controls
  pattern) and a screenshot review step to the CI/validation docs.
- Roll out in order of impact: (1) replace black with ink/accent,
  (2) left-aligned titles, (3) toolbars/legends, (4) margins, (5) palette
  consistency.
