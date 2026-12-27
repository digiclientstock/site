# Site DigiGestion

- Tout s'écrit dans `_source/site.html` (textes, style, scripts), `_source/pages.json` (titre et description de chaque page pour Google) et `langue/*.json`. Ensuite : `python3 outils/generer_site.py`, puis committer le tout (`-v` liste les textes sans traduction).
- Fabriqués, ne jamais modifier à la main : `index.html`, les dossiers `tarifs/`, `scan/`… `en/`, `darija/`, `404.html`, `site.css`, `js/`, `sitemap.xml`, `llms.txt`. Le script s'arrête s'il en trouve un modifié : reporter la modification dans `_source/`, puis `--force`.
- Une adresse par partie du site : chaque `<section class="page" data-page="tarifs">` devient `/tarifs/`, `/en/tarifs/`, `/darija/tarifs/`. Dans la source, un lien s'écrit `href="#tarifs"` : le script met la vraie adresse. Nouvelle partie = une section + une entrée dans `pages.json`.
- Un script ne tourne que si ses éléments sont sur la page : tester leur présence avant de s'en servir.
- Un texte français changé doit aussi changer de clé dans `langue/en.json` et `langue/ary.json`, sinon il reste en français dans les deux autres langues.
- Nouvelle version du logiciel : bloc « GUIDE DE DIGIGESTION », fiches `DIGI_KB`, section `#nouveautes`, réponse « quoi de neuf » et `softwareVersion` se changent dans `_source/site.html`. Prix changés : aussi `_source/pages.json`, `_source/presentation.txt` et les messages WhatsApp.
- `google4dbb73af6ce596b7.html` prouve à Google que le site est à Ali (Search Console) : ne pas le supprimer.
- Chemins absolus (`/img/…`, `/video/…`, `/langue/…`).
- Écrire « DigiGestion », jamais « Digi » seul (sauf les vrais chemins de fichiers). L'application téléphone s'appelle « DigiGestion » (ancien nom : Digi Scan).
- `version.json` et `telechargement/` servent aux mises à jour des clients : n'y toucher que pour publier une version.
- Design (revu le 27/12/2026) : pas d'étiquette au-dessus des titres, pas de rangées de petites cartes identiques, pas de texte en dégradé. Les captures doivent rester lisibles sur téléphone (classe `glisse`, posée par le script). Accueil, `#nouveautes` : quatre nouveautés en grand au plus, les autres dans le `<details class="plus">`.
