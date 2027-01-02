const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** Chemin interne, quel que soit le dossier où le site est servi. */
export const lien = (chemin = '') => base + chemin.replace(/^\//, '');

/** Tant que le site n'est pas à la racine du domaine, il reste hors des moteurs de recherche. */
export const enLigne = base === '/';

export const liens = {
  whatsapp: 'https://wa.me/33689295826',
  lettre: 'https://lesgrandsraidsaski.com/newsletter/',
  cgv: 'https://lesgrandsraidsaski.com/cgv/',
  raids: 'https://lesgrandsraidsaski.com/',
};

/** Lien WhatsApp avec un premier message déjà écrit, que le visiteur peut modifier. */
export const ecrire = (message: string) => `${liens.whatsapp}?text=${encodeURIComponent(message)}`;

export const menu = [
  { id: 'voyages', nom: 'Voyages', href: lien('#voyages') },
  { id: 'traversees', nom: 'Traversées', href: lien('traversees/') },
  { id: 'voies', nom: 'Ouvertures', href: lien('#voies-ouvertes') },
  { id: 'guide', nom: 'Le guide', href: lien('#guide') },
  { id: 'contact', nom: 'Contact', href: lien('#contact') },
];

/** Traversée Detassis, encadrement seul (Yann, 2 janv. 2027). `grimpe` : par jour, pour 1 puis 2 clients ;
 *  `autre` : jour de voyage ou de marche ; `master` : supplément par voie engagée (`master` dans detassis.json), pour la cordée. */
export const tarifDetassis = { grimpe: [600, 800], autre: 500, master: 300 };
