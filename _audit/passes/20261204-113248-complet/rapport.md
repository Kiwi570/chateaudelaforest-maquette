# Rapport d’audit

Projet : `chateaudelaforest-maquette` · 04/12/2026 12:57:25 · 25 min · 7 page(s) · audit complet

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261204-113248-complet` · version ?v=1
- Échecs : **0**
- À regarder : **15**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (6), intro vers l’objet (1), moment de l’accueil (1), mesures (273), balayage (6), films d’ouverture (12), films de transition (12), bords de l’écran (7), intro accélérable et passable (7), menu (1), clavier (7), liens et boutons (7), liens profonds (11), liens vers la page en cours (6), changements de hauteur (6), parcours du projet (1), fluidité (12), défilement selon l’appareil (5), mouvement (12), effets du plan (20), souris immobile (4), vitesse (6), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261203-195321-rapide | rapide | toutes | toutes | 4 | 4 | 1 | échecs |
| 20261203-195845-standard | standard | toutes | toutes | 19 | 21 | 1 | échecs |
| 20261203-202029-complet-partiel | complet | toutes | mesures, ecran | 7 | 10 | 0 | échecs |
| 20261203-202744-complet-cible-partiel | complet | /,/404,/carte-cadeau,/contact | fichiers, mesures | 0 | 4 | 0 | complet |
| 20261203-203128-standard-cible-partiel | standard | /le-chateau,/contact,/carte-cadeau,/ | fichiers, parcours, mouvement | 0 | 2 | 0 | complet |
| **20261204-113248-complet** (celle-ci) | complet | toutes | toutes | 0 | 15 | 1 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### numéro de version (1)

- **numéro de version** — ?v=1 est celui de la dernière livraison : à changer avant de livrer

### section sans visuel (8)

- **section sans visuel** — `/carte-cadeau` — section#mode-emploi « Comment l'utiliser 1 Choisir sa date et sa tour Co » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#demande « Votre demande Trois étapes : votre projet, vos coo » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/hebergements` — section#fourni « Ce qui vous attend à l'arrivée Les lits faits Ling » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/hebergements` — main#contenu > section.fin-courte:nth-of-type(7) « Une nuit en tour se réserve en direct, ou s'offre. » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/le-chateau` — main#contenu > section.fin-courte:nth-of-type(5) « Le château se vit aussi le temps d'une fête ou d'u » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/mariages-reception` — section#saisons « Deux saisons, deux formats La capacité dépend de l » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/mariages-reception` — section#prevu « Ce qui est prévu Pour que la journée se passe bien » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/mariages-reception` — main#contenu > section.fin-courte:nth-of-type(7) « Une date en tête ? De mi-avril à fin octobre, jusq » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/carte-cadeau` — section#debut > div.ccq__grille.conteneur > div.ccq__tete:nth-of-type(1) > p.info-pastille:nth-of-type(3) « De 175 à 300 € · un mot personnalisé » _(844×390 normal, 844×390 sansJs, 844×390 sansWebgl)_

### retour avant : changement brusque (2)

- **retour avant : changement brusque** — `/le-chateau` — à 70 ms (différence 30 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_
- **retour avant : changement brusque** — `/le-chateau` — à 88 ms (différence 39 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/contact` — écran différent à la même position après rechargement (4.8 %), voir comparaisons/rechargement-contact-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/mariages-reception` — écran différent à la même position après rechargement (5.7 %), voir comparaisons/rechargement-mariages-reception-*.png _(1366×768)_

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
- Journal v1 : 8 étape(s) notée(s), 114 min de travail pour 140 min de budget, 38 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 17 min pour 5 prévues.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2563 ms depuis le premier octet
- Ouverture /carte-cadeau (1366×768) : 2582 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2658 ms depuis le premier octet
- Ouverture /hebergements (1366×768) : 2530 ms depuis le premier octet
- Ouverture /le-chateau (1366×768) : 2579 ms depuis le premier octet
- Ouverture /mariages-reception (1366×768) : 2612 ms depuis le premier octet
- Ouverture / (390×844) : 2693 ms depuis le premier octet
- Ouverture /carte-cadeau (390×844) : 2585 ms depuis le premier octet
- Ouverture /contact (390×844) : 2670 ms depuis le premier octet
- film de l'ouverture /contact 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /hebergements (390×844) : 2606 ms depuis le premier octet
- Ouverture /le-chateau (390×844) : 2579 ms depuis le premier octet
- Ouverture /mariages-reception (390×844) : 2591 ms depuis le premier octet
- Bords de l’écran : 589 images d’intro, 6 de voile et 177 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /carte-cadeau : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /hebergements : aucune section épinglée ou plein écran.
- Tient dans l'écran /le-chateau : aucune section épinglée ou plein écran.
- Tient dans l'écran /mariages-reception : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 482, tâche la plus longue 50 ms
- Fluidité /carte-cadeau 1366×768 (molette) : 0 % d'images lentes sur 177, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 155, tâche la plus longue 0 ms
- Fluidité /hebergements 1366×768 (molette) : 0 % d'images lentes sur 388, tâche la plus longue 0 ms
- Fluidité /le-chateau 1366×768 (molette) : 0 % d'images lentes sur 266, tâche la plus longue 0 ms
- Fluidité /mariages-reception 1366×768 (molette) : 0 % d'images lentes sur 334, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1407, tâche la plus longue 0 ms
- Fluidité /carte-cadeau 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Fluidité /hebergements 390×844 (doigt) : 0 % d'images lentes sur 1413, tâche la plus longue 0 ms
- Fluidité /le-chateau 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /mariages-reception 390×844 (doigt) : 0 % d'images lentes sur 1336, tâche la plus longue 0 ms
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
- Vitesse / : 0.46 s de calcul au chargement (téléphone ralenti).
- Vitesse /carte-cadeau : 0.43 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.36 s de calcul au chargement (téléphone ralenti).
- Vitesse /hebergements : 0.35 s de calcul au chargement (téléphone ralenti).
- Vitesse /le-chateau : 0.31 s de calcul au chargement (téléphone ralenti).
- Vitesse /mariages-reception : 0.42 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
