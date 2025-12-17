import express from "express";

const router = express.Router();

const products = [
  {
    id: 1,
    slug: "snacki-losos-pstrag",
    nameEn: "Salmon & Trout Snacks",
    namePl: "Snacki z Łososia i Pstrąga",
    descriptionEn: "Premium dried salmon and trout snacks, perfect for a healthy protein-rich treat. Naturally smoked and seasoned.",
    descriptionPl: "Premium suszone przekąski z łososia i pstrąga, idealne jako zdrowa, bogata w białko przekąska. Naturalnie wędzone i przyprawione.",
    category: "snacki",
    imageUrl: "/assets/snacki.png",
    price: 2499,
    featured: true,
    inStock: true
  },
  {
    id: 2,
    slug: "salceson-rybny",
    nameEn: "Fish Salceson",
    namePl: "Salceson Rybny",
    descriptionEn: "Traditional Polish fish headcheese made with premium salmon and aromatic herbs, a beloved regional delicacy.",
    descriptionPl: "Tradycyjny polski salceson rybny z premium łososia i aromatycznych ziół, uwielbiany regionalny przysmak.",
    category: "garmazerka",
    imageUrl: "/assets/salceson.png",
    price: 3299,
    featured: false,
    inStock: true
  },
  {
    id: 3,
    slug: "wedzony-wegorz",
    nameEn: "Smoked Eel",
    namePl: "Wędzony Węgorz",
    descriptionEn: "Premium whole smoked eel with rich, buttery flesh and beautiful golden-brown skin. A true delicacy.",
    descriptionPl: "Premium wędzony węgorz z bogatym, maślanym mięsem i piękną złocistobrązową skórką. Prawdziwy przysmak.",
    category: "wedzone",
    imageUrl: "/assets/wegorz.png",
    price: 8999,
    featured: true,
    inStock: true
  },
  {
    id: 4,
    slug: "szynka-rybna",
    nameEn: "Fish Ham",
    namePl: "Szynka Rybna",
    descriptionEn: "Artisan fish ham coated in aromatic spices, sliced thin for elegant serving. Perfect for special occasions.",
    descriptionPl: "Rzemieślnicza szynka rybna obtoczona w aromatycznych przyprawach, krojona cienko do eleganckiego podania.",
    category: "garmazerka",
    imageUrl: "/assets/szynka.png",
    price: 4599,
    featured: false,
    inStock: true
  },
  {
    id: 5,
    slug: "pstrag-dzwonka",
    nameEn: "Smoked Trout Steaks",
    namePl: "Pstrąg Dzwonka",
    descriptionEn: "Fresh rainbow trout cut into beautiful steaks and traditionally smoked to perfection over alder wood.",
    descriptionPl: "Świeży pstrąg tęczowy krojony w piękne dzwonka i tradycyjnie wędzony do perfekcji nad drewnem olchowym.",
    category: "wedzone",
    imageUrl: "/assets/pstrag.png",
    price: 3899,
    featured: true,
    inStock: true
  },
  {
    id: 6,
    slug: "marlin-wedzony",
    nameEn: "Cold Smoked Marlin",
    namePl: "Marlin Wędzony na Zimno",
    descriptionEn: "Exotic marlin loin cold-smoked using traditional methods. A rare premium delicacy with delicate flavor.",
    descriptionPl: "Egzotyczna polędwica marlina wędzona na zimno tradycyjnymi metodami. Rzadki premium przysmak.",
    category: "wedzone",
    imageUrl: "/assets/marlin.png",
    price: 12999,
    featured: false,
    inStock: true
  },
  {
    id: 7,
    slug: "sum-galareta",
    nameEn: "Catfish in Aspic",
    namePl: "Sum w Galarecie",
    descriptionEn: "Traditional catfish prepared in savory aspic jelly. A classic Polish delicacy perfect for holidays.",
    descriptionPl: "Tradycyjny sum przygotowany w pikantnej galarecie. Klasyczny polski przysmak idealny na święta.",
    category: "garmazerka",
    imageUrl: "/assets/sum.png",
    price: 2999,
    featured: false,
    inStock: true
  },
  {
    id: 8,
    slug: "pstrag-dzwonka-premium",
    nameEn: "Premium Trout Medallions",
    namePl: "Pstrąg Dzwonka Premium",
    descriptionEn: "Select premium trout medallions, hand-picked and smoked with extra care for exceptional quality.",
    descriptionPl: "Wyselekcjonowane premium medaliony z pstrąga, ręcznie wybrane i wędzone ze szczególną starannością.",
    category: "wedzone",
    imageUrl: "/assets/pstrag2.png",
    price: 4999,
    featured: false,
    inStock: true
  },
  {
    id: 9,
    slug: "suszone-ryby-luz",
    nameEn: "Dried Fish Mix",
    namePl: "Suszone Ryby Luz",
    descriptionEn: "Assorted dried fish selection, perfect as a healthy snack or beer accompaniment. Naturally preserved.",
    descriptionPl: "Asortyment suszonych ryb, idealny jako zdrowa przekąska lub dodatek do piwa. Naturalnie konserwowane.",
    category: "suszone",
    imageUrl: "/assets/suszone.png",
    price: 1999,
    featured: false,
    inStock: true
  },
  {
    id: 10,
    slug: "pstrag-filet-pieczony",
    nameEn: "Baked Trout Fillet",
    namePl: "Pstrąg Filet Pieczony",
    descriptionEn: "Perfectly baked trout fillet with herbs and spices. Ready to eat, just heat and serve.",
    descriptionPl: "Perfekcyjnie pieczony filet z pstrąga z ziołami i przyprawami. Gotowy do jedzenia, wystarczy podgrzać.",
    category: "garmazerka",
    imageUrl: "/assets/filet.png",
    price: 3599,
    featured: true,
    inStock: true
  }
];

router.get("/", (req, res) => {
  const { category, search, featured } = req.query;
  
  let filtered = [...products];
  
  if (category && category !== "all") {
    filtered = filtered.filter(p => p.category === category);
  }
  
  if (search) {
    const searchLower = search.toLowerCase();
    filtered = filtered.filter(p => 
      p.nameEn.toLowerCase().includes(searchLower) ||
      p.namePl.toLowerCase().includes(searchLower) ||
      p.descriptionEn.toLowerCase().includes(searchLower) ||
      p.descriptionPl.toLowerCase().includes(searchLower)
    );
  }
  
  if (featured === "true") {
    filtered = filtered.filter(p => p.featured);
  }
  
  res.json({ success: true, data: filtered });
});

router.get("/:slug", (req, res) => {
  const product = products.find(p => p.slug === req.params.slug);
  
  if (!product) {
    return res.status(404).json({ success: false, message: "Product not found" });
  }
  
  res.json({ success: true, data: product });
});

export default router;
