export const legendLabel = 'Species';
export const legendLabelHeight = 24;
export const legendWidth = 144;
export const legendTickSpacing = 24;
export const legendTickPadding = 14;
export const legendDotRadius = 7;
export const legendFontSize = 14;

export const legendTicksTransform = `translate(${legendDotRadius}, ${
  legendLabelHeight + legendTickSpacing / 2
})`;
export const legendHeight = (tickCount: number) =>
  legendLabelHeight + tickCount * legendTickSpacing;
