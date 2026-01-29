~const products = [
  // ================= SEEDS =================

  {
  id: 1,
  name: "Hybrid Tomato Seeds (High Yield)",
  price: 850,
  rating: 4.5,
  reviewsCount: 124,
  description: "High yield hybrid tomato seeds suitable for all seasons.",
  category: "seeds",
  subcategory: "tomato-seeds",
  image: "/images/tomato1.jpeg",
  images: ["/images/tomato1.jpeg", "/images/tomato2.jpeg"],

  brand: "Mahyco",
  manufacturer: "Mahyco Seeds Pvt Ltd",
  countryOfOrigin: "India",
  licenseNumber: "LIC-AGRI-2024-8891",
  expiryDate: "2027-08",

  usage: "All season vegetable farming",
  suitableCrops: ["Tomato"],
  soilType: ["Loamy soil", "Black soil"],
  season: ["Kharif", "Rabi"],
  dosage: "2–3 gm per litre water",

  weight: "500 gm",
  stock: 120,
  minOrderQty: 1,
  maxOrderQty: 10,
  bulkAvailable: true,

  highlights: [
    "High yield hybrid variety",
    "Uniform fruit size",
    "Disease resistant"
  ],
  offers: [
    "10% off on prepaid orders",
    "Free delivery above ₹999"
  ],

  ratingsBreakdown: { 5: 78, 4: 30, 3: 10, 2: 4, 1: 2 },

  faqs: [
    { q: "Is this suitable for Indian climate?", a: "Yes, it is developed for Indian conditions." }
  ]
},
{
  id: 2,
  name: "Organic Tomato Seeds",
  price: 650,
  rating: 4.2,
  reviewsCount: 86,
  description: "100% organic tomato seeds for healthy farming.",
  category: "seeds",
  subcategory: "tomato-seeds",
  image: "/images/tomato2.jpeg",
  images: ["/images/tomato2.jpeg"],

  brand: "Organic India",
  manufacturer: "Organic India Pvt Ltd",
  countryOfOrigin: "India",
  licenseNumber: "LIC-ORG-2023-221",
  expiryDate: "2026-12",

  usage: "Organic vegetable farming",
  suitableCrops: ["Tomato"],
  soilType: ["Loamy soil"],
  season: ["Rabi", "Summer"],
  dosage: "2 gm per litre water",

  weight: "500 gm",
  stock: 90,
  minOrderQty: 1,
  maxOrderQty: 8,
  bulkAvailable: true,

  highlights: [
    "100% organic",
    "Chemical free",
    "Good germination"
  ],
  offers: ["5% off on first order"],

  ratingsBreakdown: { 5: 45, 4: 28, 3: 9, 2: 3, 1: 1 },
  faqs: [{ q: "Is it certified organic?", a: "Yes, certified organic seeds." }]
},
{
  id: 3,
  name: "Bhindi Super Green Seeds",
  price: 550,
  rating: 4.3,
  reviewsCount: 72,
  description: "Fast growing bhindi seeds with excellent yield.",
  category: "seeds",
  subcategory: "bhindi-seeds",
  image: "/images/bhindi1.jpeg",
  images: ["/images/bhindi1.jpeg"],

  brand: "UPL",
  manufacturer: "UPL Ltd",
  countryOfOrigin: "India",
  licenseNumber: "LIC-SEED-2024-334",
  expiryDate: "2027-06",

  usage: "Kharif & summer season",
  suitableCrops: ["Bhindi"],
  soilType: ["Black soil", "Loamy soil"],
  season: ["Kharif", "Summer"],
  dosage: "3 gm per litre",

  weight: "250 gm",
  stock: 140,
  minOrderQty: 1,
  maxOrderQty: 12,
  bulkAvailable: true,

  highlights: [
    "Fast growth",
    "Dark green pods",
    "High yield"
  ],
  offers: ["Free delivery above ₹999"],

  ratingsBreakdown: { 5: 42, 4: 20, 3: 7, 2: 2, 1: 1 }
},
{
  id: 4,
  name: "Hybrid Bhindi Seeds",
  price: 720,
  rating: 4.4,
  reviewsCount: 65,
  description: "Disease resistant hybrid bhindi seeds.",
  category: "seeds",
  subcategory: "bhindi-seeds",
  image: "/images/bhindi2.jpeg",
  images: ["/images/bhindi2.jpeg"],

  brand: "Syngenta",
  manufacturer: "Syngenta India Ltd",
  countryOfOrigin: "India",
  licenseNumber: "LIC-SEED-2024-781",
  expiryDate: "2027-09",

  usage: "All season cultivation",
  suitableCrops: ["Bhindi"],
  soilType: ["Loamy soil"],
  season: ["All seasons"],
  dosage: "2–3 gm per litre",

  weight: "250 gm",
  stock: 110,
  minOrderQty: 1,
  maxOrderQty: 10,
  bulkAvailable: true,

  highlights: [
    "Hybrid variety",
    "Disease resistant",
    "Uniform size"
  ],
  offers: ["10% off on prepaid"]
},
{
  id: 5,
  name: "Spicy Chilli Seeds",
  price: 680,
  rating: 4.1,
  reviewsCount: 54,
  description: "High spice chilli seeds with good productivity.",
  category: "seeds",
  subcategory: "chilli-seeds",
  image: "/images/chilli1.jpeg",
  images: ["/images/chilli1.jpeg"],

  brand: "VNR Seeds",
  manufacturer: "VNR Seeds Pvt Ltd",
  countryOfOrigin: "India",
  licenseNumber: "LIC-SEED-2023-992",
  expiryDate: "2026-11",

  usage: "Commercial chilli farming",
  suitableCrops: ["Chilli"],
  soilType: ["Black soil"],
  season: ["Kharif"],
  dosage: "1–2 gm per litre",

  weight: "100 gm",
  stock: 95,
  minOrderQty: 1,
  maxOrderQty: 6,
  bulkAvailable: true,

  highlights: [
    "High pungency",
    "Good market demand"
  ],
  offers: ["Free delivery above ₹999"]
},
{
  id: 6,
  name: "Mixed Flower Seeds Pack",
  price: 450,
  rating: 4.0,
  reviewsCount: 40,
  description: "Colorful mixed flower seeds for garden decoration.",
  category: "seeds",
  subcategory: "flower-seeds",
  image: "/images/flower1.jpeg",
  images: ["/images/flower1.jpeg"],

  brand: "Trust Basket",
  manufacturer: "Trust Basket Pvt Ltd",
  countryOfOrigin: "India",
  licenseNumber: "LIC-SEED-2023-551",
  expiryDate: "2026-10",

  usage: "Home & garden decoration",
  suitableCrops: ["Flowers"],
  soilType: ["Loamy soil"],
  season: ["Winter"],
  dosage: "As per packet instructions",

  weight: "200 gm",
  stock: 130,
  minOrderQty: 1,
  maxOrderQty: 10,
  bulkAvailable: false,

  highlights: [
    "Multiple flower varieties",
    "Easy to grow"
  ],
  offers: ["5% off on garden products"]
},


{
  id: 7,
  name: "Organic Fertilizer (25 Kg)",
  price: 1200,
  rating: 4.6,
  reviewsCount: 210,
  description: "Improves soil fertility and crop growth naturally.",
  category: "crop-nutrition",
  subcategory: "fertilizers",
  image: "/images/fertilizer1.jpeg",
  images: ["/images/fertilizer1.jpeg", "/images/fertilizer2.jpeg"],

  brand: "IFFCO",
  manufacturer: "IFFCO India",
  countryOfOrigin: "India",
  licenseNumber: "LIC-FERT-2024-445",
  expiryDate: "2028-03",

  usage: "All crops – soil application",
  suitableCrops: ["All crops"],
  soilType: ["All soil types"],
  season: ["All seasons"],
  dosage: "25–30 kg per acre",

  weight: "25 Kg",
  stock: 300,
  minOrderQty: 1,
  maxOrderQty: 20,
  bulkAvailable: true,

  highlights: [
    "100% organic",
    "Improves soil structure",
    "Eco-friendly"
  ],
  offers: [
    "₹100 off on bulk orders",
    "Free delivery above ₹1999"
  ],

  ratingsBreakdown: { 5: 150, 4: 40, 3: 12, 2: 5, 1: 3 },
  faqs: [
    { q: "Can it be used for vegetables?", a: "Yes, suitable for all vegetables." }
  ]
},
{
  id: 8,
  name: "Bio Fertilizer Combo Pack",
  price: 950,
  rating: 4.4,
  reviewsCount: 145,
  description: "Boosts crop yield with eco-friendly nutrients.",
  category: "crop-nutrition",
  subcategory: "bio-fertilizers",
  image: "/images/fertilizer2.jpeg",
  images: ["/images/fertilizer2.jpeg"],

  brand: "Tata Rallis",
  manufacturer: "Tata Rallis India Ltd",
  countryOfOrigin: "India",
  licenseNumber: "LIC-BIO-2024-663",
  expiryDate: "2027-12",

  usage: "Seed treatment & soil application",
  suitableCrops: ["Pulses", "Vegetables", "Cereals"],
  soilType: ["All soil types"],
  season: ["Kharif", "Rabi"],
  dosage: "1 kg per acre",

  weight: "5 Kg",
  stock: 180,
  minOrderQty: 1,
  maxOrderQty: 15,
  bulkAvailable: true,

  highlights: [
    "Improves nutrient uptake",
    "Chemical free",
    "Improves yield"
  ],
  offers: ["10% off on prepaid orders"]
},
{
  id: 9,
  name: "Plant Growth Booster",
  price: 780,
  rating: 4.3,
  reviewsCount: 118,
  description: "Enhances plant growth and root strength.",
  category: "crop-nutrition",
  subcategory: "biostimulants",
  image: "/images/booster1.jpeg",
  images: ["/images/booster1.jpeg"],

  brand: "Bayer",
  manufacturer: "Bayer Crop Science",
  countryOfOrigin: "India",
  licenseNumber: "LIC-BIO-2023-882",
  expiryDate: "2027-05",

  usage: "Foliar spray",
  suitableCrops: ["Vegetables", "Fruits"],
  soilType: ["All soil types"],
  season: ["All seasons"],
  dosage: "2 ml per litre",

  weight: "1 Litre",
  stock: 160,
  minOrderQty: 1,
  maxOrderQty: 10,
  bulkAvailable: true,

  highlights: [
    "Faster growth",
    "Improves root development"
  ],
  offers: ["Buy 2 get 5% off"]
},
{
  id: 10,
  name: "Battery Operated Sprayer",
  price: 5200,
  rating: 4.5,
  reviewsCount: 98,
  description: "Easy to use battery sprayer for large farms.",
  category: "tools",
  subcategory: "sprayers",
  image: "/images/sprayer1.jpeg",
  images: ["/images/sprayer1.jpeg"],

  brand: "Kisankraft",
  manufacturer: "Kisankraft Ltd",
  countryOfOrigin: "India",
  warranty: "1 Year",

  usage: "Pesticide & fertilizer spraying",
  powerSource: "Battery",
  capacity: "16 Litre",

  weight: "7 Kg",
  stock: 60,
  minOrderQty: 1,
  maxOrderQty: 5,
  bulkAvailable: false,

  highlights: [
    "Long battery life",
    "Easy to carry",
    "Uniform spray"
  ],
  offers: ["No-cost EMI available"]
},
{
  id: 11,
  name: "Hand Garden Tool Kit",
  price: 1400,
  rating: 4.2,
  reviewsCount: 76,
  description: "Complete hand tool kit for gardening work.",
  category: "tools",
  subcategory: "garden-tools",
  image: "/images/tools1.jpeg",
  images: ["/images/tools1.jpeg"],

  brand: "Bosch",
  manufacturer: "Bosch India",
  countryOfOrigin: "India",
  warranty: "6 Months",

  usage: "Home gardening",
  includedItems: ["Trowel", "Pruner", "Fork"],

  weight: "3 Kg",
  stock: 85,
  minOrderQty: 1,
  maxOrderQty: 6,
  bulkAvailable: false,

  highlights: [
    "Durable steel",
    "Comfort grip"
  ]
},
{
  id: 12,
  name: "Mini Crop Harvester",
  price: 18500,
  rating: 4.6,
  reviewsCount: 52,
  description: "Compact harvester for efficient crop harvesting.",
  category: "tools",
  subcategory: "harvesters",
  image: "/images/harvester1.jpeg",
  images: ["/images/harvester1.jpeg"],

  brand: "Fieldking",
  manufacturer: "Fieldking Tools",
  countryOfOrigin: "India",
  warranty: "1 Year",

  usage: "Small & medium farms",
  powerSource: "Petrol",

  weight: "12 Kg",
  stock: 30,
  minOrderQty: 1,
  maxOrderQty: 3,
  bulkAvailable: false,

  highlights: [
    "Fuel efficient",
    "Easy maintenance"
  ]
},
{
  id: 13,
  name: "Indoor Flower Plant",
  price: 650,
  rating: 4.1,
  reviewsCount: 64,
  description: "Beautiful indoor plant for home & office decoration.",
  category: "plants",
  subcategory: "plants",
  image: "/images/plant1.jpeg",
  images: ["/images/plant1.jpeg"],

  brand: "AgroStar Green",
  manufacturer: "AgroStar Nursery",
  countryOfOrigin: "India",

  usage: "Indoor decoration",
  sunlight: "Indirect sunlight",
  watering: "2–3 times per week",
  plantAge: "3 months",

  height: "25–30 cm",
  potIncluded: true,
  weight: "2 Kg",

  stock: 120,
  minOrderQty: 1,
  maxOrderQty: 10,
  bulkAvailable: true,

  highlights: [
    "Air purifying",
    "Low maintenance",
    "Attractive foliage"
  ],
  offers: ["Free pot with plant"]
},
{
  id: 14,
  name: "Cattle Feed Nutrition Pack",
  price: 1100,
  rating: 4.4,
  reviewsCount: 132,
  description: "Balanced nutrition feed for healthy cattle.",
  category: "animal-feed",
  subcategory: "animal-feed",
  image: "/images/feed1.jpeg",
  images: ["/images/feed1.jpeg"],

  brand: "Amul Feed",
  manufacturer: "Amul Dairy",
  countryOfOrigin: "India",
  licenseNumber: "LIC-FEED-2024-990",

  usage: "Daily cattle feeding",
  suitableFor: ["Cow", "Buffalo"],
  dosage: "2–3 kg per animal per day",

  weight: "20 Kg",
  stock: 200,
  minOrderQty: 1,
  maxOrderQty: 25,
  bulkAvailable: true,

  highlights: [
    "Improves milk yield",
    "Rich in protein",
    "Vet recommended"
  ],
  offers: ["5% off on bulk orders"]
},
{
  id: 15,
  name: "Drip Irrigation Pipe Set",
  price: 3200,
  rating: 4.3,
  reviewsCount: 88,
  description: "Water-saving drip irrigation solution for farms.",
  category: "tools",
  subcategory: "irrigation",
  image: "/images/drip1.jpeg",
  images: ["/images/drip1.jpeg"],

  brand: "Jain Irrigation",
  manufacturer: "Jain Irrigation Systems",
  countryOfOrigin: "India",
  warranty: "1 Year",

  usage: "Irrigation",
  coverageArea: "1 acre",

  weight: "8 Kg",
  stock: 70,
  minOrderQty: 1,
  maxOrderQty: 5,
  bulkAvailable: false,

  highlights: [
    "Saves water",
    "Easy installation"
  ]
},
{
  id: 16,
  name: "Neem Oil Pesticide",
  price: 480,
  rating: 4.5,
  reviewsCount: 190,
  description: "Organic neem oil for pest control.",
  category: "crop-protection",
  subcategory: "organic-pesticides",
  image: "/images/neem1.jpeg",
  images: ["/images/neem1.jpeg"],

  brand: "Ugaoo",
  manufacturer: "Ugaoo India",
  countryOfOrigin: "India",
  licenseNumber: "LIC-ORG-2023-112",

  usage: "Foliar spray",
  suitableCrops: ["Vegetables", "Fruits", "Flowers"],
  dosage: "3 ml per litre",

  weight: "500 ml",
  stock: 260,
  minOrderQty: 1,
  maxOrderQty: 20,
  bulkAvailable: true,

  highlights: [
    "Organic",
    "Safe for plants",
    "Controls pests naturally"
  ]
},
{
  id: 17,
  name: "Soil Testing Kit",
  price: 900,
  rating: 4.2,
  reviewsCount: 54,
  description: "Test soil nutrients and pH easily.",
  category: "tools",
  subcategory: "soil-testing",
  image: "/images/soilkit1.jpeg",
  images: ["/images/soilkit1.jpeg"],

  brand: "TrustBasket",
  manufacturer: "TrustBasket India",
  countryOfOrigin: "India",

  usage: "Soil analysis",
  parameters: ["pH", "Nitrogen", "Phosphorus", "Potassium"],

  weight: "1 Kg",
  stock: 90,
  minOrderQty: 1,
  maxOrderQty: 8,
  bulkAvailable: false,

  highlights: [
    "Easy to use",
    "Accurate results"
  ]
},
{
  id: 18,
  name: "Vermicompost Organic Manure",
  price: 720,
  rating: 4.6,
  reviewsCount: 175,
  description: "High-quality vermicompost for all crops.",
  category: "crop-nutrition",
  subcategory: "organic-manure",
  image: "/images/vermi1.jpeg",
  images: ["/images/vermi1.jpeg"],

  brand: "EcoGrow",
  manufacturer: "EcoGrow Farms",
  countryOfOrigin: "India",

  usage: "Soil enrichment",
  suitableCrops: ["All crops"],
  dosage: "1–2 kg per plant",

  weight: "10 Kg",
  stock: 240,
  minOrderQty: 1,
  maxOrderQty: 30,
  bulkAvailable: true,

  highlights: [
    "Improves soil fertility",
    "100% organic"
  ],
  offers: ["Extra 2 Kg free on 20 Kg purchase"]
},

];


export default products;
