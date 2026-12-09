# Expertrapport

# Aanvullingen n.a.v. meeting met Jeroen
## Les 2: Wortel-n bij meetfouten
`Verklaren waarom de totale meetfout na n stappen schaalt met wortel n.`

## Les 4: Vectoren zonder kentallen
`Kepler, zeshoekprobleem, zwaartepuntsbepaling.`

### Zeshoekprobleem
Een ander voorbeeld waarin we kunnen werken met vectoren zonder kentallen is het zogeheten zeshoeksprobleem. Het zeshoekprobleem waar Jeroen aan refereerde staat bijv. op pagina 8 van https://www.wageningse-methode.nl/m/2015_45H%20wiskunde%20D/0.%20Meetkunde%202017/Hoofdstuk%203.%20Meetkunde%20met%20vectoren.pdf. Hieruit kunnen met leerlingen al stellingen worden geformuleerd en bewezen. Het werken met vectoren zonder kentallen vraagt onder andere het kunnen verschuiven van vectoren, wat aansluit bij het begrip vrije vector (vs. gebonden- of plaatsvector). Het zeshoeksprobleem komt nog meerdere keren terug in het hoofdstuk. `Sterke eigenschappen en opbouwende kritiek op Wageningse methode formuleren.`

Ik vond ook dit (overlappend) materiaal, is dat soms van dezelfde auteurs? Onderdeel geweest van de ontwikkeling? Ging het vooraf of volgt het op Wageningse methode? https://www.fi.uu.nl/ctwo/lesmateriaaldir/ExperimenteelLesmateriaal/VWO%20Wiskunde%20B/Gereviseerd(najaar2011)/Hoofdstuk2/2_De_kracht_van_vectoren_dec2011.pdf

Eigen toevoeging: simpel rekenwerk is ook mogelijk zonder kentallen. Misschien kan ik hier een opgave over maken? 

`Zeshoeksituatie hieronder tekenen.`
Neem een regelmatige zeshoek $ABCDEF$ met middelpunt $M$. Laat $\vec{a}=\overrightarrow{AB}$ de vector langs zijde $AB$ vanuit punt $A$ zijn en $\vec{b}=\overrightarrow{AF}$ de vector langs zijde $AF$ vanuit $A$. 

Dan geldt vanwege de evenwijdigheid van de zijden dat $\overrightarrow{ED}=\overrightarrow{AB}=\vec{a}$ en dat $\overrightarrow{BC}=\overrightarrow{AF}=\vec{b}$. 

We kunnen nu diagonalen uitdrukken als optelling van vectoren: $\overrightarrow{FC}=\overrightarrow{AB}+\overrightarrow{AB}=\vec{a}+\vec{a}=2\vec{a}$. Evenzo $\overrightarrow{BE}=\overrightarrow{AF}+\overrightarrow{AF}=\vec{b}+\vec{b}=2\vec{b}$. Dus een hoofddiagonaal is twee keer zo lang als een zijde. 

> Schrijf de vector $\overrightarrow{AM}$ als optelling van $\vec{a}$ en $\vec{b}$.

## Les 5: Arbeid en projecties
De formule voor de **arbeid** $W$ (bijv. in $\mathrm{J}=\mathrm{N}\cdot\mathrm{m}$) ten gevolge van een verplaatsing $\vec{s}$ onder invloed van een kracht $\vec{F}$ wordt gegeven door $W = \vec{F}\cdot \vec{s}$. 

Het inproduct is verwant aan **projecties** van vectoren op andere vectoren. 
Laat $\vec{a}$ en $\vec{b}$ vectoren zijn. 
Dan is de **vectorprojectie** van vector $\vec{a}$ op vector $\vec{b}$ de vector $\mathrm{proj}_{\vec{b}}(\vec{a})$ langs vector $\vec{b}$. 
De lengte van de geprojecteerde vector $\mathrm{proj}_{\vec{b}}(\vec{a})$ is even lang als de component van vector $\vec{a}$ langs vector $\vec{b}$. 
De geprojecteerde vector is te berekenen met $\mathrm{proj}_{\vec{b}}(\vec{a})=\left(\dfrac{\vec{a}\cdot\vec{b}}{|\vec{b}||\vec{b}|}\right)\vec{b}=(\vec{a}\cdot\hat{b})\hat{b}$

Op vergelijkbare wijze kunnen we spreken van de **scalaire projectie**, waarbij we niet de vector langs $\vec{b}$ opstellen die de component van vector $\vec{a}$ langs vector $\vec{b}$ beschrijft, maar alleen de grootte van deze componentvector. We schrijven $\mathrm{comp}_{\vec{b}}(\vec{a})=\dfrac{\vec{a}\cdot\vec{b}}{|\vec{b}|}=\vec{a}\cdot\hat{b}$.

Uit deze definitie kunnen we de arbeid (scalar) interpreteren als de (scalaire) projectie van de kracht langs de afgelegde weg $W=\mathrm{comp}_{\vec{s}}(\vec{F})=\vec{F}\cdot\hat{s}$. 

Soms komen we het begrip _effectieve kracht_ tegen: $F_{\|}=\dfrac{\vec{F}\cdot\vec{s}}{|\vec{s}|}=|\vec{F}|\cos(\theta)$ met $\theta$ de hoek tussen kracht $\vec{F}$ en verplaatsing $\vec{s}$. Daarmee kunnen we de gegeven inproductformule door herleiding verkrijgen: $W=F_{\|}\cdot|\vec{s}|=\left(\dfrac{\vec{F}\cdot\vec{s}}{|\vec{s}|}\right)\cdot|\vec{s}|=\vec{F}\cdot\vec{s}$.


## Les 12: Discussie van kwaliteit en aanbevelingen voor vervolgonderzoek
Ik denk hierbij aan de werkvormen die Erasmus Universiteit aanbiedt bij het profielwerkstuk (PWS).

## Leerdoel 3: Definitie van $\varphi$
De richtingshoek $\varphi$ van een twee-dimensionale niet-nul vector $\vec{v}$ (i.e. $\vec{v}\in\mathbb{R}^2$ met $\vec{v}\neq \vec{0}$) is gedefinieerd als de hoek die de vector $\vec{v}$ maakt met de positieve $x$-as, tegenwijzerzin (tegen de wijzers van de klok in) gemeten, met $\varphi\in[0,2\pi)$ of $\varphi\in(-\pi,\pi]$. Tenzij anders vermeld zijn onze vectoren tweedimensionaal en niet-nul. Wat betreft het domein kiezen we $[0,2\pi)$ tenzij anders vermeld.

## Leerdoel 11/12: Object in evenwicht: krachten en momenten
`Als krachten in evenwicht zijn, dan hangt momentsvoorwaarde niet van gekozen draaipunt af (het belang van vrije vectoren).`

`Bewegend object (puntmassa) en die heeft snelheid op een zeker tijdstip op een bepalade plek en er werkt een kracht (ontbinden in parallel en loodrecht).`

# Aanvullingen bij lessen
## TUV 
Barniol en Zavala
- Supplemental materials 12 items without context https://journals.aps.org/prstper/supplemental/10.1103/PhysRevSTPER.10.020115/Supplemental_Material.pdf
- Entire test? https://journals.aps.org/prper/pdf/10.1103/PhysRevSTPER.10.010121
- Earlier publication https://www.per-central.org/items/detail.cfm?ID=13098
- IEEE https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=10343624
- Tutorial worksheet https://www.ejmste.com/download/a-tutorial-worksheet-to-help-students-develop-the-ability-to-interpret-the-dot-product-as-a-4607.pdf


# Bedachte structuur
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
