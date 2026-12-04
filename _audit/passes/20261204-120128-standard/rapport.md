# Rapport d’audit

Projet : `chateaudelaforest-maquette` · 04/12/2026 13:22:02 · 21 min · 7 page(s) · audit standard

## Résumé

- Statut : **2 échec(s)**
- Passe : `20261204-120128-standard` · version ?v=2
- Échecs : **2**
- À regarder : **12**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (6), intro vers l’objet (1), moment de l’accueil (1), mesures (77), balayage (6), films d’ouverture (12), films de transition (12), bords de l’écran (7), intro accélérable et passable (7), menu (1), clavier (7), liens et boutons (7), liens profonds (11), liens vers la page en cours (6), changements de hauteur (6), parcours du projet (1), fluidité (12), défilement selon l’appareil (5), mouvement (12), effets du plan (22), souris immobile (4), vitesse (6), captures (1)

## Échecs

### textes qui se chevauchent (2)

- **textes qui se chevauchent** — `/le-chateau` — section#debut > div.conteneur.chateau-tete:nth-of-type(1) > h1.titre-geant « Il était une fois un château dans le Beaujolais Ve » — avec div.conteneur.chateau-tete:nth-of-type(1) > div.chateau-tete-cote > div.actions > a.lien-fleche:nth-of-type(2) « Son histoire » _(320×568 normal, 320×568 sansJs)_
- **textes qui se chevauchent** — `/le-chateau` — section#debut > div.conteneur.chateau-tete:nth-of-type(1) > h1.titre-geant « Il était une fois un château dans le Beaujolais Ve » — avec section#debut > div.conteneur.chateau-tete:nth-of-type(1) > div.chateau-tete-cote > p.info-pastille:nth-of-type(2) « 40 hectares · 50 min de Lyon · 15 min de Roanne » _(320×568 normal, 320×568 sansJs)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 2 de donnees/site.json

### section sans visuel (8)

- **section sans visuel** — `/carte-cadeau` — section#mode-emploi « Comment l'utiliser 1 Choisir sa date et sa tour Co » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#demande « Votre demande Trois étapes : votre projet, vos coo » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/hebergements` — section#fourni « Ce qui vous attend à l'arrivée Les lits faits Ling » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/hebergements` — main#contenu > section.fin-courte:nth-of-type(7) « Une nuit en tour se réserve en direct, ou s'offre. » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/le-chateau` — main#contenu > section.fin-courte:nth-of-type(5) « Le château se vit aussi le temps d'une fête ou d'u » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/mariages-reception` — section#saisons « Deux saisons, deux formats La capacité dépend de l » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 320×568 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/mariages-reception` — section#prevu « Ce qui est prévu Pour que la journée se passe bien » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 320×568 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/mariages-reception` — main#contenu > section.fin-courte:nth-of-type(7) « Une date en tête ? De mi-avril à fin octobre, jusq » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 320×568 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/contact` — écran différent à la même position après rechargement (4.8 %), voir comparaisons/rechargement-contact-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/mariages-reception` — écran différent à la même position après rechargement (6.4 %), voir comparaisons/rechargement-mariages-reception-*.png _(1366×768)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=2
- Audit standard : étapes lourdes sur /, /carte-cadeau, /contact, /hebergements, /le-chateau, /mariages-reception.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2648 ms depuis le premier octet
- Ouverture /carte-cadeau (1366×768) : 2587 ms depuis le premier octet
- film de l'ouverture /carte-cadeau 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (1366×768) : 2665 ms depuis le premier octet
- Ouverture /hebergements (1366×768) : 2612 ms depuis le premier octet
- Ouverture /le-chateau (1366×768) : 2519 ms depuis le premier octet
- Ouverture /mariages-reception (1366×768) : 2590 ms depuis le premier octet
- Ouverture / (390×844) : 2653 ms depuis le premier octet
- Ouverture /carte-cadeau (390×844) : 2622 ms depuis le premier octet
- film de l'ouverture /carte-cadeau 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2683 ms depuis le premier octet
- Ouverture /hebergements (390×844) : 2629 ms depuis le premier octet
- Ouverture /le-chateau (390×844) : 2613 ms depuis le premier octet
- Ouverture /mariages-reception (390×844) : 2607 ms depuis le premier octet
- bords de l’écran /le-chateau 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /mariages-reception 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 530 images d’intro, 12 de voile et 170 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /carte-cadeau : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /hebergements : aucune section épinglée ou plein écran.
- Tient dans l'écran /le-chateau : aucune section épinglée ou plein écran.
- Tient dans l'écran /mariages-reception : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 485, tâche la plus longue 0 ms
- Fluidité /carte-cadeau 1366×768 (molette) : 0 % d'images lentes sur 187, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 136, tâche la plus longue 0 ms
- Fluidité /hebergements 1366×768 (molette) : 0 % d'images lentes sur 392, tâche la plus longue 0 ms
- Fluidité /le-chateau 1366×768 (molette) : 0 % d'images lentes sur 285, tâche la plus longue 0 ms
- Fluidité /mariages-reception 1366×768 (molette) : 0 % d'images lentes sur 343, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1417, tâche la plus longue 0 ms
- Fluidité /carte-cadeau 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- Fluidité /hebergements 390×844 (doigt) : 0 % d'images lentes sur 1457, tâche la plus longue 0 ms
- Fluidité /le-chateau 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Fluidité /mariages-reception 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- mouvement / 1366×768 : 9 section(s) sur 9 bougent au défilement
- mouvement /carte-cadeau 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /contact 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /hebergements 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /le-chateau 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /mariages-reception 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement / 390×844 : 9 section(s) sur 9 bougent au défilement
- mouvement /carte-cadeau 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /contact 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /hebergements 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /le-chateau 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /mariages-reception 390×844 : 7 section(s) sur 7 bougent au défilement
- Vitesse / : 0.53 s de calcul au chargement (téléphone ralenti).
- Vitesse /carte-cadeau : 0.35 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.29 s de calcul au chargement (téléphone ralenti).
- Vitesse /hebergements : 0.39 s de calcul au chargement (téléphone ralenti).
- Vitesse /le-chateau : 0.40 s de calcul au chargement (téléphone ralenti).
- Vitesse /mariages-reception : 0.42 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/le-chateau --seulement=fichiers,mesures
```
