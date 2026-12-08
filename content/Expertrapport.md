# Expertrapport

## TUV 
Barniol en Zavala
- Supplemental materials 12 items without context https://journals.aps.org/prstper/supplemental/10.1103/PhysRevSTPER.10.020115/Supplemental_Material.pdf
- Entire test? https://journals.aps.org/prper/pdf/10.1103/PhysRevSTPER.10.010121
- Earlier publication https://www.per-central.org/items/detail.cfm?ID=13098
- IEEE https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=10343624
- Tutorial worksheet https://www.ejmste.com/download/a-tutorial-worksheet-to-help-students-develop-the-ability-to-interpret-the-dot-product-as-a-4607.pdf

## 1. Inleiding

Deze BTOI-module vertaalt recent wetenschappelijk onderzoek naar robotnavigatie naar onderwijs voor het toekomstige vwo-vak wiskunde techniek.

Het vertrekpunt is het artikel *Efficient robot navigation inspired by honeybee learning flights* van Ou et al. (2026). In dit onderzoek wordt een navigatiesysteem voor kleine drones beschreven waarin padintegratie en visuele navigatie worden gecombineerd.

Voor het onderwijsontwerp is een beperkte selectie uit deze wetenschappelijke context gemaakt. De kern van de module bestaat uit vectoren en wiskundig modelleren. De centrale ontwerpvraag is hoe het navigatieonderzoek zodanig kan worden vereenvoudigd dat leerlingen met schoolwiskunde betekenisvolle uitspraken kunnen doen over terugkeernavigatie, zonder dat het lesmodel wordt gepresenteerd alsof het identiek is aan het gepubliceerde robotsysteem.

## 2. Wetenschappelijke achtergrond

### 2.1 Navigatieprobleem
### 2.2 Biologische inspiratie
### 2.3 Padintegratie
### 2.4 Drift
### 2.5 Visuele navigatie in Bee-Nav
### 2.6 Samenwerking tussen navigatiestrategieën
### 2.7 Grenzen van de interpretatie

## 3. Van wetenschappelijk systeem naar lesmodel

### 3.1 Het echte systeem
### 3.2 Het lesmodel
### 3.3 De modelproef

## 4. Curriculaire verantwoording

### 4.1 Wiskunde techniek
### 4.2 Eindterm 21 – vectoren
### 4.3 Modelleren

## 5. Didactische probleemverkenning

### 5.1 Vectorbegrip en representaties
Onderzoek laat zien dat leerlingen vooral de pijl-representatie lastig kunnen vinden en dat niet alle leerlingen soepel schakelen tussen verschillende representaties.

### 5.2 Vector, lengte en scalar
Leerlingen zijn geneigd een vector te verwarren met zijn lengte of andere eigenschappen van de vector. Wanneer zijn twee vectoren gelijk? En zijn zij dan ook op dezelfde plaats? Leerlingen geven soms een vector als antwoord waar een scalar wordt verwacht en andersom.

### 5.3 Betekenisvolle introductie van het inproduct
De hoek tussen twee vectoren, bijv. de hoek tussen de geschatte en werkelijke thuisvector, biedt kansen om het inproduct betekenisvol te introduceren. Zowel wiskundig als contextueel.

### 5.4 Modelleren

## 6. Ontwerpprincipes

Voorlopige ontwerpprincipes:

1. vectoren eerst betekenis geven als verplaatsingen;
2. verschillende representaties verbinden;
3. voorspellingen vooraf laten gaan aan rekenen en redeneren;
4. verwachte misconcepties diagnosticeren en daarop handelen;
5. de modelleercyclus meerdere keren doorlopen;
6. onderscheid maken tussen werkelijkheid, model en simulatie;
7. leren actief maken (voorspellen, onderzoeken, verklaren) en redeneringen zichtbaar maken.

Per principe wordt in de definitieve versie beschreven:

- welk leerprobleem ermee wordt aangepakt;
- welke wetenschappelijke of didactische bron dit ondersteunt;
- hoe het principe in het leerlingmateriaal zichtbaar is.

## 7. Ontwerp van de module
## 8. Beoordeling van leerlingleren
## 9. Implementatie en randvoorwaarden
### Draw.io vs. Mermaid vs. SVG compilatie
Draw.io is een website waar je mindmaps en andere diagrammen kunt maken. Het aanpassen van de mindmap gaat altijd via de site en dan exporteren en in Teachbook zetten. In Draw.io kon ik makkelijk een eerste digitale versie maken van de papieren concept map voor de pitches en eerste stappen met het Teachbook. De geëxporteerde afbeelding was echter statisch (PNG) of een moeilijk leesbare SVG.

Mermaid is een opmaaktaal voor diagrammen, waarmee je diagrammen kunt genereren. Hierdoor kan de conceptmap onderdeel worden van het Teachbook en zijn wijzigingen meteen zichtbaar. Met Mermaid kon ik de conceptmap als knopen en relaties beschrijven om een vergelijkbare concept map te genereren. Het was veel moeite om de conceptmap te laten lijken op het eerdere ontwerp (of vergelijkbaar) en uiteindelijk niet mogelijk de precieze plek van teksten en kaders te bepalen.

De resulterende diagrammen waren in beide gevallen SVG bestanden, een soort HTML voor plaatjes wat ik al ken van andere projecten. Omdat ik niet alle functies van Mermaid nodig heb, kan ik het mij veroorloven een vergelijkbare brug te bouwen (knopen en relaties omzetten naar SVG). Daardoor heb ik volledige controle over het bestand en blijft het relatief leesbaar. Nu kan ik de knopen en relaties declaratief beschrijven en toch volledige controle over de layout hebben. Op termijn zou ik daar interactieve knoppen van willen maken, bijv. een skill tree die in verbinding staat met lessen, definities of opgaven. Grootste nadeel van de oplossing is dat het veel tijd heeft gekost om het script te maken en ik nog niet weet hoeveel aanpassingen ik aan de diagrammen wil doen en of ik dan niet ook weer het script zal moeten aanpassen. Het risico op _technical debt_ is groot.


## 10. Reflectie en beperkingen

## Literatuur

Ou, D., Hagenaars, J. J., Jankowski, M. R., et al. (2026). *Efficient robot navigation inspired by honeybee learning flights*. Nature, 653, 1039–1046.
