# Rapport d’audit

Projet : `chateaudelaforest-maquette` · 03/12/2026 21:27:21 · 7 min · 7 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **7 échec(s)**
- Passe : `20261203-202029-complet-partiel` · version ?v=1
- Échecs : **7**
- À regarder : **10**
- Non lancé : **0**
- Contrôles passés : mesures (273), balayage (6)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261203-195321-rapide | rapide | toutes | toutes | 4 | 4 | 1 | échecs |
| 20261203-195845-standard | standard | toutes | toutes | 19 | 21 | 1 | échecs |
| **20261203-202029-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 7 | 10 | 0 | échecs |

## Échecs

### textes qui se chevauchent (2)

- **textes qui se chevauchent** — `/` — section#preuves > div.conteneur.preuves-grille > h2.preuves-titre « Ils nous recommandent » — avec div.conteneur.preuves-grille > ul.sceaux.poses > li:nth-of-type(1) > span.sceau-texte:nth-of-type(2) « Wedding Awards de Mariages.net » _(1024×768 normal, 1000×560 normal, 1024×768 sansWebgl, 1000×560 sansWebgl)_
- **textes qui se chevauchent** — `/` — section#preuves > div.conteneur.preuves-grille > h2.preuves-titre « Ils nous recommandent » — avec div.conteneur.preuves-grille > ul.sceaux > li:nth-of-type(1) > span.sceau-texte:nth-of-type(2) « Wedding Awards de Mariages.net » _(1024×768 sansJs, 1000×560 sansJs)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/404` — section#debut > div.introuvable-texte > p.actions:nth-of-type(3) > a.bouton:nth-of-type(1) « Revenir à l'accueil » _(844×390 sansJs)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.introuvable-texte > p.introuvable-info:nth-of-type(4) « Château de Laforest · 06 78 83 19 88 » _(1000×560 sansJs)_

### premier écran : titre hors de l’écran (2)

- **premier écran : titre hors de l’écran** — `/carte-cadeau` — h1#ccq-titre « Offrir une nuit au château » — haut 92 px, bas 293 px, zone 108–768 px _(1024×768 normal, 1024×768 sansWebgl)_
- **premier écran : titre hors de l’écran** — `/carte-cadeau` — h1#ccq-titre « Offrir une nuit au château » — haut 90 px, bas 204 px, zone 108–560 px _(1000×560 normal, 1000×560 sansWebgl)_

### zone tactile sous 44 px (1)

- **zone tactile sous 44 px** — `/contact` — div.conteneur.contact-ouverture-grille > div > p.numero-geant:nth-of-type(1) > a.lien-tel « 06 78 83 19 88 » — 241 × 39 px _(320×568 normal, 320×568 sansJs, 320×568 sansWebgl)_

## À regarder

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.introuvable-texte > p.introuvable-info:nth-of-type(4) « Château de Laforest · 06 78 83 19 88 » _(844×390 normal, 844×390 sansJs, 844×390 sansWebgl)_
- **premier écran : information clé hors de l’écran** — `/carte-cadeau` — section#debut > div.ccq__grille.conteneur > div.ccq__tete:nth-of-type(1) > p.info-pastille:nth-of-type(3) « De 175 à 300 € · un mot personnalisé » _(844×390 sansJs)_

### section sans visuel (8)

- **section sans visuel** — `/carte-cadeau` — section#mode-emploi « Comment l'utiliser 1 Choisir sa date et sa tour Co » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#demande « Votre demande Trois étapes : votre projet, vos coo » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/hebergements` — section#fourni « Ce qui vous attend à l'arrivée Les lits faits Ling » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/hebergements` — main#contenu > section.fin-courte:nth-of-type(7) « Une nuit en tour se réserve en direct, ou s'offre. » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/le-chateau` — main#contenu > section.fin-courte:nth-of-type(5) « Le château se vit aussi le temps d'une fête ou d'u » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/mariages-reception` — section#saisons « Deux saisons, deux formats La capacité dépend de l » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/mariages-reception` — section#prevu « Ce qui est prévu Pour que la journée se passe bien » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/mariages-reception` — main#contenu > section.fin-courte:nth-of-type(7) « Une date en tête ? De mi-avril à fin octobre, jusq » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /carte-cadeau : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /hebergements : aucune section épinglée ou plein écran.
- Tient dans l'écran /le-chateau : aucune section épinglée ou plein écran.
- Tient dans l'écran /mariages-reception : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/404,/carte-cadeau,/contact --seulement=fichiers,mesures
```
