/* Contact : le numéro en très grand · la demande en trois étapes (préremplie par ?sujet=) · l'accès sur la carte. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'facade-soleil-960.webp' };

const CARTE = 'https://www.google.fr/maps/place/Ch%C3%A2teau+de+Laforest/@46.0442157,4.2828045,15z/data=!4m8!3m7!1s0x47f4734788b97473:0x5bc368c6fe8c3f48!5m2!4m1!1i2!8m2!3d46.0444317!4d4.2911623';
const SUJETS = ['mariage', 'pro', 'fete', 'sejour', 'cadeau', 'autre'];

export default (c) => html`
<section class="contact-ouverture" id="debut">
  <div class="conteneur contact-ouverture-grille">
    <div>
      <h1 class="titre-page" data-arrivee-page>${c.t('contact.titre')}</h1>
      <p class="numero-geant" data-arrivee-page><a class="lien-tel" href="tel:${c.site.contact.telephoneLien}" data-action-principale>${c.site.contact.telephone}</a></p>
      <p class="contact-mail" data-info-cle data-arrivee-page><a class="lien-mail" href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
      <p class="masque-ecran-bas" data-arrivee-page>${c.t('contact.texte')}</p>
      <p data-arrivee-page>${c.lien('contact', { ancre: 'demande', classe: 'lien-fleche', texte: c.t('contact.versDemande') })}</p>
    </div>
    ${c.media({ nom: 'facade-soleil', alt: c.s('contact.alt'), cadrage: '59% 41%', priorite: true, classe: 'contact-photo', sizes: '(max-width: 760px) 100vw, 38vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="6"' })}
  </div>
</section>

<section class="demande sombre" id="demande">
  <div class="conteneur demande-grille">
    <div class="demande-tete">
      <h2 data-anime="lignes">${c.t('contact.demande.titre')}</h2>
      <p data-anime>${c.t('contact.demande.texte')}</p>
      <ol class="demande-etapes" aria-hidden="true">${[1, 2, 3].map((n) => html`<li data-pastille="${n}">${c.t(`contact.demande.e${n}`)}</li>`)}</ol>
    </div>
    <form class="formulaire formulaire-etapes" data-formulaire data-etapes action="#" novalidate>
      <fieldset class="etape" data-etape="1">
        <legend>${c.t('contact.demande.e1')}</legend>
        <div class="champ"><label for="f-sujet">${c.t('contact.demande.sujet')}</label>
          <select id="f-sujet" name="sujet">${SUJETS.map((s) => html`<option value="${s}">${c.t(`contact.demande.sujets.${s}`)}</option>`)}</select></div>
        <div class="champ-ligne">
          <div class="champ"><label for="f-date">${c.t('contact.demande.date')}</label><input id="f-date" name="date" type="text" placeholder="${c.s('contact.demande.dateExemple')}"></div>
          <div class="champ"><label for="f-invites">${c.t('contact.demande.invites')}</label><input id="f-invites" name="invites" type="number" min="1" max="150" inputmode="numeric"></div>
        </div>
        <button type="button" class="bouton bouton--clair" data-suivant>${c.t('contact.demande.suivant')}</button>
      </fieldset>
      <fieldset class="etape" data-etape="2">
        <legend>${c.t('contact.demande.e2')}</legend>
        <div class="champ"><label for="f-nom">${c.t('contact.demande.nom')}</label><input id="f-nom" name="nom" autocomplete="name" required></div>
        <div class="champ-ligne">
          <div class="champ"><label for="f-email">${c.t('contact.demande.email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
          <div class="champ"><label for="f-tel">${c.t('contact.demande.tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
        </div>
        <div class="etape-nav"><button type="button" class="bouton bouton--contour" data-precedent>${c.t('contact.demande.precedent')}</button><button type="button" class="bouton bouton--clair" data-suivant>${c.t('contact.demande.suivant')}</button></div>
      </fieldset>
      <fieldset class="etape" data-etape="3">
        <legend>${c.t('contact.demande.e3')}</legend>
        <div class="champ"><label for="f-message">${c.t('contact.demande.message')}</label><textarea id="f-message" name="message" rows="4" required></textarea></div>
        <p class="recap" data-recap aria-live="polite"></p>
        <p class="mention-donnees">${c.t('contact.demande.donnees')}</p>
        <div class="etape-nav"><button type="button" class="bouton bouton--contour" data-precedent>${c.t('contact.demande.precedent')}</button><button type="submit" class="bouton bouton--clair">${c.t('contact.demande.envoyer')}</button></div>
      </fieldset>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>

<section class="acces-contact" id="acces">
  <div class="conteneur acces-grille">
    <div>
      <h2 data-anime="lignes">${c.t('contact.acces.titre')}</h2>
      <p data-anime>${c.site.contact.adresse}</p>
      <ul class="liste-points" data-anime="cascade">${c.donnees.acces.map((a) => html`<li><strong>${a.duree}</strong> ${a.depuis}</li>`)}</ul>
      <p data-anime><a class="bouton" href="${CARTE}" target="_blank" rel="noopener">${c.t('accueil.acces.itineraire')}</a></p>
      <p class="contact-reseaux" data-anime>${c.t('contact.acces.reseaux')} <a href="https://www.facebook.com/chateaudelaforest" target="_blank" rel="noopener">Facebook</a> · <a href="https://linktr.ee/chateaudelaforest" target="_blank" rel="noopener">Instagram</a></p>
    </div>
    <div class="carte-acces carte-acces--contact" data-visuel>
      <svg viewBox="0 0 900 680" aria-hidden="true" focusable="false">
        <path class="carte-colline" d="M0 330 C 120 250, 260 300, 360 220 S 560 140, 700 190 S 860 160, 900 200 V 680 H 0 Z"/>
        <path class="carte-colline carte-colline--2" d="M0 470 C 160 400, 300 450, 460 380 S 700 330, 900 380 V 680 H 0 Z"/>
        <g class="carte-cedres">${brut([[90, 330], [118, 318], [250, 300], [600, 420], [628, 432], [760, 300], [330, 520], [180, 560]].map(([x, y]) => `<path d="M${x} ${y} l14 -40 l14 40 Z"/>`).join(''))}</g>
        <text class="carte-region" x="150" y="650" text-anchor="middle">Beaujolais Vert</text>
        <path class="carte-riviere" d="M300 120 C 360 200, 380 230, 430 262 S 520 330, 560 420" pathLength="1"/>
        ${c.donnees.acces.map((a) => brut(`<path class="carte-route" d="${a.trace}" pathLength="1"/>`))}
        ${c.donnees.acces.map((a) => brut(`<g class="carte-ville" transform="translate(${a.x} ${a.y})"><circle r="7"/><text x="${a.tx}" y="${a.ty}" text-anchor="${a.ancre}">${a.ville}</text><text class="carte-duree" x="${a.tx}" y="${a.ty + 32}" text-anchor="${a.ancre}">${a.duree}</text></g>`))}
        <g class="carte-chateau" transform="translate(430 262)"><circle class="carte-onde" data-effet="onde-du-point" r="16"/><circle r="9"/><image class="carte-blason" href="/assets/images/blason.png" x="-20" y="-62" width="40" height="46"/><text x="28" y="-62">Laforest</text></g>
      </svg>
    </div>
  </div>
</section>
`;
