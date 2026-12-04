/* Hébergements : ouverture plein cadre (la tour à l'aube) · le triplex des tours · bien-être · matin et soir · les maisons · ce qui est fourni. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'hebergements', fichier: 'hebergements', imagePartage: 'tour-aube-1280.webp' };

const RESA_TOURS = 'https://chambres.chateaudelaforest.com';
const RESA_MAISONS = 'https://appartements.chateaudelaforest.com';
const PLANCHES = 'https://rhone-mb-prestataire.for-system.com/f124895_fr-.aspx';

export default (c) => html`
<section class="heb-ouverture ecran" id="debut">
  ${c.media({ nom: 'tour-aube', alt: c.s('heb.alt'), cadrage: '30% 58%', priorite: true, classe: 'heb-photo', sizes: '100vw', attrs: 'data-iris-centre' })}
  <div class="vapeur" data-effet="vapeur-du-matin" aria-hidden="true"><span></span><span></span><span></span></div>
  <div class="conteneur heb-texte">
    <h1 class="titre-page" data-arrivee-page>${c.t('heb.titre')}</h1>
    <p class="masque-ecran-bas" data-arrivee-page>${c.t('heb.texte')}</p>
    <div class="actions" data-arrivee-page>
      <a class="bouton" href="${RESA_TOURS}" target="_blank" rel="noopener" data-action-principale>${c.t('heb.action')}</a>
      ${c.lien('hebergements', { ancre: 'maisons', classe: 'bouton bouton--clair', texte: c.t('heb.action2') })}
    </div>
    <p class="info-pastille info-pastille--sombre" data-info-cle data-arrivee-page>${c.t('heb.info')}</p>
  </div>
</section>

<section class="triplex" id="tours">
  <div class="conteneur triplex-grille">
    <div class="triplex-texte">
      <h2 data-anime="lignes">${c.t('heb.tours.titre')}</h2>
      <p data-anime>${c.t('heb.tours.texte')}</p>
      <ol class="niveaux">
        ${[4, 3, 2, 1].map((n) => html`<li class="niveau" data-niveau="${n}"><span class="niveau-num" aria-hidden="true">${n}</span><div><h3>${c.t(`heb.tours.n${n}.titre`)}</h3><p>${c.t(`heb.tours.n${n}.texte`)}</p></div></li>`)}
      </ol>
      <p class="prix-ligne"><span data-prix>${c.t('accueil.tours.prix')}</span> <span class="prix-note">${c.t('heb.tours.prixNote')}</span></p>
      <div class="actions"><a class="bouton" href="${RESA_TOURS}" target="_blank" rel="noopener">${c.t('accueil.tours.resa')}</a></div>
    </div>
    <div class="triplex-visuel">
      <svg class="tour-coupe" viewBox="0 0 300 560" aria-hidden="true" focusable="false" data-effet="triplex-qui-s-allume">
        <path class="tc-toit" d="M40 130 L150 20 L260 130 Z"/>
        <rect class="tc-mur" x="50" y="130" width="200" height="400" rx="4"/>
        ${[4, 3, 2, 1].map((n, i) => brut(`<rect class="tc-niveau" data-niv="${n}" x="62" y="${142 + i * 96}" width="176" height="86" rx="3"/><text class="tc-num" x="82" y="${172 + i * 96}">${n}</text>`))}
        <g class="tc-eau"><ellipse cx="160" cy="196" rx="58" ry="15"/>${brut([130, 148, 166, 184, 198].map((x, i) => `<circle class="tc-bulle" cx="${x}" cy="196" r="${3 + (i % 3)}"/>`).join(''))}</g>
        <rect class="tc-sol" x="0" y="530" width="300" height="30"/>
      </svg>
      <div class="triplex-photos">
        ${c.media({ nom: 'tour-chrystal', alt: c.s('accueil.tours.altChrystal'), cadrage: '48% 55%', classe: 'tp-a', sizes: '(max-width: 760px) 45vw, 16vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
        ${c.media({ nom: 'tour-jalisco', alt: c.s('accueil.tours.altJalisco'), cadrage: '55% 52%', classe: 'tp-b', sizes: '(max-width: 760px) 45vw, 16vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
      </div>
    </div>
  </div>
</section>

<section class="bien-etre sombre" id="bien-etre">
  <div class="conteneur be-grille">
    ${c.media({ nom: 'jacuzzi-nuit', alt: c.s('heb.be.altNuit'), cadrage: '48% 53%', classe: 'be-nuit', sizes: '(max-width: 760px) 60vw, 22vw', attrs: 'data-anime="rideau"' })}
    <div class="be-texte">
      <h2 data-anime="lignes">${c.t('heb.be.titre')}</h2>
      <p data-anime>${c.t('heb.be.texte')}</p>
      <ul class="liste-points" data-anime="cascade">${[1, 2, 3, 4].map((n) => html`<li>${c.t(`heb.be.p${n}`)}</li>`)}</ul>
    </div>
    ${c.media({ nom: 'grok/sauna-infrarouge', alt: c.s('heb.be.altSauna'), cadrage: '50% 50%', classe: 'be-sauna', sizes: '(max-width: 760px) 100vw, 30vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
  </div>
</section>

<section class="matin" id="matin">
  <div class="conteneur matin-grille">
    <article class="matin-bloc">
      ${c.media({ nom: 'grok/panier-matin', alt: c.s('heb.matin.alt'), cadrage: '40% 60%', classe: 'matin-photo', sizes: '(max-width: 760px) 100vw, 44vw', attrs: 'data-anime="rideau"' })}
      <h2 data-anime="lignes">${c.t('heb.matin.titre')}</h2>
      <p data-anime>${c.t('heb.matin.texte')}</p>
    </article>
    <article class="matin-bloc matin-bloc--soir">
      ${c.media({ nom: 'grok/verre-beaujolais', alt: c.s('heb.soir.alt'), cadrage: '50% 50%', classe: 'matin-photo', sizes: '(max-width: 760px) 100vw, 44vw', attrs: 'data-anime="rideau"' })}
      <h2 data-anime="lignes">${c.t('heb.soir.titre')}</h2>
      <p data-anime>${c.t('heb.soir.texte')}</p>
      <p data-anime><a class="lien-fleche" href="${PLANCHES}" target="_blank" rel="noopener">${c.t('heb.soir.lien')}</a></p>
    </article>
  </div>
</section>

<section class="maisons-page" id="maisons">
  <div class="conteneur">
    <div class="maisons-tete">
      <h2 data-anime="lignes">${c.t('heb.maisons.titre')}</h2>
      <p data-anime>${c.t('heb.maisons.texte')}</p>
    </div>
    ${c.donnees.maisonsDetail.map((m, i) => html`<article class="maison-detail${i % 2 ? ' maison-detail--inverse' : ''}" id="${m.id}">
      <div class="md-photos">
        ${c.media({ nom: m.image, alt: m.alt, cadrage: m.cadrage, classe: 'md-grande', sizes: '(max-width: 760px) 100vw, 36vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
        ${c.media({ nom: m.image2, alt: m.alt2, cadrage: '50% 50%', classe: 'md-petite', sizes: '(max-width: 760px) 60vw, 18vw' })}
      </div>
      <div class="md-texte">
        <h3 data-anime="lignes">${m.nom}</h3>
        <p class="md-capacite" data-anime>${m.capacite}</p>
        <ul class="liste-points" data-anime="cascade">${m.points.map((p) => html`<li>${p}</li>`)}</ul>
        <p class="md-prix" data-prix>${m.prix}</p>
      </div>
    </article>`)}
    <div class="actions"><a class="bouton" href="${RESA_MAISONS}" target="_blank" rel="noopener">${c.t('accueil.maisons.resa')}</a></div>
  </div>
</section>

<section class="fourni sombre" id="fourni">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('heb.fourni.titre')}</h2>
    <ul class="fourni-grille" data-anime="cascade">${[1, 2, 3, 4, 5, 6].map((n) => html`<li><strong>${c.t(`heb.fourni.f${n}.titre`)}</strong><span>${c.t(`heb.fourni.f${n}.texte`)}</span></li>`)}</ul>
  </div>
</section>

<section class="fin-courte">
  <div class="conteneur fin-courte-grille">
    <p class="fin-courte-titre" data-anime="mots">${c.t('heb.fin.titre')}</p>
    <div class="actions" data-anime>
      ${c.lien('carte-cadeau', { classe: 'bouton', texte: c.t('heb.fin.cadeau') })}
      ${c.lien('contact', { ancre: 'demande', params: 'sujet=sejour', classe: 'lien-fleche', texte: c.t('heb.fin.question') })}
    </div>
  </div>
</section>
`;
