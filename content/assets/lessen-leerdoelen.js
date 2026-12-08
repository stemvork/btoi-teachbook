// Lessen en leerdoelen: node lessen-leerdoelen.js > lessen-leerdoelen.svg
const leerdoelen = {
  Vectoren: [
    ['V1',  'must',   'Vector als object'],
    ['V2',  'must',   'Pijl, kentallen, poolvorm'],
    ['V3',  'must',   'Lengte, richtingshoek'],
    ['V4',  'must',   'Optellen, aftrekken'],
    ['V5',  'must',   'Scalair, eenheidsvector'],
    ['V6',  'must',   'Verplaatsingen combineren'],
    ['V7',  'must',   'Vectorvoorstelling lijn'],
    ['V8',  'could',  'Snijpunt van twee lijnen'],
    ['V9',  'must',   'Inproduct en hoek'],
    ['V10', 'could', 'Loodrecht, normaalvector'],
    ['V11', 'could',  'Verplaatsing = snelheid × tijd'],
    ['V12', 'could', 'Modelleren met krachten'],
  ],
  Modelleren: [
    ['M1', 'could', 'Aannames'],
    ['M2', 'could', 'Wiskundig maken'],
    ['M3', 'could', 'Voorspellen, onderzoeken'],
    ['M4', 'could', 'Interpreteren, rapporteren'],
  ],
  Wetenschap: [
    ['W1', 'must',   'Bee-Nav uitleggen'],
    ['W2', 'should', 'Echt systeem, lesmodel, simulatie'],
    ['W3', 'could',  'Gegevens uit een bron halen'],
    ['W4', 'could',  'Biomimicrie'],
  ],
};

const delen = [
  [
    ['Kom ik nog thuis?',                                 'M3 W1 W3 W4'],
    ['Waarom kom je nooit precies thuis?',                'V1 M1 W1 W4'],
  ], [
    ['Hoe schrijf ik een verplaatsing op?',               'V1 V2 V3 M2'],
    ['Hoe houdt een drone bij waar hij is?',              'V4 V5 V6 V11'],
  ], [
    ['Wijst mijn thuisvector de goede kant op?',          'V9'],
    ['Kom ik met deze stap dichter bij huis?',            'V9 V10 M3'],
  ], [
    ['Kan ik zelf een padintegrator bouwen?',             'V4 V11 M1 M2 W2'],
    ['Wat doet een kleine koersfout met waar ik uitkom?', 'V7 V8 V9 M2 M4'],
    ['Hoe nauwkeurig moet het zijn?',                     'V12 M3 W2'],
  ], [
    ['Welk model heb ik gebouwd, en hoe goed is het?',    'V12 M1 M4 W1 W2 W3'],
    ['Kan ik het in een nieuwe situatie?',                'V7 V8 W4'],
    ['Wat is mijn antwoord op de onderzoeksvraag?',       'M4'],
  ],
];

const RIJ = 34;
const PIL = 29;

const alleDoelen = Object.values(leerdoelen).flat();
let nummer = 0;
const lessen = delen.flatMap((lessen, deel) =>
  lessen.map(([vraag, doelen]) => ({ 
	  deel, nr: ++nummer, 
	  y: (nummer - 1) * RIJ, 
	  vraag, 
	  doelen: doelen.split(' ') 
  }))
);

let y = 55;
const legenda = Object.entries(leerdoelen).map(([kop, doelen]) => {
  const regels = [`    <text y="${y += 14}" font-size="10" font-weight="bold">${kop}</text>`];
  for (const [code, , tekst] of doelen)
    regels.push(`    <use href="#${code}" y="${y += 14}"/><text x="31" y="${y}">${tekst}</text>`);
  y += 8;
  return regels.join('\n');
}).join('\n\n');

const svg = `<svg xmlns="http://www.w3.org/2000/svg"
     width="1024" height="844" viewBox="-10 -10 512 422" role="img"
     font-family="Helvetica, Arial, sans-serif" font-size="12" text-anchor="middle" dominant-baseline="central">
  <style>
    .must   { fill: #1f6fb2; }
    .should { fill: #7fb3e0; }
    .could  { fill: #e3eef8; stroke: #7fb3e0; }
    .wit    { fill: #fff; }
    .pil text { font-size: 9px; font-weight: bold; text-anchor: middle; }
  </style>

  <defs>
${alleDoelen.map(([code, prio]) => `    <g id="${code}" class="pil">
      <rect class="${prio}" y="-6.5" width="26" height="13" rx="6.5"/>
      <text${prio === 'must' ? ' class="wit"' : ''} x="13">${code}</text>
    </g>`).join('\n')}
  </defs>

  <rect x="-10" y="-10" width="100%" height="100%" fill="#fff"/>

  <g fill="#bbb">
${delen.map((_, d) => {
  const inDeel = lessen.filter(l => l.deel === d);
  return `    <rect x="15" y="${inDeel[0].y}" width="3" height="${inDeel.length * RIJ - 6}"/>`;
}).join('\n')}
  </g>
  <g fill="#888" font-size="9">
${delen.map((_, d) => {
  const inDeel = lessen.filter(l => l.deel === d);
  return `    <text transform="translate(7 ${inDeel[0].y + (inDeel.length * RIJ - 6) / 2}) rotate(-90)">Deel ${d + 1}</text>`;
}).join('\n')}
  </g>

  <g text-anchor="start" font-size="10">
${lessen.map(({ nr, y, vraag, doelen }) => `    <g transform="translate(26 ${y})">
      <text y="7" font-weight="bold">${nr}</text>
      <text x="16" y="7">${vraag}</text>
${doelen.map((code, i) => `      <use href="#${code}" x="${16 + i * PIL}" y="22"/>`).join('\n')}
    </g>`).join('\n')}
  </g>

  <g transform="translate(306 0)" text-anchor="start" font-size="9">
    <text y="7" font-size="11" font-weight="bold">Leerdoelen</text>
    <circle class="must"   cx="5" cy="23" r="5"/><text x="15" y="23">must-have</text>
    <circle class="should" cx="5" cy="36" r="5"/><text x="15" y="36">should-have</text>
    <circle class="could"  cx="5" cy="49" r="5"/><text x="15" y="49">could-have</text>

${legenda}
  </g>
</svg>`;

console.log(svg);
