# Geboorteaangifte API

OpenAPI-specificatie voor het doen van geboorteaangifte bij een gemeente.

> **Status: concept (`0.2.0-concept`).** Eerste voorstel voor informatiemodel en koppelvlak, ter review door leveranciers. Zie [`docs/datamodel.md`](docs/datamodel.md).

**Nieuw hier?** Lees [`docs/context.md`](docs/context.md): welk probleem dit oplost, wat de status is en hoe je feedback geeft, met leeswijzer voor gemeente/VNG, architect, productowner en leverancier.

Drie onderdelen, bewust gescheiden:

1. het **informatieobject**: het digitale equivalent van de papieren artsenverklaring, vast te stellen in deze spec;
2. de **API-integratie**: het ophalen van dat object, wat een centrale voorziening veronderstelt (alleen routering, of ook met gegevens);
3. de **wallet-integratie**: hetzelfde object, uitgewisseld via een wallet. Probeer het uit in de [Ver.iD-playground](https://playground.ver.id/journey/birth?step=1&from=%2F%3Ftab%3Djourneys) (zie [Wallet-route uitproberen](#wallet-route-uitproberen)).

Uitleg per onderdeel: [`docs/context.md`](docs/context.md#2-drie-onderdelen).

## Inhoud

- [`docs/context.md`](docs/context.md): context, status en feedbackregels per lezer.
- [`geboorteaangifte-openapi.yaml`](geboorteaangifte-openapi.yaml): de API-specificatie (OpenAPI 3.0.3).
- [`docs/datamodel.md`](docs/datamodel.md): het informatiemodel (gegenereerd uit de spec).
- [`GLOSSARY.md`](GLOSSARY.md): domeinbegrippen.
- [`CONTRIBUTING.md`](CONTRIBUTING.md): hoe te reageren en reviewcriteria.
- [`docs/bronnen/`](docs/bronnen/README.md): gezaghebbende bronnen.
- [`STANDARDS.md`](STANDARDS.md): welke standaarden zijn gebruikt en hoe getoetst.
- [`docs/kwaliteitseisen.md`](docs/kwaliteitseisen.md): kwaliteitseisen aan de spec en het beheer ervan.
- [`docs/adr/`](docs/adr/): architectuurbeslissingen.

## Wallet-route uitproberen

Naast de API-route kan de artsenverklaring via een wallet worden ingeladen en gedeeld (zie
[`docs/datamodel.md`](docs/datamodel.md#transportroutes)). Met de Ver.iD-playground en de Yivi-wallet
speel je na hoe het inladen en delen van de artsenverklaring eruitziet:

* [Ver.iD playground: geboorte-journey](https://playground.ver.id/journey/birth?step=1&from=%2F%3Ftab%3Djourneys)

## Validatie (CI)

- [`oas3-validatie.yml`](.github/workflows/oas3-validatie.yml): geldig OpenAPI 3.0?
- [`api-design-rules.yml`](.github/workflows/api-design-rules.yml): voldoet het aan de
  [NL API Design Rules](https://developer.overheid.nl/kennisbank/api-ontwikkeling/standaarden/api-design-rules/)?
  Tijdelijk niet blokkerend.
- [`publiceer-documentatie.yml`](.github/workflows/publiceer-documentatie.yml): Redoc-documentatie naar GitHub Pages.

Tool- en standaardversies staan vast in [`mise.toml`](mise.toml); Renovate houdt ze bij.

```shell
mise run validate-all
mise run genereer-datamodel
```

[`docs/datamodel.md`](docs/datamodel.md) wordt gegenereerd uit de spec. CI controleert dat het actueel is
(`mise run controleer-datamodel`).

## Open punten

Open punten staan als issues in deze repo.

## Licentie

EUPL-1.2, zie [`LICENSE.md`](LICENSE.md).
