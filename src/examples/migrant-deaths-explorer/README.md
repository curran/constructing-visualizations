# Migrant Deaths Explorer

A course rewrite of [Migrant Deaths Linked Views with Fast Brushing](https://vizhub.com/viz/a95f227912474d4a9bbe88a3c6c33ab9).
The page shows a world map above a monthly histogram, with one resize
observer per container. Brush the histogram to filter the map; clear the
brush to restore all mappable incidents. The histogram always shows the full
timeline. There are no other controls. A short note under the histogram
states what a circle is, that the record is incomplete, and the source; the
count of unmapped records is in the map's accessible description.

Before running or packaging this example, fetch the local snapshot from the
repository root:

```sh
node public/datasets/migrant-deaths/fetch-migrant-deaths.mjs
```

The historical CSV is intentionally unbundled. A clean checkout without the
file will fail dataset-presence validation. Do not commit it or publish a
packaged copy until the [dataset review](../../../docs/data-reviews/migrant-deaths.md)
is resolved.

Source: IOM's Missing Migrants Project, Curran Kelleher's October 2019
archived subset. Map geometry: Natural Earth. Each mapped circle is a recorded
incident; totals are reported dead and missing, not a comprehensive count.
The histogram includes dated records even without usable map coordinates.
