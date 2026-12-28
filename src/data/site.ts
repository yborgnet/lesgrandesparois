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
  sogno: 'https://lesgrandsraidsaski.com/topos/sogno-d-eternita-sass-maor/',
};

export const menu = [
  { id: 'voyages', nom: 'Voyages', href: lien('#voyages') },
  { id: 'traversees', nom: 'Traversées', href: lien('traversees/') },
  { id: 'voies', nom: 'Voies ouvertes', href: lien('#voies-ouvertes') },
  { id: 'guide', nom: 'Le guide', href: lien('#guide') },
  { id: 'contact', nom: 'Contact', href: lien('#contact') },
];
