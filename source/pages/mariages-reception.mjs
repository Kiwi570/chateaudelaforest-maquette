/* Mariages et réception : ouverture scindée · saisons et invités · les espaces · dehors · ce qui est prévu · détails. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'mariages-reception', fichier: 'mariages-reception', imagePartage: 'allee-fontaine-960.webp' };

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
      ${[1, 2, 3, 4, 5, 6].map((n) => html`<li class="prevu-carte" data-survol="incline" data-survol-force="4"><h3>${c.t(`mariages.prevu.c${n}.titre`)}</h3><p>${c.t(`mariages.prevu.c${n}.texte`)}</p></li>`)}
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
