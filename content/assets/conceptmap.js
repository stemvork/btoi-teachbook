// Concept map bouwen: node conceptmap.js > conceptmap.svg

const SOORT = {
  bron:      ['ellipse', '#fff2cc', '#d6b656'],
  systeem:   ['box',     '#f8cecc', '#b85450'],
  strategie: ['hexagon', '#d5e8d4', '#82b366'],
  gevolg:    ['rounded', '#dae8fc', '#6c8ebf'],
};

const begrippen = {
  honingbij:  ['Honingbij',        'bron',      332, 20],
  beenav:     ['BeeNav',           'systeem',   146, 20],
  pad:        ['Padintegratie',    'strategie',  60, 140],
  visueel:    ['Visueel geheugen', 'strategie', 232, 140],
  drift:      ['Afwijking/drift',  'gevolg',     60, 220],
  netwerk:    ['Neuraal netwerk',  'gevolg',    232, 220],
  vector:     ['Thuisvector',      'gevolg',     60, 300],
  leervlucht: ['Leervlucht',       'gevolg',    232, 300],
  thuis:      ['Thuisgebied',      'strategie', 146, 380],
};

const pijlen = [
  ['honingbij',  'beenav',     'inspireert'],
  ['beenav',     'pad'],
  ['beenav',     'visueel'],
  ['pad',        'drift',      'zorgt voor toenemende'],
  ['visueel',    'netwerk',    'gemodelleerd door'],
  ['drift',      'vector',     'veroorzaakt fout in'],
  ['netwerk',    'leervlucht', 'getraind tijdens'],
  ['vector',     'thuis',      'naar'],
  ['leervlucht', 'thuis',      'herkennen van'],
];

const teksten = [
  [146, 56, 'Geoptimaliseerde'],
  [146, 68, 'robotnavigatiestrategie'],
  [146, 110, 'combineert'],
];

function pijl(van, naar) {
  const [,, x1, y1] = begrippen[van], [,, x2, y2] = begrippen[naar];
  if (y1 === y2) return [`M${x1 - 40} ${y1} H${x2 + 60}`, (x1 - 40 + x2 + 60) / 2, y1];
  const midden = (y1 + y2) / 2;
  return [`M${x1} ${y1 + 20} V${midden} H${x2} V${y2 - 20}`, (x1 + x2) / 2, midden];
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg"
     width="calc(394*1.25)" height="calc(422*1.25)" viewBox="-10 -10 394 422" role="img"
     font-family="Helvetica, Arial, sans-serif" font-size="12"
     text-anchor="middle" dominant-baseline="central">
  <defs>
    <marker id="arrow" viewBox="0 0 1 1"
            markerWidth="7" markerHeight="7" refX="1" refY=".5" orient="auto">
      <path d="M0 0L1 .5L0 1Z" fill="#222"/>
    </marker>
    <ellipse id="ellipse" rx="40" ry="20"/>
    <g id="box"><rect x="-60" y="-20" width="120" height="40"/><path d="M-48 -20 v40 M48 -20 v40"/></g>
    <rect id="rounded" x="-60" y="-20" width="120" height="40" rx="6"/>
    <polygon id="hexagon" points="-40,-20 40,-20 60,0 40,20 -40,20 -60,0"/>
  </defs>

  <rect x="-10" y="-10" width="394" height="422" fill="white"/>

  <g fill="none" stroke="#222" marker-end="url(#arrow)" shape-rendering="crispEdges">
${pijlen.map(([van, naar]) => `    <path d="${pijl(van, naar)[0]}"/>`).join('\n')}
  </g>

${Object.values(begrippen).map(([tekst, soort, x, y]) => {
  const [vorm, vul, rand] = SOORT[soort];
  return `  <g transform="translate(${x}, ${y})" fill="${vul}" stroke="${rand}">
    <use href="#${vorm}"/>
    <text fill="#222" stroke="none">${tekst}</text>
  </g>`;
}).join('\n')}

  <circle cx="146" cy="140" r="15" fill="white" stroke="#222"/>
  <text x="146" y="140" font-size="20">+</text>

  <g fill="#222" font-size="11" stroke="white" stroke-width="8" stroke-linejoin="round" paint-order="stroke">
${pijlen.filter(p => p[2]).map(([van, naar, tekst]) => {
  const [, x, y] = pijl(van, naar);
  return `    <text x="${x}" y="${y}">${tekst}</text>`;
}).join('\n')}
${teksten.map(([x, y, tekst]) => `    <text x="${x}" y="${y}" font-size="12">${tekst}</text>`).join('\n')}
  </g>
</svg>`;

console.log(svg);
