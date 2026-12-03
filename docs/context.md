# Context: waarom deze API, voor wie, en hoe reageer je

Stand per 3 december 2026, spec-versie `0.2.0-concept`.

Dit document legt uit wat de Geboorteaangifte API is, welk probleem ze oplost en wat de status is.
De technische details staan in de [spec](../geboorteaangifte-openapi.yaml) en in het
[datamodel](datamodel.md).

## Leeswijzer

| Ik ben… | Mijn vraag | Lees |
|---|---|---|
| **Gemeente of VNG** | Wat is dit, welk probleem lost het op, wat is de status, wat moet er besloten worden? | [1](#1-het-probleem), [2](#2-wat-deze-api-doet), [3](#3-inrichting-van-het-stelsel-keuze-voor-vng-gemeenten-en-zorg), [4](#4-status) |
| **Architect** (gemeente of leverancier) | Is elk gegeven herleidbaar, kloppen de datatypes, is het aan te leveren en te verwerken? | [5](#5-voor-de-architect), [`datamodel.md`](datamodel.md) |
| **Productowner** (leverancier) | Is duidelijk genoeg wat gevraagd wordt om te bepalen wat er gebouwd moet worden? | [2](#2-wat-deze-api-doet), [6](#6-voor-de-productowner) |
| **Leverancier** (zorg of gemeente) | Is de standaard te realiseren, en hoe geef ik feedback? | [5](#5-voor-de-architect), [7](#7-feedback-geven) |

## 1. Het probleem

Voor de aangifte van een geboorte heeft de gemeente een verklaring van de arts of verloskundige
nodig. Er is nu geen betrouwbaar digitaal brondocument. In de praktijk gebeurt het per gemeente
anders:

- de ouder gaat met een kaartje naar de balie;
- de ouder uploadt een foto of pdf van de verklaring;
- de gemeente vraagt de arts of verloskundige na de aangifte om met een digitale handtekening te
  bevestigen dat de geboorte heeft plaatsgevonden. Dat kost tijd, wordt vaak door een secretariaat
  afgehandeld en komt ongelegen als de arts bij een volgende cliënt is of een vrije dag heeft.

Het gemeenschappelijke probleem: de gemeente kan de herkomst en de inhoud van de verklaring
moeilijk controleren, en de zorgverlener draagt de administratieve last.

```mermaid
sequenceDiagram
  autonumber
  participant O as Ouder
  participant G as Gemeente
  participant Z as Zorgverlener

  rect rgb(245, 245, 245)
  Note over O,Z: Nu (varieert per gemeente)
  Z->>O: Kaartje of papieren verklaring
  O->>G: Aangifte met kaartje, foto of pdf
  opt Sommige gemeenten
    G->>Z: Verzoek om bevestiging met digitale handtekening
    Z-->>G: Bevestiging (vaak vertraagd)
  end
  end

  rect rgb(230, 245, 235)
  Note over O,Z: Gewenst (deze API)
  Z->>Z: Legt verklaring digitaal vast in het zorgsysteem
  O->>G: Aangifte (inloggen met DigiD)
  G->>Z: Haalt artsenverklaring op (API)
  Z-->>G: Artsenverklaring als informatieobject
  end
```

Of de wet een digitaal opgehaalde verklaring als gelijkwaardig aan de verklaring met handtekening
beschouwt, valt buiten deze spec. Dat is een vraag voor gemeenten en VNG.

## 2. Wat deze API doet

De API definieert **de artsenverklaring van geboorte als informatieobject** en hoe een
burgerzakensysteem dat ophaalt. Het object bevat de gegevens uit de verklaring zoals de wet die
voorschrijft ([Regeling BWBR0007014, bijlage 1](bronnen/README.md)), aangevuld met gegevens over
herkomst en geldigheid. Het is bedoeld als brongegeven voor de geboorteakte en de inschrijving in
de BRP.

Er zijn twee startpunten:

| | Hoofdroute: de inwoner start | Tweede route: de zorg meldt |
|---|---|---|
| Start | Ouder logt met DigiD in op de e-dienst van de gemeente | Zorgverlener registreert de geboorte |
| Overdracht | Gemeente haalt de verklaring op met het BSN van de moeder (`POST /artsenverklaringen/_zoeken`) | Gegevensarm CloudEvent zonder persoonsgegevens; de gemeente haalt daarna de verklaring op (`GET /artsenverklaringen/{id}`) |
| Gemeente moet de bron kunnen vinden? | Nee, de inwoner start bij de eigen gemeente | Ja: de zorg moet weten naar welke gemeente het event gaat |
| Status | In deze spec beschreven | Optioneel; afhankelijk van het stelselonderzoek (zie 3) |

```mermaid
flowchart LR
  subgraph Hoofdroute
    O1[Ouder] -- DigiD --> E1[E-dienst gemeente]
    E1 -- "zoeken op BSN moeder" --> B1[(Bron: zorgsysteem of register)]
    B1 -- Artsenverklaring --> E1
  end
  subgraph Tweede route
    B2[(Zorgsysteem)] -- "gegevensarm CloudEvent" --> G2[Gemeente]
    G2 -- "GET artsenverklaring/id" --> B2
  end
```

Wat buiten deze spec valt: aangifteplicht, termijnen, naamkeuze, de controle of de aangever
bevoegd is (dat doet het burgerzakensysteem) en het bijwerken van de persoonslijst van de vader.
De uitzonderingen op het standaardgeval (naamskeuze, erkenning, andere gemeente, internationaal
privaatrecht) blijven onderdeel van het proces na ontvangst van de geboorte.

## 3. Inrichting van het stelsel: keuze voor VNG, gemeenten en zorg

De API zegt **hoe** een verklaring wordt opgehaald, niet **waar** de gemeente of de inwoner die
vandaan haalt. Dat hangt af van hoe het uitwisselingsstelsel wordt ingericht. Die keuze ligt bij
VNG en gemeenten, samen met de (geboorte)zorg. Wij doen daar geen aanbeveling in. Twee varianten
liggen op tafel:

| | **A. Centrale voorziening** | **B. Wallet** |
|---|---|---|
| Idee | Een centraal register of routeervoorziening waar gemeenten tegenaan praten en die verwijst naar de bron | De zorg geeft de verklaring uit als credential; de ouder laadt die in een wallet (NL Wallet of Yivi) en deelt hem met de gemeente |
| Voordeel | Beproefde werkwijze; werkt ook voor de tweede route (zorg meldt) | Geen routering van persoonsgegevens; de ouder heeft de regie |
| Nadeel | Kostbaar om te ontwerpen en in de lucht te houden. Je routeert informatie over personen, dat vraagt extra instemming | Vraagt een trustsysteem en adoptie van een wallet door een homogene groep digitaal vaardige ouders |
| Nodig | Eigenaar, beheer, financiering, juridische grondslag voor het routeren | Trustsysteem, uitgifte door zorgsystemen, begeleiding van ouders |

```mermaid
flowchart LR
  subgraph A [A. Centrale voorziening]
    direction LR
    GA[Gemeente] --> R[(Register of routering)]
    R --> ZA[Zorgsysteem]
  end
  subgraph B [B. Wallet]
    direction LR
    ZB[Zorgsysteem] -- issuance --> W[Wallet van de ouder]
    W -- disclosure --> GB[Gemeente]
  end
```

Het informatieobject is los van het transport gedefinieerd ([ADR 0001](adr/0001-informatieobject-los-van-transport.md)).
Dezelfde gegevens kunnen dus via beide varianten lopen, en beide kunnen een tijd naast elkaar
bestaan. De spec beschrijft nu de API-route. De wallet-route is in onderzoek; je kunt hem
uitproberen via de [README](../README.md#wallet-route-uitproberen).

## 4. Status

- **Versie:** `0.2.0-concept`. Het is een voorstel van PinkRoccade Local Government.
- **Nog geen instemming van andere leveranciers.** De overige burgerzakenleveranciers beoordelen
  de spec. De uitkomst leidt tot de **1.x-baseline**: het gezamenlijke voorstel van de
  burgerzakenleveranciers aan gemeenten en zorg. Daarna volgt gezamenlijke doorontwikkeling.
- **Open punten** staan als [issues](https://github.com/pinkroccade/geboorteaangifte-api/issues).
  Op dit moment is geen enkel open punt een blokkade voor 1.0. De uitkomsten kunnen de spec
  hooguit aanscherpen.
- **Niet in productie.** De API wordt op korte termijn niet in productie genomen; er is dus ruimte
  om te verbeteren.

```mermaid
flowchart LR
  C["0.x concept<br/>(nu)"] --> R["Review door<br/>burgerzakenleveranciers"] --> V1["1.0 baseline<br/>(gezamenlijk voorstel)"] --> V1x["1.x doorontwikkeling<br/>(gezamenlijk)"]
  S["Stelselkeuze<br/>VNG, gemeenten, zorg"] -.-> V1x
```

De stelselkeuze (paragraaf 3) loopt los van de spec-versie.

## 5. Voor de architect

De drie vragen en waar je het antwoord vindt:

| Vraag | Waar |
|---|---|
| **Kan ik de noodzaak van elk gegeven herleiden?** | De verklaring is de digitale uitwerking van het formulier uit de [Regeling BWBR0007014](bronnen/README.md); die aanname staat niet ter discussie. In [`datamodel.md`](datamodel.md) heeft elk veld een BRP-rubriek (`x-brp-rubriek`) of de markering "geen BRP-equivalent", een bron (`x-wet-artikel` of `x-bron`) en een reden (`x-waarom`). Zonder reden nemen we een veld niet op. |
| **Kloppen de datatypes?** | Per veld type, lengte of patroon, afgeleid van de LO BRP. Velden met `⚠ niet geverifieerd` hebben een rubrieknummer dat nog niet is gecontroleerd. Uitzonderingen op de regeling staan onder "Afwijkingen van de regeling". Het geldende schema is `geboorteaangifte-openapi.yaml`. |
| **Is het aan te leveren en te verwerken?** | Schema is credential-vriendelijk: scalaire velden, maximaal twee objectniveaus, geen `oneOf`, geen arrays. De tabel "Transportroutes" laat per veld de claimnaam en het type zien. Voor aanleveren: beoordeel of het zorgsysteem elk verplicht veld kent. Voor verwerken: beoordeel of het burgerzakensysteem het veld kan koppelen aan de prefill en aan de BRP-inschrijving. Reageer op elk veld dat niet haalbaar is (zie 7). |

Hoe de gemeente de herkomst kan vertrouwen (`bron`, `status`, `uitgegevenOp`, `geldigTot`) staat
in de beschrijving van de spec. De vorm van het auditkenmerk is nog open.

## 6. Voor de productowner

Om te beoordelen wat er gebouwd moet worden, is dit het beknopte pakket:

- **Wat wordt gevraagd:** een burgerzakensysteem dat na inloggen van de inwoner de
  artsenverklaring ophaalt (OAuth 2, scope `artsenverklaringen.lezen`) en gebruikt voor prefill
  van het aangifteformulier; een zorgsysteem of register dat de verklaring aanbiedt.
- **Het informatieobject:** één object `Artsenverklaring` per kind, met de groepen Kind, Moeder
  (met adres), Verklaarder, Verklaring en Bron. Het kind heeft op dat moment nog geen BSN en
  geen naam.
- **Optioneel:** gegevensarm CloudEvent als notificatie (tweede route).
- **Buiten scope:** zie paragraaf 2.
- **Niet duidelijk?** Dan is dat feedback. Reageer als de omschrijving of het bijbehorende veld
  onvoldoende zegt om een inschatting te maken (zie 7).

## 7. Feedback geven

| Wie | Reageer op | Voorbeeld |
|---|---|---|
| Gemeenten en VNG | Doel, behoefte en inhoud (business requirements): is dit wat de gemeente nodig heeft? | "Veld X is voor onze inschrijving niet nodig / ontbreekt." |
| Leveranciers (zorg en gemeente) | Realiseerbaarheid: kunnen we dit aanleveren of verwerken? | "Veld Y kennen wij niet in ons systeem." |

**Kanalen**

- Met een GitHub-account: open een [issue](https://github.com/pinkroccade/geboorteaangifte-api/issues)
  of dien een pull request in. Noem het veld (bijvoorbeeld `moeder.adres.postcode`) of het begrip
  uit de [glossary](../GLOSSARY.md).
- Zonder GitHub-account: mail het contactadres in de spec (`info.contact`).

**Spelregels**

1. Het OpenAPI-schema is de bron van waarheid. `datamodel.md` is gegenereerd en wordt niet met de
   hand gewijzigd.
2. Een voorstel wordt getoetst op de zes criteria in [`CONTRIBUTING.md`](../CONTRIBUTING.md):
   herleidbaarheid, reden, transportonafhankelijk, eenduidige taal, bronnen en privacy.
3. Een architectuurbesluit krijgt een [ADR](adr/); wijzigingen lopen via een pull request
   ([kwaliteitseisen](kwaliteitseisen.md)).
4. Voorbeelden bevatten geen echte persoonsgegevens.

## 8. Klantreis

De VNG werkt de klantreis uit: de stappen van de ouder bij het doen van aangifte. Deze spec
beschrijft het gegevensverkeer erachter. De link naar de klantreis volgt.
