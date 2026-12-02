# Glossary: Geboorteaangifte API

Eenduidige taal voor de samenwerking tussen het zorgdomein en het overheidsdomein.
Begrippen die de wet of de LO BRP definieert, verwijzen daarnaar zonder eigen definitie.
Nieuwe begrippen komen hier zodra ze in de spec of de discussie zijn vastgesteld (zie `/domain-modeling`).

| Begrip | Definitie | Domein | Bron | Niet gebruiken |
|---|---|---|---|---|
| Artsenverklaring | Het informatieobject met alle informatie uit de verklaring van een arts of verloskundige over een geboorte. Eén per kind. | beide | Regeling BWBR0007014, bijlage 1; `Artsenverklaring` in de spec | geboortemelding, geboortebericht |
| Verklaring van geboorte | De papieren verklaring waarvan de artsenverklaring de digitale uitwerking is. | overheid | Regeling BWBR0007014 | |
| Informatieobject | Het gegevensobject dat wordt uitgewisseld in plaats van een fysiek document. | beide | ADR 0001 | document (in de digitale uitwerking) |
| Geboortegebeurtenis | De geboorte van een kind als feit waarover brongegevens bestaan. Leidt na aangifte tot een akte en BRP-registratie. | beide | `docs/datamodel.md` | |
| Geboorteakte | De akte van de burgerlijke stand waarin de geboorte wordt vastgelegd. Ontstaat bij de gemeente. | overheid | Besluit burgerlijke stand 1994 (nog niet geraadpleegd) | |
| Aangifte | Het doen van aangifte van de geboorte bij de gemeente. | overheid | Nog niet vastgesteld (wet niet geraadpleegd) | |
| Aangever | Persoon die aangifte doet. Of die bevoegd is, controleert het burgerzakensysteem; het model bevat geen aangever. | overheid | ADR 0001 | |
| Verklaarder | De arts of verloskundige die de verklaring opmaakt. | zorg | Regeling BWBR0007014 | zorgverlener (te algemeen), ondertekenaar |
| Moeder | De persoon die het kind heeft gebaard en wier gegevens op de verklaring staan. In de BRP later Ouder 1 of Ouder 2. | beide | Regeling BWBR0007014; LO BRP categorie 02/03 | ouder (in de spec) |
| Kind | Het kind waarvoor de verklaring is opgemaakt. Heeft nog geen BSN en geen naam. | beide | | baby |
| BIG-nummer | Nummer in het BIG-register waarmee de verklaarder herleidbaar is. | zorg | Voorstel, toetsing CareCodex | |
| AGB-code | Code waarmee een zorgverlener of zorginstelling wordt geïdentificeerd in de zorg. | zorg | Voorstel, toetsing CareCodex | |
| Zorgsysteem | Het systeem van de zorgverlener waarin de verklaring wordt opgemaakt en uitgegeven. | zorg | | |
| Bron | In deze spec: het zorgsysteem of register dat de verklaring uitgeeft. Een id is uniek per bron. | beide | `Bron` in de spec | |
| Register | Mogelijk centrale voorziening die de verklaringen uit zorgsystemen verzamelt. Nog niet besloten. | beide | Open vraagstuk | |
| Burgerzakensysteem | De applicatie van de gemeente voor burgerzaken, inclusief de e-dienst voor de inwoner. | overheid | | |
| E-dienst | Het digitale formulier waarin de inwoner aangifte doet en waarvan de gegevens vooraf worden ingevuld (prefill). | overheid | | |
| Prefill | Het vooraf invullen van het aangifteformulier met brongegevens. Het burgerzakensysteem bepaalt welke gegevens daarvoor worden gebruikt. | overheid | | |
| Gegevensarm CloudEvent | Notificatie zonder persoonsgegevens die via `dataref` verwijst naar de verklaring. Optioneel. | beide | NL GOV-profiel voor CloudEvents 1.1; dag3 ADR-0004 | |
| Gegevensrijk | De volledige verklaring, opgehaald met het id. | beide | | |
| Audittrail | Vastlegging van herkomst en verloop, op grond waarvan de gemeente de verklaring kan vertrouwen. | overheid | `bron` in de spec | |
| Auditkenmerk | Technisch kenmerk waarmee de authenticiteit vanuit het zorgsysteem geloofwaardig is. Vorm nog open. | beide | `bron.auditkenmerk` | handtekening |
| Kanaal | Route waarlangs de verklaring is uitgewisseld: `api` of `wallet`. | beide | ADR 0001 | |
| Credential | Digitale verklaring die een zorgsysteem uitgeeft aan de inwoner en die de inwoner deelt met de e-dienst (wallet-route). | beide | ADR 0001 | |
| Issuance | Het uitgeven van een credential door het zorgsysteem. | beide | ADR 0001 | |
| Disclosure | Het delen van een credential door de inwoner met de e-dienst. | beide | ADR 0001 | |
| LO BRP | Logisch ontwerp van de Basisregistratie Personen (RvIG). Basis voor rubrieken en formaten. | overheid | developer.rvig.nl | |
| Rubriek | Genummerd gegevenselement in de LO BRP (`categorie.groep.element`, bijvoorbeeld `01.03.10`). | overheid | LO BRP | |
| Tb01 | BRP-bericht uit de BRP Berichten API. De gemeente van inschrijving van de moeder ontvangt dit om het kind in te schrijven als de geboorte elders is geregistreerd. | overheid | BRP Berichten API | |
