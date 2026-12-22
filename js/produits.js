// "photos" = nombre de photos disponibles dans images/ pour la catégorie
const CATEGORIES = {
  Femme: { emoji: "👗", couleur: "#f9c6d0", photos: 6, min: 8000, max: 35000,
    noms: ["Robe wax", "Ensemble pagne", "Top en dentelle", "Jupe longue", "Boubou brodé", "Combinaison", "Chemisier satiné", "Pantalon palazzo", "Kimono léger"] },
  Homme: { emoji: "👔", couleur: "#c6d8f9", photos: 6, min: 7000, max: 40000,
    noms: ["Chemise bogolan", "Ensemble pagne", "Boubou homme", "Polo coton", "Pantalon lin", "Veste wax", "T-shirt imprimé", "Short bermuda", "Chemise lin"] },
  Enfants: { emoji: "🧸", couleur: "#fde8a8", photos: 6, min: 4000, max: 15000,
    noms: ["Robe fillette", "Ensemble garçon", "Pyjama wax", "Short enfant", "Tee-shirt coloré", "Salopette", "Robe de fête", "Jogging enfant", "Gilet tricoté"] },
  Chaussures: { emoji: "👟", couleur: "#d9d2c5", photos: 6, min: 6000, max: 30000,
    noms: ["Sandales cuir", "Baskets blanches", "Mocassins", "Babouches", "Sandales plates", "Chaussures à talons", "Claquettes", "Bottines", "Tongs perlées"] },
  Bijoux: { emoji: "📿", couleur: "#f7e3a1", photos: 6, min: 2000, max: 15000,
    noms: ["Collier perlé", "Bracelet doré", "Boucles d'oreilles", "Bague ajustable", "Parure complète", "Bracelet jonc", "Collier cauris", "Chaîne de taille", "Pendentif"] },
  Accessoires: { emoji: "👜", couleur: "#d4e8d0", photos: 6, min: 2500, max: 20000,
    noms: ["Sac en raphia", "Chapeau tressé", "Foulard en soie", "Ceinture cuir", "Lunettes de soleil", "Pochette wax", "Turban", "Éventail", "Porte-monnaie"] }
};

const slug = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
let graine = 7;
const alea = () => (graine = (graine * 16807) % 2147483647) / 2147483647;

const PRODUITS = [];
let id = 1;
Object.entries(CATEGORIES).forEach(([cat, c]) => {
  let n = 0;
  ["été", "chic"].forEach((variante) => c.noms.forEach((nom) => {
    const prix = Math.round((c.min + alea() * (c.max - c.min)) / 500) * 500;
    const remise = alea() < 0.6 ? [10, 15, 20, 30, 40][Math.floor(alea() * 5)] : 0;
    PRODUITS.push({
      id: id++, nom: nom + " " + variante, categorie: cat, emoji: c.emoji, couleur: c.couleur,
      image: "images/" + slug(nom + " " + variante) + ".jpg",
      prix: prix, ancien: remise ? Math.round(prix / (1 - remise / 100) / 500) * 500 : 0,
      note: +(4 + alea() * 0.9).toFixed(1), vendus: Math.floor(50 + alea() * 9000), nouveau: alea() < 0.25
    });
  }));
});

for (let i = PRODUITS.length - 1; i > 0; i--) {
  const j = Math.floor(alea() * (i + 1));
  [PRODUITS[i], PRODUITS[j]] = [PRODUITS[j], PRODUITS[i]];
}
