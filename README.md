# Website: Moiz AI, het AI-platform voor de verkoop van handelsbedrijven

Dit document beschrijft wat de website is, wat erop staat, hoe hij eruit ziet en hoe hij live gaat.

## 1. Doel van de site

De site verkoopt één product: **het AI-platform voor de verkoop van handelsbedrijven**. Een bezoeker snapt binnen vijf seconden voor wie het is en wat het oplevert, en heeft één actie: **een demo plannen** (gratis, 30 minuten).

## 2. Het verhaal

- **Voor wie:** groothandels, merken en importeurs met eigen verkopers, veel producten en een eigen magazijn. Welk systeem ze gebruiken maakt niet uit (besluit van 28 december 2026).
- **Hoofdbelofte:** "Weet elke ochtend welke klant je moet bellen."
- **Vaste regel:** code rekent, AI legt uit, een mens beslist.
- **Wat het is:** één centraal overzicht van je verkoop, je inkoop en wat er door je bedrijf loopt (klanten, producten, orders en voorraad), met AI die het voorwerk doet. De klant hoeft zelf geen tools te zoeken, niets te bouwen en geen prompts te schrijven.
- **Vier onderdelen:** Klanten (CRM), Producten (PIM), Orders en Inzicht.
- **Hoe je start:** demo, daarna één keer gratis een check op drie jaar orders (klantnummers, geen namen), dan een setupdag en ongeveer een week inrichten. Het platform werkt bovenop de systemen die er al zijn. Zeg nooit dat een koppeling er al is als dat niet zo is: een nieuw systeem begint met een export van de orders.
- **Wie beslist:** AI bereidt voor. Een medewerker keurt goed voordat er iets naar een ander programma of naar een klant gaat.

## 3. Regels voor de teksten

- Je en jij, korte zinnen, gewone taal. Geen AI-hype. CRM en PIM mogen, met één keer uitleg: klanten en producten.
- **Prijzen:** op de site staat alleen de prijslijst van 25 december 2026: Klein (1 of 2 personen, minder dan 1.000 producten en tot 50 klanten) €795, Team (3 tot 15) €1.195 tot 1.000 producten en €1.495 daarboven, Groot (16 tot 50) €3.000 met alles inbegrepen, ook onboarding en gegevens op orde brengen (Moos, 30 december 2026). Bij Klein en Team gaat onboarding op uurbasis; het uurtarief staat niet op de site. Op de site heet het "onboarding", niet "inrichten". Zolang de actie loopt staat er ook 30% korting, zonder bedrag. Altijd exclusief btw, en dat staat erbij. Geen bedrag of uurtarief voor het inrichten, geen interne kosten, uren of marges.
- **Actie eerste drie klanten:** staat aan of uit op één plek, `ACTIE_EERSTE_DRIE_KLANTEN` in `assets/moiz.js`. Op `false` verdwijnt het blok in beide talen. Geen aftelklok en geen aantal vrije plekken.
- Verzin niets: geen klantnamen, resultaten, reviews, levertijden, certificaten of garanties. Ontbreekt iets, zet dan `<!-- TODO: ... -->` in de code. Een TODO is nooit zichtbaar op de site.
- Voorbeeldschermen zijn gewone HTML met verzonnen bedrijfsnamen en bedragen, en dragen zichtbaar het label "Voorbeeld".
- Beloof geen agenda, leadzoeker, routeplanning, prijsadvies of automatisch mailen naar klanten.
- Geen concurrenten noemen. Alle teksten en beeld zijn eigen werk.
- Eén hoofdknop op de hele site: "Plan een demo", met klein eronder "Gratis, 30 minuten".

## 4. Data, EU en privacy

Dit is een sterk vertrouwenspunt en moet kloppen met wat we echt doen.

Wat we mogen zeggen:

- De interne data van het bedrijf staat in de EU.
- De AI verwerkt die data in een EU-context.
- Data van elk bedrijf is strikt gescheiden van die van andere bedrijven.
- Een mens keurt altijd goed. De AI maakt een concept, de medewerker klikt op goedkeuren.

Voorgestelde tekst:

> Je bedrijfsdata blijft in Europa. Het platform en de AI waarmee we je data verwerken draaien in de EU, en de data van elk bedrijf is strikt gescheiden.

WorkOS regelt alleen inloggen en toegang en bevat geen interne bedrijfsdata. Het hoeft daarom niet in de EU-belofte en niet op de site genoemd te worden.

De EU-belofte gaat over het platform, niet over de marketingsite zelf. Op de site staat geen bedrijfsdata.

Controleer vóór livegang:

- [ ] Draait de AI-verwerking van klantdata echt via een EU-regio?
- [ ] Gaat er geen klantdata via een dienst die buiten de EU verwerkt? Nango Cloud heeft geen EU-regio.
- [ ] Verwerkersovereenkomst en lijst met subverwerkers kunnen op verzoek gedeeld worden.
- [ ] Een jurist of AVG-adviseur heeft de formulering gezien.

Klopt een van deze punten niet, schrijf dan "ons platform draait in de EU" en laat "alle data en AI in de EU" weg.

## 5. Pagina's

| Pagina | Inhoud |
|---|---|
| `index.html` | Hero met de bellijst, herken je dit, dit levert het op (vijf opbrengsten), werk met AI zonder het zelf uit te zoeken, vier onderdelen, zo ziet dat er op een dag uit (voorbeelden; wat nog niet gebouwd is draagt het label "Binnenkort"), AI is zo goed als je data, zo start je, prijs kort, wie erachter zit, veelgestelde vragen |
| `platform.html` | Klanten, Producten, Orders en Inzicht, elk met één voorbeeldscherm en één voorbeeld. Daarna koppelingen en veiligheid |
| `pricing.html` | Vanaf €795 per maand en wat erin zit, de prijstabel, de actie, inrichten in vier stappen, voorwaarden, veelgestelde vragen |
| `use-cases.html` | Vier werkdagen (accountmanager, binnendienst, inkoper, directie), de vragen die Moiz elke dag beantwoordt, en een blok "Hier bouwen we nu aan" met het label "Nog niet beschikbaar" |
| `about.html` | Moos Dekker, oprichter. Je praat direct met degene die het bouwt |
| `contact.html` | Demo plannen: formulier, bellen, WhatsApp en mail |
| `privacy.html` | Privacyverklaring: alleen wat de site echt doet |

Elke pagina staat ook in het Engels in `en/`, met dezelfde bedragen. Het verborgen blok `#clients` op de homepage blijft verborgen tot er klantnamen zijn.

## 6. Stijl

- Groot, rustig en direct: grote vette koppen van maximaal acht woorden, veel witruimte, één boodschap per blok.
- Kleuren: wit, bijna-zwart en groen `#15803d`. Groen alleen voor knoppen, keuzes en wat actief is.
- Lettertype: Urbanist. Lijnen en ruimte in plaats van kaarten en schaduwen.
- **Herkenningspunt: de bellijst.** Een strakke lijst met klanten, een reden om te bellen en een bedrag. In de hero en op de platformpagina.
- Eén donker blok per pagina: contact en footer onderaan.
- Weinig beweging, en uit bij `prefers-reduced-motion`. Geen stockfoto's.

## 7. Techniek

- Statische site met gewone HTML, zonder build-stap en zonder backend.
- De header, footer en styling staan los in elke pagina. Voer een gedeelde wijziging dus in elke pagina door, ook in `en/`.
- `assets/system.css` en `assets/system.js` zijn de basis (menu, knoppen, formulier). `assets/moiz.css` is de eigen stijl en `assets/moiz.js` bevat de schakelaars en de actie.
- `_headers` zet bestanden in `/assets/` een jaar in de cache. Wijzig je daar iets, verhoog dan de versie in elke pagina, bijvoorbeeld `moiz.css?v=2`.
- Het contactformulier gebruikt nu `mailto:` en opent het mailprogramma van de bezoeker. `assets/system.js` verstuurt het formulier zelf zodra `data-endpoint` op het formulier een adres heeft. Kies daarvoor een dienst die in de EU verwerkt, en werk dan `privacy.html` bij.
- De site plaatst geen cookies en meet niets. Komt er wel een meting, pas dan `privacy.html` aan.
- Geen geheimen in de repo. Alleen publieke content.

## 8. Deployment: GitHub en Cloudflare

1. Elke push naar `main` gaat automatisch live.
2. Elke andere branch krijgt een eigen preview-link om wijzigingen te bekijken voor ze live gaan.

Werkwijze voor wijzigingen: nieuwe branch, push, preview bekijken, pull request, mergen naar `main`.

## 9. Controle voor livegang

- [ ] Alleen de bedragen uit de prijslijst staan op de site, exclusief btw.
- [ ] De EU-tekst is gecontroleerd tegen de lijst in sectie 4. Tot die tijd staat er geen EU-belofte op de site.
- [ ] Moos heeft `privacy.html` nagekeken.
- [ ] Geen zichtbare TODO, geen klantnaam, geen concurrent.
- [ ] Alle links en ankers werken, in beide talen.
- [ ] Elke pagina is bekeken op 390 px en 1440 px breed.
