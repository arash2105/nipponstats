# NipponStats — Best National Statistics Site

A complete, original, working national statistics site for Japan. It runs in a
web browser from static files with no network request, on desktop and on a
phone. Made for the Make.fun competition
`best-national-statistics-site-20261126-0539`.

## What it is

- Overview with headline indicators (population, GDP, inflation, unemployment)
- Population and demographics (trend line chart, age donut chart, life expectancy)
- Economy (GDP sector bar chart, growth, trade highlights)
- Health and education (life expectancy, literacy, healthcare spending)
- Environment and energy (CO2 per capita, renewables, 2050 target)
- Prefectures and regions (searchable, sortable table of 10 prefectures)

Every page is reached by a link. The year selector (2020–2024) updates the
figures. All charts are inline SVG drawn by the site's own code; all figures
are real published figures (World Bank, Statistics Bureau of Japan, Cabinet
Office) with the source and year shown on the page.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`.

## License

MIT. See LICENSE.
