/** Checklist cascade de glace. Chaque ligne : [français, anglais], précision facultative de la même façon. */
type Bilingue = [fr: string, en: string];
export interface Ligne { id: string; nom: Bilingue; note?: Bilingue }
export interface Groupe { titre: Bilingue; note?: Bilingue; lignes: Ligne[] }

export const groupes: Groupe[] = [
  {
    titre: ['Pour grimper', 'Climbing gear'],
    lignes: [
      { id: 'piolets', nom: ['Deux piolets de glace', 'Two technical ice axes'], note: ['Lames affûtées, protections pour le transport', 'Sharp picks, with covers for travel'] },
      { id: 'crampons', nom: ['Crampons à pointes avant', 'Crampons with front points'], note: ['Réglés sur vos chaussures, avec antibottes', 'Already fitted to your boots, with anti-balling plates'] },
      { id: 'chaussures', nom: ['Chaussures d’alpinisme rigides et chaudes', 'Stiff, warm mountaineering boots'], note: ['Compatibles avec vos crampons', 'Compatible with your crampons'] },
      { id: 'casque', nom: ['Casque', 'Helmet'] },
      { id: 'baudrier', nom: ['Baudrier', 'Harness'], note: ['Réglable par-dessus les couches chaudes', 'Adjustable over warm layers'] },
      { id: 'descendeur', nom: ['Descendeur et deux mousquetons à vis', 'Belay and abseil device, two locking carabiners'] },
      { id: 'longe', nom: ['Longe avec mousqueton à vis', 'Lanyard with a locking carabiner'] },
    ],
  },
  {
    titre: ['Avalanche', 'Avalanche kit'],
    note: ['Si vous n’en avez pas, dites-le-moi avant la sortie.', 'If you don’t have any of this, let me know before the day.'],
    lignes: [
      { id: 'dva', nom: ['DVA', 'Avalanche beacon'], note: ['Trois antennes, piles vérifiées', 'Three antennas, batteries checked'] },
      { id: 'pelle', nom: ['Pelle', 'Shovel'] },
      { id: 'sonde', nom: ['Sonde', 'Probe'] },
    ],
  },
  {
    titre: ['Vêtements', 'Clothing'],
    note: ['On a chaud à la marche et froid au relais. Mieux vaut plusieurs couches fines, sans coton.', 'You will be warm walking and cold at the belays. Bring several thin layers, no cotton.'],
    lignes: [
      { id: 'sous-couche', nom: ['Sous-couche respirante, haut et bas', 'Breathable base layer, top and bottom'] },
      { id: 'polaire', nom: ['Polaire ou veste légère', 'Fleece or light mid layer'] },
      { id: 'veste', nom: ['Veste imperméable à capuche', 'Waterproof jacket with a hood'], note: ['La capuche doit passer sur le casque', 'The hood must fit over your helmet'] },
      { id: 'pantalon', nom: ['Pantalon de montagne déperlant ou imperméable', 'Water-resistant or waterproof mountain trousers'] },
      { id: 'doudoune', nom: ['Grosse doudoune à capuche', 'Warm insulated jacket with a hood'], note: ['Pour les relais', 'For the belays'] },
      { id: 'tete', nom: ['Bonnet fin et tour de cou', 'Thin hat and neck warmer'], note: ['Le bonnet doit passer sous le casque', 'The hat must fit under your helmet'] },
      { id: 'chaussettes', nom: ['Chaussettes chaudes', 'Warm socks'] },
    ],
  },
  {
    titre: ['Mains', 'Hands'],
    note: ['Les gants se mouillent vite sur la glace. Prenez trois paires.', 'Gloves get wet quickly on ice. Bring three pairs.'],
    lignes: [
      { id: 'gants-fins', nom: ['Gants fins pour l’approche', 'Thin gloves for the approach'] },
      { id: 'gants-grimpe', nom: ['Gants imperméables et précis pour grimper', 'Waterproof gloves with good dexterity for climbing'] },
      { id: 'gants-chauds', nom: ['Gants très chauds ou moufles pour les relais', 'Very warm gloves or mittens for the belays'] },
    ],
  },
  {
    titre: ['Dans le sac', 'In your pack'],
    lignes: [
      { id: 'sac', nom: ['Sac à dos de 30 à 40 litres', '30 to 40 litre backpack'] },
      { id: 'frontale', nom: ['Lampe frontale chargée', 'Headlamp, fully charged'] },
      { id: 'lunettes', nom: ['Lunettes de soleil et crème solaire', 'Sunglasses and sunscreen'] },
      { id: 'boisson', nom: ['Thermos de boisson chaude et eau', 'Thermos with a hot drink, plus water'], note: ['Un litre au total au minimum', 'At least one litre in total'] },
      { id: 'repas', nom: ['Pique-nique et en-cas', 'Lunch and snacks'], note: ['Faciles à manger avec des gants', 'Easy to eat with gloves on'] },
      { id: 'survie', nom: ['Couverture de survie', 'Emergency blanket'] },
      { id: 'papiers', nom: ['Téléphone chargé, pièce d’identité, assurance secours', 'Charged phone, ID, rescue insurance details'], note: ['Indispensable si nous passons une frontière', 'Essential if we cross a border'] },
    ],
  },
  {
    titre: ['La veille', 'The day before'],
    lignes: [
      { id: 'essai', nom: ['Essayer les crampons sur les chaussures', 'Try your crampons on your boots'] },
      { id: 'piles', nom: ['Vérifier le DVA et la frontale', 'Check your beacon and headlamp'] },
      { id: 'manque', nom: ['Me dire ce qui vous manque', 'Tell me what you are missing'] },
      { id: 'rechange', nom: ['Préparer un sac de vêtements secs pour la voiture', 'Pack dry clothes to leave in the car'] },
    ],
  },
];

export const textes = {
  titre: ['Cascade de glace', 'Ice climbing'],
  sur: ['Checklist matériel', 'Kit checklist'],
  chapeau: ['Tout ce qu’il faut pour une journée en cascade de glace.', 'Everything you need for a day on the ice.'],
  aide: ['Cochez au fur et à mesure, vos coches restent sur votre appareil.', 'Tick items off as you go. Your ticks stay on your device.'],
  guide: ['Ce que j’apporte', 'What I bring'],
  guideTexte: ['Les cordes, les broches à glace, les dégaines, le matériel de relais et la trousse de secours.', 'Ropes, ice screws, quickdraws, belay gear and the first aid kit.'],
  manque: ['Il vous manque quelque chose ?', 'Missing something?'],
  whatsapp: ['M’écrire sur WhatsApp', 'Message me on WhatsApp'],
  effacer: ['Tout décocher', 'Clear all'],
  autre: ['English version', 'Version française'],
  description: ['Checklist matériel pour une journée en cascade de glace avec Yann Borgnet, guide de haute montagne.', 'Kit checklist for a day of ice climbing with Yann Borgnet, mountain guide.'],
} satisfies Record<string, Bilingue>;
