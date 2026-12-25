---
thumbnail: null
---
# Kom ik nog thuis? 
Kennismaken met Bee-Nav en de onderzoeksvraag.

## Aanleiding
Stel je voor dat je door een onbekende stad bent gaan lopen vanaf een metrostation. Je hebt geen telefoon en geen kaart bij je. Toch maakte je een flinke wandeling met vele bochten. Om nog een kans te hebben weer thuis te geraken, heb je bijgehouden in welke richting en hoe ver je liep. Je probeert daarna de weg naar metrostation te vinden. *Kom je nog thuis?* 

%![Flinke wandeling in onbekend gebied]()

Honingbijen hebben dagelijks hetzelfde probleem. Ze verlaten hun nest op zoek naar voedsel en moeten vervolgens hun weg naar huis vinden. Het gedrag dat bijen hierbij vertonen is de inspiratie geweest voor een navigatiestrategie voor kleine drones: Bee-Nav.

## Kennismaken met Bee-Nav
### Kijkopdracht
Lees de _kijkvragen_ door, voordat je de video kijkt. Schrijf tijdens het kijken _steekwoorden_ op. Formuleer daarna je antwoorden op deze vragen en vergelijk je antwoorden met klasgenoten.
1. Wat zijn overeenkomsten tussen de Bee-Nav navigatiestrategie voor kleine drones en de manier waarop honingbijen leren hun weg naar huis te vinden?
2. Waar ben je nieuwsgierig naar geworden?
3. Welke woorden uit de video begrijp je nog niet?
4. Wat vind je goed aan deze video en wat zou jij verbeteren?
:::{iframe} https://www.youtube.com/embed/Og6wvKqWLow
:width: 100%
Korte presentatie door de MAVLab onderzoeksgroep.
:::

## Onderzoeksvraag
In het lesmateriaal staat onderstaande formulering van de onderzoeksvraag centraal. Dat is een andere onderzoeksvraag dan de wetenschappers hanteerden. Een vraag stuurt waar je naar op zoek gaat en beschrijft van welke kennis je uitgaat.
```{embed} #centrale-vraag
```
::::{div}
:label: ex-onderzoeksvraag
:::{tip} Onderzoeksvraagopdracht
Waar sturen de onderstaande versies van de vraag op af? Welke begrippen ken je nog niet of zou je moeten definiëren? 
% Vergelijk met devolgende onderzoeksvragen. Wat komt er bij kijken om die vraag te beantwoorden? Welke aspecten krijgen meer of juist minder aandacht? Welke vraag klopt het beste bij het wetenschappelijke paper en welke past het beste bij deze module? `Vragen is prima, maar leerlingen moeten hun antwoord ook ergens mee kunnen vergelijken. Een module moet iets vertellen en uiteenzetten, niet alleen vragen. Verschil tussen klasgesprek voeren en materiaal schrijven. Bijvoorbeeld per vraag wat aspecten noemen die nodig zijn om de vraag te beantwoorden, overeenkomsten en verschillen en aangeven welke volgens mij het beste bij onderzoek en module passen.`
1. Kan een heel kleine drone, met weinig rekenkracht aan boord, zelf de weg terug naar huis vinden?
2. Hoe groot mogen de fouten in richting en afstand zijn, zodat een drone met padintegratie toch weer terugkomt in het gebied rond zijn thuis dat hij heeft leren herkennen?
3. Hoe precies moet een drone zijn route bijhouden om zijn thuisgebied terug te vinden?
4. Hoe groot mag de koersfout van drone zijn om nog in zijn thuisgebied uit te komen?
:::
::::

:::{important} Mogelijk antwoord bij @ex-onderzoeksvraag
:class: dropdown
De eerste vraag lijkt het meest op de onderzoeksvraag van de wetenschappers. Zij hebben namelijk een kleine drone ontworpen die door een slimme combinatie van technieken de weg naar huis kan vinden zonder al te veel rekenkracht. Hier zitten allerlei begrippen in die we nader kunnen definiëren.

De tweede vraag lijkt op de centrale vraag, maar vereist kennis over padintegratie, richting, afstand en het geleerde thuisgebied. De derde vraag is minder precies over wat een route inhoudt. De vierde vraag bevat opnieuw allerlei jargon en is smaller: de afstand is nu geen foutbron meer.
:::
% `Moet scherper.` Geïnspireerd door de leervluchten van honingbijen hebben de onderzoekers twee bestaande concepten geocombineerd, namelijk _padintegratie_ en een _visueel geheugen_. Daardoor hoeft een drone minder rekenkracht mee aan boord te hebben en zijn dus ook kleinere zelf-navigerende drones mogelijk. Tot nu toe zou een drone een grote computer moeten dragen of de navigatie moeten uitbesteden aan een computer op afstand, met alle uitdagingen van dien. 


## Wiskundige voorkennis
Voor deze module is jouw voorkennis over meetkunde belangrijk. Sinds de brugklas heb je van alles geleerd. We nemen enkele basiszaken voor de zekerheid door en herhalen de rest op een later moment.

:::{figure} assets/les1-vk.svg
:name: les1-vk
:align: center

Een bijendrone vliegt van 4 meter oostwaarts en 3 meter noordwaarts.
:::

- Waar is de drone? **[Assenstelsel en coördinaten](#vk-assenstelsel-en-coordinaten)**
- Hoe ver is de drone van huis?  **[Stelling van Pythagoras](#vk-stelling-van-pythagoras)**
- In welke richting staat de drone ten opzicht van thuis? **[Richtingshoeken (SOSCASTOA)](#vk-richtingshoeken)**
- Waar is de drone halverwege? **[Gelijkvormigheid (vergrotingsfactor)](#vk-gelijkvormigheid)**

Over elk van deze zaken zullen we één en ander herhalen, waarbij we ook meteen wat afspraken kunnen maken die in deze module zullen gelden.

::::::{div}
:label: vk-assenstelsel-en-coordinaten
:::::{card}
### Assenstelsels en coördinaten
We spreken af dat een assenstelsel twee assen heeft, de $x$-as en de $y$-as. Waar deze assen elkaar snijden is de oorsprong, het punt $O(0,0)$. Als we een punt $P(4,3)$ schrijven, dan lezen we dit als $P(x_P,y_P)$ dus $x_P=4$ en $y_P=3$. De positieve $x$-as wijst naar het oosten en de positieve $y$-as wijst naar het noorden. Tenzij anders vermeld zijn de afstanden in meters.

:::{tip} Check 1
Een drone vliegt vanuit thuis 3 meter naar het oosten en dan 2 meter naar het zuiden en dan 1 meter naar het westen. In welk punt staat hij nu?
:::
:::{important .dropdown} Antwoord op Check 1
De drone bevindt zich dan in $P(2,-2)$.
:::
:::::
::::::

:::::{div}
:label: vk-stelling-van-pythagoras
::::{card}
### Stelling van Pythagoras
De afstand van $O$ tot $P$ is de schuine zijde van een rechthoekige driehoek. Met de stelling van Pythagoras: $$ OP=\sqrt{x^2+y^2} $$

Voor $P(4,3)$: $OP=\sqrt{4^2+3^2}=\sqrt{25}=5$ meter.

NB: De drone heeft misschien een veel langere route gevlogen. De afstand tot huis hangt alleen af van waar de drone nu is.

:::{tip} Check 2
Hoe ver staat de drone uit check 1 van huis? Hoeveel meter heeft hij gevlogen?
:::
:::{important .dropdown} Antwoord op Check 2
De afstand tot $O(0,0)$ is $\sqrt{2^2+(-2)^2}=\sqrt{8}=2\sqrt{2}=2{,}8$.

Hij heeft $3 + 2 + 1=6$ meter gevlogen.
:::
::::
:::::

:::::{div}
:label: vk-richtingshoeken
::::{card}
### Richtingshoeken (SOSCASTOA)
De richtingshoek $\alpha$ is de hoek tussen de positieve $x$-as en de lijn $OP$, tegen de klok in gemeten. In de rechthoekige driehoek geldt "SOS CAS TOA":

$$ \sin(\alpha)=\frac{y}{OP}\quad \cos(\alpha)=\frac{x}{OP}\quad \tan(\alpha)=\frac{y}{x} $$

Andersom kan ook. Weet je de afstand en de hoek, dan vind je de coördinaten met de volgende uitdrukkingen:

$$ x = OP\cdot\cos(\alpha)\quad y = OP\cdot\sin(\alpha) $$

:::{tip} Check 3
Een drone vliegt vanuit thuis 10 meter onder een richtingshoek van $30^\circ$. Bereken zijn coördinaten.

Een ander drone staat in $Q(-4,3)$. Je rekenmachine geeft $\tan^{-1}(\frac{3}{-4})\approx -36,9^\circ$. Maak een schets. Is dat de richtingshoek van $Q$?
:::
:::{important .dropdown} Antwoord op Check 3
De eerste drone is dan in $P(8{,}7; 5)$.

De richtingshoek is in het tweede kwadrant, tussen 90 en 180 graden, dus 
:::{math} 
:enumerated: false
180-36{,}8\ldots\approx 143,1^\circ
:::
::::
:::::

:::::{div}
:label: vk-gelijkvormigheid
::::{card}
### Gelijkvormigheid (vergrotingsfactor)
Vliegt de drone in een rechte lijn van $O$ naar $P$, dan is op elk moment een gelijkvormige rechthoekige driehoek te maken van de horizontale en de verticale verplaasting, en $OP$ als schuine zijde.  Gelijkvormig betektent hier dat de driehoeken dezelfde vorm hebben, ook al zijn ze niet even groot. De richtingshoek is even groot en omdat er ook een rechte hoek is. Alle zijden worden met dezelfde factor vermenigvuldigd. `Verwoording kan helderder/preciezer: zelfde richtingshoek.`

Halverwege (factor $\frac{1}{2}$) staat de drone in $(2;1,5)$. Of na 1 meter vliegen (factor $\frac{1}{5}$ want $OP=5$) staat hij in $(0,8;0,6)$. 

:::{tip} Check 4
De drone vliegt verder in dezelfde richting tot hij 15 meter van huis is. In welk punt is hij dan?
:::
:::{important .dropdown} Antwoord op Check 4
De gevraagde positie is drie keer verder. Dus de drone is in $(12,9)$.
:::

% In deze module zullen de volgende onderwerpen als voorkennis worden beschouwd:
% - assenstelsels en coördinaten
% - meetkunde van zijden en hoeken, waaronder:
%     - de stelling van Pythagoras
%     - rekenen aan gelijkvormigheid
%     - rekenen aan hoeken en zijden met SOSCASTOA
% 
% `Hier enkele voorbeelden en definities geven om de voorkennis inhoudelijk door te nemen.`
::::
:::::


## TUV diagnostische vragen

`Idee voor later: hier worden leerlingen verwezen naar een omgeving waar ze de Test of Understanding of Vectors (TUV) diagnostische vragen éénmalig als nulmeting maken. Aan het eind van de module zou deze test kunnen worden herhaald.`

`Update 1: voor nu staan de vragen ook (kort) hier. Afbeeldingen volgen. Dit materiaal is een vertaling en hertekening van: ` [Supplemental materials](https://journals.aps.org/prstper/supplemental/10.1103/PhysRevSTPER.10.020115/Supplemental_Material.pdf)

`Update 2: de vragen en afbeeldingen zijn compleet. Nu nog een instructie hoe lang leerlingen er over mogen doen, waar ze de antwoorden noteren en wie er hoe nakijkt.`

1. In de figuur hieronder staan de vectoren $\vec{a}$ en $\vec{b}$. Kies de optie die de som $\vec{a}+\vec{b}$ weergeeft.
::::{grid} 2 3 3 6
:class: vector-grid
:::{grid-item}
![Vraag 1](assets/les1-tuv1.svg)
:::
:::{grid-item}
![Antwoord 1A](assets/les1-tuv1a.svg)
:::
:::{grid-item}
![Antwoord 1B](assets/les1-tuv1b.svg)
:::
:::{grid-item}
![Antwoord 1C](assets/les1-tuv1c.svg)
:::
:::{grid-item}
![Antwoord 1D](assets/les1-tuv1d.svg)
:::
:::{grid-item}
![Antwoord 1E](assets/les1-tuv1e.svg)
:::
::::
2. In de figuur hieronder staan de vectoren $\vec{a}$ en $\vec{b}$. Welke optie is de beste interpretatie van het inproduct ($\vec{a}\cdot\vec{b}$)?
::::{grid} 2 2 2 2
:::{grid-item}
![Vraag 2](assets/les1-tuv2.svg)
:::
:::{grid-item}
* A. De lengte van een vector tussen $\vec{a}$ en $\vec{b}$ die schuin omhoog wijst.
* B. De projectie van een vector $\vec{a}$ op vector $\vec{b}$ vermenigvuldigd met de lengte van vector $\vec{b}$.
* C. Een vector tussen $\vec{a}$ en $\vec{b}$ die schuin omhoog wijst.
* D. Een vector loodrecht op beide vectoren.
* E. Een vector in de richting van $\vec{b}$.
:::
::::
3. In de figuur hieronder staat een vector $\vec{a}$ die een hoek $\varphi$ maakt met de verticale as. Kies de optie die past bij de $y$-component van $\vec{a}$ (dus $\vec{a}_y$).
::::{grid} 2 3 3 6
:class: vector-grid
:::{grid-item}
![Vraag 3](assets/les1-tuv3.svg)
:::
:::{grid-item}
![Antwoord 3A](assets/les1-tuv3a.svg)
:::
:::{grid-item}
![Antwoord 3B](assets/les1-tuv3b.svg)
:::
:::{grid-item}
![Antwoord 3C](assets/les1-tuv3c.svg)
:::
:::{grid-item}
![Antwoord 3D](assets/les1-tuv3d.svg)
:::
:::{grid-item}
![Antwoord 3E](assets/les1-tuv3e.svg)
:::
::::
4. In de figuur hieronder staan de vectoren $\vec{a}$ en $\vec{b}$ die een onderlinge hoek $\phi$ hebben. De lengte van vector $\vec{a}$ is $|\vec{a}|$ en de lengte van vector $\vec{b}$ is $|\vec{b}|$. Welke optie is het inproduct ($\vec{a}\cdot\vec{b})$?
::::{grid} 2 2 2 2
:::{grid-item}
![Vraag 4](assets/les1-tuv4.svg)
:::
:::{grid-item}
* A. $|\vec{a}||\vec{b}|$
* B. $|\vec{a}||\vec{b}|\cos(\phi)$
* C. $|\vec{a}|\cos(\phi) + |\vec{b}|\sin(\phi)$
* D. $|\vec{a}||\vec{b}|\sin(\phi)$
* E. $|\vec{a}|\cos(\phi)|\vec{b}|\sin(\phi)$
:::
::::
5. In de figuur hieronder staat de vector $\vec{a}$ en een lijst vectoren $\vec{h}$ tot en met $\vec{l}$. Welke vector(en) hebben dezelfde richting als vector $\vec{a}$?
::::{grid} 2 2 2 2
:::{grid-item}
![Vraag 5](assets/les1-tuv5.svg)
:::
:::{grid-item}
* A. $\vec{k},\vec{l}$
* B. $\vec{i},\vec{k}$
* C. $\vec{k}$
* D. $\vec{h},\vec{k},\vec{l}$
* E. Geen enkele vector heeft dezelfde richting als vector $\vec{a}$
:::
::::
6. Laat $\vec{a}=\hat{x}+3\hat{y}$ en $\vec{b}=5\hat{x}$ vectoren zijn. Welke optie is het inproduct ($\vec{a}\cdot\vec{b})$?
* A. $5$
* B. $-15\hat{z}$
* C. $5\hat{x}+3\hat{y}$
* D. $6\hat{x}+3\hat{y}$
* E. $5\hat{x}$
7. In de figuur hieronder staat een vector $\vec{a}$ die een hoek $\varphi$ maakt met de verticale as. Kies de optie die past bij de $x$-component van $\vec{a}$ (dus $\vec{a}_x$).
::::{grid} 2 3 3 6
:class: vector-grid
:::{grid-item}
![Vraag 7](assets/les1-tuv7.svg)
:::
:::{grid-item}
![Antwoord 7A](assets/les1-tuv7a.svg)
:::
:::{grid-item}
![Antwoord 7B](assets/les1-tuv7b.svg)
:::
:::{grid-item}
![Antwoord 7C](assets/les1-tuv7c.svg)
:::
:::{grid-item}
![Antwoord 7D](assets/les1-tuv7d.svg)
:::
:::{grid-item}
![Antwoord 7E](assets/les1-tuv7e.svg)
:::
::::
8. In de figuur hieronder staat de vector $\vec{a}$. Kies de optie die past bij de vector $-3\vec{a}$.
::::{grid} 2 3 3 6
:class: vector-grid
:::{grid-item}
![Vraag 8](assets/les1-tuv8.svg)
:::
:::{grid-item}
![Antwoord 8A](assets/les1-tuv8a.svg)
:::
:::{grid-item}
![Antwoord 8B](assets/les1-tuv8b.svg)
:::
:::{grid-item}
![Antwoord 8C](assets/les1-tuv8c.svg)
:::
:::{grid-item}
![Antwoord 8D](assets/les1-tuv8d.svg)
:::
:::{grid-item}
![Antwoord 8E](assets/les1-tuv8e.svg)
:::
::::
9. In de figuur hieronder staan de vectoren $\vec{a}$ en $\vec{b}$. Kies de optie die past bij de verschilvector $\vec{a}-\vec{b}$.
::::{grid} 2 3 3 6
:class: vector-grid
:::{grid-item}
![Vraag 9](assets/les1-tuv9.svg)
:::
:::{grid-item}
![Antwoord 9A](assets/les1-tuv9a.svg)
:::
:::{grid-item}
![Antwoord 9B](assets/les1-tuv9b.svg)
:::
:::{grid-item}
![Antwoord 9C](assets/les1-tuv9c.svg)
:::
:::{grid-item}
![Antwoord 9D](assets/les1-tuv9d.svg)
:::
:::{grid-item}
![Antwoord 9E](assets/les1-tuv9e.svg)
:::
::::
10. In de figuur hieronder staat een vector $\vec{a}$ die een hoek $\phi$ maakt met de verticale as. Laat $|\vec{a}|$ de lengte van vector $\vec{a}$ zijn. Welke optie hoort bij de lengte van de $x$-component van de vector $\vec{a}$ (dus $|\vec{a}_x|$)?
::::{grid} 2 2 2 2
:::{grid-item}
![Vraag 10](assets/les1-tuv10.svg)
:::
:::{grid-item}
* A. $|\vec{a}_x|=|\vec{a}|\tan{\phi}$
* B. $|\vec{a}_x|=\dfrac{|\vec{a}|}{\cos{\phi}}$
* C. $|\vec{a}_x|=|\vec{a}|\sin{\phi}$
* D. $|\vec{a}_x|=|\vec{a}|\cos{\phi}$
* E. $|\vec{a}_x|=\dfrac{|\vec{a}|}{\sin{\phi}}$
:::
::::
11. Laat $\vec{a}=2\hat{x}+2\hat{y}$ een vector zijn. Welke optie past bij de lengte van deze vector?
* A. $2$
* B. $\sqrt{8}$
* C. $4$
* D. $\frac{2}{\sqrt{8}}\hat{x}+\frac{2}{\sqrt{8}}\hat{y}$
* E. $8$
12. In de figuur hieronder staan de vectoren $\vec{a}$ en $\vec{b}$. Kies de optie die past bij de verschilvector $\vec{a}-\vec{b}$.
::::{grid} 2 3 3 6
:class: vector-grid
:::{grid-item}
![Vraag 12](assets/les1-tuv12.svg)
:::
:::{grid-item}
![Antwoord 12A](assets/les1-tuv12a.svg)
:::
:::{grid-item}
![Antwoord 12B](assets/les1-tuv12b.svg)
:::
:::{grid-item}
![Antwoord 12C](assets/les1-tuv12c.svg)
:::
:::{grid-item}
![Antwoord 12D](assets/les1-tuv12d.svg)
:::
:::{grid-item}
![Antwoord 12E](assets/les1-tuv12e.svg)
:::
::::

:::{card} 
## Terugblik
In deze les heb je kennisgemaakt met het Bee-Nav onderzoek, waar deze module over vectorwiskunde en modelleren op gebaseerd is. Daarbij komt meetkunde als voorkennis van pas. Ook hebben we gereflecteerd op de onderzoeksvraagformulering. 
```{embed} #centrale-vraag
```
Dat is niet dezelfde vraag als het wetenschappelijk onderzoek stelde. Tot slot is met de TUV diagnostische vragen een nulmeting van vectorkennis gedaan.
:::
