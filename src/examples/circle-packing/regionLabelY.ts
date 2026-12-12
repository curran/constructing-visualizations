import {
  boxClears,
  boxInside,
  labelBox,
  labelGap,
  labelHeight,
  type Circle,
} from './labelGeometry.ts';

const scanStep = 2;

// Highest y inside the region circle where the label clears every child.
function insideY(region: Circle, width: number) {
  const children = region.children ?? [];
  const top = region.y - region.r + labelHeight;
  for (let y = top; y <= region.y; y += scanStep) {
    const box = labelBox(region.x, y, width);
    if (boxInside(box, region) && children.every((c) => boxClears(box, c)))
      return y;
  }
  return null;
}

// Just above the region circle, if on screen and clear of other regions.
function aboveY(
  region: Circle,
  width: number,
  regions: Circle[],
  frame: Circle,
) {
  const y = region.y - region.r - labelHeight / 2 - labelGap;
  const box = labelBox(region.x, y, width);
  const onScreen = box.y0 >= 0 && box.x0 >= 0 && box.x1 <= frame.x * 2;
  const others = regions.filter((other) => other !== region);
  return onScreen && others.every((c) => boxClears(box, c)) ? y : null;
}

export const regionLabelY = (
  region: Circle,
  width: number,
  regions: Circle[],
  frame: Circle,
) => insideY(region, width) ?? aboveY(region, width, regions, frame);
