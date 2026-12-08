# Kom ik nog thuis? 
Kennismaken met Bee-Nav en de onderzoeksvraag.

## Achtergrond
Stel je voor dat je door een onbekende stad bent gaan lopen. Je hebt geen telefoon en geen kaart bij je. Tijdens een flinke wandeling met veel bochten heb je soort van bijgehouden in welke richting en hoe ver je liep. *Kom je nog thuis?* Hoe pak je dat aan? `Eventueel een plaatje van deze situatie of van de volgende alinea.`

Honingbijen hebben dagelijks hetzelfde probleem. Ze verlaten hun nest op zoek naar voedsel en moeten vervolgens hun weg naar huis vinden. Het gedrag dat bijen hierbij vertonen is de inspiratie geweest voor een navigatiestrategie voor kleine drones: Bee-Nav.

## Kennismaken met Bee-Nav
### Kijkvragen 
1. Wat zijn overeenkomsten tussen de Bee-Nav navigatiestrategie voor kleine drones en de manier waarop honingbijen leren hun weg naar huis te vinden?
2. Waar ben je nieuwsgierig naar geworden?
3. Welke woorden uit de video begrijp je nog niet?
4. Wat vind je goed aan deze video en wat zou jij verbeteren?
:::{iframe} https://www.youtube.com/embed/Og6wvKqWLow
:width: 100%
Korte presentatie door de MAVLab onderzoeksgroep.
:::

## Onderzoeksvraag
Vergelijk de volgende onderzoeksvragen. Wat komt er bij kijken om die vraag te beantwoorden? Welke aspecten krijgen meer of juist minder aandacht? Welke vraag klopt het beste bij het wetenschappelijke paper en welke past het beste bij deze module? `Vragen is prima, maar leerlingen moeten hun antwoord ook ergens mee kunnen vergelijken. Een module moet iets vertellen en uiteenzetten, niet alleen vragen. Verschil tussen klasgesprek voeren en materiaal schrijven. Bijvoorbeeld per vraag wat aspecten noemen die nodig zijn om de vraag te beantwoorden, overeenkomsten en verschillen en aangeven welke volgens mij het beste bij onderzoek en module passen.`
- Kan een heel kleine drone, met weinig rekenkracht aan boord, zelf de weg terug naar huis vinden?
- Hoe groot mogen de fouten in richting en afstand zijn, zodat een drone met padintegratie toch weer terugkomt in het gebied rond zijn thuis dat hij heeft leren herkennen?
- Hoe precies moet een drone zijn route bijhouden om zijn thuisgebied terug te vinden?
- Hoe groot mag de koersfout van drone zijn om nog in zijn thuisgebied uit te komen?

% `Moet scherper.` Geïnspireerd door de leervluchten van honingbijen hebben de onderzoekers twee bestaande concepten geocombineerd, namelijk _padintegratie_ en een _visueel geheugen_. Daardoor hoeft een drone minder rekenkracht mee aan boord te hebben en zijn dus ook kleinere zelf-navigerende drones mogelijk. Tot nu toe zou een drone een grote computer moeten dragen of de navigatie moeten uitbesteden aan een computer op afstand, met alle uitdagingen van dien. 


## Wiskundige voorkennis
Neem de volgende situatie: een drone vertrekt vanuit thuis (punt $O$) en staat nu in punt $P(4,3)$. De volgende vragen moet je kunnen beantwoorden met jouw voorkennis van meetkunde. `Plaatje wenselijk.`
- Waar is de drone? 
- Hoe ver is de drone van huis? 
- In welke richting staat de drone ten opzicht van thuis? **SOSCASTOA**
- Waar is de drone halverwege? **Gelijkvormigheid**

Over elk van deze zaken zullen we één en ander herhalen, waarbij we ook meteen wat afspraken kunnen maken die in deze module zullen gelden.

### Assenstelsels en coördinaten
We spreken af dat een assenstelsel twee assen heeft, de $x$-as en de $y$-as. Waar deze assen elkaar snijden is de oorsprong, het punt $O(0,0)$. Als we een punt $P(4,3)$ schrijven, dan lezen we dit als $P(x_P,y_P)$ dus $x_P=4$ en $y_P=3$. De positieve $x$-as wijst naar het oosten en de positieve $y$-as wijst naar het noorden. Tenzij anders vermeld zijn de afstanden in meters.

:::{tip} Check 1
Een drone vliegt vanuit thuis 3 meter naar het oosten en dan 2 meter naar het zuiden en dan 1 meter naar het westen. In welk punt staat hij nu?
:::

### Stelling van Pythagoras
De afstand van $O$ tot $P$ is de schuine zijde van een rechthoekige driehoek. Met de stelling van Pythagoras: $$ OP=\sqrt{x^2+y^2} $$

Voor $P(4,3)$: $OP=\sqrt{4^2+3^2}=\sqrt{25}=5$ meter.

NB: De drone heeft misschien een veel langere route gevlogen. De afstand tot huis hangt alleen af van waar de drone nu is.

:::{tip} Check 2
Hoe ver staat de drone uit check 1 van huis? Hoeveel meter heeft hij gevlogen?
:::

### Richtingshoeken
De richtingshoek $\alpha$ is de hoek tussen de positieve $x$-as en de lijn $OP$, tegen de klok in gemeten. In de rechthoekige driehoek geldt "SOS CAS TOA":

$$ \sin(\alpha)=\frac{y}{OP}\quad \cos(\alpha)=\frac{x}{OP}\quad \tan(\alpha)=\frac{y}{x} $$

Andersom kan ook. Weet je de afstand en de hoek, dan vind je de coördinaten met de volgende uitdrukkingen:

$$ x = OP\cdot\cos(\alpha)\quad y = OP\cdot\sin(\alpha) $$

:::{tip} Check 3
Een drone vliegt vanuit thuis 10 meter onder een richtingshoek van $30^\circ$. Bereken zijn coördinaten.

Een ander drone staat in $Q(-4,3)$. Je rekenmachine geeft $\tan^{-1}(\frac{3}{-4})\approx 36,9^\circ$. Maak een schets. Is dat de richtingshoek van $Q$?
:::

### Gelijkvormigheid
Vliegt de drone in een rechte lijn van $O$ naar $P$, dan is op elk moment een gelijkvormige rechthoekige driehoek te maken van de horizontale en de verticale verplaasting, en $OP$ als schuine zijde.  Gelijkvormig betektent hier dat de driehoeken dezelfde vorm hebben, ook al zijn ze niet even groot. De richtingshoek is even groot en omdat er ook een rechte hoek is. Alle zijden worden met dezelfde factor vermenigvuldigd. `Verwoording kan helderder/preciezer.`

Halverwege (factor $\frac{1}{2}$) staat de drone in $(2;1,5)$. Of na 1 meter vliegen (factor $\frac{1}{5}$ want $OP=5$) staat hij in $(0,8;0,6)$. 

:::{tip} Check 4
De drone vliegt verder in dezelfde richting tot hij 15 meter van huis is. In welk punt is hij dan?
:::

% In deze module zullen de volgende onderwerpen als voorkennis worden beschouwd:
% - assenstelsels en coördinaten
% - meetkunde van zijden en hoeken, waaronder:
%     - de stelling van Pythagoras
%     - rekenen aan gelijkvormigheid
%     - rekenen aan hoeken en zijden met SOSCASTOA
% 
% `Hier enkele voorbeelden en definities geven om de voorkennis inhoudelijk door te nemen.`


## TUV diagnostische vragen

`Hier worden leerlingen verwezen naar een omgeving waar ze de Technical Understanding of Vectors (TUV) diagnostische vragen éénmalig als nulmeting maken. Aan het eind van de module zou deze test kunnen worden herhaald.`

`Update: voor nu staan de vragen ook (kort) hier. Afbeeldingen volgen. Dit materiaal is een vertaling en hertekening van: ` [Supplemental materials](https://journals.aps.org/prstper/supplemental/10.1103/PhysRevSTPER.10.020115/Supplemental_Material.pdf)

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
4. In de figuur hieronder staan de vectoren $\vec{a}$ en $\vec{b}$ die een onderlinge hoek $\theta$ hebben. De lengte van vector $\vec{a}$ is $|\vec{a}|$ en de lengte van vector $\vec{b}$ is $|\vec{b}|$. Welke optie is het inproduct ($\vec{a}\cdot\vec{b})$?
::::{grid} 2 2 2 2
:::{grid-item}
![Vraag 4](assets/les1-tuv4.svg)
:::
:::{grid-item}
* A. $|\vec{a}||\vec{b}|$
* B. $|\vec{a}||\vec{b}|\cos(\theta)$
* C. $|\vec{a}|\cos(\theta) + |\vec{b}|\sin(\theta)$
* D. $|\vec{a}||\vec{b}|\sin(\theta)$
* E. $|\vec{a}|\cos(\theta)|\vec{b}|\sin(\theta)$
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
* B. $-15\hat{k}$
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
10. In de figuur hieronder staat een vector $\vec{a}$ die een hoek $\varphi$ maakt met de verticale as. Laat $|\vec{a}|$ de lengte van vector $\vec{a}$ zijn. Welke optie hoort bij de lengte van de $x$-component van de vector $\vec{a}$ (dus $|\vec{a}_x|$)?
::::{grid} 2 2 2 2
:::{grid-item}
![Vraag 10](assets/les1-tuv10.svg)
:::
:::{grid-item}
* A. $|\vec{a}_x|=|\vec{a}|\tan{\varphi}$
* B. $|\vec{a}_x|=\dfrac{|\vec{a}|}{\cos{\varphi}}$
* C. $|\vec{a}_x|=|\vec{a}|\sin{\varphi}$
* D. $|\vec{a}_x|=|\vec{a}|\cos{\varphi}$
* E. $|\vec{a}_x|=\dfrac{|\vec{a}|}{\sin{\varphi}}$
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
