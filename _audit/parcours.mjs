/* Parcours propres au Château de Laforest : saisons (150 / 75 invités), demande en trois étapes préremplie, carte cadeau (total). */
export default async function ({ contexte, attendrePret, attendre, BASE, R, T }) {
  const { ctx, page } = await contexte({ taille: T('390×844') });
  try {
    /* Saisons de l'accueil : le nombre d'invités suit la saison choisie. */
    await page.goto(BASE + '/#recevoir', { waitUntil: 'load' });
    await attendrePret(page);
    await page.click('[data-saisons] [data-saison="basse"]');
    await attendre(1200);
    const basse = await page.textContent('[data-saisons] [data-nombre]');
    if (basse.trim() !== '75') R.echec('saisons', `basse saison : ${basse} invités au lieu de 75`, { page: '/', taille: '390×844' });
    await page.click('[data-saisons] [data-saison="haute"]');
    await attendre(1200);
    const haute = await page.textContent('[data-saisons] [data-nombre]');
    if (haute.trim() !== '150') R.echec('saisons', `haute saison : ${haute} invités au lieu de 150`, { page: '/', taille: '390×844' });

    /* Demande préremplie par ?sujet= et qui avance étape par étape. */
    await page.goto(BASE + '/contact?sujet=sejour#demande', { waitUntil: 'load' });
    await attendrePret(page);
    const sujet = await page.inputValue('#f-sujet');
    if (sujet !== 'sejour') R.echec('demande', `sujet prérempli : ${sujet} au lieu de sejour`, { page: '/contact', taille: '390×844' });
    await page.click('[data-etape="1"] [data-suivant]');
    await attendre(300);
    await page.click('[data-etape="2"] [data-suivant]');
    await attendre(300);
    const bloque = await page.evaluate(() => document.querySelector('[data-etape="2"]').classList.contains('courante'));
    if (!bloque) R.echec('demande', 'l’étape 2 laisse passer sans nom ni e-mail', { page: '/contact', taille: '390×844' });
    await page.fill('#f-nom', 'Camille Martin');
    await page.fill('#f-email', 'camille@exemple.fr');
    await page.click('[data-etape="2"] [data-suivant]');
    await attendre(300);
    await page.fill('#f-message', 'Un mariage en juin, environ 90 invités.');
    await page.click('[data-etape="3"] [type="submit"]');
    await attendre(500);
    const msg = await page.evaluate(() => { const m = document.querySelector('[data-message-envoi]'); return m && !m.hidden ? m.textContent : ''; });
    if (!/simul/i.test(msg)) R.echec('demande', 'pas de message « simulé » après l’envoi', { page: '/contact', taille: '390×844' });

    /* Carte cadeau : le total suit le montant et la quantité. */
    await page.goto(BASE + '/carte-cadeau', { waitUntil: 'load' });
    await attendrePret(page);
    await attendre(800);
    await page.click('label.ccq__puce:has(input[value="250"])');
    await page.click('[data-ccq-plus]');
    await attendre(900);
    const total = await page.textContent('[data-ccq-total]');
    if (!/500/.test(total.replace(/\s/g, ''))) R.echec('carte cadeau', `total affiché « ${total} » au lieu de 500 €`, { page: '/carte-cadeau', taille: '390×844' });
  } finally { await ctx.close(); }
}
