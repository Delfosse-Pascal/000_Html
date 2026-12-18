# 000_Html — 36 outils CSS interactifs de csstools.io, en français et hors ligne

Sélection des **36 outils interactifs** du site [csstools.io](https://csstools.io) :
générateurs, convertisseurs, minificateurs et validateurs. Ils sont traduits en français et
fonctionnent dans le navigateur, sans serveur ni connexion internet. Seuls les outils qui
produisent un résultat ont été gardés, pas les pages d'information.

Version complète (accueil, blog, nuanciers, pages légales) :
[000_Css_Full](https://github.com/Delfosse-Pascal/000_Css_Full).

## Démarrage

1. Téléchargez le dépôt (bouton **Code → Download ZIP**) ou clonez-le :
   ```
   git clone https://github.com/Delfosse-Pascal/000_Html.git
   ```
2. Ouvrez **`index.html`** dans votre navigateur (double-clic).
3. Choisissez un outil sur la page d'accueil, avec la recherche ou dans le menu ☰.
   Vous pouvez aussi ouvrir directement `nom-de-l-outil/nom-de-l-outil.html`.

Aucune installation n'est nécessaire.

## Structure

```
000_Html/
├── index.html            page d'accueil (point d'entrée)
├── fonts.css, fonts/     polices de l'accueil
├── notifications.js      dépendances de l'accueil
├── email-decode.min.js
├── menus-pascal.css/.js  les 3 menus du haut de chaque page
├── musique/              lecteur de musique (index.html ; morceaux .mp3 en local seulement)
├── _rapport.csv          rapport de génération (source, fichiers copiés)
├── gradient/             un dossier par outil
│   ├── gradient.html
│   ├── fonts.css
│   └── notifications.js
└── …                     35 autres outils sur le même modèle
```

Chaque dossier d'outil est autonome. Il contient sa page et les fichiers dont elle a
besoin, et ses liens mènent vers les autres outils et vers l'accueil (`../index.html`).

## Les outils

**Dégradés et couleurs**
- [Dégradé](gradient/gradient.html) · [Bordure dégradée](gradient-border/gradient-border.html) · [Texte dégradé](gradient-text/gradient-text.html) · [Palette de couleurs](color-palette/color-palette.html)

**Ombres et effets**
- [Box Shadow](box-shadow/box-shadow.html) · [Drop Shadow](drop-shadow/drop-shadow.html) · [Text Shadow](text-shadow/text-shadow.html) · [Texte néon](neon-text/neon-text.html) · [Glassmorphism](glassmorphism/glassmorphism.html) · [Neumorphism](neumorphism/neumorphism.html) · [Filtres CSS](css-filter/css-filter.html)

**Formes et mise en page**
- [Border Radius](border-radius/border-radius.html) · [Clip Path](clip-path/clip-path.html) · [Triangles CSS](css-triangle/css-triangle.html) · [Flexbox](flexbox/flexbox.html) · [Générateur de grille](grid-generator/grid-generator.html) · [Motifs CSS](css-pattern/css-pattern.html) · [Barre de défilement](scrollbar/scrollbar.html) · [Typographie fluide](fluid-typography/fluid-typography.html)

**Animation et mouvement**
- [Animations](animations/animations.html) · [Transitions CSS](css-transition/css-transition.html) · [Transformations CSS](css-transform/css-transform.html) · [Cubic Bezier](cubic-bezier/cubic-bezier.html) · [Loaders CSS](css-loader/css-loader.html)

**Composants**
- [Générateur de boutons](button-generator/button-generator.html) · [Infobulles CSS](css-tooltip/css-tooltip.html)

**Code : convertir, minifier, valider**
- Minificateurs : [CSS](css-minifier/css-minifier.html) · [HTML](html-minifier/html-minifier.html) · [JavaScript](js-minifier/js-minifier.html) · [JSON](json-minifier/json-minifier.html)
- Validateurs : [CSS](css-validator/css-validator.html) · [HTML](html-validator/html-validator.html) · [JavaScript](js-validator/js-validator.html)
- Convertisseurs : [SCSS → CSS](scss-converter/scss-converter.html) · [Tailwind → CSS](tailwind-converter/tailwind-converter.html) · [Visualiseur HTML](html-viewer/html-viewer.html)

## Les menus du haut de chaque page

Chaque page commence par trois barres, sur le modèle des autres sites de Pascal :

1. **Menu principal** : Accueil et liens vers les autres sites (Menu Rapide, Aléatoire,
   Bannières, Musique, Arts, Vidéos…).
2. **Réseaux sociaux** : Pinterest, Flickr, Tumblr, X et YouTube. Les icônes sont intégrées,
   sans chargement externe.
3. **Barre d'outils** :
   - **♫ Musique** ouvre le lecteur `musique/index.html` dans une petite fenêtre ;
   - **Police** change la police des menus ;
   - **⌂ Accueil** ramène à l'accueil ;
   - **Clair / Sombre** change le thème de toute la page, en accord avec le bouton de thème du site.

## Ce qui a été fait par rapport au site d'origine

- **Hors ligne** : les liens et les dépendances (feuilles de style, scripts, polices)
  pointent vers des fichiers locaux. Les traceurs (Google Analytics, AdSense) ont été retirés.
- **Traduction française** : textes, boutons, messages, infobulles et aide sont en
  français. Le code CSS/HTML/JS présenté ou généré par les outils n'a pas été modifié ;
  il est identique à celui du site d'origine.
- **Lisibilité** : contrastes corrigés selon le niveau WCAG AA (≥ 4,5:1 pour le texte,
  ≥ 3:1 pour les icônes et grands textes) dans les thèmes sombre et clair. Le correctif
  se trouve dans la balise `<style id="fr-contraste">` de chaque page.
- **Pages retirées** : la page « À propos » et ses liens ont été supprimés.
- **Pages absentes de ce dépôt** : nuanciers, blog, référence, contact, conditions,
  confidentialité, collection de dégradés et versions dans d'autres langues. Elles
  s'ouvrent sur csstools.io en ligne.

Restent volontairement en anglais : les noms de couleurs, les mots-clés CSS et quelques
messages techniques des validateurs.

## Ce qui n'est pas dans ce dépôt

Les fichiers suivants sont exclus par le [`.gitignore`](.gitignore) :

- **Images, PDF, vidéos, archives, musique et livres numériques.** Sont concernés les
  morceaux `.mp3` du lecteur et l'icône d'onglet `favicon.svg`. Sur une copie issue de
  GitHub, le lecteur de musique est donc vide.
- **Tout sous-dossier au-delà du 1er niveau**, c'est-à-dire le dossier `fonts/` de chaque
  outil. Les outils fonctionnent normalement, mais avec une police de secours du système.
  Seul l'accueil garde ses polices.

## Régénération

Les pages sont produites à partir de la copie du site faite avec Cyotek WebCopy. Les
scripts se trouvent dans le dossier `_tools` du dossier parent et ne font pas partie de
ce dépôt :

```
python -I _tools/make_drawers.py . --accueil index
python -I _tools/traduire.py apply 000_Html
```

- **`garder.txt`** donne la liste des outils gardés et l'accueil.
- **`make_drawers.py`** crée les dossiers, copie les dépendances et réécrit les liens. Il
  retire aussi les traceurs et les liens « À propos », et injecte le correctif de
  contraste et les menus.
- **`traduire.py`** applique la traduction française à partir des dictionnaires `fr.json`
  et `fr_js.json`.

Le lecteur `musique/index.html` est écrit à la main. Il faut le refaire si vous ajoutez
des morceaux.

## Crédits

Contenu, outils et code d'origine : [csstools.io](https://csstools.io), propriété de
leurs auteurs. Ce dépôt est une copie personnelle traduite, faite pour un usage hors
ligne. Pour la version à jour, consultez le site d'origine.
