# Population hierarchy

The visualization shows population of matched countries and areas in 2023. Population values come from World Bank World Development Indicators (SP.POP.TOTL); geographic hierarchy comes from UN M49. Countries and areas without matched usable values are omitted, not treated as zero. The data model retains the missing codes for audit. The displayed view contains its title, a compact region key and the hierarchy visualization.

## Labels

Labels are measured with the rendered font before placement (`placeCircleLabels.ts`). A region label takes the highest position inside its circle that clears every child circle, falls back to just above the circle when that space is on screen and clear of other regions, and is otherwise omitted; the region key still identifies it by color. A country label is drawn only when its measured box fits inside the country's circle. Placement never changes the pack layout, so areas stay proportional to population.
