# M49 population hierarchy for example 037

**Use 2023 population in persons for a treemap of matched countries and areas.** The checked-in population generator `public/datasets/world-bank-population/fetch-world-bank-population.mjs` reads World Bank WDI indicator `SP.POP.TOTL`. Credit WDI for observations and UN M49 for the hierarchy. Label the root “Population of matched countries and areas, 2023.”

| M49 region | Sum of matched leaf populations |
| ---------- | ------------------------------: |
| Africa     |                   1,478,961,489 |
| Americas   |                   1,034,627,795 |
| Asia       |                   4,740,398,099 |
| Europe     |                     739,077,966 |
| Oceania    |                      45,768,939 |
| **Root**   |               **8,038,834,288** |

At `c3f3400` the hierarchy has 279 unique M49 codes and zero unresolved parent codes. All 249 ISO3-bearing rows are leaves with unique ISO3 identifiers. The 2023 population file has 261 rows and 261 distinct identifiers. The exact join includes 215 leaves and excludes 46 population-side identifiers, including WLD, regional/income aggregates and unmatched areas such as XKX. Matching by country name would introduce an unreviewed concordance.

34 hierarchy leaves have no matched observation: ALA, AIA, ATA, BES, BVT, IOT, CXR, CCK, COK, FLK, GUF, ATF, GLP, GGY, HMD, VAT, JEY, MTQ, MYT, MSR, NIU, NFK, PCN, REU, BLM, SHN, SPM, SGS, SJM, TWN, TKL, UMI, WLF and ESH. Retain matched territories once, expose missing coverage and never assign missing leaves zero inhabitants. Assign area only from matched leaves and derive each parent by summation. The five region values reconcile exactly to the root.

The population file was reviewed as `public/datasets/un-wpp-2024/un_wpp_2024.csv`; it was renamed to `world-bank-population/world_bank_population.csv` on 2026-12-15 without changing its contents.

## Reproduction

Run from the repository root with DuckDB SQL. Preserve leading zeros on M49 parent/child codes.

```sql
CREATE VIEW hierarchy AS SELECT * FROM read_csv(
  'public/datasets/un-m49/un_m49_hierarchy.csv', all_varchar=true);
CREATE VIEW leaves AS SELECT * FROM hierarchy WHERE iso_alpha3 IS NOT NULL;
CREATE VIEW population AS SELECT iso_code, CAST(total_population AS BIGINT) AS people
FROM read_csv('public/datasets/world-bank-population/world_bank_population.csv', all_varchar=true)
WHERE year='2023';
SELECT count(*), count(DISTINCT m49_code) FROM hierarchy;
SELECT child.* FROM hierarchy child ANTI JOIN hierarchy parent
ON child.parent_m49=parent.m49_code WHERE child.parent_m49 IS NOT NULL;
SELECT count(*), count(DISTINCT iso_alpha3) FROM leaves;
SELECT count(*), count(DISTINCT iso_code) FROM population;
SELECT region_name, count(*), sum(people) FROM leaves JOIN population
ON iso_alpha3=iso_code WHERE people IS NOT NULL GROUP BY ROLLUP(region_name);
SELECT iso_alpha3 FROM leaves ANTI JOIN population ON iso_alpha3=iso_code ORDER BY 1;
SELECT iso_code FROM population ANTI JOIN leaves ON iso_alpha3=iso_code ORDER BY 1;
```
