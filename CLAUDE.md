# Site DigiGestion

- `index.html` est la page française et la seule à modifier. `en/index.html` et `darija/index.html` sont fabriquées : après chaque changement de `index.html` ou de `langue/*.json`, lancer `python3 outils/generer_langues.py` et committer le résultat (`-v` liste les textes sans traduction).
- Un texte français changé doit aussi changer de clé dans `langue/en.json` et `langue/ary.json`, sinon il reste en français dans les deux autres pages.
- Chemins absolus (`/img/…`, `/video/…`, `/langue/…`) : la même page est servie à trois adresses.
- Écrire « DigiGestion », jamais « Digi » seul (sauf « Digi Scan » et les vrais chemins de fichiers).
- `version.json` et `telechargement/` servent aux mises à jour des clients : n'y toucher que pour publier une version.
