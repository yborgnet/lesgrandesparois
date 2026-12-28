# Les Grandes Parois

Site d'escalade de Yann Borgnet, construit avec Astro à partir des maquettes « Les Grandes Parois, identité visuelle ».

## Travailler

- `npm install`, puis `npm run dev` pour voir le site en local
- `npm run build` construit le site dans `dist/`
- chaque envoi sur `main` publie l'aperçu GitHub Pages

## Où modifier quoi

- Accueil : `src/pages/index.astro`
- Traversées, textes et ordre : `src/data/traversees.json`
- Oltre l'invisibile : `src/pages/voies-ouvertes/oltre-l-invisibile.astro`
- Menu, WhatsApp, liens externes : `src/data/site.ts`
- Couleurs, tailles, mise en page : `src/styles/site.css` (ordinateur à partir de 900 px)
- Dessins : `src/svg/`, une version `-ordi` et une version `-mobile` par dessin

## Passer sur lesgrandesparois.com

1. Mettre `BASE_PATH: /` dans `.github/workflows/deploy.yml`.
2. Déclarer le domaine dans Settings > Pages, puis régler les DNS chez OVH.

Tant que `BASE_PATH` n'est pas `/`, toutes les pages sont en `noindex`.
