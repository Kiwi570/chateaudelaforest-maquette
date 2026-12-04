# Château de Laforest · maquette v1

Maquette de présentation du nouveau site du Château de Laforest (Thizy-les-Bourgs, Beaujolais Vert), d'après le site actuel www.chateaudelaforest.com.
Adresse prévue : https://chateaudelaforest-maquette.vercel.app

- Direction « Les pierres du fort » : fond pierre, bandes vert cèdre, accent rouge gamay ; Gloock (titres) et Hanken Grotesk (texte), hébergées avec le site.
- Pages : accueil, Le château, Mariages et réception, Hébergements, Carte cadeau, Contact, et la page 404.
- Moment de l'accueil : au défilement, les pierres de l'ancien château-fort tombent puis bâtissent les deux tours et leur douve, au fil de cinq dates.
- Site statique généré : `node outils/generer.mjs` écrit les pages à partir de `donnees/` (textes dans `donnees/textes/fr.json`) et de `source/pages/`. Ne jamais modifier les pages HTML à la main.

## Informations à fournir par le client (à compléter)

| Élément | Où | État |
|---|---|---|
| Mentions légales (raison sociale, SIRET, directeur de publication) | pied de page | à compléter |
| Politique de confidentialité (RGPD) | pied de page, formulaire de contact | à compléter |
| Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse des conditions d'utilisation de Vercel, vérifiée le 3 décembre 2026) | mentions légales | à compléter |
| Assurances et numéro de déclaration des chambres d'hôtes, s'il y a lieu | mentions légales | à compléter |
| Crédits : photographies de mariage « Les Deux Grands » (repris du site actuel) ; 3 illustrations générées par IA (panier du matin, sauna, verre de vin), marquées « Illustration générée » | pied de page, images | à garder |
| Durée de validité et conditions de la carte cadeau | page Carte cadeau | à compléter |
| Correspondance entre les montants de la carte cadeau (175, 210, 250, 275, 300 €) et les nuits offertes | page Carte cadeau | à compléter |

## Retiré ou remplacé faute d'information

- Tarifs des mariages et réceptions : absents du site actuel, aucun prix n'est affiché ; la page invite à demander une date.
- Capacités assis et debout, superficie des salles : absentes ; seules les capacités par saison (150 et 75 invités) sont reprises.
- Horaires d'accueil : absents, aucun statut « ouvert maintenant » n'est affiché.
- Témoignages et avis : aucun texte d'avis n'est repris (seuls les badges Wedding Awards, 1001 Salles, Mille et une listes, Booking.com 9,8 sur 10 et Superhost Airbnb, présents sur le site actuel).
- Nombre minimal de nuits des maisons : absent.

## Points à vérifier avec le client (incohérences du site actuel)

- Les chambres Jalisco et Chrystal sont-elles dans les deux tours bâties avec les pierres du château-fort ? La maquette ne l'affirme pas.
- Date de destruction de la place forte : XVIIe siècle (page Le château) ou après la Révolution (citation de M. de la Rochette). La maquette reprend le XVIIe siècle, comme la page.
- Tours « du XVIe siècle » (page des chambres) et tours bâties avec les pierres d'un fort détruit au XVIIe siècle : à concilier.
- Distances différentes selon les pages : 50 ou 55 minutes de Lyon, 15 ou 20 minutes de Roanne.
- Nom écrit « Laforest », « La Forest » et « La Foret » ; balise de titre « Rhône Alpes (59) » sur la page des hébergements de charme (le Rhône est le 69).
- Années des Wedding Awards : le texte cite 2023 et 2025, le badge affiché montre 2026.
- Photos à confirmer : la façade de pierre utilisée pour la Maison Jappeloup, et la salle sous charpente utilisée pour l'ancien pressoir.
- Boutons de réservation mal libellés sur le site actuel (« Spa privatif en amoureux » sur la Maison Jappeloup, « jacuzzi privatif » sur le Quito, qui n'en a pas).

## À la mise en ligne définitive

Retirer : la consigne `noindex` (balise robots dans `source/gabarits/commun.mjs`, en-tête X-Robots-Tag dans `vercel.json`), le formulaire et l'achat de carte cadeau simulés (à brancher sur la vraie messagerie et la vraie boutique), les mentions « à compléter » du pied de page une fois les informations fournies.
Garder : la mention « Illustration générée » sur les trois images créées par IA.

## Dossiers

`donnees/` textes et données · `source/` gabarits et pages · `assets/` styles, scripts, images, polices · `_audit/` audit automatique et son rapport · `_suivi/` relevé du site, directions, document Grok, planches de travail · `recu/` images d'origine du site et de Grok · `plan-images.json` plan des images (pipeline de la bibliothèque).
