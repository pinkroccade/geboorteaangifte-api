# Geboorteaangifte API

OpenAPI-specificatie voor het doen van geboorteaangifte bij een gemeente.

> **Status: concept (`0.1.0-concept`).** Er zijn nog geen operaties of datamodel vastgesteld.

## Inhoud

- [`geboorteaangifte-openapi.yaml`](geboorteaangifte-openapi.yaml): de API-specificatie (OpenAPI 3.0.3).
- [`GLOSSARY.md`](GLOSSARY.md): domeinbegrippen.
- [`STANDARDS.md`](STANDARDS.md): welke standaarden zijn gebruikt en hoe getoetst.
- [`docs/kwaliteitseisen.md`](docs/kwaliteitseisen.md): kwaliteitseisen aan de spec en het beheer ervan.
- [`docs/adr/`](docs/adr/): architectuurbeslissingen.

## Validatie (CI)

- [`oas3-validatie.yml`](.github/workflows/oas3-validatie.yml): geldig OpenAPI 3.0?
- [`api-design-rules.yml`](.github/workflows/api-design-rules.yml): voldoet het aan de
  [NL API Design Rules](https://developer.overheid.nl/kennisbank/api-ontwikkeling/standaarden/api-design-rules/)?
  Tijdelijk niet blokkerend.
- [`publiceer-documentatie.yml`](.github/workflows/publiceer-documentatie.yml): Redoc-documentatie naar GitHub Pages.

Tool- en standaardversies staan vast in [`mise.toml`](mise.toml); Renovate houdt ze bij.

```shell
mise run validate-all
```

## Open punten

Open punten staan als issues in deze repo.

## Licentie

EUPL-1.2, zie [`LICENSE.md`](LICENSE.md).
