# Rapport d’audit

Projet : `chateaudelaforest-maquette` · 03/12/2026 21:19:02 · 20 min · 7 page(s) · audit standard

## Résumé

- Statut : **19 échec(s)**
- Passe : `20261203-195845-standard` · version ?v=1
- Échecs : **19**
- À regarder : **21**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (6), intro vers l’objet (1), moment de l’accueil (1), mesures (77), balayage (6), films d’ouverture (12), films de transition (12), bords de l’écran (7), intro accélérable et passable (7), menu (1), clavier (7), liens et boutons (7), liens profonds (11), liens vers la page en cours (6), changements de hauteur (6), parcours du projet (1), fluidité (12), défilement selon l’appareil (5), mouvement (12), effets du plan (20), souris immobile (4), vitesse (6), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261203-195321-rapide | rapide | toutes | toutes | 4 | 4 | 1 | échecs |
| **20261203-195845-standard** (celle-ci) | standard | toutes | toutes | 19 | 21 | 1 | échecs |

## Échecs

### élément recouvert (4)

- **élément recouvert** — `/` — section#appel > div.appel-texte.conteneur:nth-of-type(2) > div.actions > a.bouton:nth-of-type(1) « Demander une date » — par section#appel > div.appel-texte.conteneur:nth-of-type(2) > p.appel-tel:nth-of-type(2) > a « 06 78 83 19 88 » _(768×1024 normal)_
- **élément recouvert** — `/` — section#appel > div.appel-texte.conteneur:nth-of-type(2) > div.actions > a.bouton.bouton--clair:nth-of-type(2) « Offrir une nuit » — par section#appel > div.appel-texte.conteneur:nth-of-type(2) > p.appel-tel:nth-of-type(2) > a « 06 78 83 19 88 » _(768×1024 normal)_
- **élément recouvert** — `/carte-cadeau` — section#debut > div.ccq__grille.conteneur > div.ccq__tete:nth-of-type(1) > p.info-pastille:nth-of-type(3) « De 175 à 300 € · un mot personnalisé » — par div.ccq__scene:nth-of-type(2) > div.ccq__plateau > div.ccq__env.ccq__env--rabat:nth-of-type(2) > span.ccq__rabat:nth-of-type(1) _(768×1024 normal)_
- **élément recouvert** — `/contact` — div.conteneur.contact-ouverture-grille > div > p.numero-geant:nth-of-type(1) > a « 06 78 83 19 88 » — par div.conteneur.contact-ouverture-grille > div > p.contact-mail:nth-of-type(2) > a « info@chateaudelaforest.com » _(390×844 normal)_

### premier écran : bouton principal hors de l’écran (2)

- **premier écran : bouton principal hors de l’écran** — `/404` — section#debut > div.introuvable-texte > p.actions:nth-of-type(3) > a.bouton:nth-of-type(1) « Revenir à l'accueil » _(844×390 normal)_
- **premier écran : bouton principal hors de l’écran** — `/le-chateau` — div.conteneur.chateau-tete:nth-of-type(1) > div.chateau-tete-cote > div.actions > a.bouton:nth-of-type(1) « Recevoir au château » _(320×568 normal, 320×568 sansJs)_

### textes qui se chevauchent (2)

- **textes qui se chevauchent** — `/404` — section#debut > div.introuvable-texte > p.introuvable-code:nth-of-type(1) « 404 » — avec section#debut > div.introuvable-texte > h1 « Égaré dans le parc ? » _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **textes qui se chevauchent** — `/mariages-reception` — div.conteneur.invites-grille > div:nth-of-type(1) > p.saisons-chiffre:nth-of-type(2) > span.saisons-nombre:nth-of-type(1) « 150 » — avec div.conteneur.invites-grille > div:nth-of-type(1) > ul.liste-points:nth-of-type(1) > li:nth-of-type(1) « Tous les espaces intérieurs et extérieurs » _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.introuvable-texte > p.introuvable-info:nth-of-type(4) « Château de Laforest · 06 78 83 19 88 » _(1366×768 sansJs)_

### contraste insuffisant (1)

- **contraste insuffisant** — `/carte-cadeau` — section#debut > div.ccq__grille.conteneur > div.ccq__tete:nth-of-type(1) > p.info-pastille:nth-of-type(3) « De 175 à 300 € · un mot personnalisé » — 1.57:1 (minimum 4.5:1) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte sous 12 px (1)

- **texte sous 12 px** — `/carte-cadeau` — div.ccq__carte > div.ccq__carte-haut:nth-of-type(1) > span.ccq__noms:nth-of-type(2) > span.ccq__maison:nth-of-type(2) « Château de Laforest » — 11.7 px _(320×568 normal, 320×568 sansJs)_

### contraste sur image (2)

- **contraste sur image** — `/carte-cadeau` — div.ccq__carte > div.ccq__carte-haut:nth-of-type(1) > span.ccq__noms:nth-of-type(2) > span.ccq__type:nth-of-type(1) « CARTE CADEAU » — 4.10:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/carte-cadeau` — div.ccq__carte > div.ccq__carte-haut:nth-of-type(1) > span.ccq__noms:nth-of-type(2) > span.ccq__type:nth-of-type(1) « CARTE CADEAU » — 2.35:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(1366×768 normal)_

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/carte-cadeau` — .info-pastille — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_

### débordement horizontal (1)

- **débordement horizontal** — `/` — page large de 346 px — largeurs : 320 à 1320 px (21 largeurs) _(balayage 320–1920 normal)_

### erreur de console ou ressource (3)

- **erreur de console ou ressource** — `/le-chateau` — ressource 404 : /assets/images/douve-ancienne-1280.webp _(1366×768 liens)_
- **erreur de console ou ressource** — `/le-chateau` — console : Failed to load resource: the server responded with a status of 404 (Not Found) _(1366×768 liens)_
- **erreur de console ou ressource** — `/le-chateau` — ressource 404 : /assets/images/dessin-1898-1280.webp _(1366×768 liens)_

### section sans effet au défilement (1)

- **section sans effet au défilement** — `/contact` — section#debut.contact-ouverture — aucun élément data-effet (bibliothèque : data-anime="lignes|mots|lettres|cascade|rideau", data-fx ; ou petite animation du projet marquée data-effet) _(1366×768 normal, 390×844 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### premier écran : information clé hors de l’écran (4)

- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.introuvable-texte > p.introuvable-info:nth-of-type(4) « Château de Laforest · 06 78 83 19 88 » _(844×390 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/carte-cadeau` — section#debut > div.ccq__grille.conteneur > div.ccq__tete:nth-of-type(1) > p.info-pastille:nth-of-type(3) « De 175 à 300 € · un mot personnalisé » _(320×568 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/le-chateau` — section#debut > div.conteneur.chateau-tete:nth-of-type(1) > div.chateau-tete-cote > p.info-pastille:nth-of-type(2) « 40 hectares · 50 min de Lyon · 15 min de Roanne » _(320×568 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/mariages-reception` — section#debut > div.mariage-ouverture-texte:nth-of-type(1) > p.info-pastille:nth-of-type(2) « Jusqu'à 150 invités de mi-avril à fin octobre » _(320×568 normal, 320×568 sansJs)_

### section sans visuel (8)

- **section sans visuel** — `/carte-cadeau` — section#mode-emploi « Comment l'utiliser 1 Choisir sa date et sa tour Co » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#demande « Votre demande Trois étapes : votre projet, vos coo » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/hebergements` — section#fourni « Ce qui vous attend à l'arrivée Les lits faits Ling » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/hebergements` — main#contenu > section.fin-courte:nth-of-type(7) « Une nuit en tour se réserve en direct, ou s'offre. » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/le-chateau` — main#contenu > section.fin-courte:nth-of-type(5) « Le château se vit aussi le temps d'une fête ou d'u » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/mariages-reception` — section#saisons « Deux saisons, deux formats La capacité dépend de l » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/mariages-reception` — section#prevu « Ce qui est prévu Pour que la journée se passe bien » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/mariages-reception` — main#contenu > section.fin-courte:nth-of-type(7) « Une date en tête ? De mi-avril à fin octobre, jusq » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte de contenu sous 13 px (ordinateur) (4)

- **texte de contenu sous 13 px (ordinateur)** — `/carte-cadeau` — div.ccq__carte > div.ccq__carte-haut:nth-of-type(1) > span.ccq__noms:nth-of-type(2) > span.ccq__type:nth-of-type(1) « CARTE CADEAU » — 12.9 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/hebergements` — section#bien-etre > div.conteneur.be-grille > figure.media.be-sauna:nth-of-type(2) > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/hebergements` — div.conteneur.matin-grille > article.matin-bloc:nth-of-type(1) > figure.media.matin-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/hebergements` — div.conteneur.matin-grille > article.matin-bloc.matin-bloc--soir:nth-of-type(2) > figure.media.matin-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/le-chateau` — à 67 ms (différence 31 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/` — à 82 ms (différence 38 %) (films/retour-arrière-390.png) _(390×844 retour arrière)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/contact` — écran différent à la même position après rechargement (4.8 %), voir comparaisons/rechargement-contact-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/mariages-reception` — écran différent à la même position après rechargement (6.0 %), voir comparaisons/rechargement-mariages-reception-*.png _(1366×768)_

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
- Audit standard : étapes lourdes sur /, /carte-cadeau, /contact, /hebergements, /le-chateau, /mariages-reception.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2688 ms depuis le premier octet
- Ouverture /carte-cadeau (1366×768) : 2623 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2636 ms depuis le premier octet
- Ouverture /hebergements (1366×768) : 2639 ms depuis le premier octet
- Ouverture /le-chateau (1366×768) : 2626 ms depuis le premier octet
- Ouverture /mariages-reception (1366×768) : 2612 ms depuis le premier octet
- Ouverture / (390×844) : 2670 ms depuis le premier octet
- Ouverture /carte-cadeau (390×844) : 2593 ms depuis le premier octet
- film de l'ouverture /carte-cadeau 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2661 ms depuis le premier octet
- Ouverture /hebergements (390×844) : 2612 ms depuis le premier octet
- Ouverture /le-chateau (390×844) : 2629 ms depuis le premier octet
- Ouverture /mariages-reception (390×844) : 2589 ms depuis le premier octet
- Bords de l’écran : 559 images d’intro, 12 de voile et 171 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /carte-cadeau : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /hebergements : aucune section épinglée ou plein écran.
- Tient dans l'écran /le-chateau : aucune section épinglée ou plein écran.
- Tient dans l'écran /mariages-reception : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 482, tâche la plus longue 0 ms
- Fluidité /carte-cadeau 1366×768 (molette) : 0 % d'images lentes sur 178, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 153, tâche la plus longue 0 ms
- Fluidité /hebergements 1366×768 (molette) : 0 % d'images lentes sur 400, tâche la plus longue 0 ms
- Fluidité /le-chateau 1366×768 (molette) : 0 % d'images lentes sur 275, tâche la plus longue 0 ms
- Fluidité /mariages-reception 1366×768 (molette) : 0 % d'images lentes sur 319, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1418, tâche la plus longue 0 ms
- Fluidité /carte-cadeau 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /hebergements 390×844 (doigt) : 0 % d'images lentes sur 1412, tâche la plus longue 0 ms
- Fluidité /le-chateau 390×844 (doigt) : 0 % d'images lentes sur 1338, tâche la plus longue 0 ms
- Fluidité /mariages-reception 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- mouvement / 1366×768 : 9 section(s) sur 9 bougent au défilement
- mouvement /carte-cadeau 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /contact 1366×768 : 2 section(s) sur 3 bougent au défilement
- mouvement /hebergements 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /le-chateau 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /mariages-reception 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement / 390×844 : 9 section(s) sur 9 bougent au défilement
- mouvement /carte-cadeau 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /contact 390×844 : 2 section(s) sur 3 bougent au défilement
- mouvement /hebergements 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /le-chateau 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /mariages-reception 390×844 : 7 section(s) sur 7 bougent au défilement
- Vitesse / : 0.57 s de calcul au chargement (téléphone ralenti).
- Vitesse /carte-cadeau : 0.34 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.30 s de calcul au chargement (téléphone ralenti).
- Vitesse /hebergements : 0.34 s de calcul au chargement (téléphone ralenti).
- Vitesse /le-chateau : 0.30 s de calcul au chargement (téléphone ralenti).
- Vitesse /mariages-reception : 0.37 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/404,/carte-cadeau,/contact,/le-chateau,/mariages-reception --seulement=fichiers,mesures,parcours,mouvement
```
