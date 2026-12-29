/**
 * Ultimo Valzer · Crozzon di Brenta, face Nord-Est (Dolomites de Brenta).
 * Ouverture du 24 au 27 août 2020 par Yann Borgnet et Edoardo Saccaro, sans spit.
 *
 * Sources (Drive de Yann) : « Topo Ultimo Valzer » (français, longueur par longueur),
 * « ULTIMO VALZER » (relazione italienne : cotations, matériel, accès, descente),
 * « Récit Ultimo Valzer long ». Quand les deux topos donnent des cotations différentes,
 * les deux sont indiquées. Dans le topo français, la longueur notée « L3 » après L12 est L13.
 * Récit : orthographe corrigée, passage sur l'accueil au refuge non repris.
 */
import type { TopoPhoto, VoieTopo } from "./types";
import dims from "./ultimo-valzer.dims.json";

const f = (t: string) => ({ fr: t, en: t, it: t });
const P = "/photos/ultimo-valzer/";
const ph = (nom: keyof typeof dims, alt: string, width = dims[nom][0], height = dims[nom][1]): TopoPhoto => ({ src: `${P}${nom}-1600.jpg`, small: { src: `${P}${nom}-800.jpg`, width: dims[nom][2] }, alt: f(alt), caption: f("Ultimo Valzer · ouverture, août 2020"), width, height, textLang: "fr" });

const grandEcart = ph("grand-ecart-mur-orange", "Grimpeur en grand écart dans un mur orange, le baudrier chargé de friends");
const vallee = ph("mur-orange-au-dessus-de-la-vallee", "Grimpeur dans un mur orange, la vallée et les forêts très loin en dessous");
const fissure = ph("premiere-longueur-fissure-large", "Grimpeur dans la fissure large de la première longueur, la face au-dessus");
const murNoir = ph("fissure-et-mur-noir", "Grimpeur dans une fissure entre un mur jaune et une coulée noire");
const duel = ph("duel-de-baiocchi", "Les deux ouvreurs croisent leurs tubes d’un mètre de biscuits au pied d’une paroi, hilares");
const casqueRouge = ph("mur-orange-casque-rouge", "Grimpeur en casque rouge sous un ciel chargé, dans un mur orange");
const dalle = ph("dalle-sous-le-mur-jaune", "Grimpeur au sommet d’une dalle grise, sous le mur jaune déversant et la brume");
const pilier = ph("fil-du-pilier", "Grimpeur au relais sur le fil du pilier, le vide à gauche");
const tortellini = ph("tortellini-au-bivouac", "Préparation des tortellini au bivouac, sous un toit de rocher");
const matelas = ph("matelas-au-bivouac", "Gonflage du matelas sur la vire de bivouac, à la lumière du flash");
const reveil = ph("reveil-au-bivouac", "Réveil dans le duvet sur la vire, le réchaud allumé au premier plan");
const cafe = ph("cafe-au-bivouac", "Au bivouac, mains autour du réchaud, les cordes lovées sur la vire");
const nuages = ph("au-dessus-des-nuages-dans-la-face", "Grimpeur vu d’en haut dans une dalle grise, les nuages montent dans la face");
const cielTraine = ph("mur-orange-sous-le-ciel", "Grimpeur minuscule au sommet d’un grand mur orange, sous un ciel de traîne");
const abri = ph("abri-castiglioni-au-sommet", "L’abri métallique au sommet du Crozzon di Brenta, un des ouvreurs assis dans les rochers à la tombée du jour");
const panorama = ph("bivouac-panorama", "Le bivouac sur la grande vire, face aux sommets à l’ouest de la Brenta");
const petitDej = ph("petit-dejeuner-face-a-la-brenta", "Petit déjeuner sur la vire, assis face aux tours de la Brenta");
const plongee = ph("dalles-vue-plongeante", "Second de cordée vu d’en haut dans les dalles, le pierrier et la forêt très loin en dessous");
const dalleGrise = ph("dalle-grise-en-tete", "Grimpeur en tête dans une dalle grise sculptée, sous le ciel bleu");
const murTrous = ph("mur-a-trous-en-tete", "Grimpeur en tête au pied d’un grand mur gris et orange");
const toits = ph("sous-les-toits", "Grimpeur sous une série de toits, un pilier orange derrière lui");
const traversee = ph("traversee-sous-les-toits", "Grimpeur minuscule au-delà des toits, en route vers le mur orange");

export const ultimoValzer: VoieTopo = {
  type: "voie",
  slug: "ultimo-valzer-crozzon-di-brenta",
  discipline: "terrain-aventure",
  origin: "ouverture",
  updated: "2026-12-28",
  photoHero: grandEcart,
  schema: { ...ph("topo-crozzon-trace-ensemble", "Tracé d’Ultimo Valzer sur la face Nord-Est du Crozzon di Brenta, du pied du pilier au sommet") },
  download: { src: `${P}topo-crozzon-trace-ensemble-1600.jpg`, filename: "topo-ultimo-valzer-crozzon-di-brenta.jpg" },
  sketch: { photo: ph("topo-crozzon-partie-haute-relais", "Partie haute d’Ultimo Valzer : tracé précis et relais"), filename: "topo-ultimo-valzer-partie-haute-relais.jpg" },
  name: f("Ultimo Valzer"),
  subtitle: f("Une ligne droite en face Nord-Est du Crozzon di Brenta, ouverte sans spit"),
  country: f("Italie"),
  massif: f("Dolomites de Brenta"),
  seo: {
    title: f("Ultimo Valzer, Crozzon di Brenta"),
    description: f("Topo et récit d’Ultimo Valzer, voie ouverte en août 2020 par Yann Borgnet et Edoardo Saccaro en face Nord-Est du Crozzon di Brenta : 800 m, 19 longueurs, VIII, sans spit."),
  },
  summit: { name: "Crozzon di Brenta", ele: 3135 },
  lengthM: 800,
  maxGrade: "VIII",
  openedYear: 2020,
  facts: [
    { label: f("Pays"), value: f("Italie (Trentin)") },
    { label: f("Massif"), value: f("Dolomites de Brenta") },
    { label: f("Sommet"), value: f("Crozzon di Brenta, 3 135 m, face Nord-Est") },
    { label: f("Type"), value: f("Grande voie en terrain d’aventure, en grande partie sur un rocher jaune-orangé compact, abrasif et bien prisu") },
    { label: f("Ouverture"), value: f("24 au 27 août 2020, Yann Borgnet et Edoardo Saccaro, sans spit") },
    { label: f("Hauteur"), value: f("800 m, 19 longueurs") },
    { label: f("Difficultés"), value: f("VIII, longueur clé libérée par Edoardo Saccaro (6c+/7a)") },
    { label: f("Équipement en place"), value: f("Voie non équipée, quelques rares pitons laissés. Relais surtout sur friends") },
    { label: f("Matériel"), value: f("Deux jeux de friends jusqu’aux tailles moyennes, deux jeux de microfriends, quelques dégaines longues, sangles pour les lunules") },
    { label: f("Accès"), value: f("Comme pour le Pilier des Français et Super Maria. Départ à droite de la rampe d’attaque facile de Super Maria") },
    { label: f("Voies voisines"), value: f("Pilier des Français (Fréhel, Leprince-Ringuet, 1965), Super Maria (Paganini, Iachelini, Salvaterra, 1987)") },
  ],
  pitches: ([
    ["V+", 55, "Fissure large (V, un pas de V+ au petit surplomb), puis au plus facile jusqu’à une terrasse. Relais sur petits friends."],
    ["V+", 50, "Fissure large en dülfer (V, engagé) jusqu’au sommet d’une grande lame. Petites fissures (V), viser un beau dièdre jaune et le rejoindre par un petit surplomb (V+). Le grimper sur 10 m (V). Relais 4 m à droite, sur une petite vire au fil de l’éperon, petits friends."],
    ["VII+", 30, "Revenir à la fissure de gauche, la suivre sur 10 m (V+). Au niveau d’un ressaut, traverser horizontalement (VII+) dans une dalle noire à trous, juste sous un petit toit (alien jaune, un piton avec cordelette assez bas dans la traversée). Passer le fil du pilier et rejoindre le dièdre. Relais 3 m sous un petit toit, un piton."],
    ["VI+/VII-", 50, "Grimper sous le toit, traverser à droite (VI-), puis suivre la dalle en ascendance à gauche (V+) vers la fissure qui raye le toit suivant. Traverser dessous (VI-) et le franchir (VI+). Deux dièdres jusqu’à la vire. Relais sur friends."],
    ["IV", 70, "Au mieux, droit au-dessus, en visant une fissure-dièdre grise caractéristique. Relais sur friends à sa base, un peu à droite."],
    ["IV+", 50, "Le dièdre jusqu’à une vire et un vieux relais, trois pitons."],
    ["IV", 30, "Continuer le dièdre jusqu’à un mur blanc, puis un dièdre gris en ascendance à droite jusqu’à une vire. Relais sur friends."],
    ["VIII", 30, "Grimper à droite du toit dans un mur orange à trous (V+), puis traverser par une série de gros trous (VI). Rejoindre une petite fissure et la grimper droit (VIII, deux pitons). Mur gris de droite (VI), puis une mince fissure jusqu’à un petit toit. Relais sur friends."],
    ["VI+/VII", 30, "La fissure, fine puis large (V+), jusqu’à sa fin. Traverser à droite pour rejoindre le fil du pilier (V+), franchir un ressaut sur le fil et gagner une niche noire. Relais sur friends."],
    ["VII", 45, "Belles dalles abrasives en ascendance à gauche (VI, deux ressauts plus difficiles). Monter vers un petit toit et passer directement à sa droite jusqu’à un vieux relais, un piton. Fissure athlétique (V+) juste à gauche du gros toit, la suivre sur 10 m, puis traverser facilement à droite vers un dièdre (IV) et la vire. Bivouac possible."],
    ["VI", 30, "Franchir le surplomb (V+), dalle grise facile en légère ascendance à droite, un mur (VI), puis le surplomb qui barre le gros dièdre mouillé (VI). Tout droit dans une série de trous, second surplomb (VI, lunule). Relais sur friends 5 m au-dessus à gauche, petite vire."],
    ["VI", 30, "Tout droit dans la dalle en visant la fissure de gauche (VI, deux lunules). Après la vire, d’abord droit (V, une lunule), puis à droite jusqu’à une terrasse. Relais sur deux spits de 12 mm, déjà en place."],
    ["VII", 40, "Droit au-dessus du relais (lunule), puis un gros trou jaune à droite. Passer le surplomb (VII) et continuer dans la dalle (deux lunules). Après la seconde, ascendance à droite vers un gros surplomb (V), traverser dessous, puis un beau dièdre gris. Relais sur lunules. Variante en VI par la droite : traverser 10 m jusqu’à une belle vire, petit pilier gris foncé, dièdre fissuré, traverser à gauche vers un mur gris, passer à l’angle droit d’un toit et rejoindre le relais par le dièdre gris."],
    ["VII", 40, "Dalle (V+, une lunule) jusqu’à une niche. Franchir le petit ressaut, continuer sur un petit pilier fissuré à droite, entre gris et jaune (un piton, 6b), et franchir directement le surplomb jaune (VI+). Fissure à gauche sur 2-3 m, puis mur raide à droite vers une coulée noire et un petit dièdre (V+). Relais sur une petite vire, deux pitons."],
    ["VI/VII", 40, "Dalle droit au-dessus du relais (VI), puis franchir le toit là où il est le plus gros, en son centre. Continuer 10 m sur du beau rocher gris foncé (IV). Relais sur une vire, au pied d’un grand dièdre jaune."],
    ["VII", 50, "Le dièdre sur 10 m, un petit pilier raide à gauche (lunule), traverser dans la dalle sous un gros surplomb et le franchir à son extrémité gauche. Remonter une rampe à gauche sur 10 m, puis traverser franchement à droite dans un mur déversant fissuré (lunule). Ascendance à droite dans un mur jaune. Relais sur une énorme lunule, au fil du pilier."],
    ["III", 30, "Tout droit jusqu’à la vire. Relais légèrement à droite, au pied d’un dièdre gris."],
    ["V+", 50, "Dalle grise à gauche d’une tour blanche. Deux pitons au-dessus de la tour, puis droit dans le toit (V+) et un petit dièdre jusqu’à la vire. Relais en haut de la vire, gros friends."],
    ["III", 50, "En ascendance à droite jusqu’au fil de l’arête Nord, puis la suivre jusqu’au sommet (III et IV, environ 200 m en tout depuis le dernier relais)."],
  ] as [string, number, string][]).map(([grade, lengthM, text], i) => ({ n: i + 1, grade, lengthM, text: f(text) })),
  descent: [
    f("Traverser jusqu’à la Cima Tosa, puis suivre sa voie normale. L’ensemble est long, avec des passages d’escalade facile mais délicate."),
    f("Il existe aussi une ligne de rappels équipée sur le versant ouest du Crozzon."),
  ],
  gallery: [grandEcart, vallee, panorama, nuages, plongee, abri, cielTraine, dalle, toits, murTrous, pilier, petitDej, casqueRouge, dalleGrise, traversee, reveil, cafe, tortellini, matelas, fissure, murNoir, duel],
  galleryFeatured: 9,
  recit: {
    lang: "fr",
    title: "D’une voie, on ne retient souvent qu’une ligne tracée sur une photo",
    blocks: [
      { paragraphs: [
        "D’une voie, on ne retient souvent qu’une ligne tracée sur une photo, accompagnée de chiffres arabes ou romains qui ne parlent qu’aux initiés. Et pourtant, l’ouverture d’une voie est avant tout une aventure vécue et partagée en montagne, comme toute autre pérégrination alpine. Elle naît de rêves, de lectures, de recherches, d’images, d’expériences, de souvenirs et de tout ce qui construit progressivement un projet d’ascension.",
        "« Per un ultimo valzer », c’est une histoire qui commence en 2015. Avec Yoann Joly, nous sommes alors engagés dans une grande traversée de l’arc alpin sur les traces du regretté Patrick Berhault. Sans moyens motorisés, nous explorons la diversité des pratiques alpines, de locomotion et d’ascension. Pour découvrir la Brenta, nous décidons de traverser une partie du massif en grimpant, sur notre chemin, quelques voies. Après une voie dans le Val d’Ambiez, nous découvrons le mastodonte de la Brenta : le Crozzon. Sa face Nord-Est nous écrase par son ampleur et le gigantesque de ses dimensions. À la lecture du topo « Le perle della Brenta », la voie Super Maria retient mon attention. « Grandiosa via che supera direttamente il pilastro (…) e da considerarsi come una delle più belle vie del Crozzon, e forse da annoverare nella top ten del Brenta ! » Il n’en fallait pas plus pour que je motive Anaïs, Yoann préférant faire l’ascension du spigolo Nord de la même montagne. Cette voie est l’une des plus belles que j’ai eu la chance de grimper dans les Dolomites. Elle est immédiatement devenue ma référence, à l’aune de laquelle je compare les autres ascensions réalisées dans ce beau massif. La grimpe y est engagée, incertaine dans le choix de l’itinéraire, difficilement protégeable et rectiligne. Mais par-dessus tout, elle se déroule sur un rocher parfait.",
        "En 2017, lors de l’enchaînement de plusieurs voies ouvertes par Armando Aste, grimpeur inconnu en France, mais qui a ouvert de très nombreux « capolavoro », chefs-d’œuvre, nous réitérons dans cette même face, cette fois-ci dans le dièdre Aste-Navasa. La raideur et l’audace de l’entreprise me fascinent, une fois encore.",
      ], photos: [vallee] },
      { paragraphs: [
        "En juillet dernier, nous sommes de retour au pied de cette paroi. Des vacances en famille et entre amis, propices à une échappée d’une journée. Je motive Éric pour grimper à nouveau dans ce mur d’un kilomètre. Reste à trouver une voie. Nous hésitons entre le Pilier des Français, classique ouverte par Leprince-Ringuet et Fréhel, et la « Via dei Tre Giganti », ouverte par le même ouvreur que Super Maria, le local Ermanno Salvaterra. On opte finalement pour la seconde option, qui nous semble aventureuse et peu répétée. Secrètement, le projet d’ouvrir une voie dans cette paroi se construit pas à pas. Mais les noms des alpinistes qui ont ouvert sur cette paroi me laissent pantois : Detassis, Aste, Giordani, Beber, Salvaterra, Leprince-Ringuet sont des alpinistes qui bercent mon imaginaire et peuplent mes rêves ! Et puis je n’y connais absolument rien en termes d’ouverture dans les Dolomites, même si la liste des voies grimpées ici est déjà longue… À l’issue de cette journée, le rêve se lie à une ligne imaginaire, encore touffue tant les possibilités sont étoffées.",
        "Et puis il y eut un faux départ. Fraîchement rentré des Dolo, je motive Charles pour ce projet, encore bien incertain. Ça tombe bien, on devait justement passer une semaine ensemble, et le temps est impeccable ! Un empêchement de dernière minute fera tomber le projet à l’eau. Quant à l’enthousiasme, il restait intact. J’écris donc à Edoardo Saccaro, un ami guide valdôtain rencontré l’an passé au refuge Gonella. Depuis, on s’est vus plusieurs fois, pourtant sans jamais trouver l’occasion de partager une journée en montagne. Il est motivé, mais indisponible jusqu’au 15 août. De mon côté, mon agenda se remplit de belles courses en tant que guide, et le projet est ajourné jusqu’à nouvel ordre. Et puis, pour cette dernière semaine d’août, les planètes s’alignent : nous sommes tous les deux disponibles, le créneau météo nous offre trois journées sans orages. Andiamo !",
        "Je rejoins Edoardo à Aoste. Un passage furtif chez ses parents pour récupérer du matériel se transforme en un traditionnel traquenard valdôtain. Le barbecue est en route, la viande et les légumes grillent et les verres se remplissent à mesure qu’ils se vident. Je suis tiraillé entre le plaisir de partager ce moment simple et la nécessité de prendre la route sans tarder. Une pause sur une aire d’autoroute nous permet de repartir avec deux mètres de Baiocchi, célèbres biscuits italiens. Puis la cooperativa de Pinzolo complètera le menu des trois prochains jours d’une dizaine de paquets de tortellini frais. Étranges, ces Italiens. Des pâtes fraîches en montagne, décidément ils tiennent à leur gastronomie plus qu’au poids des sacs. Mais c’est définitivement plus appétissant que ma semoule, que j’essaie désespérément d’agrémenter sans trouver d’alchimie géniale ! Et c’est peu dire…",
      ], photos: [duel] },
      { paragraphs: [
        "L’approche, malgré nos sacs lourdement chargés de pitons, friends, coinceurs et autres artifices, se déroule à bon train. Au détour d’un virage, tout à coup, la face se dévoile. Imposante, elle ressemble d’ici à une proue de bateau. De cet instant, il nous est difficile de marcher droit tant le regard se fixe sur cette ligne tracée sur une photo. Un observateur extérieur pourrait presque conclure à un état d’ébriété avancé. Nous arrivons bientôt au refuge Brentei, fermé pour la saison pour cause de travaux. Nous parcourons frénétiquement la face avec une paire de jumelles, tentant d’en découvrir les failles, là où elle se laisse arpenter avec les moyens qu’impose l’éthique d’ouverture des Dolomites : coinceurs, friends et pitons, mais pas de spit. Si c’est lisse, on passe ailleurs ou on ne passe pas. C’est notre deal avec la montagne !",
        "« Pari » ou « impari », me demande Edo en italien. Moi, je pense alors qu’il veut que l’on joue un traditionnel « marteau-ciseaux-papier », et sans vraiment comprendre ce superflu de règles, je lui dis « pari ». Je sors donc une belle paire de ciseaux, et lui trois doigts. Avant que j’aie le temps de comprendre, il me dit « allora comincio ! ». Après explication, tout cela me parut plus clair. 2 + 3 = 5, 5 est impair… Il n’y avait rien de tortueux là-dedans ! Plutôt que la rampe en III de Super Maria, Edoardo part tout droit dans une fissure large. Une longueur d’échauffement, mais qui avec le sac sur le dos réveille ! Ouvrir, c’est faire des choix dans un flot d’incertitudes. Ça peut aussi paraître comme un renoncement permanent aux passages que l’on n’emprunte pas. La frustration peut aussi s’immiscer, en même temps que les doutes : ai-je fait le bon choix ? La voie n’aurait-elle pas été plus belle et logique à droite ? Autant de questions qui restent sans réponse mais auxquelles on finit par s’habituer ! Le dilemme se pose ainsi dès la seconde longueur. Je décide de partir droit au-dessus, dans une fissure très large et improtégeable. Ce n’est pas dur, mais la chute n’est pas permise. Alors on se plonge dans ces états de concentration qui font l’intérêt et la beauté de ces escalades engagées.",
        "Au-dessus, nouveau dilemme : partir tout droit et rejoindre la fissure ou traverser dans le mur jaune. Un vieux piton placé dans ce dernier nous invite à prendre la première option. Edo grimpe quelques mètres, puis effectue une traversée hasardeuse dans un mur gris déversant. En second, je me demande bien où il a puisé les ressources d’enchaîner ce pas en libre, sans savoir si cela passerait. Encore une fois, c’est engagé, mais beau ! Il me reste une longueur pour aujourd’hui : une dalle barrée par un toit. Passera ou passera pas ? Une belle fissure horizontale sous le toit, puis quelques bonnes prises au-dessus, le tour est joué plus aisément qu’escompté. Ce sera tout pour aujourd’hui. Trois rappels dans le Pilier des Français, et nous atteignons de nouveau le plancher des vaches. Il est temps, car une fine bruine commence à nous arroser. Elle s’amplifie à mesure que nous retournons au refuge.",
      ], photos: [fissure, murNoir] },
      { paragraphs: [
        "Le lendemain, nouveau départ. Nos sacs sont pleins, et celui que nous avons laissé la veille l’est tout autant. Nous nous demandons bien comment nous allons compresser toutes ces affaires dans les deux petits sacs que nous avons prévu d’emmener en paroi, l’un de hissage, l’autre sur le dos du second. Une fois nos deux sacs remplis, Edo a la lourde tâche de jeter en bas le troisième sac. Une centaine de mètres de vol, en espérant que l’atterrissage ne lui soit pas fatal. Nous repartons dans l’incertitude d’une ligne à découvrir. Les premières longueurs sont faciles, jusqu’à nous conduire à la base du ressaut raide. Nous tâtonnons un peu, avant de trouver enfin un passage dans ce rocher jaune et déversant. Une traversée dans de gros trous, exposée au-dessus d’une vire puis plein gaz. À la sortie, je dois effectuer quelques pas d’artif sur crochets et pitons. Edo libère en second. Verdict : 6c+/7a. Nous laissons deux pitons, permettant aux prochains de tenter ce passage en libre.",
        "La longueur suivante suit une belle fissure, puis s’échappe sur un petit pilier compact. La dernière de la journée est magnifique, elle louvoie dans des dalles et porte à la grande vire sur laquelle nous escomptions trouver une place de bivouac confortable. Les 15 litres d’eau que nous portons avec nous pèsent, et hisser le sac est presque plus fatigant que la grimpe. Après une petite heure de terrassement, nous nous réjouissons des plateformes obtenues. Le brouillard, qui nous a enveloppés une bonne partie de l’après-midi, s’ouvre enfin, mais il fait trop sombre pour que nous puissions étudier la ligne du lendemain.",
      ], photos: [pilier, tortellini] },
      { paragraphs: [
        "Réveil avec les premières lueurs. Il ne faut rien faire tomber, économiser l’eau, ranger méticuleusement les sacs pour que les charges soient équilibrées et que tout tienne. Puis les discussions s’engagent sur la ligne à prendre. Je ne suis pas tout à fait d’accord avec la ligne qu’Edo veut emprunter, mais c’est à lui de grimper, et c’est à lui que revient donc la décision finale. Finalement, son choix s’avère bon, et la ligne aborde directement plusieurs toits, qui à chaque fois nous offrent des lignes de faiblesse insoupçonnées. À mon tour de grimper un mur vertical mais bien prisu. J’arrive alors à un relais sur deux spits de 12 mm, probablement un secours. Dans la demi-douzaine de longueurs qu’il nous reste à ouvrir, nous devons composer avec le rocher, les lignes existantes marquées par de vieilles traces de passage (pitons notamment) et la logique de la ligne. Et globalement, nous inventons une ligne rectiligne !",
        "Clou du spectacle, la dernière longueur du pilier est grandiose. Le rocher est jaune-orangé, solide et compact, abrasif et doté de nombreuses bonnes prises. L’escalade n’est pas difficile, mais impressionnante et improbable. Les dernières lueurs du soleil accompagnent notre arrivée au sommet. Ce soir nous dormirons dans le petit bivouac installé là-haut. Il nous faudra économiser et partager le peu d’eau qu’il nous reste. Heureux.",
      ], photos: [panorama, murTrous] },
    ],
    signature: "Yann Borgnet",
  },
  sources: [{ href: "https://www.up-climbing.com/multipitch/news-multipitch/ultimo-valzer-2/", label: f("Up Climbing, octobre 2020 : Ultimo Valzer (en italien)") }],
  method: f("Topo des ouvreurs. Quand leurs deux versions, française et italienne, ne donnent pas la même cotation, les deux figurent dans le détail des longueurs."),
};
