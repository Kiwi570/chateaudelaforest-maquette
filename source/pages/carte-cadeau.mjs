/* Carte cadeau : l'objet en très grand (module carte-cadeau-qui-se-compose) · ce qu'elle offre · mode d'emploi en trois étapes. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'carte-cadeau', fichier: 'carte-cadeau', imagePartage: 'jacuzzi-terrasse-1280.webp', styles: ['css/carte-cadeau.css'] };

const MONTANTS = [175, 210, 250, 275, 300];
const RESA_TOURS = 'https://chambres.chateaudelaforest.com';

export default (c) => html`
<section id="debut" class="ccq cadeau-ouverture" data-module="carte-cadeau-qui-se-compose" data-cachet="CL" aria-labelledby="ccq-titre">
  <div class="ccq__grille conteneur">
    <div class="ccq__tete">
      <h1 id="ccq-titre" class="titre-page" data-arrivee-page>${c.t('cadeau.titre')}</h1>
      <p data-arrivee-page>${c.t('cadeau.texte')}</p>
      <p class="actions" data-arrivee-page><a class="bouton" href="#ccq-offrir" data-action-principale>${c.t('cadeau.composer')}</a></p>
      <p class="info-pastille" data-info-cle data-arrivee-page>${c.t('cadeau.info')}</p>
    </div>

    <div class="ccq__scene" aria-hidden="true" data-iris-centre data-effet="carte-qui-flotte">
      <div class="ccq__plateau">
        <div class="ccq__paquet">
          <div class="ccq__carte">
            <svg class="ccq__cadre" viewBox="0 0 160 100" preserveAspectRatio="none"><rect x="3.2" y="3.2" width="153.6" height="93.6" rx="5" ry="5" pathLength="1"/></svg>
            <div class="ccq__carte-haut">
              <span class="ccq__logo"><img src="/assets/images/blason.png" alt="" width="223" height="256"></span>
              <span class="ccq__noms"><span class="ccq__type">Carte cadeau</span><span class="ccq__maison">${c.site.nom}</span></span>
              <span class="ccq__quantite" data-ccq-quantite hidden>× 1</span>
            </div>
            <div class="ccq__carte-bas">
              <p class="ccq__montant"><span data-ccq-montant>175</span><span class="ccq__devise">€</span></p>
              <div class="ccq__dedicace">
                <p class="ccq__pour" data-ccq-pour></p>
                <p class="ccq__mot" data-ccq-mot></p>
                <p class="ccq__de" data-ccq-de></p>
              </div>
            </div>
            <span class="ccq__reflet"></span>
          </div>
        </div>
      </div>
      <p class="ccq__ticket" data-ccq-ticket>Une carte de 175 €</p>
    </div>

    <form class="ccq__form" id="ccq-offrir" action="#ccq-titre" method="get" novalidate>
      <fieldset class="ccq__champ ccq__montants">
        <legend class="ccq__libelle">${c.t('cadeau.montant')}</legend>
        <div class="ccq__puces">
          ${MONTANTS.map((m, i) => html`<label class="ccq__puce"><input type="radio" name="montant" value="${m}"${i === 0 ? ' checked' : ''}><span>${m} €</span></label>`)}
        </div>
        <p class="ccq__erreur" id="ccq-erreur-montant" data-ccq-erreur="montant" aria-live="polite"></p>
      </fieldset>
      <div class="ccq__champ">
        <label class="ccq__libelle" for="ccq-qte">${c.t('cadeau.quantite')}</label>
        <div class="ccq__qte">
          <button type="button" data-ccq-moins aria-label="${c.s('cadeau.moins')}" aria-controls="ccq-qte">−</button>
          <input type="number" id="ccq-qte" name="quantite" value="1" min="1" max="10" step="1" inputmode="numeric">
          <button type="button" data-ccq-plus aria-label="${c.s('cadeau.plus')}" aria-controls="ccq-qte">+</button>
        </div>
      </div>
      <div class="ccq__deux">
        <div class="ccq__champ"><label class="ccq__libelle" for="ccq-pour">${c.t('cadeau.pour')}</label><input type="text" id="ccq-pour" name="pour" maxlength="30" autocomplete="off" placeholder="${c.s('cadeau.prenom')}"></div>
        <div class="ccq__champ"><label class="ccq__libelle" for="ccq-de">${c.t('cadeau.de')}</label><input type="text" id="ccq-de" name="de" maxlength="30" autocomplete="given-name" placeholder="${c.s('cadeau.votrePrenom')}"></div>
      </div>
      <div class="ccq__champ">
        <label class="ccq__libelle" for="ccq-mot">${c.t('cadeau.mot')} <span class="ccq__facultatif">${c.t('cadeau.facultatif')}</span></label>
        <textarea id="ccq-mot" name="mot" rows="2" maxlength="120" aria-describedby="ccq-reste"></textarea>
        <p class="ccq__aide" id="ccq-reste"><span data-ccq-reste>120</span> ${c.t('cadeau.caracteres')}</p>
      </div>
      <p class="ccq__total"><span>${c.t('cadeau.total')}</span><output data-ccq-total for="ccq-qte">175 €</output></p>
      <p class="visuellement-cache" aria-live="polite" data-ccq-annonce></p>
      <div class="ccq__actions">
        <button type="submit" class="bouton ccq__offrir">${c.t('cadeau.offrir')}</button>
        <button type="button" class="bouton bouton--contour" data-ccq-reprendre hidden>${c.t('cadeau.reprendre')}</button>
      </div>
      <p class="ccq__statut" role="status" data-ccq-statut hidden></p>
      <p class="ccq__note">${c.t('cadeau.note')}</p>
    </form>
  </div>
</section>

<section class="cadeau-offre sombre" id="offre">
  <div class="conteneur cadeau-offre-grille">
    ${c.media({ nom: 'jacuzzi-terrasse', alt: c.s('cadeau.offre.alt'), cadrage: '38% 50%', classe: 'cadeau-photo', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
    <div>
      <h2 data-anime="lignes">${c.t('cadeau.offre.titre')}</h2>
      <p data-anime>${c.t('cadeau.offre.texte')}</p>
      <ul class="liste-points" data-anime="cascade">${[1, 2, 3, 4].map((n) => html`<li>${c.t(`cadeau.offre.p${n}`)}</li>`)}</ul>
    </div>
  </div>
</section>

<section class="mode-emploi" id="mode-emploi">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('cadeau.mode.titre')}</h2>
    <ol class="etapes-cadeau" data-effet="fil-des-etapes">
      ${[1, 2, 3].map((n) => html`<li style="--i:${n - 1}"><span class="etape-num" aria-hidden="true">${n}</span><h3>${c.t(`cadeau.mode.e${n}.titre`)}</h3><p>${c.t(`cadeau.mode.e${n}.texte`)}</p></li>`)}
    </ol>
    <div class="actions" data-anime>
      <a class="lien-fleche" href="${RESA_TOURS}" target="_blank" rel="noopener">${c.t('cadeau.mode.dispos')}</a>
      ${c.lien('contact', { ancre: 'demande', params: 'sujet=cadeau', classe: 'lien-fleche', texte: c.t('cadeau.mode.question') })}
    </div>
  </div>
</section>
`;
