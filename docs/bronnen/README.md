# Bronnen

Gezaghebbende bronnen voor het informatiemodel. Een bron staat hier pas als we hem hebben
geraadpleegd. Beweringen over aangifteplicht, termijnen of naamkeuze doen we niet zolang de
onderliggende wetteksten hier ontbreken.

## Opgenomen

| Bron | Versie | Bestand of verwijzing | Gebruikt voor |
|---|---|---|---|
| Regeling formulieren voor verklaring arts/verloskundige bij aangifte geboorte (BWBR0007014) | geldend van 2020-01-01 tot heden, geraadpleegd 2026-12-02 | [`BWBR0007014-regeling-verklaring-geboorte-geldend-2020-01-01.txt`](BWBR0007014-regeling-verklaring-geboorte-geldend-2020-01-01.txt); [wetten.overheid.nl](https://wetten.overheid.nl/BWBR0007014/2020-01-01/0) | Inhoud van de verklaring van arts of verloskundige (bijlage 1). Basis voor `kind`, `moeder`, `verklaarder` en `verklaring`. |
| Logisch ontwerp BRP (LO BRP) | 2026.Q3 | [developer.rvig.nl](https://developer.rvig.nl/lo-brp/LO-BRP/#_gegevenswoordenboek) | Rubrieknummers, formaten en codetabellen van de velden. |
| BRP Berichten API (JSON-schema's, bericht Tb01) | schema 2027Q1 | [rvig-brp/BRP-Berichten-API](https://github.com/rvig-brp/BRP-Berichten-API) | Aansluiting op de latere inschrijving in de BRP. |
| Haal Centraal BRP Bevragen | 2.2.0 (`develop`-branch) | [BRP-API/Haal-Centraal-BRP-bevragen](https://github.com/BRP-API/Haal-Centraal-BRP-bevragen) | Vorm van de zoekactie op BSN en benaming van persoonsvelden. |
| NL GOV-profiel voor CloudEvents | 1.1, Logius-standaard, definitief 2026-03-17 | [Logius](https://gitdocumentatie.logius.nl/publicatie/notificatieservices/cloudevents-nl/1.1/) | Optioneel gegevensarm CloudEvent (`dataref`). |
| `pinkroccade/diftar-api` | `main` | [GitHub](https://github.com/pinkroccade/diftar-api) | Naamgeving van adresvelden (`huisletter`, `huisnummertoevoeging`) als referentie. Bevat geen LO BRP-rubrieken of lengtes. |

## Nog niet opgenomen

| Bron | Reden |
|---|---|
| Artikel 19e, Boek 1 Burgerlijk Wetboek | Tekst nog niet aangeleverd. |
| Besluit burgerlijke stand 1994 (o.a. art. 27) | Tekst nog niet aangeleverd. |
| Besluit digitale geboorteaangifte (2019) | Brondocument nog niet gevonden. |
| Ver.iD-documentatie (issuance en disclosure) | Alleen de introductiepagina's gelezen; standaard en credentialvorm nog niet vastgesteld. |

## Verificatiestatus

- De wetten.overheid.nl-pagina is niet geautomatiseerd raadpleegbaar. De tekst is handmatig
  gedownload.
- Van de LO BRP zijn de rubrieken die het model gebruikt gelezen, behalve de rubrieken 08.11.30
  (huisletter) en 08.11.40 (huisnummertoevoeging). Die staan in het model met een markering
  "rubrieknummer niet geverifieerd".
- De Haal Centraal-specificatie is gelezen op de `develop`-branch, niet op een releasetag.
- CloudEvents NL 1.1: titel, status en contextattributen komen uit de verbatim tekst. De NL-extensies en de privacyrichtlijnen komen deels uit een samenvatting van het opgehaalde document en zijn niet los gecontroleerd. De bron is dubbelzinnig over of `sequence` verplicht is; het model gebruikt het niet.
- Van de BAG zijn de lengtes (huisletter 1, toevoeging maximaal 4) overgenomen uit de eigen kennis van de BAG-definities. Die zijn niet in de gelezen bronnen terug te vinden.
