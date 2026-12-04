/* Page 404 aux couleurs du client : égaré dans le parc. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable" id="debut">
  ${c.media({ nom: 'tour-bois', alt: c.s('introuvable.alt'), cadrage: '51% 45%', priorite: true, classe: 'introuvable-photo', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-fx="parallaxe" data-fx-force="6" data-iris-centre' })}
  <div class="introuvable-texte">
    <p class="introuvable-code" data-arrivee-page>404</p>
    <h1 data-arrivee-page>${c.t('introuvable.titre')}</h1>
    <p data-arrivee-page>${c.t('introuvable.texte')}</p>
    <p class="actions" data-arrivee-page>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })} ${c.lien('hebergements', { classe: 'lien-fleche', texte: c.t('introuvable.tours') })}</p>
    <p class="introuvable-info" data-info-cle data-arrivee-page>${c.t('introuvable.info')}</p>
  </div>
</section>
`;
