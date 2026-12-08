# Site académique de Clément Maradei

Le site statique est servi à l’adresse <https://clementmaradei.github.io/> par GitHub Pages. Les deux pages sont à la racine du dépôt.

## Prévisualiser

Depuis la racine du dépôt, lancer `python3 -m http.server 8000 --bind 127.0.0.1`, puis ouvrir <http://127.0.0.1:8000/> pour l’anglais ou <http://127.0.0.1:8000/index_fr.html> pour le français. Les deux pages partagent le choix de thème sur cette adresse. Pour revenir à la préférence système, effacer la clé `theme` du stockage local du site dans le navigateur.

## Mettre à jour le contenu

- Modifier `index.html` et `index_fr.html` ensemble. Les styles sont dans `css/site.css` et la gestion du thème dans `js/theme.js`.
- Les diapositives de soutenance sont dans `soutenance.pdf`. Ajouter le lien vers le manuscrit dans la rubrique de thèse (`#thesis`) des deux pages dès qu’une version publique est disponible.
- Ajouter le lien vers le CV dans la liste `profile-links` des deux pages quand une version publique est disponible.

## Publier après relecture

Le dépôt suit `origin/main`. Dans **Settings → Pages**, vérifier que la source de publication existante est bien la branche `main` à la racine `/ (root)`. Après validation locale, depuis la racine du dépôt, enregistrer et pousser les changements.

```sh
git add -A
git commit -m "Refondre le site académique"
git push origin main
```

Le déploiement **pages build and deployment** apparaît dans l’onglet **Actions** du dépôt.
