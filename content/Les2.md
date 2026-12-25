# Waarom kom je met alleen padintegratie nooit precies thuis? 

Geblinddoekt lopen en in één rechte lijn terug.

## Aanleiding

In de vorige les zag je hoe Bee-Nav werkt. Ver van huis houdt een drone bij hoe ver en in welke richting hij vliegt, dat heet **padintegratie**. Pas dichtbij huis, in het thuisgebied, herkent hij de omgeving. Vandaag ben jij de drone. Met een blinddoek op loop je een route, daarna loop je in een rechte lijn terug naar het startpunt. Hoe goed ben je zelf in het navigeren zonder dat je kunt zien waar je bent?

## Voorspellen
:::{admonition} Lopen met een blinddoek op
:class: important
Je loopt twee routes, A en B. Ze eindigen op hetzelfde punt, maar route B heeft meer bochten.

- Route A (1 bocht): 4 vooruit, linksaf, 3 vooruit.
- Route B (5 bochten): 1 vooruit, linksaf, 1 vooruit, rechtsaf, 1 vooruit, linksaf, 1 vooruit, rechtsaf, 1 vooruit, 2 vooruit, linksaf, 1 vooruit.
1. Kom je bij route A binnen de cirkel uit? En bij route B?
2. Bij welke route is je misser groter? Waarom denk je dat?
:::

## De activiteit

**Voorbereiding.** Meet je staplengte: loop 10 gewone stappen en meet de afstand. Deel door 10.

**Organisatie.** `Wat moeten leerlingen doen voordat ze de activiteit beginnen?`

**Stappen.** `Wat moeten leerlingen doen en wat moeten ze noteren?`

## Theorie

Een route is een lijst van stukjes die je aflegt, elk met een afstand en een richting. De verplaatsing de rechte pijl van het startpunt naar het eindpunt. is de optelling van deze stukjes, een vector van het startpunt naar het eindpunt. Meerdere routes zouden dezelfde verplaatsing kunnen beschrijven. `Voorbeelden geven.`

Tijdens deze activiteit deden we bepaalde aannames. Het is belangrijk dat je de aannames onder woorden kunt brengen. Als die aannames niet kloppen, ontstaat er een verschil tussen waar je denkt dat je uitkomt en waar je echt uitkomt. Er ontstaan fouten, zowel in afstand als in richting. Hierbij een aantal voorbeelden van aannames:
- al je stappen zijn even lang;
- een bocht is precies $90^\circ$;
- je loopt rechtdoor als je denkt dat je rechtdoor loopt.

Bij padintegratie tel je stukjes bij elkaar op, en dan tel je dus ook de fouten op. Hoe meer stukken, hoe groter de kans op fouten. Soms heffen de fouten elkaar op, maar het is waarschijnlijk dat je bij veel fouten ook verder van het startpunt af zal uitkomen. Dat heet drift.

Een bij en een drone hebben hier dus hetzelfde probleem. Daarom is het visuele geheugen in het thuisgebied nodig: padintegratie hoeft je niet *precies* thuis te brengen, alleen *binnen het thuisgebied*.

## Voorbeeld

Maarten loopt route A en komt uit in $(0{,}8;\ -0{,}6)$ meter.

De misser is de afstand tot het startpunt:
$\sqrt{0{,}8^2 + (-0{,}6)^2} = \sqrt{0{,}64 + 0{,}36} = \sqrt{1} = 1{,}0$ meter.

Het thuisgebied heeft een straal van 1 meter. Maarten komt dus precies op de rand uit: net wel of net niet thuis.

## Zelf aan de slag

:::{admonition} Opdracht 1 – Jouw misser
:class: tip
Bereken je misser bij route A en bij route B. Was je binnen het thuisgebied? Klopte je voorspelling?
:::

:::{admonition} Opdracht 2 – Route of verplaatsing
:class: tip
a. Bedenk een route C met drie bochten die ook in $(4, 3)$ eindigt. Hoe lang is jouw route?

b. Hoe lang is de terugweg bij route C? Leg uit zonder te rekenen.

c. Twee leerlingen lopen route A, maar vanaf verschillende startpunten. Teken beide situaties.
Wat is hetzelfde en wat is anders?
:::

:::{admonition} Opdracht 3 – Aannames
:class: tip
Bekijk de klassenplot.

a. Welke route heeft de grootste spreiding? Past dat bij wat je in de theorie las over drift?

b. Welke aanname klopte volgens jou het slechtst: staplengte, bochten of rechtdoor lopen?
Hoe zie je dat in de plot?
:::

## Terugblik

Beantwoord in twee of drie zinnen:
*Waarom kom je met padintegratie alleen nooit precies thuis, en waarom heeft een drone dan toch genoeg aan padintegratie?*

:::{admonition} Verdieping – Gegist bestek
:class: seealso
Voor GPS navigeerden schepen op **gegist bestek**: de stuurman hield koers, snelheid en vaartijd bij en
berekende daaruit de positie. Dat is padintegratie voor schepen. Stroming en wind duwen een schip
steeds dezelfde kant op. Dat is een ander soort fout dan jouw stapfouten, die steeds anders uitvallen.
Op gezette tijden bepaalde de stuurman de echte positie, met de zon, de sterren of een vuurtoren. Zo
werd de opgestapelde fout weer op nul gezet. Wat is bij Bee-Nav het "vuurtorenmoment"?
:::

`Nog niets over verschil tussen route en verplaatsing.`

`Blinddoekactiviteit nog niet uitgeschreven: instructie schrijven, routes kiezen, meetwerk beschrijven, leerlingen laten voorspellen.`

`Theorie schrijven: aannames en vectorbegrip. Corrigeren van uitstapje over gegist bestek. Stroming en wind zijn een andere soort fout, bewaren voor later.`

:::{note .dropdown} Structuur
1. Aanleiding: waarom willen we dit weten?
    - 50-100 woorden
2. Voorspellen: wat denk je dat er gebeurt?
    - één vraag of kleine activiteit
3. Theorie: welke nieuwe wiskunde hebben we nodig?
    - 150-300 woorden
4. Voorbeeld: hoe gebruiken we deze wiskunde?
    - één uitgewerkt voorbeeld
5. Zelf aan de slag: kun je het ook zelf?
    - twee of drie opdrachten
6. Terugblik: wat is nu je antwoord op de centrale vraag?
:::
