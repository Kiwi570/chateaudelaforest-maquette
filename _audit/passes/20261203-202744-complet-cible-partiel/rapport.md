# Rapport d’audit

Projet : `chateaudelaforest-maquette` · 03/12/2026 21:31:21 · 4 min · 4 page(s) · audit complet ciblé sur /,/404,/carte-cadeau,/contact (étapes : fichiers, mesures)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261203-202744-complet-cible-partiel` · version ?v=1
- Échecs : **0**
- À regarder : **4**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (156), balayage (3)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261203-195321-rapide | rapide | toutes | toutes | 4 | 4 | 1 | échecs |
| 20261203-195845-standard | standard | toutes | toutes | 19 | 21 | 1 | échecs |
| 20261203-202029-complet-partiel | complet | toutes | mesures, ecran | 7 | 10 | 0 | échecs |
| **20261203-202744-complet-cible-partiel** (celle-ci) | complet | /,/404,/carte-cadeau,/contact | fichiers, mesures | 0 | 4 | 0 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (2)

- **section sans visuel** — `/carte-cadeau` — section#mode-emploi « Comment l'utiliser 1 Choisir sa date et sa tour Co » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#demande « Votre demande Trois étapes : votre projet, vos coo » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/carte-cadeau` — section#debut > div.ccq__grille.conteneur > div.ccq__tete:nth-of-type(1) > p.info-pastille:nth-of-type(3) « De 175 à 300 € · un mot personnalisé » _(844×390 normal, 844×390 sansJs, 844×390 sansWebgl)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 6 étape(s) notée(s), 67 min de travail pour 95 min de budget, 38 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 17 min pour 5 prévues.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
