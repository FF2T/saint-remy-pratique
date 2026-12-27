# Saint-Rémy pratique

Les infos pratiques de la ville, rangées par sujet. La discussion reste dans Signal.

## Essayer la version de recette

Il faut Node 22 et Python 3.

```
npm install
npx playwright install chromium
npm run recette
```

Ouvre ensuite http://localhost:4173. Les données sont fictives et reviennent à zéro à chaque rechargement. Ajoute `?lecteur` à l'adresse pour voir la page comme un habitant.

`npm test` lance tous les contrôles, recette et site public. `npm run secrets` cherche une clé, un lien de groupe ou un numéro de mobile. Il tourne aussi avant chaque commit.

## Organisation

- `app/` : la page qui tourne dans Claude, sans aucune donnée
- `recette/` : le simulateur qui remplace Claude et la base
- `scripts/` : construction de la recette et recherche de secrets
- `site/` : ce que le site public ajoute, avec `publie.json`, la copie des infos validées
- `tests/` : contrôles automatiques

## Site public

https://ff2t.github.io/saint-remy-pratique/

Il est en lecture seule et ne demande aucun compte. `scripts/exporter-public.mjs` prépare `site/publie.json` à partir de la base : toutes les infos validées et les sorties en font partie, sauf celles marquées « Garder dans Claude » (`pv`). Une info « À confirmer » porte la mention « Info non vérifiée ». Chaque envoi sur `main` le remet en ligne si les contrôles passent.

## Données

Quatre collections : `infos`, `sorties`, `attente` (réservée aux relecteurs) et `config`.

Sept rubriques : Transports, Déchets, Commerces (dont bonnes adresses), Services (dont internet, eau, électricité), Écoles, Sécurité, Perdu, trouvé.

Une info : `r` rubrique, `t` titre, `l` lignes, `d` date de l'info, `f` date de fin, `s` source, `u` lien, `b` badge (`o` officiel, `h` confirmé, `c` à confirmer), `a` urgente, `off` retirée.

Une sortie : `d` début, `f` fin, `h` heure, `t` titre, `l` lieu, `v` commune, `k` étiquettes (`g` gratuit, `e` enfants), `n` détail, `s` source, `u` lien.

## Règles

- Aucun message du groupe, nom d'habitant, numéro ou lien d'invitation dans ce dépôt.
- Aucune fonction de discussion : ni commentaire, ni réponse.
- Rien n'est publié sans validation humaine.
- Chaque fiche cite sa source, avec un lien si elle est officielle. Ce qui vient du groupe porte « Groupe Signal Infos Saint Rémy », sans nom ni lien d'invitation.
- Les agents écrivent seulement dans `attente`. Une fiche refusée y reste, masquée (`off`), pour ne pas revenir.

## Limites connues

- Le tri des messages et la lecture d'affiches se testent dans Claude. La recette renvoie une réponse simulée.
- Le site public est une copie. « Publier » et « C'est périmé » lancent la tâche Claude du propriétaire, qui met à jour `site/publie.json`. Un passage de rattrapage a lieu à 12 h 43 et 20 h 43, utile quand un autre relecteur valide.
