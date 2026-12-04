# Rapport d’audit

Projet : `chateaudelaforest-maquette` · 03/12/2026 20:58:25 · 5 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison

## Résumé

- Statut : **4 échec(s)**
- Passe : `20261203-195321-rapide` · version ?v=1
- Échecs : **4**
- À regarder : **4**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (6), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (9), liens vers la page en cours (1), changements de hauteur (1), parcours du projet (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (20), souris immobile (2), vitesse (1), captures (1)

## Échecs

### textes qui se chevauchent (4)

- **textes qui se chevauchent** — `/` — div.carte-acces:nth-of-type(2) > svg > g.carte-ville:nth-of-type(1) > text:nth-of-type(1) — avec div.carte-acces:nth-of-type(2) > svg > g.carte-ville:nth-of-type(1) > text.carte-duree:nth-of-type(2) _(1366×768 normal)_
- **textes qui se chevauchent** — `/` — div.carte-acces:nth-of-type(2) > svg > g.carte-ville:nth-of-type(2) > text:nth-of-type(1) — avec div.carte-acces:nth-of-type(2) > svg > g.carte-ville:nth-of-type(2) > text.carte-duree:nth-of-type(2) _(1366×768 normal)_
- **textes qui se chevauchent** — `/` — div.carte-acces:nth-of-type(2) > svg > g.carte-ville:nth-of-type(3) > text:nth-of-type(1) — avec div.carte-acces:nth-of-type(2) > svg > g.carte-ville:nth-of-type(3) > text.carte-duree:nth-of-type(2) _(1366×768 normal)_
- **textes qui se chevauchent** — `/` — div.carte-acces:nth-of-type(2) > svg > g.carte-ville:nth-of-type(4) > text:nth-of-type(1) — avec div.carte-acces:nth-of-type(2) > svg > g.carte-ville:nth-of-type(4) > text.carte-duree:nth-of-type(2) _(1366×768 normal)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `carte-cadeau.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### clearProps « all » (1)

- **clearProps « all »** — assets/js/modules/carte-cadeau.js : efface aussi les variables CSS posées dans le HTML ; nommer les propriétés (clearProps: 'transform,opacity')

### ouverture : objet d’ouverture hors du premier écran (1)

- **ouverture : objet d’ouverture hors du premier écran** — `/` — 52 × 60 px visibles : l’intro et le voile s’ouvrent depuis le centre de l’écran à cette taille _(390×844)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 6 étape(s) notée(s), 67 min de travail pour 95 min de budget, 38 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 17 min pour 5 prévues.
- Audit rapide : étapes lourdes sur /.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2670 ms depuis le premier octet
- Ouverture / (390×844) : 2640 ms depuis le premier octet
- Bords de l’écran : 87 images d’intro, 1 de voile et 25 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 488, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1420, tâche la plus longue 0 ms
- mouvement / 1366×768 : 9 section(s) sur 9 bougent au défilement
- mouvement / 390×844 : 9 section(s) sur 9 bougent au défilement
- Vitesse / : 0.58 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --pages=/ --seulement=fichiers,mesures
```
