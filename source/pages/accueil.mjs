/* Accueil du Château de Laforest : direction « Les pierres du fort ».
   Plan : ouverture (drone) · deux portes · LE MOMENT (les pierres du fort) · les tours · recevoir · les maisons · preuves · accès · appel. */
import { html, brut } from '../../outils/gabarit.mjs';
import { positions, PIERRE_H, JOINT } from '../gabarits/pierres.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'accueil-drone-1280.webp' };

const RESA_TOURS = 'https://chambres.chateaudelaforest.com';
const RESA_MAISONS = 'https://appartements.chateaudelaforest.com';
const CARTE = 'https://www.google.fr/maps/place/Ch%C3%A2teau+de+Laforest/@46.0442157,4.2828045,15z/data=!4m8!3m7!1s0x47f4734788b97473:0x5bc368c6fe8c3f48!5m2!4m1!1i2!8m2!3d46.0444317!4d4.2911623';

const teintes = ['#cdb894', '#bfa77f', '#d9c8a6', '#b19a73', '#c6ae86', '#d3bf98'];
const degrades = teintes.map((t, i) => `<linearGradient id="pg${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1e6cd"/><stop offset=".16" stop-color="${t}"/><stop offset=".85" stop-color="${t}"/><stop offset="1" stop-color="#8e7a58"/></linearGradient>`).join('');

/* Cèdre du Liban : un tronc et quatre étages plats. */
function cedre(x, base, s, classe = '') {
  let d = `M${x - 4 * s} ${base} h${8 * s} v${-40 * s} h${-8 * s} Z `;
  for (let i = 0; i < 4; i++) {
    const y = base - (42 + i * 34) * s, w = (96 - i * 20) * s;
    d += `M${x - w} ${y} Q${x - w * 0.3} ${y - 26 * s} ${x} ${y - 20 * s} Q${x + w * 0.3} ${y - 26 * s} ${x + w} ${y} Q${x} ${y + 10 * s} ${x - w} ${y} Z `;
  }
  d += `M${x - 10 * s} ${base - 150 * s} L${x} ${base - 176 * s} L${x + 10 * s} ${base - 150 * s} Z`;
  return `<path class="pierres-cedre ${classe}" d="${d}"/>`;
}
/* Toit de tuiles d'une tour : triangle, rangs de tuiles, épi de faîtage. */
function toit(x0, x1, haut, h) {
  const cx = (x0 + x1) / 2, g = x0 - 12, d = x1 + 12, base = haut + 6, sommet = base - h;
  const rangs = [0.25, 0.5, 0.75].map((k) => { const y = base - h * k, demi = ((d - g) / 2) * (1 - k); return `<line x1="${cx - demi}" y1="${y}" x2="${cx + demi}" y2="${y}"/>`; }).join('');
  return `<g class="pierres-toit"><path d="M${g} ${base} L${cx} ${sommet} L${d} ${base} Z"/>${rangs}<line class="pierres-epi" x1="${cx}" y1="${sommet}" x2="${cx}" y2="${sommet - 22}"/><circle class="pierres-epi-boule" cx="${cx}" cy="${sommet - 24}" r="4"/></g>`;
}
/* Fenêtres allumées (halo) et porte en arche d'une tour. */
function ouvertures(cx, haut) {
  const mi = (haut + 600) / 2;
  const f = (y) => `<circle class="pierres-halo" cx="${cx}" cy="${y + 14}" r="34"/><rect class="pierres-fenetre" x="${cx - 9}" y="${y}" width="18" height="28" rx="9"/>`;
  return f(haut + 40) + f(mi) + `<path class="pierres-porte-tour" d="M${cx - 15} 620 V588 a15 15 0 0 1 30 0 V620 Z"/>`;
}

function dessinPierres() {
  const p = positions();
  const pierres = p.fort.map((f, i) => `<rect class="pierre" x="0" y="0" width="${f.w - JOINT}" height="${PIERRE_H}" rx="3.5" fill="url(#pg${(i * 7) % teintes.length})" transform="translate(${f.x} ${f.y})"/>`).join('');
  const etoiles = [[210, 200, 2], [330, 250, 1.6], [460, 160, 2.2], [600, 210, 1.5], [720, 150, 2], [860, 230, 1.8], [980, 180, 2.2], [540, 290, 1.4], [400, 300, 1.2], [800, 290, 1.5], [260, 330, 1.3], [1000, 300, 1.3], [680, 120, 1.6], [520, 110, 1.2], [440, 60, 1.5], [760, 70, 1.3], [620, 40, 1.8]];
  const puffs = [[430, 600, 34], [500, 590, 42], [570, 604, 30], [640, 592, 46], [710, 600, 36], [780, 594, 40], [470, 560, 26], [600, 556, 30], [690, 562, 28], [540, 578, 38]];
  return brut(`<svg class="pierres-dessin" viewBox="240 120 760 580" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
  <defs>${degrades}
    <radialGradient id="poussiere"><stop offset="0" stop-color="#E6DAC0" stop-opacity=".85"/><stop offset=".6" stop-color="#D9CCB0" stop-opacity=".35"/><stop offset="1" stop-color="#D9CCB0" stop-opacity="0"/></radialGradient>
    <linearGradient id="ciel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141D18"/><stop offset=".7" stop-color="#1E2B24"/><stop offset="1" stop-color="#2A3A30"/></linearGradient>
    <radialGradient id="halo-lune"><stop offset="0" stop-color="#F1E8CF" stop-opacity=".5"/><stop offset=".4" stop-color="#F1E8CF" stop-opacity=".12"/><stop offset="1" stop-color="#F1E8CF" stop-opacity="0"/></radialGradient>
    <radialGradient id="halo-fenetre"><stop offset="0" stop-color="#FFD58A" stop-opacity=".75"/><stop offset="1" stop-color="#FFD58A" stop-opacity="0"/></radialGradient>
    <radialGradient id="brume-sol"><stop offset="0" stop-color="#C9D2C6" stop-opacity=".22"/><stop offset="1" stop-color="#C9D2C6" stop-opacity="0"/></radialGradient>
    <linearGradient id="eau" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E6B64"/><stop offset="1" stop-color="#1D3631"/></linearGradient>
  </defs>
  <rect class="pierres-fond" x="-3000" y="-600" width="7200" height="1240" fill="url(#ciel)"/>
  <g class="pierres-ciel">${etoiles.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
  <g class="pierres-lune-g"><circle r="90" fill="url(#halo-lune)"/><circle class="pierres-lune" r="24"/><circle class="pierres-lune-ombre" cx="7" cy="-5" r="5"/></g>
  <path class="pierres-colline pierres-colline--loin" d="M-600 560 C -300 480, -60 470, 180 505 S 560 430, 820 478 S 1240 420, 1800 500 V640 H-600 Z"/>
  <path class="pierres-colline pierres-colline--pres" d="M-600 600 C -240 556, 160 592, 430 566 S 900 540, 1120 574 S 1500 556, 1800 590 V640 H-600 Z"/>
  <g class="pierres-cedres pierres-large">${cedre(205, 620, 1.05)}${cedre(1000, 620, 1.15)}${cedre(1085, 622, 0.75)}</g>
  <g class="pierres-cedres pierres-etroit">${cedre(392, 622, 0.8)}${cedre(812, 622, 0.9)}</g>
  <path class="pierres-sol" d="M-3000 620 C -1000 616, 300 624, 600 619 S 2000 624, 4200 620 V2400 H-3000 Z"/>
  <path class="pierres-herbe" d="M-3000 620 C -1000 616, 300 624, 600 619 S 2000 624, 4200 620"/>
  <g class="pierres-deco-fort pierres-large"><path d="M574 620 V566 a26 26 0 0 1 52 0 V620 Z"/><rect x="334" y="460" width="10" height="60" rx="3"/><rect x="856" y="460" width="10" height="60" rx="3"/><rect x="594" y="380" width="12" height="60" rx="3"/></g>
  <g class="pierres-deco-fort pierres-etroit"><path d="M576 620 V568 a24 24 0 0 1 48 0 V620 Z"/><rect x="455" y="400" width="10" height="60" rx="3"/><rect x="735" y="400" width="10" height="60" rx="3"/><rect x="594" y="320" width="12" height="60" rx="3"/></g>
  <g class="pierres-drapeau pierres-large"><rect x="598" y="236" width="4" height="84"/><path d="M602 238 L652 250 L602 266 Z"/></g>
  <g class="pierres-drapeau pierres-etroit"><rect x="598" y="116" width="4" height="84"/><path d="M602 118 L648 130 L602 146 Z"/></g>
  <g class="pierres-douve-g pierres-large"><ellipse class="pierres-eau" cx="600" cy="646" rx="330" ry="24"/><path class="pierres-douve" d="M270 646 C 270 616, 930 616, 930 646 C 930 676, 270 676, 270 646 Z" pathLength="1"/><line class="pierres-reflet" x1="420" y1="648" x2="520" y2="648"/></g>
  <g class="pierres-douve-g pierres-etroit"><ellipse class="pierres-eau" cx="600" cy="646" rx="200" ry="22"/><path class="pierres-douve" d="M400 646 C 400 618, 800 618, 800 646 C 800 674, 400 674, 400 646 Z" pathLength="1"/><line class="pierres-reflet" x1="480" y1="648" x2="550" y2="648"/></g>
  <g class="pierres-tas" data-effet="pierres-du-fort" data-positions='${JSON.stringify(p)}'>${pierres}</g>
  <g class="pierres-poussiere">${puffs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
  <g class="pierres-deco-tours pierres-large">${toit(330, 486, p.haut, 112)}${toit(714, 870, p.haut, 112)}${ouvertures(408, p.haut)}${ouvertures(792, p.haut)}</g>
  <g class="pierres-deco-tours pierres-etroit">${toit(428, 552, p.etroit.haut, 96)}${toit(648, 772, p.etroit.haut, 96)}${ouvertures(490, p.etroit.haut)}${ouvertures(710, p.etroit.haut)}</g>
  <ellipse class="pierres-brume" cx="600" cy="614" rx="760" ry="46" fill="url(#brume-sol)"/>
</svg>`);
}

export default (c) => html`
<section class="ouverture-accueil ecran" id="debut">
  ${c.media({ nom: 'accueil-drone', alt: c.s('accueil.hero.alt'), cadrage: '40% 32%', priorite: true, classe: 'ouverture-photo', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="10"' })}
  <div class="brume" data-effet="brume-du-matin" aria-hidden="true"><span></span><span></span></div>
  <div class="ouverture-texte conteneur">
    <img class="ouverture-blason" src="/assets/images/blason.png" alt="" width="223" height="256" data-iris-centre>
    <h1 class="ouverture-titre"><span class="ot-ligne">${c.t('accueil.hero.titre1')}</span> <span class="ot-ligne">${c.t('accueil.hero.titre2')}</span></h1>
    <p class="ouverture-intro masque-ecran-bas" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <div class="ouverture-actions" data-anime="gsap">
      ${c.lien('contact', { ancre: 'demande', params: 'sujet=mariage', classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('hebergements', { classe: 'bouton bouton--clair', texte: c.t('accueil.hero.action2') })}
    </div>
    <p class="ouverture-info" data-info-cle data-anime="gsap">${c.t('accueil.hero.info')}</p>
  </div>
</section>

<section class="portes" id="portes" aria-labelledby="portes-titre">
  <div class="conteneur portes-grille">
    <header class="portes-tete" data-anime>
      <p class="portes-sur">${c.t('accueil.portes.sur')}</p>
      <h2 id="portes-titre">${c.t('accueil.portes.tete')}</h2>
    </header>
    ${['recevoir', 'dormir'].map((k, i) => html`<article class="porte porte--${k}">
      <div class="porte-cadre">
        ${c.media({ nom: k === 'recevoir' ? 'sous-charpente' : 'jacuzzi-terrasse', alt: c.s(`accueil.portes.${k}.alt`), cadrage: k === 'recevoir' ? '45% 48%' : '38% 56%', classe: 'porte-photo', sizes: '(max-width: 760px) 92vw, 34vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
        <div class="battants" aria-hidden="true"><span${i === 0 ? brut(' data-effet="portes-qui-s-ouvrent"') : ''}></span><span></span></div>
      </div>
      <div class="porte-texte" data-anime>
        <h3>${c.t(`accueil.portes.${k}.titre`)}</h3>
        <ul>${[1, 2, 3].map((n) => html`<li>${c.t(`accueil.portes.${k}.f${n}`)}</li>`)}</ul>
        ${c.lien(k === 'recevoir' ? 'mariages-reception' : 'hebergements', { classe: 'lien-fleche', texte: c.t(`accueil.portes.${k}.lien`) })}
      </div>
    </article>`)}
  </div>
</section>

<section class="pierres" id="histoire" data-moment data-scene data-entete-cache aria-labelledby="pierres-titre">
  <div class="pierres-cadre" data-collant>
    <div class="pierres-texte">
      <h2 class="pierres-titre" id="pierres-titre">${c.t('accueil.pierres.titre')}</h2>
      <ol class="pierres-etapes">
        ${[0, 1, 2, 3, 4, 5].map((n) => html`<li class="pierres-etape${n === 0 ? ' actif' : ''}" data-etape="${n}"><p class="pierres-date">${c.t(`accueil.pierres.e${n}.date`)}</p><p>${c.t(`accueil.pierres.e${n}.texte`)}</p></li>`)}
      </ol>
      <div class="pierres-rail" aria-hidden="true">${[0, 1, 2, 3, 4, 5].map((n) => html`<span data-rail="${n}"><i></i></span>`)}</div>
      <p class="pierres-suite">${c.lien('le-chateau', { ancre: 'histoire', classe: 'lien-fleche', texte: c.t('accueil.pierres.lien') })}</p>
    </div>
    <div class="pierres-scene">${dessinPierres()}</div>
  </div>
</section>

<section class="tours" id="tours">
  <div class="conteneur tours-grille">
    <div class="tours-texte">
      <h2 data-anime="lignes">${c.t('accueil.tours.titre')}</h2>
      <p data-anime>${c.t('accueil.tours.texte')}</p>
      <ul class="liste-points" data-anime="cascade">${[1, 2, 3, 4].map((n) => html`<li>${c.t(`accueil.tours.p${n}`)}</li>`)}</ul>
      <p class="prix-ligne" data-anime><span data-prix>${c.t('accueil.tours.prix')}</span> <span class="prix-note">${c.t('accueil.tours.prixNote')}</span></p>
      <div class="actions" data-anime>
        <a class="bouton" href="${RESA_TOURS}" target="_blank" rel="noopener">${c.t('accueil.tours.resa')}</a>
        ${c.lien('hebergements', { ancre: 'tours', classe: 'lien-fleche', texte: c.t('accueil.tours.lien') })}
      </div>
    </div>
    <div class="tours-photos">
      <figure class="tour-fig tour-fig--a">${c.media({ nom: 'tour-chrystal', alt: c.s('accueil.tours.altChrystal'), cadrage: '48% 55%', classe: 'tour-photo', sizes: '(max-width: 760px) 50vw, 24vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}<figcaption>Tour Chrystal</figcaption></figure>
      <figure class="tour-fig tour-fig--b">${c.media({ nom: 'tour-jalisco', alt: c.s('accueil.tours.altJalisco'), cadrage: '55% 52%', classe: 'tour-photo', sizes: '(max-width: 760px) 50vw, 24vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}<figcaption>Tour Jalisco</figcaption></figure>
      <div class="panier" data-effet="panier-qui-descend" aria-hidden="true">
        <span class="panier-corde"></span>
        <svg viewBox="0 0 120 110" width="86" height="79"><path d="M22 42 Q60 -8 98 42" fill="none" stroke="#6b4f2e" stroke-width="7" stroke-linecap="round"/><path d="M12 42 H108 L96 100 H24 Z" fill="#a57a45"/><path d="M18 60 H102 M22 78 H98 M40 44 L44 98 M60 44 V100 M80 44 L76 98" stroke="#7d5a30" stroke-width="4" fill="none"/><ellipse cx="46" cy="40" rx="16" ry="8" fill="#e0ad62"/><ellipse cx="74" cy="38" rx="14" ry="7" fill="#d79c4e"/></svg>
      </div>
      <p class="panier-legende">${c.t('accueil.tours.panier')}</p>
    </div>
  </div>
</section>

<section class="recevoir sombre" id="recevoir">
  <div class="conteneur">
    <div class="recevoir-tete">
      <h2 data-anime="lignes">${c.t('accueil.recevoir.titre')}</h2>
      <p data-anime>${c.t('accueil.recevoir.texte')}</p>
    </div>
    <div class="saisons" data-saisons>
      <div class="saisons-choix" role="group" aria-label="${c.s('accueil.recevoir.choix')}">
        <button type="button" aria-pressed="true" data-saison="haute">${c.t('accueil.recevoir.haute')}</button>
        <button type="button" aria-pressed="false" data-saison="basse">${c.t('accueil.recevoir.basse')}</button>
      </div>
      <p class="saisons-chiffre" aria-live="polite"><span class="saisons-nombre" data-nombre>150</span> <span>${c.t('accueil.recevoir.invites')}</span></p>
      <p class="saisons-detail" data-detail-haute>${c.t('accueil.recevoir.detailHaute')}</p>
      <p class="saisons-detail" data-detail-basse hidden>${c.t('accueil.recevoir.detailBasse')}</p>
    </div>
    <div class="espaces">
      <figure class="espace espace--cuvage">${c.media({ nom: 'cuvage', alt: c.s('accueil.recevoir.altCuvage'), cadrage: '51% 40%', sizes: '(max-width: 760px) 100vw, 34vw', attrs: 'data-anime="rideau"' })}<figcaption><strong>${c.t('accueil.recevoir.cuvage')}</strong> ${c.t('accueil.recevoir.cuvageTexte')}</figcaption></figure>
      <figure class="espace espace--entree">
        <div class="espace-cadre">${c.media({ nom: 'grande-entree', alt: c.s('accueil.recevoir.altEntree'), cadrage: '41% 50%', sizes: '(max-width: 760px) 100vw, 30vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
          <div class="cote" aria-hidden="true"><span class="cote-trait" data-effet="cote-douze-metres"></span><span class="cote-valeur">12 m</span></div></div>
        <figcaption><strong>${c.t('accueil.recevoir.entree')}</strong> ${c.t('accueil.recevoir.entreeTexte')}</figcaption></figure>
      <figure class="espace espace--charpente">${c.media({ nom: 'centre-de-table', alt: c.s('accueil.recevoir.altCharpente'), cadrage: '50% 48%', sizes: '(max-width: 760px) 100vw, 30vw', attrs: 'data-anime="rideau"' })}<figcaption><strong>${c.t('accueil.recevoir.pressoir')}</strong> ${c.t('accueil.recevoir.pressoirTexte')}</figcaption></figure>
    </div>
    <p class="recevoir-plus" data-anime>${c.t('accueil.recevoir.plus')}</p>
    <p data-anime>${c.lien('mariages-reception', { classe: 'bouton bouton--clair', texte: c.t('accueil.recevoir.lien') })}</p>
  </div>
</section>

<section class="maisons" id="maisons">
  <div class="conteneur">
    <div class="maisons-tete">
      <h2 data-anime="lignes">${c.t('accueil.maisons.titre')}</h2>
      <p data-anime>${c.t('accueil.maisons.texte')}</p>
    </div>
    <div class="maisons-grille" data-effet="lits-qui-se-remplissent">
      ${c.donnees.maisons.map((m) => html`<article class="maison">
        ${c.media({ nom: m.image, alt: m.alt, cadrage: m.cadrage, classe: 'maison-photo', sizes: '(max-width: 760px) 100vw, 32vw', attrs: 'data-survol="incline" data-survol-force="4"' })}
        <h3>${m.nom}</h3>
        <p class="maison-capacite">${m.capacite}</p>
        <p class="lits"><span class="lits-points" aria-hidden="true">${Array.from({ length: m.couchages }, (_, i) => brut(`<span style="--i:${i}"></span>`))}</span><span class="lits-legende">${c.t('accueil.maisons.couchages', { n: m.couchages })}</span></p>
        <p class="maison-prix" data-prix>${m.prix}</p>
      </article>`)}
    </div>
    <div class="actions" data-anime>
      <a class="bouton" href="${RESA_MAISONS}" target="_blank" rel="noopener">${c.t('accueil.maisons.resa')}</a>
      ${c.lien('hebergements', { ancre: 'maisons', classe: 'lien-fleche', texte: c.t('accueil.maisons.lien') })}
    </div>
  </div>
</section>

<section class="preuves sombre" id="preuves">
  <div class="conteneur preuves-grille">
    <h2 class="preuves-titre" data-anime="mots">${c.t('accueil.preuves.titre')}</h2>
    <ul class="sceaux" data-effet="sceaux-qui-tombent">
      ${c.donnees.preuves.map((p, i) => html`<li style="--i:${i}"><span class="sceau"><img src="/assets/images/${p.image}-240.webp" alt="" width="120" height="120" loading="lazy"></span><span class="sceau-texte">${p.texte}</span></li>`)}
    </ul>
  </div>
</section>

<section class="acces" id="acces">
  <div class="conteneur acces-grille">
    <div class="acces-texte">
      <h2 data-anime="lignes">${c.t('accueil.acces.titre')}</h2>
      <p data-anime>${c.t('accueil.acces.texte')}</p>
      <ul class="liste-points" data-anime="cascade">${c.donnees.acces.map((a) => html`<li><strong>${a.duree}</strong> ${a.depuis}</li>`)}</ul>
      <p data-anime><a class="lien-fleche" href="${CARTE}" target="_blank" rel="noopener">${c.t('accueil.acces.itineraire')}</a></p>
    </div>
    <div class="carte-acces" data-visuel>
      <svg viewBox="0 0 900 680" aria-hidden="true" focusable="false">
        <path class="carte-colline" d="M0 330 C 120 250, 260 300, 360 220 S 560 140, 700 190 S 860 160, 900 200 V 680 H 0 Z"/>
        <path class="carte-colline carte-colline--2" d="M0 470 C 160 400, 300 450, 460 380 S 700 330, 900 380 V 680 H 0 Z"/>
        <g class="carte-cedres">${brut([[90, 330], [118, 318], [250, 300], [600, 420], [628, 432], [760, 300], [330, 520], [180, 560]].map(([x, y]) => `<path d="M${x} ${y} l14 -40 l14 40 Z"/>`).join(''))}</g>
        <text class="carte-region" x="150" y="650" text-anchor="middle">Beaujolais Vert</text>
        <path class="carte-riviere" d="M300 120 C 360 200, 380 230, 430 262 S 520 330, 560 420" pathLength="1"/>
        ${c.donnees.acces.map((a) => brut(`<path class="carte-route" d="${a.trace}" pathLength="1" data-effet="routes-depuis-lyon"/>`))}
        ${c.donnees.acces.map((a) => brut(`<g class="carte-ville" transform="translate(${a.x} ${a.y})"><circle r="7"/><text x="${a.tx}" y="${a.ty}" text-anchor="${a.ancre}">${a.ville}</text><text class="carte-duree" x="${a.tx}" y="${a.ty + 32}" text-anchor="${a.ancre}">${a.duree}</text></g>`))}
        <g class="carte-chateau" transform="translate(430 262)"><circle class="carte-onde" r="16"/><circle r="9"/><image class="carte-blason" href="/assets/images/blason.png" x="-20" y="-62" width="40" height="46" data-effet="blason-qui-se-pose"/><text x="28" y="-62">Laforest</text></g>
      </svg>
    </div>
  </div>
</section>

<section class="appel" id="appel">
  ${c.media({ nom: 'feu-artifice', alt: c.s('accueil.appel.alt'), cadrage: '46% 52%', classe: 'appel-photo', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="12"' })}
  <div class="etincelles" data-effet="etincelles" aria-hidden="true">${Array.from({ length: 16 }, (_, i) => brut(`<span style="--a:${i * 22.5}deg;--d:${60 + (i % 4) * 22}px"></span>`))}</div>
  <div class="appel-texte conteneur">
    <h2 data-anime="lignes">${c.t('accueil.appel.titre')}</h2>
    <p data-anime>${c.t('accueil.appel.texte')}</p>
    <div class="actions" data-anime>
      ${c.lien('contact', { ancre: 'demande', params: 'sujet=mariage', classe: 'bouton', texte: c.t('accueil.appel.action') })}
      ${c.lien('carte-cadeau', { classe: 'bouton bouton--clair', texte: c.t('accueil.appel.cadeau') })}
    </div>
    <p class="appel-tel" data-anime>${c.t('accueil.appel.tel')} <a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
  </div>
</section>
`;
