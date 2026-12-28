# Les Grandes Parois

Site d'escalade de Yann Borgnet, construit avec Astro à partir des maquettes « Les Grandes Parois, identité visuelle ».

## Travailler

- `npm install`, puis `npm run dev` pour voir le site en local
- `npm run build` construit le site dans `dist/`
- chaque envoi sur `main` publie le site

## Où modifier quoi

- Accueil : `src/pages/index.astro`
- Traversées, textes et ordre : `src/data/traversees.json`
- Oltre l'invisibile : `src/pages/voies-ouvertes/oltre-l-invisibile.astro`
- Menu, WhatsApp, liens externes : `src/data/site.ts`
- Couleurs, tailles, mise en page : `src/styles/site.css` (ordinateur à partir de 900 px)
- Dessins : `src/svg/`, une version `-ordi` et une version `-mobile` par dessin

## Domaine

Le site est servi sur https://lesgrandesparois.com/ (Settings > Pages, DNS chez OVH). `BASE_PATH: /` dans `.github/workflows/deploy.yml` active aussi le référencement et le plan du site ; toute autre valeur remet les pages en `noindex`.
