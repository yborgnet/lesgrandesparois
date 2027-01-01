/** Auteur de chaque photo, d'après le dossier d'origine sur le disque de Yann ou le nom du fichier.
 *  Le © s'affiche en plein écran pour toutes les photos, et sous la photo quand elle est de quelqu'un d'autre. */
const YANN = 'Yann Borgnet';
const regles: [RegExp, string][] = [
  // Mathis Dumas : son logo reste sur l'image, pas de retouche ni de recadrage.
  [/-mathis-dumas-/, 'Mathis Dumas'],
  [/alpine-line-2015-(approche-paglia-orba|sommet-du-monte-cinto|pentes-enneigees|ski-de-randonnee-corse|bivouac-au-sommet-du-crozzon|yann-borgnet-paglia|descente-a-skis-dans-la-foret|supermaria|tours-de-la-brenta|arete-de-neige)/, 'Yoann Joly'],
  [/alpine-line-2015-(vallon-du-refuge|vers-le-refuge|depart-pour-corte|decollage-en-parapente)/, 'Anne Delègue'],
  // Tchad : Thomas Ferrandi tient l'appareil quand Yann est sur la photo.
  [/tchad-ennedi-2017\/tchad-2017-(coiffeur-n-djamena)-[gp]\./, 'Thomas Ferrandi'],
  [/bornes-2010-.*-p1030\d+/, 'Alain Borgnet'],
  [/\/(bornes-2010|bonatti-2010)\//, 'Yann Borgnet et Christophe Dumarest'],
  [/\/islande-2016\/.*-clouet-[gp]\./, 'Aymeric Clouet'],
  [/\/islande-2016\/.*-batoux-[gp]\./, 'Philippe Batoux'],
  [/\/islande-2016\/.*-daudet-[gp]\./, 'Lionel Daudet'],
  [/\/trelod-2012\/.*-georges-[gp]\./, 'Raphaël Georges'],
  [/chili-2019-.*-lara-amoros-[gp]\./, 'Lara Amoros'],
  [/chili-2019-.*-bruno-sourzac-[gp]\./, 'Bruno Sourzac'],
  [/chili-2019-.*-par-lara-ou-bruno-[gp]\./, 'Lara Amoros ou Bruno Sourzac'],
  [/caucase-2019-.*-iris-dumas-[gp]\./, 'Iris Dumas'],
  [/\/caucase-2019\//, 'Yann Borgnet et Iris Dumas'],
  [/\/x-cassin\//, 'Yann Borgnet et Anaïs Aquioupou'],
  [/sass-maor-(supermatita-premieres-longueurs|relais-6-marco|dalles-compactes-longueur-8|vire-mediane|longueur-16|longueur-20|refuge-del-velo-bieres)/, 'Marco Gianola'],
];
export const credit = (src: string) => regles.find(([r]) => r.test(src))?.[1] ?? YANN;
/** Auteur à écrire sous la photo : seulement quand Yann n'en est pas (les crédits partagés sont en bas de page). */
export const autre = (src: string) => { const c = credit(src); return c.includes(YANN) ? undefined : c; };
