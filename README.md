# Les Grandes Parois

Site d'escalade de Yann Borgnet, construit avec Astro à partir des maquettes « Les Grandes Parois, identité visuelle ».

## Travailler

- `npm install`, puis `npm run dev` pour voir le site en local
- `npm run build` construit le site dans `dist/`
- chaque envoi sur `main` publie le site

## Où modifier quoi

- Accueil : `src/pages/index.astro`
- Traversées, textes et ordre : `src/data/traversees.json`
- Voies ouvertes : `src/pages/voies-ouvertes/` (une page par voie) et la section `#voies-ouvertes` de l’accueil
- Menu, WhatsApp, liens externes : `src/data/site.ts`
- Couleurs, tailles, mise en page : `src/styles/site.css` (ordinateur à partir de 900 px)
- Dessins : `src/svg/`, une version `-ordi` et une version `-mobile` par dessin. Dessins retirés du site : `archives/`

## Domaine

Le site est servi sur https://lesgrandesparois.com/ (Settings > Pages, DNS chez OVH). `BASE_PATH: /` dans `.github/workflows/deploy.yml` active aussi le référencement et le plan du site ; toute autre valeur remet les pages en `noindex`.

## Voies ouvertes et voyages

- `src/data/voies/` : données des voies, copiées telles quelles de `lgrs-site/src/data/topos` (mêmes types), affichées par `src/components/Voie.astro`.
- `src/pages/voyages/sardaigne.astro` : voyage repris de l'ancien site, programmé à l'automne 2027.
- `src/pages/voyages/jordanie.astro` : voyage de l’automne 2027, un départ et deux programmes (découverte, expert). Le récit de 2016 reste à part.
- `src/pages/voyages/dolomites.astro` : voyage sur mesure, deux projets au choix (traversée Detassis, trois grandes parois). Trois parois : programme de 7 jours et tarifs de Yann. Traversée Detassis : 5 jours dont 4 de grimpe. Dates à compléter. Tarifs Detassis dans `tarifDetassis` (`src/data/site.ts`), voies masterclass marquées `master` dans `src/data/detassis.json`, liste à valider par Yann.
- `outils/dessins.py` : régénère les dessins de Sogno d’eternità, d’Ultimo Valzer, de Last chance tourism et des camps sardes.
- Photos dans `public/photos/`, en deux tailles.

## Récits de traversée

- `src/pages/traversees/x-sierra-californie-2016.astro` et `x-aste-dolomites-2017.astro`, styles communs dans `src/styles/recit.css`, textes dans `src/data/x-sierra.json` et `x-aste.json`.
- Règle : les textes sont ceux de Yann, repris tels quels. On corrige l’orthographe, on ne réécrit pas.

## Récits montés par `Recit.astro`

Livanos, Alpine Line, Fiz, Glacier Noir, Bonatti et Bornes viennent de `src/data/recits.json` (textes de Yann, orthographe seule corrigée). X-Cassin : `src/data/x-cassin.json` et `x-cassin.photos.json`.

Les récits de voyage Jordanie 2016 et Tchad 2017 (`src/pages/voyages/`) passent par le même composant, avec `rubrique: 'voyages'`, `citation` et `suite` dans `recits.json`.

## Portfolio

`src/components/Portfolio.astro` ferme les récits, les ouvertures et la Sardaigne : photos entières, jamais recadrées, rangées justifiées. L’ordre de la liste est l’ordre d’affichage ; y mettre une sélection, sans doublon avec le récit.

Crédits photo : `src/data/credits.ts` donne l’auteur de chaque photo ; le © s’affiche en plein écran et, si la photo n’est pas de Yann, sous l’image.

## Checklists

`src/data/checklist-glace.ts` contient la checklist cascade de glace, en français et en anglais. Pages : `/checklists/cascade-de-glace/` et `/en/checklists/ice-climbing/`. Elles ne sont pas dans le menu, le lien s’envoie aux clients.
