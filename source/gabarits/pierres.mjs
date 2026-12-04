/* Le moment de l'accueil : positions des pierres (repère du SVG 1200 × 720, sol à y = 620).
   Trois états pour chaque pierre : le château-fort, les ruines, les deux tours. Calcul déterministe :
   les mêmes positions sont écrites dans la page (état de départ, lisible sans JavaScript) et lues par site.js. */
export const PIERRE = { l: 46, h: 22, pas: 50, rang: 26, sol: 620 };

function hasard(graine) {
  let s = graine;
  return () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
}

export function positions() {
  const { pas, rang, sol } = PIERRE;
  const fort = [];
  const poser = (c, r, x0 = 300) => fort.push({ x: x0 + c * pas, y: sol - (r + 1) * rang });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 12; c++) poser(c, r);          /* courtine */
  for (let r = 4; r < 7; r++) for (const c of [0, 1, 10, 11]) poser(c, r);       /* tours d'angle */
  for (let r = 4; r < 10; r++) for (let c = 4; c < 8; c++) poser(c, r);          /* donjon */
  poser(0, 7); poser(11, 7); poser(4, 10); poser(7, 10);                          /* merlons */
  const n = fort.length; /* 88 */

  /* Ruines : un tas au pied, les pierres du haut tombent les premières. */
  const h = hasard(1498);
  const piles = new Map();
  const ruines = fort.map(() => {
    const x = 250 + Math.round(h() * 14) * 50 + (h() - 0.5) * 30;
    const cle = Math.round(x / 50);
    const k = piles.get(cle) || 0; piles.set(cle, k + 1);
    return { x, y: sol - 22 - k * 19 - h() * 4, r: (h() - 0.5) * 70 };
  });

  /* Les deux tours : 4 colonnes × 11 rangs chacune. */
  const tours = [];
  for (let i = 0; i < n; i++) {
    const t = i % 2, j = Math.floor(i / 2);
    const c = j % 4, r = Math.floor(j / 4);
    tours.push({ x: (t ? 674 : 330) + c * pas, y: sol - (r + 1) * rang });
  }
  /* Version étroite (téléphone) : un fort et deux tours plus hauts que larges, pour remplir l'écran en hauteur. */
  const fortE = [];
  const poserE = (c, r) => fortE.push({ x: 450 + c * pas, y: sol - (r + 1) * rang });
  for (let r = 0; r < 7; r++) for (let c = 0; c < 6; c++) poserE(c, r);           /* courtine : 42 */
  for (let r = 7; r < 13; r++) for (const c of [0, 5]) poserE(c, r);             /* tours d'angle : 12 */
  for (let r = 7; r < 18; r++) for (const c of [2, 3]) poserE(c, r);             /* donjon : 22 */
  for (let r = 7; r < 10; r++) for (const c of [1, 4]) poserE(c, r);             /* remplissage : 6 */
  poserE(0, 13); poserE(5, 13); poserE(2, 18); poserE(3, 18);                     /* merlons : 4 */
  while (fortE.length < n) poserE(fortE.length % 2 ? 4 : 1, 10 + Math.floor((fortE.length - 86) / 2));
  fortE.length = n;
  const he = hasard(1325);
  const pilesE = new Map();
  const ruinesE = fortE.map(() => {
    const x = 400 + Math.round(he() * 8) * 50 + (he() - 0.5) * 30;
    const cle = Math.round(x / 50);
    const k = pilesE.get(cle) || 0; pilesE.set(cle, k + 1);
    return { x, y: sol - 22 - k * 19 - he() * 4, r: (he() - 0.5) * 70 };
  });
  const toursE = [];
  for (let i = 0; i < n; i++) {
    const t = i % 2, j = Math.floor(i / 2);
    const c = j % 3, r = Math.floor(j / 3);
    toursE.push({ x: (t ? 640 : 418) + c * pas, y: sol - (r + 1) * rang });
  }
  return { fort, ruines, tours, etroit: { fort: fortE, ruines: ruinesE, tours: toursE } };
}
