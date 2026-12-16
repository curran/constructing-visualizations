# Quantized Voronoi Tooltip

Chapter 9 connects the FRED multi-line chart to the nearest-point interaction from lesson 012. Move along the two lines, then change the cell width from 4 to 40 pixels. Each pointer position in a cell selects the observation nearest its center. Larger cells reduce the number of lookups but can select a different point than an exact nearest-neighbor query. The highlight anchors to the original observation.

The hook stores the pointer's cell, not its position, together with the grid that produced it. While the pointer stays in one cell the stored state does not change, so React skips rendering the chart; it renders once per cell crossed. A new size, cell size or set of samples builds a new grid, and a cell from the old grid is ignored.

Distances are in plot pixels. Only finite dated rates participate. At exact ties, Delaunay’s nearest-point search uses the same starting sample for the readout and the overlay. An empty dataset or pointer outside the plot yields no hit. Resizing and changing cell size rebuild the lookup. Missing rates form gaps in their series.
