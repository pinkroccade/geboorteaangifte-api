# Standaarden-toetsing: Geboorteaangifte API

Legt vast tegen welke standaarden `geboorteaangifte-openapi.yaml` is getoetst, en hoe.

| Standaard | Versie | Status | Conformiteitstoets | Datum getoetst | Rationale |
|---|---|---|---|---|---|
| OpenAPI Specification | 3.0.3 | Verplicht | Automatisch, CI: `.github/workflows/oas3-validatie.yml` (`mise run validate-oas-spec`, Redocly CLI `lint`) | Elke CI-run | Machineleesbaar contract. |
| NL API Design Rules (Logius) | `ADR_VERSION` in [`mise.toml`](mise.toml) | Verplicht voor overheids-API's | Automatisch, CI: `.github/workflows/api-design-rules.yml` (`mise run validate-nl-api-design-rules`, DON Checker). Nog niet blokkerend. | nog niet | Aansluiting bij de Nederlandse API-strategie. |
| Regeling verklaring arts/verloskundige (BWBR0007014) | geldend vanaf 2020-01-01 | Gezaghebbende bron voor de inhoud | Handmatig, bij review van `docs/datamodel.md` (kolom Bron) | 2026-12-02 | Bepaalt welke gegevens de artsenverklaring bevat. Zie [`docs/bronnen/`](docs/bronnen/README.md). |
| Logisch ontwerp BRP (RvIG) | 2026.Q3 | Verplicht voor veldkeuze en formaat | Handmatig: elk veld verwijst naar een rubriek (`x-brp-rubriek`) | 2026-12-02 | Aansluiting op inschrijving in de BRP (o.a. bericht Tb01). |
| NL GOV-profiel voor CloudEvents (Logius) | 1.1 (definitief 2026-03-17) | Optioneel, voor het gegevensarme event | Nog niet getoetst | nog niet | Notified-poll: het event bevat geen persoonsgegevens en verwijst via `dataref` naar de verklaring. |

## Workflows

| Workflow | Doel | Tool |
|---|---|---|
| `.github/workflows/oas3-validatie.yml` | Is de spec een geldig OpenAPI 3.0-document? | [Redocly CLI](https://redocly.com/docs/cli/) (`lint`) |
| `.github/workflows/api-design-rules.yml` | Voldoet de spec aan de NL API Design Rules? | [DON Checker](https://developer.overheid.nl/kennisbank/api-ontwikkeling/tools/api-design-rules-linter) |
| `.github/workflows/publiceer-documentatie.yml` | Publiceert de Redoc-documentatie naar GitHub Pages. | Redocly CLI (`build-docs`) |

Versies staan vastgepind in [`mise.toml`](mise.toml); [Renovate](renovate.json) opent wekelijks PR's.
