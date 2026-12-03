# Kwaliteitseisen

Eisen aan de specificatie en het beheer ervan.

| # | Eis | Toets |
|---|---|---|
| K1 | De spec is een geldig OpenAPI 3.0-document zonder waarschuwingen. | CI: `oas3-validatie` |
| K2 | De spec voldoet aan de NL API Design Rules (versie in `mise.toml`) zonder fouten of waarschuwingen. | CI: `api-design-rules` |
| K3 | Foutresponses zijn `application/problem+json` met een stabiele `code`. | CI en review |
| K4 | Voorbeelden bevatten geen echte persoonsgegevens (alleen `example.nl`). | Review |
| K5 | Wijzigingen verlopen via een PR. Een architectuurbesluit krijgt een ADR in `docs/adr/`. | Review |
| K6 | `info.version` volgt semantische versionering. Zolang er geen client is aangesloten geldt `0.x`. | Review |
| K7 | De documentatie (Redoc) is gepubliceerd en past bij de spec op `main`. | CI: `publiceer-documentatie` |
| K8 | `docs/context.md` noemt de actuele stand-datum en spec-versie; bij een release van de spec (nieuwe `info.version`) wordt dat gecontroleerd. | Review |
