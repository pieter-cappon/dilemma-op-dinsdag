# Stellingenspel — prototype

Een lichte Vue 3-prototype voor een stellingenspel tijdens de dagelijkse stand-up. Speel de eerste versie om de beurt op één gedeeld apparaat. De bestanden zijn statisch: geen Node.js, npm, server of database nodig om het spel te spelen.

## Spelregels in deze prototypeversie

- Vul 2 tot 8 unieke spelersnamen in.
- Speel 3 of 5 rondes, zonder timer.
- Iedereen krijgt vier willekeurige stellingkaarten; er verschijnt ook een willekeurige hoofdstelling die als kaart wordt omgedraaid.
- Spelers kiezen om de beurt privé een kaart. Het scherm vraagt telkens om het door te geven.
- Na alle keuzes worden de inzendingen geschud en anoniem getoond.
- Spelers stemmen om de beurt op een andere kaart; de eigen kaart is niet stem-baar.
- De eigenaar krijgt 1 punt per stem. Een speler krijgt 2 bonuspunten als die op een (gedeeld) populairste kaart stemt.
- Na een keuze krijgt de speler een nieuwe kaart, zodat de hand vier kaarten houdt.
- Aan het einde worden de totaalscores getoond; een gelijke hoogste score betekent gedeelde winst.

## Lokaal bekijken

Open `index.html` in een moderne browser. De Vue 3-bibliotheek wordt geladen vanaf unpkg, dus voor het openen van de app is internet nodig. Na het laden wordt de spelstatus alleen in die browsersessie bijgehouden.

## Publiceren met GitHub Pages

1. Maak een repository in GitHub en voeg de bestanden uit deze map toe.
2. Open de repository-instellingen en ga naar **Pages**.
3. Kies bij de bron **Deploy from a branch**, selecteer `main` en de map `/ (root)`, en sla op.
4. Wacht tot GitHub de site publiceert; de Pages-instellingen tonen de URL.

Elke keer dat je de bestanden naar de gekozen branch pusht, publiceert GitHub Pages de update. Gebruik voor werk- of teamgegevens alleen een repository die volgens het beleid van je organisatie hiervoor bedoeld is. Namen en scores blijven in dit prototype lokaal op het apparaat en worden niet naar een server verstuurd.

## Bewuste beperking: nog geen multiplayer

GitHub Pages host statische bestanden; het synchroniseert geen spelstatus tussen verschillende apparaten. Dit prototype gebruikt daarom een pass-and-play flow op één gedeeld scherm, niet roomcodes of stemmen vanaf eigen laptops. Als de prototype-regels goed voelen, kan een volgende fase realtime multiplayer toevoegen met een Cloudflare Worker en Durable Object per kamer. Daarvoor is naast deze Vue-interface ook backendcode en een Cloudflare-deployment nodig.

## Bestanden

- `index.html` — schermen en Vue-sjablonen.
- `game.js` — spelstatus, willekeurige kaarten, rondes en puntentelling.
- `styles.css` — responsive vormgeving.

## Illustraties toevoegen

De vier spelerskaarten en de hoofdstelling hebben dezelfde portretvorm en witte papieruitstraling met textuur en tafelschaduw. De hoofdstelling wordt eerst met de kaartachterkant getrokken en draait daarna om. Er zijn nog geen afbeeldingen opgenomen. Zodra illustraties beschikbaar zijn, kunnen de bestanden bijvoorbeeld in een map `images/` worden gezet. Koppel daarna in `game.js` de exacte stellingtekst aan het lokale bestandspad in de `illustrations`-map. De kaart en hoofdstelling tonen dan automatisch dezelfde bijbehorende illustratie. Gebruik bij voorkeur lichte, webvriendelijke bestanden zoals WebP of geoptimaliseerde PNG's.
