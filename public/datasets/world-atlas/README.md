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
