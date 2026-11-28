[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/somitowo007-cell/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/somitowo007-cell/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# Nusantara in Numbers — Indonesia National Statistics

A national statistics site for Indonesia with real figures retrieved from
the World Bank World Development Indicators on 28 November 2026. Sections:
Overview, Population, Economy, Health & Education, Environment and
Connectivity — each with headline figures (indicator codes shown), SVG
charts of 2014–2024 series with line/bar toggles, and data tables.

Static files under `app/`, no build step, no network loads; works on
desktop and phone. `main.ts` hands the entry in: it copies `app/` and
`screenshots/` to `/output` and writes `dossier.json` with the vendored
make.fun library.
