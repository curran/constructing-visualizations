import { NodesAndLinks } from './nodes-and-links/NodesAndLinks';
import { SideBySideViews } from './side-by-side-views/SideBySideViews';
import { GroupingAndSummarizingData } from './grouping-and-summarizing-data/GroupingAndSummarizingData';
import { CleaningAndFilteringData } from './cleaning-and-filtering-data/CleaningAndFilteringData';
import { PalmerPenguinsIslands } from './palmer-penguins-islands/PalmerPenguinsIslands';
import { SimpleWorldMap } from './simple-world-map/SimpleWorldMap';
import type { ComponentType } from 'react';
import { PseudoScatterPlot } from './pseudo-scatter-plot/PseudoScatterPlot';
import { PseudoBarChart } from './pseudo-bar-chart/PseudoBarChart';
import { PseudoLineChart } from './pseudo-line-chart/PseudoLineChart';
import { RespondingToResize } from './responding-to-resize/RespondingToResize';
import { ResponsivePseudoScatterPlot } from './responsive-pseudo-scatter-plot/ResponsivePseudoScatterPlot';
import { LoadingAndSummarizingData } from './loading-and-summarizing-data/LoadingAndSummarizingData';
import { ScatterplotBasic } from './scatterplot-basic/ScatterplotBasic';
import { ScatterPlot } from './scatter-plot/ScatterPlot';
import { ClickableCircles } from './clickable-circles/ClickableCircles';
import { Hovering } from './hovering/Hovering';
import { Tooltips } from './tooltips/Tooltips';
import { VanillaTooltips } from './vanilla-tooltips/VanillaTooltips';
import { InteractiveColorLegend } from './interactive-color-legend/InteractiveColorLegend';
import { ScatterPlotWithMenus } from './scatter-plot-with-menus/ScatterPlotWithMenus';
import { ScatterPlotExplorer } from './scatter-plot-explorer/ScatterPlotExplorer';
import { SpeciesBarChart } from './species-bar-chart/SpeciesBarChart';
import { ScatterPlotAndBarChart } from './scatter-plot-and-bar-chart/ScatterPlotAndBarChart';
import { BrushScatterToBars } from './brush-scatter-to-bars/BrushScatterToBars';
import { SingleHistogram } from './single-histogram/SingleHistogram';
import { BasicHistogram } from './basic-histogram/BasicHistogram';
import { SmallMultiplesHistograms } from './small-multiples-histograms/SmallMultiplesHistograms';

import { HistogramWithBrushing } from './histogram-with-brushing/HistogramWithBrushing';
import { CrossfilteredHistograms } from './crossfiltered-histograms/CrossfilteredHistograms';
import { CrossfilteringRecordsTable } from './crossfiltering-records-table/CrossfilteringRecordsTable';

import { LabeledMarksAndChannels } from './labeled-marks-and-channels/LabeledMarksAndChannels';
import { RankedPopulationBarChart } from './ranked-population-bar-chart/RankedPopulationBarChart';
import { GroupedBarChart } from './grouped-bar-chart/GroupedBarChart';
import { StackedBarChart } from './stacked-bar-chart/StackedBarChart';
import { NormalizedStackedBarChart } from './normalized-stacked-bar-chart/NormalizedStackedBarChart';
import { SimpleLineChart } from './simple-line-chart/SimpleLineChart';
import { MultiLineChart } from './multi-line-chart/MultiLineChart';
import { StackedAreaAndStreamgraph } from './stacked-area-and-streamgraph/StackedAreaAndStreamgraph';

import { SimpleCountyMap } from './simple-county-map/SimpleCountyMap';
import { CountyChoropleth } from './county-choropleth/CountyChoropleth';
import { ForceDirectedNetwork } from './force-directed-network/ForceDirectedNetwork';
import { TreeOfWorldCountries } from './tree-of-world-countries/TreeOfWorldCountries';
import { Treemap } from './treemap/Treemap';
import { ScatterplotMatrix } from './scatterplot-matrix/ScatterplotMatrix';
import { ParallelCoordinatesWithBrushing } from './parallel-coordinates-with-brushing/ParallelCoordinatesWithBrushing';
import { CoordinatedMapTimeHistogram } from './coordinated-map-time-histogram/CoordinatedMapTimeHistogram';
import { QuantizedVoronoiTooltip } from './quantized-voronoi-tooltip/QuantizedVoronoiTooltip';
import { RankedLanguagesByCensusPopulation } from './ranked-languages-by-census-population/RankedLanguagesByCensusPopulation';
import { LanguagePopulationGroupedBars } from './language-population-grouped-bars/LanguagePopulationGroupedBars';
import { Dendrogram } from './dendrogram/Dendrogram';
import { CirclePacking } from './circle-packing/CirclePacking';

import { InteractiveStarWarsNetwork } from './interactive-star-wars-network/InteractiveStarWarsNetwork';

import { ColorScaleTypes } from './color-scale-types/ColorScaleTypes';

import { ColorSchemeGallery } from './color-scheme-gallery/ColorSchemeGallery';

import { ColorVisionSimulation } from './color-vision-simulation/ColorVisionSimulation';

import { SpeciesScatterPlot } from './species-scatter-plot/SpeciesScatterPlot';

import { AccessibleScatterPlot } from './accessible-scatter-plot/AccessibleScatterPlot';

import { MigrantDeathsExplorer } from './migrant-deaths-explorer/MigrantDeathsExplorer';

import { MusicStreamgraph } from './riaa-music-format-streamgraph/MusicStreamgraph';

import { ColorScaleLaboratory } from './color-scale-laboratory/ColorScaleLaboratory';

import { ChoroplethColorDesign } from './choropleth-color-design/ChoroplethColorDesign';

import { VisualEncodingLaboratory } from './visual-encoding-laboratory/VisualEncodingLaboratory';

export interface Example {
  id: string;
  name: string;
  component: ComponentType;
}

export const examples: Example[] = [
  {
    id: '1',
    name: 'Pseudo Scatter Plot',
    component: PseudoScatterPlot,
  },
  {
    id: '2',
    name: 'Pseudo Bar Chart',
    component: PseudoBarChart,
  },
  {
    id: '3',
    name: 'Pseudo Line Chart',
    component: PseudoLineChart,
  },
  {
    id: '4',
    name: 'Responding to Resize',
    component: RespondingToResize,
  },
  {
    id: '5',
    name: 'Responsive Pseudo Scatter Plot',
    component: ResponsivePseudoScatterPlot,
  },
  {
    id: '6',
    name: 'Loading and Summarizing Data',
    component: LoadingAndSummarizingData,
  },
  {
    id: '7',
    name: 'Basic Scatter Plot',
    component: ScatterplotBasic,
  },
  {
    id: '8',
    name: 'Scatter Plot',
    component: ScatterPlot,
  },
  {
    id: '9',
    name: 'Clickable Circles',
    component: ClickableCircles,
  },
  {
    id: '10',
    name: 'Hovering',
    component: Hovering,
  },
  {
    id: '11',
    name: 'Tooltips',
    component: Tooltips,
  },
  {
    id: '12',
    name: 'Vanilla Tooltips',
    component: VanillaTooltips,
  },
  {
    id: '13',
    name: 'Interactive Color Legend',
    component: InteractiveColorLegend,
  },
  {
    id: '14',
    name: 'Scatter Plot with Menus',
    component: ScatterPlotWithMenus,
  },
  {
    id: '15',
    name: 'Scatter Plot Explorer',
    component: ScatterPlotExplorer,
  },
  {
    id: '16',
    name: 'Species Bar Chart',
    component: SpeciesBarChart,
  },
  {
    id: '17',
    name: 'Scatter Plot and Bar Chart',
    component: ScatterPlotAndBarChart,
  },
  {
    id: '18',
    name: 'Brush Scatter to Bars',
    component: BrushScatterToBars,
  },
  {
    id: '19',
    name: 'Interactive Histogram',
    component: SingleHistogram,
  },
  {
    id: '20',
    name: 'Basic Histogram',
    component: BasicHistogram,
  },
  {
    id: '21',
    name: 'Small Multiples of Histograms',
    component: SmallMultiplesHistograms,
  },
  {
    id: '22',
    name: 'Histogram with Brushing',
    component: HistogramWithBrushing,
  },
  {
    id: '23',
    name: 'Crossfiltered Histograms',
    component: CrossfilteredHistograms,
  },
  {
    id: '24',
    name: 'Matching Records Table',
    component: CrossfilteringRecordsTable,
  },
  {
    id: '25',
    name: 'Labeled Marks and Channels',
    component: LabeledMarksAndChannels,
  },
  {
    id: '26',
    name: 'Ranked Population Bar Chart',
    component: RankedPopulationBarChart,
  },
  { id: '27', name: 'Grouped Bar Chart', component: GroupedBarChart },
  { id: '28', name: 'Stacked Bar Chart', component: StackedBarChart },
  {
    id: '29',
    name: 'Normalized Stacked Bar Chart',
    component: NormalizedStackedBarChart,
  },
  { id: '30', name: 'Simple Line Chart', component: SimpleLineChart },
  { id: '31', name: 'Multiple-Line Chart', component: MultiLineChart },
  {
    id: '32',
    name: 'Stacked Area and Streamgraph',
    component: StackedAreaAndStreamgraph,
  },
  {
    id: '57',
    name: 'Simple World Map',
    component: SimpleWorldMap,
  },
  {
    id: '58',
    name: 'Palmer Penguins Islands',
    component: PalmerPenguinsIslands,
  },
  { id: '33', name: 'Simple County Map', component: SimpleCountyMap },
  { id: '34', name: 'County Choropleth', component: CountyChoropleth },
  { id: '35', name: 'Force-Directed Network', component: ForceDirectedNetwork },
  {
    id: '36',
    name: 'Tree of World Countries',
    component: TreeOfWorldCountries,
  },
  { id: '37', name: 'Treemap', component: Treemap },
  { id: '38', name: 'Scatterplot Matrix', component: ScatterplotMatrix },
  {
    id: '39',
    name: 'Parallel Coordinates with Brushing',
    component: ParallelCoordinatesWithBrushing,
  },
  {
    id: '40',
    name: 'Coordinated Map and Time Histogram',
    component: CoordinatedMapTimeHistogram,
  },
  {
    id: '41',
    name: 'Quantized Voronoi Tooltip',
    component: QuantizedVoronoiTooltip,
  },
  // prettier-ignore
  { id: '42', name: 'Ranked Languages by Census Population', component: RankedLanguagesByCensusPopulation },
  // prettier-ignore
  { id: '43', name: 'Language Population Grouped Bars', component: LanguagePopulationGroupedBars },
  { id: '44', name: 'Dendrogram', component: Dendrogram },
  { id: '45', name: 'Circle Packing', component: CirclePacking },
  {
    id: '46',
    name: 'Interactive Star Wars Network',
    component: InteractiveStarWarsNetwork,
  },
  { id: '47', name: 'D3 Color Scale Types', component: ColorScaleTypes },
  { id: '48', name: 'D3 Color Scheme Gallery', component: ColorSchemeGallery },
  {
    id: '49',
    name: 'Color Vision Deficiency Simulation',
    component: ColorVisionSimulation,
  },
  { id: '50', name: 'Species Scatter Plot', component: SpeciesScatterPlot },
  {
    id: '51',
    name: 'Accessible Scatter Plot',
    component: AccessibleScatterPlot,
  },
  {
    id: '52',
    name: 'Migrant Deaths Explorer',
    component: MigrantDeathsExplorer,
  },
  {
    id: '53',
    name: 'RIAA Music Format Streamgraph',
    component: MusicStreamgraph,
  },
  {
    id: '54',
    name: 'Color-Scale Laboratory',
    component: ColorScaleLaboratory,
  },
  {
    id: '55',
    name: 'Choropleth Color Design',
    component: ChoroplethColorDesign,
  },
  {
    id: '56',
    name: 'Visual Encoding Laboratory',
    component: VisualEncodingLaboratory,
  },
  {
    id: '59',
    name: 'Cleaning and Filtering Data',
    component: CleaningAndFilteringData,
  },
  {
    id: '60',
    name: 'Grouping and Summarizing Data',
    component: GroupingAndSummarizingData,
  },
  {
    id: '61',
    name: 'Side-by-Side Views',
    component: SideBySideViews,
  },
  {
    id: '62',
    name: 'Nodes and Links',
    component: NodesAndLinks,
  },
];

export const examplesMap = new Map(examples.map((ex) => [ex.id, ex]));

export const defaultExample = '1';
