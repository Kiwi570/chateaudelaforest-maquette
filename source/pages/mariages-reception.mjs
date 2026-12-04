/* Mariages et réception : ouverture scindée · saisons et invités · les espaces · dehors · ce qui est prévu · détails. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'mariages-reception', fichier: 'mariages-reception', imagePartage: 'allee-fontaine-960.webp' };

const PICTOS = ["<circle cx=\"16\" cy=\"18\" r=\"9\"/><path d=\"M7 18 h18 M16 9 c4 4 4 14 0 18\"/>", "<circle cx=\"16\" cy=\"15\" r=\"9\"/><path d=\"M16 24 v5 M10 29 h12\"/><path d=\"M6 6 l2 2 M26 6 l-2 2 M16 2 v2\"/>", "<circle cx=\"12\" cy=\"24\" r=\"5\"/><path d=\"M12 6 a2 2 0 1 0 .1 0 M12 10 v8 h8 l4 8\"/>", "<path d=\"M8 6 h18 v22 H8 Z M12 12 l2 2 l4 -4 M12 20 l2 2 l4 -4 M20 13 h3 M20 21 h3\"/>", "<path d=\"M4 24 V12 M4 18 h24 v6 M28 24 V18 M8 18 v-3 a2 2 0 0 1 2 -2 h6 a2 2 0 0 1 2 2 v3\"/>", "<path d=\"M5 11 h22 v15 H5 Z M12 11 V7 h8 v4 M5 17 h22\"/>"];

export default (c) => html`
<section class="mariage-ouverture" id="debut">
  <div class="mariage-ouverture-texte">
    <h1 class="titre-page" data-arrivee-page>${c.t('mariages.titre')}</h1>
    <p class="masque-ecran-bas" data-arrivee-page>${c.t('mariages.texte')}</p>
    <div class="actions" data-arrivee-page>
      ${c.lien('contact', { ancre: 'demande', params: 'sujet=mariage', classe: 'bouton', texte: c.t('mariages.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('mariages-reception', { ancre: 'espaces', classe: 'lien-fleche', texte: c.t('mariages.action2') })}
    </div>
    <p class="info-pastille" data-info-cle data-arrivee-page>${c.t('mariages.info')}</p>
  </div>
  <div class="mariage-ouverture-photo" data-effet="arche-qui-s-ouvre">
    ${c.media({ nom: 'allee-fontaine', alt: c.s('mariages.alt'), cadrage: '53% 57%', priorite: true, classe: 'mo-photo', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-iris-centre' })}
  </div>
</section>

<section class="invites sombre" id="saisons">
  <div class="conteneur invites-grille">
    <div>
      <h2 data-anime="lignes">${c.t('mariages.saisons.titre')}</h2>
      <p data-anime>${c.t('mariages.saisons.texte')}</p>
      <div class="saisons-choix saisons-choix--ligne" role="group" aria-label="${c.s('accueil.recevoir.choix')}" data-saisons-page>
        <button type="button" aria-pressed="true" data-saison="haute">${c.t('accueil.recevoir.haute')}</button>
        <button type="button" aria-pressed="false" data-saison="basse">${c.t('accueil.recevoir.basse')}</button>
      </div>
      <p class="saisons-chiffre" aria-live="polite"><span class="saisons-nombre" data-nombre>150</span> <span>${c.t('accueil.recevoir.invites')}</span></p>
      <ul class="liste-points" data-detail-haute>${[1, 2, 3].map((n) => html`<li>${c.t(`mariages.saisons.h${n}`)}</li>`)}</ul>
      <ul class="liste-points" data-detail-basse hidden>${[1, 2, 3].map((n) => html`<li>${c.t(`mariages.saisons.b${n}`)}</li>`)}</ul>
    </div>
    <div class="salle" aria-hidden="true">
      <div class="chaises" data-effet="invites-qui-prennent-place">${Array.from({ length: 150 }, (_, i) => brut(`<span style="--i:${i}"></span>`))}</div>
      <p class="salle-legende">${c.t('mariages.saisons.legende')}</p>
    </div>
  </div>
</section>

<section class="espaces-page" id="espaces">
  <div class="conteneur">
    <h2 class="espaces-titre" data-anime="lignes">${c.t('mariages.espaces.titre')}</h2>
    ${['cuvage', 'entree', 'pressoir'].map((k, i) => html`<article class="espace-ligne${i % 2 ? ' espace-ligne--inverse' : ''}">
      ${c.media({ nom: { cuvage: 'cuvage', entree: 'grande-entree', pressoir: 'sous-charpente' }[k], alt: c.s(`mariages.espaces.${k}.alt`), cadrage: { cuvage: '51% 40%', entree: '41% 50%', pressoir: '45% 48%' }[k], classe: 'espace-ligne-photo', sizes: '(max-width: 760px) 100vw, 55vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
      <div class="espace-ligne-texte">
        <p class="espace-numero" aria-hidden="true">${['I', 'II', 'III'][i]}</p>
        <h3 data-anime="lignes">${c.t(`mariages.espaces.${k}.titre`)}</h3>
        <p data-anime>${c.t(`mariages.espaces.${k}.texte`)}</p>
      </div>
    </article>`)}
  </div>
</section>

<section class="dehors" id="parc">
  ${c.media({ nom: 'arche-ceremonie', alt: c.s('mariages.dehors.alt'), cadrage: '50% 48%', classe: 'dehors-photo', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="12"' })}
  <div class="conteneur dehors-carte-zone">
    <div class="dehors-carte">
      <h2 data-anime="lignes">${c.t('mariages.dehors.titre')}</h2>
      <p data-anime>${c.t('mariages.dehors.texte')}</p>
      <ul class="liste-points" data-anime="cascade">${[1, 2, 3].map((n) => html`<li>${c.t(`mariages.dehors.p${n}`)}</li>`)}</ul>
    </div>
  </div>
</section>

<section class="prevu" id="prevu">
  <div class="conteneur">
    <div class="prevu-tete">
      <h2 data-anime="lignes">${c.t('mariages.prevu.titre')}</h2>
      <p data-anime>${c.t('mariages.prevu.texte')}</p>
    </div>
    <ul class="prevu-grille" data-anime="cascade">
      ${[1, 2, 3, 4, 5, 6].map((n) => html`<li class="prevu-carte" data-survol="incline" data-survol-force="4"><svg class="picto" viewBox="0 0 32 32" aria-hidden="true" focusable="false"${n === 1 ? brut(' data-effet="pictos-qui-se-dessinent"') : ''}>${brut(PICTOS[n - 1])}</svg><h3>${c.t(`mariages.prevu.c${n}.titre`)}</h3><p>${c.t(`mariages.prevu.c${n}.texte`)}</p>${n === 5 ? c.lien('hebergements', { ancre: 'maisons', classe: 'lien-fleche', texte: c.t('mariages.prevu.lienMaisons') }) : ''}</li>`)}
    </ul>
  </div>
</section>

<section class="details sombre" id="details">
  <div class="conteneur details-tete">
    <h2 data-anime="lignes">${c.t('mariages.details.titre')}</h2>
    <p data-anime>${c.t('mariages.details.texte')}</p>
  </div>
  <div class="details-rangee" data-effet="rangee-des-details">
    ${['bouquet-fenetre', 'alliances', 'love-pierre', 'robe-pierre', 'centre-de-table', 'tour-jardin'].map((n) => html`${c.media({ nom: n, alt: c.donnees.legendes[n], classe: 'detail-photo', sizes: '(max-width: 760px) 60vw, 24vw' })}`)}
  </div>
</section>

<section class="fin-courte">
  <div class="conteneur fin-courte-grille">
    <p class="fin-courte-titre" data-anime="mots">${c.t('mariages.fin.titre')}</p>
    <div class="actions" data-anime>
      ${c.lien('contact', { ancre: 'demande', params: 'sujet=mariage', classe: 'bouton', texte: c.t('mariages.action') })}
      <a class="lien-fleche" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a>
    </div>
  </div>
</section>
`;
