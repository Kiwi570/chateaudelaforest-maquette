/* Le moment de l'accueil : positions des pierres (repère du SVG, sol à y = 620).
   Trois états pour chaque pierre (le château-fort, les ruines, les deux tours), en appareillage réel :
   pierres de largeurs variées, posées en quinconce, hauteur d'assise 20. Deux géométries : large (ordinateur)
   et étroite (téléphone, plus haute que large). Les largeurs changent d'un état à l'autre (attribut width animé).
   Calcul déterministe : les positions de départ sont écrites dans la page (lisible sans JavaScript) et lues par site.js. */
export const ASSISE = 20, PIERRE_H = 17, JOINT = 3, SOL = 620;

function hasard(graine) {
  let s = graine;
  return () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
}

/* Remplit un rectangle d'assises : [x0, x1] en largeur, assises c0 à c1 (0 = au sol). Trous : [{ x0, x1, c0, c1 }]. */
function mur(h, x0, x1, c0, c1, trous = []) {
  const largeurs = [30, 38, 46, 54];
  const out = [];
  for (let c = c0; c <= c1; c++) {
    const y = SOL - (c + 1) * ASSISE;
    let x = x0;
    let premiere = true;
    while (x < x1 - 1) {
      let w = largeurs[Math.floor(h() * largeurs.length)];
      if (premiere && c % 2) w = Math.round(w / 2) + 6; /* quinconce */
      premiere = false;
      if (x1 - (x + w) < 20) w = x1 - x;
      const trou = trous.find((t) => c >= t.c0 && c <= t.c1 && x < t.x1 && x + w > t.x0);
      if (trou) {
        if (trou.x0 - x >= 18) out.push({ x, y, w: trou.x0 - x });
        x = trou.x1;
        continue;
      }
      out.push({ x, y, w });
      x += w;
    }
  }
  return out;
}
const merlons = (xs, c, w = 24) => xs.map((x) => ({ x, y: SOL - (c + 1) * ASSISE, w }));

function fortLarge(h) {
  return [
    ...mur(h, 300, 380, 0, 10, [{ x0: 334, x1: 344, c0: 5, c1: 7 }]),
    ...mur(h, 820, 900, 0, 10, [{ x0: 856, x1: 866, c0: 5, c1: 7 }]),
    ...mur(h, 380, 820, 0, 5, [{ x0: 574, x1: 626, c0: 0, c1: 3 }]),
    ...mur(h, 540, 660, 6, 13, [{ x0: 594, x1: 606, c0: 9, c1: 11 }]),
    ...merlons([392, 440, 488, 676, 724, 772], 6),
    ...merlons([300, 356, 820, 876], 11),
    ...merlons([540, 588, 636], 14),
  ];
}
function fortEtroit(h) {
  return [
    ...mur(h, 425, 495, 0, 14, [{ x0: 455, x1: 465, c0: 8, c1: 10 }]),
    ...mur(h, 705, 775, 0, 14, [{ x0: 735, x1: 745, c0: 8, c1: 10 }]),
    ...mur(h, 495, 705, 0, 7, [{ x0: 576, x1: 624, c0: 0, c1: 3 }]),
    ...mur(h, 550, 650, 8, 19, [{ x0: 594, x1: 606, c0: 12, c1: 14 }]),
    ...merlons([505, 671], 8),
    ...merlons([425, 471, 705, 751], 15),
    ...merlons([550, 588, 626], 20),
  ];
}

/* Deux tours qui montent assise par assise jusqu'à épuiser les pierres. */
function deuxTours(h, n, [ax0, ax1], [bx0, bx1]) {
  const out = [];
  let c = 0;
  while (out.length < n) {
    for (const [x0, x1] of [[ax0, ax1], [bx0, bx1]]) {
      for (const p of mur(h, x0, x1, c, c)) if (out.length < n) out.push(p);
    }
    c++;
  }
  /* Assises gardées entières : le haut se termine sous le toit. */
  const haut = Math.min(...out.map((p) => p.y));
  return { pierres: out, haut };
}

function ruines(h, fort, x0, x1) {
  const piles = new Map();
  return fort.map(() => {
    const x = x0 + Math.round(h() * ((x1 - x0) / 40)) * 40 + (h() - 0.5) * 26;
    const cle = Math.round(x / 40);
    const k = piles.get(cle) || 0; piles.set(cle, k + 1);
    return { x, y: SOL - 17 - k * 15 - h() * 3, w: 26 + Math.round(h() * 24), r: (h() - 0.5) * 80 };
  });
}

/* Les deux géométries ont le même nombre de pierres : l'étroite est complétée ou réduite par le haut. */
export function positions() {
  const fort = fortLarge(hasard(1498));
  const n = fort.length;
  let fortE = fortEtroit(hasard(1325));
  const he = hasard(1700);
  let c = 21;
  while (fortE.length < n) { fortE = fortE.concat(mur(he, 550, 650, c, c)); c++; }
  fortE = fortE.sort((a, b) => b.y - a.y).slice(0, n);
  const tours = deuxTours(hasard(1750), n, [330, 486], [714, 870]);
  const toursE = deuxTours(hasard(1898), n, [428, 552], [648, 772]);
  return {
    fort, ruines: ruines(hasard(1600), fort, 280, 900), tours: tours.pierres, haut: tours.haut,
    etroit: { fort: fortE, ruines: ruines(hasard(1601), fortE, 420, 760), tours: toursE.pierres, haut: toursE.haut },
  };
}
