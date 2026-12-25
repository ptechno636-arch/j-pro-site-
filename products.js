// Catalogue J-pro — collection "La Sape"
// Contenu extrait du site d'origine (j-promode.com) le 24/12/2026.
const IMG_BASE = "https://ayyadllckqhihwxbaggg.supabase.co/storage/v1/object/public/media/6a94fae0-2cc6-419d-8684-5eab4b8833c5/modeles/";

const PRODUCTS = [
  {
    ref: "ENS-BN",
    name: "Ensemble Tunicier Bleu Nuit à Galons Brodés",
    status: "Dernières pièces",
    price: 25000,
    colors: ["Bleu nuit", "Jaune moutarde"],
    sizes: ["M", "L", "XL"],
    description: "Imposez votre style avec ce complet tunique et pantalon bleu nuit. Ses finitions brodées géométriques sur le buste et sa coupe ajustée confortable en font une pièce maîtresse de votre dressing chic.",
    image: IMG_BASE + "6be4a9ac-c04b-4322-bbda-6625d39670bb.jpg"
  },
  {
    ref: "ENS-GP",
    name: "Complet Tunicier Gris Perle Manches 3/4",
    status: "Disponible",
    price: 25000,
    colors: ["Gris perle"],
    sizes: ["M", "L", "XL"],
    description: "Démarquez-vous avec subtilité grâce à ce complet deux pièces aux lignes épurées. Sa tunique manches trois-quarts à col officier et patte dissimulée s'habille de trois poches plaquées à motifs graphiques noirs et blancs, accompagnée d'un pantalon droit assorti au tombé net.",
    image: IMG_BASE + "446bc2c4-75fb-4253-829f-bef75b860b41.jpg"
  },
  {
    ref: "CHE-JS",
    name: "Chemise Jaune Safran Brodée",
    status: "Disponible",
    price: 15000,
    colors: ["Jaune safran"],
    sizes: ["M", "L", "XL"],
    description: "Apportez une touche de fraîcheur et d'élégance à votre garde-robe. Son tissu flammé respirant et sa coupe ajustée offrent un tombé impeccable en toute occasion. Rehaussée d'un empiècement travaillé aux épaules et de deux poches poitrine à rabat, c'est la chemise idéale pour un look décontracté-chic qui ne passe pas inaperçu.",
    image: IMG_BASE + "ed27aeb9-aaad-4aed-bc14-457218ae78fb.jpg"
  },
  {
    ref: "CHE-JM",
    name: "Chemise Manches Longues Jaune Moutarde Brodée",
    status: "Disponible",
    price: 18000,
    colors: ["Jaune moutarde"],
    sizes: ["M", "L", "XL"],
    description: "Imposez une élégance remarquable avec cette chemise à manches longues au caractère affirmé. Confectionnée dans un tissu flammé texturé d'une grande souplesse, sa coupe ajustée épouse parfaitement la silhouette pour un port distingué en toute circonstance. On adore sa large frise brodée marron qui traverse le buste et les épaules avec finesse, son col classique structuré et sa poche poitrine passepoilée discrète : la pièce idéale pour allier prestance et modernité.",
    image: IMG_BASE + "4c570ec7-0ce9-44aa-9936-502f0af9078f.jpg"
  },
  {
    ref: "CHE-001",
    name: "Chemise Vert d'eau",
    status: "Disponible",
    price: 15000,
    colors: ["Vert d'eau"],
    sizes: ["M", "L", "XL"],
    description: "Chemise à manches courtes confectionnée dans un tissu flammé léger et confortable. Sa coupe cintrée met en valeur la silhouette, rehaussée par deux poches poitrine à rabat et un empiècement travaillé aux épaules. Idéale pour une allure chic et décontractée.",
    image: IMG_BASE + "7b3b8767-d839-4189-bd6e-7a7d2c33d9ac.jpg"
  },
  {
    ref: "ENS-BR",
    name: "Complet Tunicier Bleu Roi Col Rond",
    status: "Dernières pièces",
    price: 25000,
    colors: ["Bleu roi", "Taupe"],
    sizes: ["M", "L", "XL"],
    description: "Captez tous les regards avec ce complet tunique et pantalon bleu roi. Son plastron graphique bleu marine, sa poche poitrine travaillée à patte boutonnée et sa coupe ajustée signent une élégance moderne et charismatique.",
    image: IMG_BASE + "35b81189-0101-48c7-b0e7-b82530e66878.jpg"
  },
  {
    ref: "ENS-TP",
    name: "Complet Tunicier Marron Glacé Col Officier",
    status: "Dernières pièces",
    price: 25000,
    colors: ["Gris perle", "Taupe", "Vert sapin"],
    sizes: ["M", "L", "XL"],
    description: "La rencontre entre aisance et raffinement pour un look chic sans effort. Confectionné dans une étoffe légère à rayures ton sur ton, cet ensemble mise sur une coupe structurée, des finitions perlées discrètes sur le buste et un pantalon coupé avec précision.",
    image: IMG_BASE + "4f87b3dc-d4b0-447b-a409-0294e50cea8f.jpg"
  },
  {
    ref: "ENS-BA",
    name: "Ensemble Tunicier Bleu Azur Manches 3/4",
    status: "Disponible",
    price: 25000,
    colors: ["Bleu azur"],
    sizes: ["M", "L", "XL"],
    description: "Affirmez une élégance moderne avec ce complet deux pièces au tombé net et structuré. Sa tunique manches trois-quarts à col officier, rehaussée d'une patte centrale finement surpiquée et de poches plaquées discrètes, s'associe à un pantalon droit ajusté pour une allure distinguée en toute occasion.",
    image: IMG_BASE + "f2fa65c4-a9c4-4ad0-8ea5-071116fe7a5e.jpg"
  },
  {
    ref: "ENS-VS",
    name: "Ensemble Tunicier Long Vert Sapin Brodé",
    status: "Dernières pièces",
    price: 25000,
    colors: ["Beige", "Vert sapin"],
    sizes: ["M", "L", "XL"],
    description: "Imposez une allure majestueuse avec ce complet deux pièces composé d'une tunique longue fendue sur les côtés et d'un pantalon droit assorti. Confectionné dans un tissu fluide au tombé net, il séduit par son col officier, ses motifs losanges brodés sur le buste et sa poche poitrine ornée d'un détail doré.",
    image: IMG_BASE + "8b355774-c681-4605-ae84-bffa5625fb9c.jpg"
  },
  {
    ref: "ENS-OC",
    name: "Ensemble Tunicier Ocre à Col Officier",
    status: "Disponible",
    price: 25000,
    colors: ["Ocre"],
    sizes: ["M", "L", "XL"],
    description: "Affirmez votre prestance avec cet ensemble deux pièces à col officier et au tombé fluide. Sa tunique ajustée à manches longues, rehaussée d'un losange brodé sur le buste, et son pantalon droit assorti offrent une allure royale et contemporaine.",
    image: IMG_BASE + "f27e5983-7f6f-4e1b-a90b-f6d21c1e1a30.jpg"
  },
  {
    ref: "ENS-BC",
    name: "Tunicier Blanc Cassé Jacquard à Col Officier",
    status: "Disponible",
    price: 25000,
    colors: ["Blanc", "Blanc cassé"],
    sizes: ["M", "L", "XL"],
    description: "Rayonnez lors de vos grands événements avec ce complet deux pièces au tissage jacquard délicat. Sa tunique manches longues à col officier, sublimée par des broderies croisées noires et une poche poitrine ornée d'un détail métallique, s'accorde à un pantalon droit assorti d'une élégance absolue.",
    image: IMG_BASE + "eba81364-f676-4898-a6ac-56316ef2fa50.jpg"
  }
];

const SERVICES = [
  { name: "Couture sur mesure — homme & dame", description: "Chaque pièce taillée à vos mesures." },
  { name: "École de couture J-pro", description: "Apprendre le métier, du patronage aux finitions." },
  { name: "Formation en stylisme & modélisme", description: "Le dessin, le patron, le vêtement fini." },
  { name: "Événementiel", description: "Habiller tout un groupe du même tissu." },
  { name: "Conseil en habillement", description: "Trouver ce qui vous va vraiment." },
  { name: "Vente d'accessoires de mode", description: "Ce qui achève une tenue." }
];

const WHATSAPP_NUMBER = "22899879191"; // à confirmer / remplacer si besoin
