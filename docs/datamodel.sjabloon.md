<!-- GEGENEREERD BESTAND: niet handmatig wijzigen.
     Bron: geboorteaangifte-openapi.yaml en docs/datamodel.sjabloon.md.
     Genereren: mise run genereer-datamodel -->

# Datamodel: Artsenverklaring van geboorte

Versie van de spec: `{{VERSIE}}` (concept).

## Doel

Dit document beschrijft het informatiemodel achter de Geboorteaangifte API. Het model legt vast
welke gegevens een zorgsysteem uitgeeft over een geboorte, zodat een burgerzakensysteem die kan
gebruiken om de geboorteakte op te maken en het kind in te schrijven in de BRP. Pas na die
registratie ontstaat in administratieve zin een nieuw persoon met een BSN. De gegevens hier zijn
dus brongegevens over een geboortegebeurtenis, geen persoonsgegevens uit de BRP.

Het OpenAPI-schema is leidend. Dit document wordt daaruit gegenereerd, zodat model en spec niet
uit elkaar lopen. Reageren kan via de issues of een pull request (zie `CONTRIBUTING.md`).

## Bronnen

| Bron | Gebruikt voor |
|---|---|
| [Regeling formulieren verklaring arts/verloskundige (BWBR0007014)](bronnen/README.md), geldend vanaf 2020-01-01 | Welke gegevens de verklaring bevat (bijlage 1). |
| [LO BRP](https://developer.rvig.nl/lo-brp/LO-BRP/#_gegevenswoordenboek) 2026.Q3 | Rubrieknummers, formaten en codetabellen. |
| BRP Berichten API, schema 2027Q1 | Aansluiting op de latere inschrijving (o.a. bericht Tb01). |

Nog niet geraadpleegd: art. 19e Boek 1 BW, Besluit burgerlijke stand 1994 en het Besluit digitale
geboorteaangifte. Het model doet daarom geen uitspraken over aangifteplicht, termijnen of
naamkeuze. Zie [`bronnen/README.md`](bronnen/README.md).

## Leeswijzer

- **Eén informatieobject.** Het model kent één object, `Artsenverklaring`, per kind. De regeling
  spreekt van een document. In de digitale uitwerking wisselen we geen documenten uit maar dit
  informatieobject. Het burgerzakensysteem bepaalt zelf welke gegevens het gebruikt voor de
  prefill en welke voor een audittrail-achtig brondocument.
- **Veldnamen.** Nederlands, camelCase, in lijn met Haal Centraal BRP Bevragen. Elk veld verwijst
  naar het LO BRP-rubrieknummer (`categorie.groep.element`).
- **Geen BRP-equivalent.** Velden die de LO BRP niet kent, zijn zo gemarkeerd. Daar wijkt het model
  bewust af van het LO BRP of voegt het iets toe.
- **⚠ niet geverifieerd.** Het rubrieknummer is nog niet gecontroleerd tegen de LO BRP.

## Overzicht

{{DIAGRAM}}

## Afwijkingen van de regeling

| Onderdeel in de regeling | In het model | Reden |
|---|---|---|
| Doorhalen wat niet van toepassing is (wel/niet aanwezig) | `verklaring.aanwezigBijGeboorte` (boolean) | Een digitaal object kent geen doorhaling. |
| 2a: overtuigd; 2b: niet overtuigd van gegevens X; 3: onbekend met gegevens Y | Niet gemodelleerd | Een BIG-geregistreerde verklaart over het geheel zeker te zijn. De standaard biedt geen ruimte voor onzekerheid per gegeven. |
| Handtekening | `bron.auditkenmerk` | Authenticiteit via een herleidbaar technisch kenmerk. De definitieve vorm is open. |
| Enveloppe (bijlage 2) | Niet gemodelleerd | Fysiek transportmiddel. |
| `moeder.burgerservicenummer` | Toegevoegd | Zoeksleutel voor de e-dienst. Staat niet op het formulier. |
| Geboorteland (BRP 01.03.30) | Niet gemodelleerd | Het proces geldt alleen voor Nederlandse gemeenten, dus het land is altijd Nederland. |
| `verklaarder.bigNummer`, `verklaarder.agbCode` | Toegevoegd | Voorstel, te toetsen door CareCodex. |

## Velden per object

{{TABELLEN}}

## Transportroutes

Hetzelfde informatieobject kan via twee routes bij het burgerzakensysteem komen. Het schema is
daarom los van het transport en credential-vriendelijk: alleen scalaire velden, ISO 8601-datums,
geen `oneOf`, geen arrays en maximaal twee objectniveaus.

| Route | Verloop | Status |
|---|---|---|
| **API** (`kanaal: api`) | De inwoner logt in op de e-dienst. Het burgerzakensysteem haalt de verklaring op met `POST /artsenverklaringen/_zoeken` (BSN van de moeder) of `GET /artsenverklaringen/{id}` (verwezen via `dataref` in een optioneel gegevensarm CloudEvent). | Beschreven in deze spec. |
| **Wallet** (`kanaal: wallet`) | Het zorgsysteem geeft de gegevens uit als credential (issuance). De inwoner deelt ze met de e-dienst (disclosure). | In onderzoek, o.a. met [Ver.iD](https://docs.ver.id/platform/issuance/introduction). Beide routes bestaan mogelijk een tijd naast elkaar. |

Informatieve afleiding van claimnamen: het veldpad met punten wordt de claimnaam met underscores.
De definitieve credentialvorm (standaard, type, claimdefinitie) is nog niet vastgesteld.

{{CLAIMS}}

## Open vraagstukken

Open punten staan als issues in de repository. Onder meer: meerlingen (parent-id), BIG en AGB,
vorm van het auditkenmerk, bron of centraal register, herkomstbewijs bij de wallet-route en de
vorm van de wallet-credential.
