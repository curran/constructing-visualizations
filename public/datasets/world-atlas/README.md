# World Atlas land

Run npm ci (or npm run prepare:atlas after a scriptless install).
The installer copies the unmodified land-110m.json and land-10m.json
from world-atlas 2.0.2 to this directory for local serving and packaging.
The two examples request only their respective resolution.

Source: https://github.com/topojson/world-atlas (ISC), Natural Earth
public-domain land at 1:110 million and 1:10 million. These are map
scales, not positional accuracy. Site markers are independent of the
generalized coastline and refer to nesting islands, not individual birds.
Study locations: Gorman et al. (2014), https://doi.org/10.1371/journal.pone.0090081

## Regional geometry and attribution

SCAR Antarctic Digital Database, [High resolution vector polygons of the
Antarctic coastline, 7.12](https://data.bas.ac.uk/items/13c4d2f1-8903-4d7f-8977-592121975554/),
distributed by British Antarctic Survey under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
The bundled palmer.json is a modified extract. Run npm run refresh:palmer
with curl and npx to reproject to WGS84, crop, simplify at 45 m, round,
drop attributes and orient rings for D3. No download needed for normal builds.

World Atlas 10m groups the four locations on one polygon. Clear SCAR detail
to compare it with the extract at identical scale. The island label anchors
are illustrative interior points, not nest GPS fixes. The field paper's
whole-minute coordinates are too coarse at this scale. The station uses
https://www.nsf.gov/od/opp/ail/palmer-station . Biscoe refers to the study
island at Biscoe Point. The tests require four separate land polygons.
