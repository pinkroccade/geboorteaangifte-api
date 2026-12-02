<!-- GEGENEREERD BESTAND: niet handmatig wijzigen.
     Bron: geboorteaangifte-openapi.yaml en docs/datamodel.sjabloon.md.
     Genereren: mise run genereer-datamodel -->

# Datamodel: Artsenverklaring van geboorte

Versie van de spec: `0.2.0-concept` (concept).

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

```mermaid
classDiagram
  class Artsenverklaring {
    string id
    enum status
    datetime uitgegevenOp
    datetime geldigTot
    string vervangt
  }
  class Kind {
    date geboortedatum
    datetime geboortetijdstip
    enum geslacht
  }
  class Moeder {
    string burgerservicenummer
    string geslachtsnaam
    string voorvoegsel
    string voornamen
    date geboortedatum
  }
  class Adres {
    string straatnaam
    integer huisnummer
    string huisletter
    string huisnummertoevoeging
    string postcode
    string woonplaats
  }
  class Plaats {
    string omschrijving
    string code
  }
  class Land {
    string omschrijving
    string code
  }
  class Verklaarder {
    string geslachtsnaam
    string voorletters
    enum bevoegdheid
    string bigNummer
    string agbCode
    string adres
    string plaats
    string telefoonnummer
  }
  class Verklaring {
    boolean aanwezigBijGeboorte
    date opgemaaktOp
  }
  class Bron {
    string zorgsysteem
    string zorgsysteemVersie
    string auditkenmerk
    enum kanaal
  }
  Artsenverklaring *-- "1" Kind : kind
  Artsenverklaring *-- "1" Moeder : moeder
  Artsenverklaring *-- "1" Verklaarder : verklaarder
  Artsenverklaring *-- "1" Verklaring : verklaring
  Artsenverklaring *-- "1" Bron : bron
  Kind *-- "1" Plaats : geboorteplaats
  Kind *-- "0..1" Land : geboorteland
  Moeder *-- "1" Adres : adres
```

## Afwijkingen van de regeling

| Onderdeel in de regeling | In het model | Reden |
|---|---|---|
| Doorhalen wat niet van toepassing is (wel/niet aanwezig) | `verklaring.aanwezigBijGeboorte` (boolean) | Een digitaal object kent geen doorhaling. |
| 2a: overtuigd; 2b: niet overtuigd van gegevens X; 3: onbekend met gegevens Y | Niet gemodelleerd | Een BIG-geregistreerde verklaart over het geheel zeker te zijn. De standaard biedt geen ruimte voor onzekerheid per gegeven. |
| Handtekening | `bron.auditkenmerk` | Authenticiteit via een herleidbaar technisch kenmerk. De definitieve vorm is open. |
| Enveloppe (bijlage 2) | Niet gemodelleerd | Fysiek transportmiddel. |
| `moeder.burgerservicenummer` | Toegevoegd | Zoeksleutel voor de e-dienst. Staat niet op het formulier. |
| `kind.geboorteland` | Toegevoegd (optioneel) | Nodig voor de BRP-inschrijving. |
| `verklaarder.bigNummer`, `verklaarder.agbCode` | Toegevoegd | Voorstel, te toetsen door CareCodex. |

## Velden per object

### Artsenverklaring

Het informatieobject met alle informatie uit de verklaring van een arts of verloskundige (bijlage 1 van de regeling), aangevuld met gegevens voor herkomst en geldigheid. Eén verklaring per kind.

| Veld | Type | Verplicht | BRP-rubriek | Bron | Waarom |
|---|---|---|---|---|---|
| `id` | string (VerklaringId); 1–64 tekens | ja | **geen BRP-equivalent** | Eigen ontwerp (identificatie) | Sleutel voor ophalen en voor de `dataref` van het optionele CloudEvent. Bij `vervangt`, het id van de vervangen verklaring. |
| `status` | string, geldig / ingetrokken | ja | **geen BRP-equivalent** | Eigen ontwerp (levenscyclus) | Een ingetrokken verklaring mag niet meer als brondocument worden gebruikt. De precieze semantiek van intrekken is een open vraagstuk. Een verklaring kan door de arts worden gecorrigeerd. De gemeente moet een ingetrokken verklaring herkennen. |
| `uitgegevenOp` | string (date-time) | ja | **geen BRP-equivalent** | Eigen ontwerp (levenscyclus) | Moment waarop de bron de verklaring beschikbaar stelde. Herkomst en geldigheid van het object; ook nodig voor een credential met geldigheidsduur. |
| `geldigTot` | string (date-time) | nee | **geen BRP-equivalent** | Eigen ontwerp (levenscyclus) | Moment waarna de verklaring niet meer gebruikt mag worden. Optioneel. Een credential in de wallet-route kan een einde van geldigheid hebben. |
| `vervangt` | string (VerklaringId); 1–64 tekens | nee | **geen BRP-equivalent** | Eigen ontwerp (identificatie) | Sleutel voor ophalen en voor de `dataref` van het optionele CloudEvent. Bij `vervangt`, het id van de vervangen verklaring. |
| `kind` | [Kind](#kind) | ja |  |  |  |
| `moeder` | [Moeder](#moeder) | ja |  |  |  |
| `verklaarder` | [Verklaarder](#verklaarder) | ja |  |  |  |
| `verklaring` | [Verklaring](#verklaring) | ja |  |  |  |
| `bron` | [Bron](#bron) | ja |  |  |  |

### Kind

Het kind waarvoor de verklaring is opgemaakt. De naam is niet bekend; de ouder vult die in de aangifte aan.

| Veld | Type | Verplicht | BRP-rubriek | Bron | Waarom |
|---|---|---|---|---|---|
| `geboortedatum` | string (date) | ja | `01.03.10` | Regeling, bijlage 1, onderdeel 1a | Vermeld op de verklaring; basis voor de akte. |
| `geboortetijdstip` | string (date-time) | ja | **geen BRP-equivalent** | Regeling, bijlage 1, onderdeel 1a | Tijdstip van geboorte, met tijdzone. Verplicht in de verklaring, niet bedoeld voor de prefill. De verklaring vraagt om datum en tijdstip. De BRP kent alleen de datum. |
| `geboorteplaats` | [Plaats](#plaats) | ja |  |  |  |
| `geboorteland` | [Land](#land) | nee |  |  |  |
| `geslacht` | string, M / V / O | ja | `01.04.10` | Regeling, bijlage 1, onderdeel 1c | Vermeld op de verklaring. |

### Moeder

De moeder, voor zover de arts of verloskundige haar gegevens kent. De rubrieken verwijzen naar de categorie Persoon (01) en Verblijfplaats (08) in de LO BRP, die ook de basis zijn voor de latere categorie Ouder (02 of 03) bij het kind.

| Veld | Type | Verplicht | BRP-rubriek | Bron | Waarom |
|---|---|---|---|---|---|
| `burgerservicenummer` | string; `^[0-9]{9}$` | ja | `01.01.20` | LO BRP 2026.Q3 | Zoeksleutel voor de e-dienst. Staat niet op het papieren formulier. |
| `geslachtsnaam` | string; 1–200 tekens | ja | `01.02.40` | Regeling, bijlage 1, onderdeel 2d | Vermeld op de verklaring. |
| `voorvoegsel` | string; 0–10 tekens | nee | `01.02.30` | LO BRP 2026.Q3 | Onderdeel van de geslachtsnaam in de BRP. |
| `voornamen` | string; 1–200 tekens | ja | `01.02.10` | Regeling, bijlage 1, onderdeel 2e | Vermeld op de verklaring. |
| `geboortedatum` | string (date) | ja | `01.03.10` | Regeling, bijlage 1, onderdeel 2f | Vermeld op de verklaring. |
| `adres` | [Adres](#adres) | ja |  |  |  |

### Adres

Verblijfadres van de moeder, gestructureerd naar rubriek 08.11 van de LO BRP. Woonplaats en adres staan op de verklaring.

| Veld | Type | Verplicht | BRP-rubriek | Bron | Waarom |
|---|---|---|---|---|---|
| `straatnaam` | string; 0–80 tekens | nee | `08.11.10` | Regeling, bijlage 1, onderdeel 2g | Adres vermeld op de verklaring. Haal Centraal kent `officieleStraatnaam` (max. 80). |
| `huisnummer` | integer; 1–99999 | ja | `08.11.20` | Regeling, bijlage 1, onderdeel 2g | Adres vermeld op de verklaring; nodig voor adresmatch. |
| `huisletter` | string; 0–1 tekens | nee | `08.11.30` ⚠ rubrieknummer niet geverifieerd | BAG-gegevens; veldnaam als in diftar-api | Onderdeel van het adres. |
| `huisnummertoevoeging` | string; 0–4 tekens | nee | `08.11.40` ⚠ rubrieknummer niet geverifieerd | BAG-gegevens; veldnaam als in diftar-api | Onderdeel van het adres. |
| `postcode` | string; `^[1-9][0-9]{3}[A-Za-z]{2}$` | ja | `08.11.60` | Regeling, bijlage 1, onderdeel 2g | Nodig voor adresmatch. |
| `woonplaats` | string; 1–80 tekens | ja | `08.11.70` | Regeling, bijlage 1, onderdeel 2g | Woonplaats vermeld op de verklaring. |

### Plaats

Plaats als omschrijving, met optioneel de code uit tabel 33 (gemeenten) van de BRP.

| Veld | Type | Verplicht | BRP-rubriek | Bron | Waarom |
|---|---|---|---|---|---|
| `omschrijving` | string; 1–40 tekens | ja | `01.03.20` | Regeling, bijlage 1, onderdeel 1b | Het zorgsysteem levert niet altijd codes. |
| `code` | string; `^[0-9]{4}$` | nee | `01.03.20` | LO BRP 2026.Q3 | Gemeentecode uit tabel 33. Rechtstreekse aansluiting op de BRP als het zorgsysteem de code kent. |

### Land

Land als omschrijving, met optioneel de code uit tabel 34 (landen) van de BRP.

| Veld | Type | Verplicht | BRP-rubriek | Bron | Waarom |
|---|---|---|---|---|---|
| `omschrijving` | string; 1–40 tekens | ja | `01.03.30` | LO BRP 2026.Q3 | Voor de BRP-inschrijving. Staat niet op het papieren formulier. |
| `code` | string; `^[0-9]{4}$` | nee | `01.03.30` | LO BRP 2026.Q3 | Landcode uit tabel 34. Rechtstreekse aansluiting op de BRP. |

### Verklaarder

De arts of verloskundige die de verklaring heeft opgemaakt.

| Veld | Type | Verplicht | BRP-rubriek | Bron | Waarom |
|---|---|---|---|---|---|
| `geslachtsnaam` | string; 1–200 tekens | ja | **geen BRP-equivalent** | Regeling, bijlage 1, "door" | De BRP bevat geen gegevens over de verklaarder. |
| `voorletters` | string; 1–20 tekens | ja | **geen BRP-equivalent** | Regeling, bijlage 1, "door" | Vermeld op de verklaring. |
| `bevoegdheid` | string, arts / verloskundige | ja | **geen BRP-equivalent** | Regeling, bijlage 1, "bevoegd" | Vermeld op de verklaring. |
| `bigNummer` | string; `^[0-9]{11}$` | ja | **geen BRP-equivalent** | Voorstel, buiten de regeling (toetsing door CareCodex) | Nummer in het BIG-register. Opmaak niet geverifieerd. Maakt de verklaarder herleidbaar bij nader onderzoek. |
| `agbCode` | string; `^[0-9]{8}$` | nee | **geen BRP-equivalent** | Voorstel, buiten de regeling (toetsing door CareCodex) | AGB-code. Opmaak niet geverifieerd. Optioneel. Maakt de verklaarder herleidbaar bij nader onderzoek. |
| `adres` | string; 0–200 tekens | nee | **geen BRP-equivalent** | Regeling, bijlage 1, "bereikbaar op" | Adres waarop de verklaarder bereikbaar is. Vermeld op de verklaring. |
| `plaats` | string; 0–80 tekens | nee | **geen BRP-equivalent** | Regeling, bijlage 1, "te" | Vermeld op de verklaring. |
| `telefoonnummer` | string; 0–20 tekens | nee | **geen BRP-equivalent** | Regeling, bijlage 1, "telefoon" | Vermeld op de verklaring. |

### Verklaring

De verklaring zelf. Dat de verklaarder overtuigd is van de juistheid van de gegevens volgt uit het uitgeven van het object door een BIG-geregistreerde: het model kent geen onzekerheid per gegeven (onderdelen 2b en 3 van de bijlage zijn bewust niet gemodelleerd).

| Veld | Type | Verplicht | BRP-rubriek | Bron | Waarom |
|---|---|---|---|---|---|
| `aanwezigBijGeboorte` | boolean | ja | **geen BRP-equivalent** | Regeling, bijlage 1, onderdeel "De ondergetekende verklaart" 1 | Of de verklaarder bij de geboorte aanwezig is geweest. Vermeld op de verklaring. |
| `opgemaaktOp` | string (date) | ja | **geen BRP-equivalent** | Regeling, bijlage 1, "Opgemaakt op" | Vermeld op de verklaring. |

### Bron

Herkomst van het object, voor de audittrail van de gemeente.

| Veld | Type | Verplicht | BRP-rubriek | Bron | Waarom |
|---|---|---|---|---|---|
| `zorgsysteem` | string; 1–100 tekens | ja | **geen BRP-equivalent** | Eigen ontwerp (herkomst) | Naam van leverancier en zorgsysteem dat de verklaring heeft uitgegeven. De gemeente moet de herkomst van het object kunnen herleiden. |
| `zorgsysteemVersie` | string; 0–50 tekens | nee | **geen BRP-equivalent** | Eigen ontwerp (herkomst) | Herleidbaarheid bij onderzoek. |
| `auditkenmerk` | string; 1–256 tekens | ja | **geen BRP-equivalent** | Eigen ontwerp (herkomst); vervangt een handtekeningveld | Ondoorzichtig kenmerk waarmee de authenticiteit vanuit het zorgsysteem geloofwaardig is (bijvoorbeeld een sessiehash). De definitieve vorm is een open vraagstuk. Het papieren formulier heeft een handtekening; het digitale object niet. |
| `kanaal` | string, api / wallet | ja | **geen BRP-equivalent** | Eigen ontwerp (herkomst) | Route waarlangs de verklaring is uitgewisseld. De audittrail moet weten welke route is gevolgd. |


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

| Veldpad | Claimnaam | Type |
|---|---|---|
| `id` | `id` | string (VerklaringId); 1–64 tekens |
| `status` | `status` | string, geldig / ingetrokken |
| `uitgegevenOp` | `uitgegevenOp` | string (date-time) |
| `geldigTot` | `geldigTot` | string (date-time) |
| `vervangt` | `vervangt` | string (VerklaringId); 1–64 tekens |
| `kind.geboortedatum` | `kind_geboortedatum` | string (date) |
| `kind.geboortetijdstip` | `kind_geboortetijdstip` | string (date-time) |
| `kind.geboorteplaats.omschrijving` | `kind_geboorteplaats_omschrijving` | string; 1–40 tekens |
| `kind.geboorteplaats.code` | `kind_geboorteplaats_code` | string; `^[0-9]{4}$` |
| `kind.geboorteland.omschrijving` | `kind_geboorteland_omschrijving` | string; 1–40 tekens |
| `kind.geboorteland.code` | `kind_geboorteland_code` | string; `^[0-9]{4}$` |
| `kind.geslacht` | `kind_geslacht` | string, M / V / O |
| `moeder.burgerservicenummer` | `moeder_burgerservicenummer` | string; `^[0-9]{9}$` |
| `moeder.geslachtsnaam` | `moeder_geslachtsnaam` | string; 1–200 tekens |
| `moeder.voorvoegsel` | `moeder_voorvoegsel` | string; 0–10 tekens |
| `moeder.voornamen` | `moeder_voornamen` | string; 1–200 tekens |
| `moeder.geboortedatum` | `moeder_geboortedatum` | string (date) |
| `moeder.adres.straatnaam` | `moeder_adres_straatnaam` | string; 0–80 tekens |
| `moeder.adres.huisnummer` | `moeder_adres_huisnummer` | integer; 1–99999 |
| `moeder.adres.huisletter` | `moeder_adres_huisletter` | string; 0–1 tekens |
| `moeder.adres.huisnummertoevoeging` | `moeder_adres_huisnummertoevoeging` | string; 0–4 tekens |
| `moeder.adres.postcode` | `moeder_adres_postcode` | string; `^[1-9][0-9]{3}[A-Za-z]{2}$` |
| `moeder.adres.woonplaats` | `moeder_adres_woonplaats` | string; 1–80 tekens |
| `verklaarder.geslachtsnaam` | `verklaarder_geslachtsnaam` | string; 1–200 tekens |
| `verklaarder.voorletters` | `verklaarder_voorletters` | string; 1–20 tekens |
| `verklaarder.bevoegdheid` | `verklaarder_bevoegdheid` | string, arts / verloskundige |
| `verklaarder.bigNummer` | `verklaarder_bigNummer` | string; `^[0-9]{11}$` |
| `verklaarder.agbCode` | `verklaarder_agbCode` | string; `^[0-9]{8}$` |
| `verklaarder.adres` | `verklaarder_adres` | string; 0–200 tekens |
| `verklaarder.plaats` | `verklaarder_plaats` | string; 0–80 tekens |
| `verklaarder.telefoonnummer` | `verklaarder_telefoonnummer` | string; 0–20 tekens |
| `verklaring.aanwezigBijGeboorte` | `verklaring_aanwezigBijGeboorte` | boolean |
| `verklaring.opgemaaktOp` | `verklaring_opgemaaktOp` | string (date) |
| `bron.zorgsysteem` | `bron_zorgsysteem` | string; 1–100 tekens |
| `bron.zorgsysteemVersie` | `bron_zorgsysteemVersie` | string; 0–50 tekens |
| `bron.auditkenmerk` | `bron_auditkenmerk` | string; 1–256 tekens |
| `bron.kanaal` | `bron_kanaal` | string, api / wallet |

## Open vraagstukken

Open punten staan als issues in de repository. Onder meer: meerlingen (parent-id), BIG en AGB,
vorm van het auditkenmerk, bron of centraal register, herkomstbewijs bij de wallet-route en de
vorm van de wallet-credential.
