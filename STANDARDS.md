# Standaarden-toetsing: Geboorteaangifte API

Legt vast tegen welke standaarden `geboorteaangifte-openapi.yaml` is getoetst, en hoe.

| Standaard | Versie | Status | Conformiteitstoets | Datum getoetst | Rationale |
|---|---|---|---|---|---|
| OpenAPI Specification | 3.0.3 | Verplicht | Automatisch, CI: `.github/workflows/oas3-validatie.yml` (`mise run validate-oas-spec`, Redocly CLI `lint`) | Elke CI-run | Machineleesbaar contract. |
| NL API Design Rules (Logius) | `ADR_VERSION` in [`mise.toml`](mise.toml) | Verplicht voor overheids-API's | Automatisch, CI: `.github/workflows/api-design-rules.yml` (`mise run validate-nl-api-design-rules`, DON Checker). Nog niet blokkerend. | nog niet | Aansluiting bij de Nederlandse API-strategie. |

## Workflows

| Workflow | Doel | Tool |
|---|---|---|
| `.github/workflows/oas3-validatie.yml` | Is de spec een geldig OpenAPI 3.0-document? | [Redocly CLI](https://redocly.com/docs/cli/) (`lint`) |
| `.github/workflows/api-design-rules.yml` | Voldoet de spec aan de NL API Design Rules? | [DON Checker](https://developer.overheid.nl/kennisbank/api-ontwikkeling/tools/api-design-rules-linter) |
| `.github/workflows/publiceer-documentatie.yml` | Publiceert de Redoc-documentatie naar GitHub Pages. | Redocly CLI (`build-docs`) |

Versies staan vastgepind in [`mise.toml`](mise.toml); [Renovate](renovate.json) opent wekelijks PR's.
