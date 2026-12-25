# Leerlinghandleiding

# Over deze module
In deze module onderzoeken we hoe vectoren gebruikt kunnen worden om beweging en navigatie te beschrijven. Daarbij bestuderen we (een versimpelde versie van) de Bee-Nav-strategie voor kleine drones die de TU Delft publiceerde in het wetenschappelijke tijdschrift Nature. 

(centrale-vraag)=
:::{hint} De centrale vraag
**Hoe precies moet een drone bijhouden hoe ver en in welke richting hij vliegt om weer dicht genoeg bij zijn startpunt uit te komen?**
%**Hoe nauwkeurig moet de navigatie van een drone zijn om weer in het geleerde thuisgebied terecht te komen?**
:::

Door voorspellingen te doen, modellen op te stellen en te verfijnen, en door berekeningen leer je nieuwe wiskundige kennis en vaardigheden (vectoren, modelleren) in een rijke context.

# Zo gebruik je deze module
- Elke les volgt op de andere, begin daarom bij [les 1](Les1.md). Onderaan vind je een @lessenoverzicht.
- Het lesmateriaal is geschreven met bepaalde @leerdoelen in het achterhoofd. 
- In de meeste lessen word je gevraagd iets te voorspellen, schrijf deze voorspellingen op.
- Jouw docent zal aangeven wat in de les gebeurt en wat je thuis moet doen.

(leerdoelen)=
# Leerdoelen
::::{note .dropdown open=true} Wat leer je?

:::{card} 
## Vectoren
%````{note .dropdown open=true} Vectoren
Na deze module kun je onder andere:
- een vector interpreteren als een grootheid met lengte en richting;
- vectoren weergeven als pijlen en met kentallen;
- verplaatsings- en thuisvectoren opstellen;
- vectoren optellen, aftrekken en met een getal vermenigvuldigen;
- de lengte en richting van een vector bepalen;
- routes beschrijven met vectorvoorstellingen;
- het inproduct berekenen en gebruiken om hoeken tussen vectoren te onderzoeken.
%````
:::

:::{card} 
## Modelleren
% :::{note .dropdown open=true} Modelleren
Je leert:

- aannames herkennen en formuleren;
- een werkelijke situatie eerst vereenvoudigen tot een conceptueel model en daarna uitwerken tot een wiskundig model;
- vooraf voorspellen wat je verwacht;
- variabelen systematisch onderzoeken;
- resultaten terugvertalen naar het oorspronkelijke probleem;
- beoordelen wat een model wel en niet laat zien;
- een model op basis van resultaten bijstellen.
:::

:::{card}
## Wetenschappelijk onderzoek
% :::{note .dropdown open=true} Wetenschappelijk onderzoek
Je leert op hoofdlijnen:

- welk navigatieprobleem Bee-Nav probeert op te lossen;
- wat padintegratie en drift betekenen;
- hoe visuele informatie kan helpen bij het terugvinden van een thuislocatie;
- onderscheid maken tussen de echte drone, ons lesmodel en de uitkomsten van een simulatie.

Zie [Concept Map](#concept-map).
:::
::::

(lessenoverzicht)=
# Lessenoverzicht
:::{hint .dropdown open=true} Vijf delen, twaalf lessen, elk 50 minuten
## Deel 1 – Waar is thuis?
- [Les 1: Kom ik nog thuis? Kennismaken met Bee-Nav en de onderzoeksvraag.](Les1.md)
- [Les 2: Waarom kom je nooit precies thuis? Geblinddoekt lopen en in één rechte lijn terug.](Les2.md)

## Deel 2 – Waar denkt de drone dat hij is?
- [Les 3: Hoe schrijf ik een verplaatsing op? Vectoren en representaties: als pijl, met kentallen en poolvorm.](Les3.md)
- [Les 4: Hoe houdt een drone bij waar hij is? Padintegratie, basisbewerkingen en eenheidsvector.](Les4.md)

## Deel 3 – Wijst de drone de goede kant op?
* [Les 5: Wijst mijn thuisvector de goede kant op? Hoekfout, cosinusregel, inproduct.](Les5.md)
* [Les 6: Kom ik met deze stap dichter bij huis? Projectie, loodrecht, optimale stap (examenopgave).](Les6.md)

## Deel 4 – Hoe nauwkeurig moet de navigatie zijn?
* [Les 7: Kan ik zelf een padintegrator bouwen? Koers, snelheid, thuisvector, simuleren, controleren.](Les7.md)
* [Les 8: Wat doet een kleine koersfout met waar ik uitkom? Vectorvoorstelling van een lijn, koersfout.](Les8.md)
* [Les 9: Hoe nauwkeurig moet het zijn? Ruis inbouwen, vluchten simuleren, nauwkeurigheidseis.](Les9.md)

## Deel 5 – Wanneer werkt ons model niet meer?
* [Les 10: Welk model heb ik gebouwd, en hoe goed is het? Modelleercyclus, aannames, wind, vergelijken.](Les10.md)
* [Les 11: Kan ik het in een nieuwe situatie? Mier/scheepvaart, CE opgave maken en nakijken.](Les11.md)
* [Les 12: Wat is mijn antwoord op de onderzoeksvraag? Voortgangsmeting, onderbouwd antwoord.](Les12.md)
:::
