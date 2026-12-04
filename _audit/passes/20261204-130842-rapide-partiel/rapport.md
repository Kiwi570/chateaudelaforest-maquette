# Rapport d’audit

Projet : `chateaudelaforest-maquette` · 04/12/2026 14:10:31 · 2 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison (étapes : fichiers, parcours)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261204-130842-rapide-partiel` · version ?v=3
- Échecs : **1**
- À regarder : **0**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (9), liens vers la page en cours (1), changements de hauteur (1), parcours du projet (1)

## Passes de cette version (?v=3)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261204-124934-standard-cible | standard | / | toutes | 0 | 2 | 1 | complet |
| 20261204-125710-standard-cible | standard | / | toutes | 0 | 3 | 1 | complet |
| 20261204-130325-rapide | rapide | toutes | toutes | 1 | 1 | 1 | échecs |
| **20261204-130842-rapide-partiel** (celle-ci) | rapide | toutes | fichiers, parcours | 1 | 0 | 0 | échecs |

## Échecs

### lien profond (1)

- **lien profond** — `/ → /le-chateau#histoire` — section pas en haut de l'écran (687 px) _(390×844 lien profond)_

## À regarder

Rien.

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=3
- Journal v3 : 1 étape(s) notée(s), 21 min de travail pour 30 min de budget, 0 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,parcours
```
