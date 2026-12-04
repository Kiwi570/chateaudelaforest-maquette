/* Accueil du Château de Laforest : direction « Les pierres du fort ».
   Plan : ouverture (drone) · deux portes · LE MOMENT (les pierres du fort) · les tours · recevoir · les maisons · preuves · accès · appel. */
import { html, brut } from '../../outils/gabarit.mjs';
import { positions, PIERRE } from '../gabarits/pierres.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'accueil-drone-1280.webp' };

const RESA_TOURS = 'https://chambres.chateaudelaforest.com';
const RESA_MAISONS = 'https://appartements.chateaudelaforest.com';
const CARTE = 'https://www.google.fr/maps/place/Ch%C3%A2teau+de+Laforest/@46.0442157,4.2828045,15z/data=!4m8!3m7!1s0x47f4734788b97473:0x5bc368c6fe8c3f48!5m2!4m1!1i2!8m2!3d46.0444317!4d4.2911623';

const teintes = ['#cdb894', '#bfa77f', '#d9c8a6', '#b19a73', '#c6ae86'];
const degrades = teintes.map((t, i) => `<linearGradient id="pg${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe4cc"/><stop offset=".18" stop-color="${t}"/><stop offset="1" stop-color="${t}" stop-opacity=".82"/></linearGradient>`).join('');

function dessinPierres() {
  const p = positions();
  const pierres = p.fort.map((f, i) => `<rect class="pierre" width="${PIERRE.l}" height="${PIERRE.h}" rx="4" fill="url(#pg${(i * 7) % teintes.length})" transform="translate(${f.x} ${f.y})"/>`).join('');
  const toit = (x) => `<path d="M${x - 8} 334 L${x + 98} 222 L${x + 204} 334 Z"/>`;
  return brut(`<svg class="pierres-dessin" viewBox="150 170 900 520" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
  <defs>${degrades}<radialGradient id="poussiere"><stop offset="0" stop-color="#E6DAC0" stop-opacity=".85"/><stop offset=".6" stop-color="#D9CCB0" stop-opacity=".35"/><stop offset="1" stop-color="#D9CCB0" stop-opacity="0"/></radialGradient></defs>
  <g class="pierres-ciel"><circle cx="210" cy="200" r="2"/><circle cx="330" cy="250" r="1.6"/><circle cx="460" cy="190" r="2.2"/><circle cx="600" cy="230" r="1.5"/><circle cx="720" cy="180" r="2"/><circle cx="860" cy="240" r="1.8"/><circle cx="980" cy="200" r="2.2"/><circle cx="540" cy="300" r="1.4"/><circle cx="400" cy="320" r="1.2"/><circle cx="800" cy="310" r="1.5"/><circle cx="260" cy="330" r="1.3"/><circle cx="1000" cy="300" r="1.3"/><circle class="pierres-lune" cx="900" cy="250" r="26"/></g>
  <g class="pierres-cedres"><path d="M150 620 L205 380 L260 620 Z M178 480 L205 350 L232 480 Z"/><path d="M950 620 L1005 400 L1060 620 Z M978 505 L1005 372 L1032 505 Z"/></g>
  <path class="pierres-sol" d="M-3000 620 H4200 V2400 H-3000 Z"/>
  <path class="pierres-eau" d="M270 640 C 270 606, 930 606, 930 640 C 930 684, 270 684, 270 640 Z"/><path class="pierres-douve" d="M270 640 C 270 606, 930 606, 930 640 C 930 684, 270 684, 270 640 Z" pathLength="1"/>
  <g class="pierres-drapeau pierres-large"><rect x="498" y="250" width="4" height="70"/><path d="M502 252 L546 262 L502 276 Z"/></g><g class="pierres-drapeau pierres-etroit"><rect x="548" y="80" width="4" height="70"/><path d="M552 82 L596 92 L552 106 Z"/></g>
  <g class="pierres-tas" data-effet="pierres-du-fort" data-positions='${JSON.stringify(p)}'>${pierres}</g>
  <g class="pierres-poussiere"><circle cx="430" cy="600" r="34"/><circle cx="500" cy="590" r="42"/><circle cx="570" cy="604" r="30"/><circle cx="640" cy="592" r="46"/><circle cx="710" cy="600" r="36"/><circle cx="780" cy="594" r="40"/><circle cx="470" cy="560" r="26"/><circle cx="600" cy="556" r="30"/><circle cx="690" cy="562" r="28"/><circle cx="540" cy="578" r="38"/></g>
  <g class="pierres-toits pierres-large">${toit(330)}${toit(674)}</g>
  <g class="pierres-fenetres pierres-large"><rect x="412" y="420" width="18" height="30" rx="9"/><rect x="756" y="420" width="18" height="30" rx="9"/><rect x="408" y="566" width="26" height="54" rx="13"/><rect x="752" y="566" width="26" height="54" rx="13"/></g>
  <g class="pierres-toits pierres-etroit"><path d="M410 230 L493 120 L576 230 Z"/><path d="M632 230 L715 120 L798 230 Z"/></g>
  <g class="pierres-fenetres pierres-etroit"><rect x="484" y="330" width="18" height="30" rx="9"/><rect x="706" y="330" width="18" height="30" rx="9"/><rect x="480" y="566" width="26" height="54" rx="13"/><rect x="702" y="566" width="26" height="54" rx="13"/></g>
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

<section class="portes" id="portes" aria-label="${c.s('accueil.portes.titre')}">
  ${['recevoir', 'dormir'].map((k, i) => html`<article class="porte porte--${k}">
    ${c.media({ nom: k === 'recevoir' ? 'sous-charpente' : 'jacuzzi-terrasse', alt: c.s(`accueil.portes.${k}.alt`), cadrage: k === 'recevoir' ? '45% 48%' : '38% 50%', classe: 'porte-photo', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
    <div class="battants" aria-hidden="true"><span${i === 0 ? brut(' data-effet="portes-qui-s-ouvrent"') : ''}></span><span></span></div>
    <div class="porte-carte">
      <h2>${c.t(`accueil.portes.${k}.titre`)}</h2>
      <ul>${[1, 2, 3].map((n) => html`<li>${c.t(`accueil.portes.${k}.f${n}`)}</li>`)}</ul>
      ${c.lien(k === 'recevoir' ? 'mariages-reception' : 'hebergements', { classe: 'lien-fleche', texte: c.t(`accueil.portes.${k}.lien`) })}
    </div>
  </article>`)}
</section>

<section class="pierres" id="histoire" data-moment data-scene data-entete-cache aria-labelledby="pierres-titre">
  <div class="pierres-cadre" data-collant>
    <div class="pierres-texte">
      <h2 class="pierres-titre" id="pierres-titre">${c.t('accueil.pierres.titre')}</h2>
      <ol class="pierres-etapes">
        ${[0, 1, 2, 3, 4, 5].map((n) => html`<li class="pierres-etape${n === 0 ? ' actif' : ''}" data-etape="${n}"><p class="pierres-date">${c.t(`accueil.pierres.e${n}.date`)}</p><p>${c.t(`accueil.pierres.e${n}.texte`)}</p></li>`)}
      </ol>
      <div class="pierres-rail" aria-hidden="true">${[0, 1, 2, 3, 4, 5].map((n) => html`<span data-rail="${n}"></span>`)}</div>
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
