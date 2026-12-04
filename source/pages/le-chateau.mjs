/* Le Château : ouverture « grand titre puis bandeau » · frise des siècles et documents anciens · tours et douve · l'emplacement. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'le-chateau', fichier: 'le-chateau', imagePartage: 'chateau-pres-1280.webp' };

export default (c) => html`
<section class="chateau-ouverture" id="debut">
  <div class="conteneur chateau-tete">
    <h1 class="titre-geant" data-arrivee-page>${c.t('chateau.titre')}</h1>
    <div class="chateau-tete-cote">
      <p class="chateau-tete-texte" data-arrivee-page>${c.t('chateau.texte')}</p>
      <div class="actions" data-arrivee-page>
        ${c.lien('contact', { ancre: 'demande', params: 'sujet=mariage', classe: 'bouton', texte: c.t('chateau.action'), attrs: 'data-action-principale' })}
        ${c.lien('le-chateau', { ancre: 'histoire', classe: 'lien-fleche', texte: c.t('chateau.action2') })}
      </div>
      <p class="info-pastille" data-info-cle data-arrivee-page>${c.t('chateau.info')}</p>
    </div>
  </div>
  <div class="bandeau" data-effet="bandeau-qui-s-ouvre">
    ${c.media({ nom: 'chateau-pres', alt: c.s('chateau.alt'), cadrage: '52% 88%', priorite: true, classe: 'bandeau-photo', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="8" data-iris-centre' })}
  </div>
</section>

<section class="frise-section" id="histoire">
  <div class="conteneur frise-tete">
    <h2 data-anime="lignes">${c.t('chateau.histoire.titre')}</h2>
    <p data-anime>${c.t('chateau.histoire.texte')}</p>
  </div>
  <div class="conteneur frise">
    <span class="frise-fil" data-effet="frise-des-siecles" aria-hidden="true"></span>
    <ol class="frise-liste">
      ${c.donnees.histoire.map((e, i) => html`<li class="frise-date${e.doc ? ' frise-date--doc' : ''}" style="--i:${i}">
        <p class="frise-annee">${e.date}</p>
        <p>${e.texte}</p>
        ${e.doc ? html`<button type="button" class="frise-doc" data-visionneuse="${e.doc}" data-grande="${c.grande(e.doc)}" data-legende="${e.legende}" aria-label="${c.s('chateau.histoire.agrandir')} : ${e.legende}">
          ${c.media({ nom: e.doc, alt: e.legende, cadrage: '50% 50%', classe: 'frise-vignette', sizes: '(max-width: 760px) 70vw, 280px' })}
          <span class="frise-doc-legende">${e.legende}</span></button>` : ''}
      </li>`)}
    </ol>
  </div>
  <figure class="citation conteneur" data-anime>
    <blockquote><p>${c.t('chateau.citation.texte')}</p></blockquote>
    <figcaption>${c.t('chateau.citation.source')}</figcaption>
  </figure>
</section>

<section class="tours-douve sombre" id="tours">
  <div class="conteneur tours-douve-grille">
    <div>
      <h2 data-anime="lignes">${c.t('chateau.tours.titre')}</h2>
      <p data-anime>${c.t('chateau.tours.texte1')}</p>
      <p data-anime>${c.t('chateau.tours.texte2')}</p>
      <p data-anime>${c.lien('hebergements', { ancre: 'tours', classe: 'lien-fleche', texte: c.t('chateau.tours.lien') })}</p>
    </div>
    ${c.media({ nom: 'fontaine-tour', alt: c.s('chateau.tours.altFontaine'), cadrage: '60% 50%', classe: 'td-grande', sizes: '(max-width: 760px) 100vw, 34vw', attrs: 'data-anime="rideau"' })}
    <figure class="td-bouche">
      ${c.media({ nom: 'bouche-a-feu', alt: c.s('chateau.tours.altBouche'), cadrage: '49% 53%', sizes: '(max-width: 760px) 100vw, 26vw', attrs: 'data-fx="zoom" data-fx-force="20"' })}
      <figcaption>${c.t('chateau.tours.bouche')}</figcaption>
    </figure>
  </div>
</section>

<section class="emplacement" id="emplacement">
  <div class="conteneur emplacement-grille">
    <div>
      <h2 data-anime="lignes">${c.t('chateau.emplacement.titre')}</h2>
      <p data-anime>${c.t('chateau.emplacement.texte')}</p>
      <ul class="liste-points" data-anime="cascade">${[1, 2, 3, 4].map((n) => html`<li>${c.t(`chateau.emplacement.p${n}`)}</li>`)}</ul>
    </div>
    <div class="trambouze" data-visuel>
      <svg viewBox="0 0 640 520" aria-hidden="true" focusable="false">
        <path class="tr-domaine" d="M150 120 C 260 80, 420 90, 500 150 C 560 200, 560 330, 490 390 C 410 450, 250 450, 170 390 C 100 330, 90 170, 150 120 Z" pathLength="1"/>
        <path class="tr-riviere" data-effet="trambouze" d="M40 470 C 140 420, 200 380, 250 330 S 330 230, 380 200 S 520 120, 610 60" pathLength="1"/>
        <path class="tr-parc" d="M300 230 h90 v80 h-90 Z" pathLength="1"/>
        <g class="tr-arbres">${brut([[190, 170], [220, 150], [460, 190], [480, 300], [200, 360], [430, 380], [250, 410], [160, 260], [240, 200], [455, 330]].map(([x, y]) => `<path d="M${x - 13} ${y + 18} L${x} ${y - 22} L${x + 13} ${y + 18} Z"/>`).join(''))}</g>
        <g class="tr-chateau" transform="translate(345 270)"><path d="M-26 14 V-6 L-14 -18 L-2 -6 V14 Z M2 14 V-4 H26 V14 Z M0 -4 L14 -16 L28 -4"/><text x="54" y="6">Le château</text></g>
        <text class="tr-legende tr-legende--parc" x="300" y="336">Parc clos</text>
        <text class="tr-legende" x="430" y="120">${c.s('chateau.emplacement.legendeDomaine')}</text>
        <text class="tr-legende tr-legende--eau" x="110" y="500">La Trambouze</text>
      </svg>
    </div>
  </div>
</section>

<section class="fin-courte">
  <div class="conteneur fin-courte-grille">
    <p class="fin-courte-titre" data-anime="mots">${c.t('chateau.fin.titre')}</p>
    <div class="actions" data-anime>
      ${c.lien('mariages-reception', { classe: 'bouton', texte: c.t('chateau.fin.recevoir') })}
      ${c.lien('hebergements', { classe: 'lien-fleche', texte: c.t('chateau.fin.dormir') })}
    </div>
  </div>
</section>

<div class="visionneuse" data-recouvrement hidden role="dialog" aria-modal="true" aria-label="${c.s('chateau.histoire.visionneuse')}">
  <button type="button" class="visionneuse-fermer" data-fermer>${c.t('commun.fermer')}</button>
  <figure><img src="/assets/images/carte-1898-1280.webp" alt="" width="1280" height="853"><figcaption></figcaption></figure>
</div>
`;
