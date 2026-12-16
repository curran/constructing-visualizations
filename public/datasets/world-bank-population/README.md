# World Bank population and demographic indicators

**Population and demographic indicators by country and aggregate, 1960–2024, from the World Bank's World Development Indicators (WDI).**

This directory was previously named `un-wpp-2024`. The first generator tried to download the UN World Population Prospects 2024 CSV; that download was unavailable, and the file has always been built from the World Bank API instead. The name now says where the numbers come from.

---

## Dataset File

| File | Size | Rows |
|---|---|---|
| `world_bank_population.csv` | ~1.9 MB | 16,965 rows (261 countries, areas and aggregates × 65 years) × 14 columns |

The 261 identifiers include aggregates such as `WLD` (World), regions and income groups such as `LMY`. Their codes look like country codes; examples that rank or sum countries must exclude them (the course examples join to the UN M49 hierarchy to do so).

`median_age` is not available from the World Bank API and is left empty. `region` and `subregion` come from the ISO-3166 regional codes table, not from UN M49, and are empty for aggregates.

---

## Schema (14 columns)

| # | Column | Type | Description | Sample Value |
|---|---|---|---|---|
| 1 | `iso_code` | string | ISO3 country code, or a World Bank aggregate code | `IND` |
| 2 | `location` | string | Country or area name (the code when no name is known) | `India` |
| 3 | `region` | string | ISO-3166 region | `Asia` |
| 4 | `subregion` | string | ISO-3166 sub-region | `Southern Asia` |
| 5 | `year` | number | Year | `2023` |
| 6 | `total_population` | number | Total population (persons) | `1438069596` |
| 7 | `pop_male` | number | Male population (persons) | |
| 8 | `pop_female` | number | Female population (persons) | |
| 9 | `median_age` | number | Always empty (not in WDI) | |
| 10 | `birth_rate` | number | Crude birth rate (per 1,000) | |
| 11 | `death_rate` | number | Crude death rate (per 1,000) | |
| 12 | `life_expectancy` | number | Life expectancy at birth (years) | |
| 13 | `fertility_rate` | number | Total fertility rate | |
| 14 | `urban_pct` | number | Urban population (% of total) | |

Population counts are persons, as WDI reports them, not thousands.

---

## Methodology

### Source
```
https://api.worldbank.org/v2/country/all/indicator/{indicator_id}?format=json
```

### Indicators used (World Bank WDI)

| World Bank ID | Column |
|---|---|
| `SP.POP.TOTL` | total_population |
| `SP.POP.TOTL.MA.IN` | pop_male |
| `SP.POP.TOTL.FE.IN` | pop_female |
| `SP.DYN.LE00.IN` | life_expectancy |
| `SP.DYN.CBRT.IN` | birth_rate |
| `SP.DYN.CDRT.IN` | death_rate |
| `SP.DYN.TFRT.IN` | fertility_rate |
| `SP.URB.TOTL.IN.ZS` | urban_pct |

### Processing steps

1. **Fetch region metadata** from the ISO-3166 regional codes table (`lukes/ISO-3166-Countries-with-Regional-Codes` on GitHub).
2. **For each indicator**, call the World Bank API with `per_page=20000` and `date=1960:2024`.
3. **Parse the JSON responses** and index them by `iso3_year`.
4. **Merge** all indicators into one wide row per identifier and year.
5. **Write the CSV** with 14 columns.

### Regenerate

```bash
cd public/datasets/world-bank-population
npm install
node fetch-world-bank-population.mjs
```

Regenerating fetches the current WDI release, so values can differ from the checked-in snapshot. The course's reviewed totals (`docs/data-reviews/m49-population.md`) and unit tests are pinned to the checked-in file.

---

## License and credit

World Development Indicators, The World Bank. World Bank open data is published under the Creative Commons Attribution 4.0 license (CC BY 4.0); confirm the current terms at the World Bank's data catalog before redistribution. Region names come from the ISO-3166 regional codes table on GitHub; check that repository's license as well.
