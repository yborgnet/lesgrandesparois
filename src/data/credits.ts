/** Auteur de chaque photo, d'après le dossier d'origine sur le disque de Yann ou le nom du fichier.
 *  Le © s'affiche en plein écran pour toutes les photos, et sous la photo quand elle est de quelqu'un d'autre.
 *  « Coll. Yann Borgnet » : l'auteur exact n'est pas connu (photo de cordée, drone, téléphone). */
const YANN = 'Yann Borgnet', COLL = 'Coll. Yann Borgnet';
const regles: [RegExp, string][] = [
  [/alpine-line-2015-(approche-paglia-orba|sommet-du-monte-cinto|pentes-enneigees|ski-de-randonnee-corse|bivouac-au-sommet-du-crozzon|yann-borgnet-paglia|descente-a-skis-dans-la-foret|supermaria|tours-de-la-brenta)/, 'Yoann Joly'],
  [/alpine-line-2015-(vallon-du-refuge|vers-le-refuge|depart-pour-corte)/, 'Anne Delègue'],
  [/bornes-2010-.*-p1030\d+/, 'Alain Borgnet'],
  [/\/(bornes-2010|bonatti-2010)\//, 'Yann Borgnet et Christophe Dumarest'],
  [/\/x-cassin\//, 'Yann Borgnet et Anaïs Aquioupou'],
  [/sass-maor-(supermatita-premieres-longueurs|relais-6-marco|dalles-compactes-longueur-8|vire-mediane|longueur-16|longueur-20|refuge-del-velo-bieres)/, 'Marco Gianola'],
  [/\/(x-sierra|fiz-2012|glacier-noir-2011|sardaigne)\//, COLL],
  [/lct-(la-goulotte-a-l-ombre|une-cordee-dans-la-paroi|sous-le-couloir|au-bord-de-la-glace|deux-piolets|glace-et-rocher|un-pas-a-la|piolet-leve|appuis-sur|une-silhouette|sous-l-aiguille|piolets-au-pied|allonge-sur|le-long-de|au-dessus-de-la-corde|le-geste|la-paroi-au|un-filet|deux-alpinistes|plongee|main-levee|traversee-du|au-cur|vue-verticale|au-centre|piolet-haut|crampons-de-part|une-goulotte|glace-verticale)/, COLL],
];
export const credit = (src: string) => regles.find(([r]) => r.test(src))?.[1] ?? YANN;
/** Auteur à écrire sous la photo : seulement quand Yann n'en est pas (les crédits partagés sont en bas de page). */
export const autre = (src: string) => { const c = credit(src); return c.includes(YANN) ? undefined : c; };
