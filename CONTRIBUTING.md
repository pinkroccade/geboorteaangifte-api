# Bijdragen en reviewen

Deze spec wordt samen met andere leveranciers van burgerzakensystemen en met het zorgdomein
beoordeeld, met als doel één gezamenlijke API voor de prefill in e-diensten. Reacties zijn welkom.

## Reageren

| Wat | Hoe |
|---|---|
| Vraag, opmerking of bezwaar bij een veld of begrip | Open een issue. Noem het veld (bijvoorbeeld `moeder.adres.postcode`) of het begrip uit [`GLOSSARY.md`](GLOSSARY.md). |
| Concrete wijziging | Pull request op `geboorteaangifte-openapi.yaml`. Draai daarna `mise run genereer-datamodel` en neem `docs/datamodel.md` mee. |
| Open vraagstuk | Issue met label `needs-info`. Zie [`docs/agents/triage-labels.md`](docs/agents/triage-labels.md). |

Het OpenAPI-schema is de bron van waarheid. Wijzig `docs/datamodel.md` nooit met de hand: het is
gegenereerd en CI controleert dat het actueel is.

## Reviewcriteria

Bij elk voorstel kijken we naar:

1. **Herleidbaarheid.** Verwijst het veld naar een LO BRP-rubriek (`x-brp-rubriek`) of is het als
   "geen BRP-equivalent" gemarkeerd, met een bron (`x-wet-artikel` of `x-bron`)?
2. **Reden.** Heeft het veld een reden (`x-waarom`): een wetsartikel of een behoefte voor de
   prefill? Zonder reden nemen we het niet op (dataminimalisatie).
3. **Transportonafhankelijk.** Blijft het schema credential-vriendelijk: scalaire velden,
   maximaal twee objectniveaus, geen `oneOf`, geen arrays ([ADR 0001](docs/adr/0001-informatieobject-los-van-transport.md))?
4. **Eenduidige taal.** Gebruikt het voorstel de termen uit de [glossary](GLOSSARY.md)? Voeg
   nieuwe termen daar toe.
5. **Bronnen.** Een bewering over de wet is alleen onderbouwd als de tekst in
   [`docs/bronnen/`](docs/bronnen/README.md) staat.
6. **Privacy.** Voorbeelden bevatten geen echte persoonsgegevens (alleen `example.nl` en
   testwaarden).

Een architectuurbesluit krijgt een ADR in [`docs/adr/`](docs/adr/). Wijzigingen verlopen via een
pull request (zie [`docs/kwaliteitseisen.md`](docs/kwaliteitseisen.md)).

## Lokaal controleren

```shell
mise run genereer-datamodel
mise run validate-all
```
