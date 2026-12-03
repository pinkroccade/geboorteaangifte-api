# 0002. Datamodel conform LO BRP met leesbare namen

- Status: voorgesteld
- Datum: 2026-12-02

## Context

De gegevens uit de artsenverklaring leiden tot een geboorteakte en een inschrijving in de BRP.
De BRP Berichten API (bericht Tb01) werkt met rubriekcodes als `e0210`. Haal Centraal BRP
Bevragen gebruikt leesbare Nederlandse camelCase-namen. Leveranciers (PinkRoccade, Centric,
Shift2) moeten met één model kunnen werken.

## Besluit

- Veldnamen zijn Nederlands en camelCase, in lijn met Haal Centraal BRP Bevragen.
- Elk veld verwijst naar het LO BRP-rubrieknummer via `x-brp-rubriek` (`categorie.groep.element`).
- Velden zonder BRP-equivalent zijn gemarkeerd met `x-geen-brp-equivalent`.
- Geboorteplaats en woonplaats zijn een omschrijving zonder code: zorgsystemen leveren niet
  altijd codes, en de BAG-woonplaats en de BRP-gemeentecode (tabel 33) zijn niet hetzelfde.
- Adresvelden die uit de BAG komen, zijn gemarkeerd met `x-bron: BAG-gegeven`.
- Het geboorteland is niet opgenomen: het proces geldt alleen voor Nederlandse gemeenten, dus het
  land is altijd Nederland.
- Akte- en aktegegevens horen niet in het model. Die ontstaan bij de gemeente na de aangifte.
- Het OpenAPI-schema is de bron van waarheid. `docs/datamodel.md` wordt daaruit gegenereerd.

## Gevolgen

- Elke leverancier kan een eigen mapping naar Tb01 of de BRP Berichten API maken.
- Elk veld heeft een herleidbare reden: een wetsartikel of een behoefte voor de prefill
  (kolom "Waarom" in het datamodel). Rubrieken zonder die reden vallen af.
- Rubrieknummers die we nog niet hebben geverifieerd, zijn gemarkeerd en moeten bij review worden
  gecontroleerd.
