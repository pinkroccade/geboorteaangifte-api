# 0001. Informatieobject los van transport

- Status: voorgesteld
- Datum: 2026-12-02

## Context

De inwoner komt via twee mogelijke routes aan de gegevens in de e-dienst van het
burgerzakensysteem:

1. **API-route:** de e-dienst haalt de artsenverklaring op bij het zorgsysteem of een register.
2. **Wallet-route (onderzoek):** het zorgsysteem geeft de gegevens uit als credential
   (issuance), de inwoner deelt ze met de e-dienst (disclosure), bijvoorbeeld via Ver.iD.

Beide routes kunnen een tijd naast elkaar bestaan. De uitgewisselde informatie is hetzelfde.

## Besluit

Het informatieobject `Artsenverklaring` is gedefinieerd los van het transport. De API-operaties
en een credential-mapping zijn twee "bindings" van hetzelfde object.

Het schema blijft daarom credential-vriendelijk:

- alleen scalaire velden en maximaal twee objectniveaus;
- datums in ISO 8601;
- geen `oneOf`, geen arrays in 0.x;
- `bron.kanaal` (`api` of `wallet`) laat de audittrail weten welke route is gevolgd.

Claimnamen voor de wallet-route zijn afgeleid van het veldpad en staan informatief in
[`docs/datamodel.md`](../datamodel.md). De credentialvorm zelf (standaard, type, claimdefinitie)
valt buiten deze spec.

## Gevolgen

- Een nieuw transport vraagt geen wijziging in het informatieobject.
- Beperkingen van credentials (platte structuur, scalaire types) gelden ook voor de API.
- Het herkomstbewijs van de wallet-route (ondertekende disclosure) valt buiten het object. Het
  burgerzakensysteem bewaart dat zelf. Dit is een open vraagstuk.
- Levenscyclusvelden (`status`, `uitgegevenOp`, `geldigTot`, `vervangt`) zijn nodig omdat een
  credential een geldigheid heeft en een verklaring kan worden gecorrigeerd.
