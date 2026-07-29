export type Product = {
  id: string;
  name: string;
  brand: string;
  price: number;
  oldPrice?: number;
  image: string;
  hoverImage?: string;
  category: string;
  rating: number;
  reviews: number;
  isNew?: boolean;
  isTrending?: boolean;
  stock: number;
  colors: string[];
  storage: string[];
  features: string[];
  gallery?: string[];
  ram?: string[];
  sku?: string;
  barcode?: string;
  warranty?: string;
  accessories?: string[];
  availability?: string;
  tradeInEligible?: boolean;
  installmentAvailable?: boolean;
  description?: string;
  specs?: { name: string; value: string }[];
  faqs?: { question: string; answer: string }[];
  productReviews?: { id: string; userName: string; date: string; rating: number; comment: string; helpful?: number }[];
};

export const products: Product[] = [
  {
    id: "p-1",
    name: "Pasy X1 Pro",
    brand: "Pasy",
    price: 1199,
    image: "https://images.unsplash.com/photo-1610945265064-3234dac7eb77?auto=format&fit=crop&q=80&w=800",
    hoverImage: "https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1610945265064-3234dac7eb77?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1592899677958-2f1d53086ebc?auto=format&fit=crop&q=80&w=1200",
    ],
    category: "Smartphones",
    rating: 4.9,
    reviews: 1240,
    isNew: true,
    isTrending: true,
    stock: 50,
    colors: ["#000000", "#FFFFFF", "#2563EB"],
    storage: ["256GB", "512GB", "1TB"],
    ram: ["12GB", "16GB"],
    sku: "PAS-X1P-BLK-256",
    barcode: "847294029472",
    warranty: "2-Year Premium Manufacturer Warranty",
    accessories: ["p-6", "p-7", "p-8"],
    availability: "In Stock",
    tradeInEligible: true,
    installmentAvailable: true,
    description: "Experience the future in your hands. A masterpiece of engineering with revolutionary camera system and aerospace-grade titanium design.",
    features: ["6.8\" AMOLED Display", "Triple 108MP Camera", "5000mAh Battery", "Snapdragon 8 Gen 3"],
    specs: [
      { name: "Display", value: "6.8\" Dynamic AMOLED 2X, 120Hz" },
      { name: "Processor", value: "Snapdragon 8 Gen 3 for Galaxy" },
      { name: "Main Camera", value: "108MP f/1.8 OIS" },
      { name: "Battery", value: "5000mAh with 100W Fast Charging" },
      { name: "OS", value: "Android 14 with PasyOS 2.0" },
      { name: "Water Resistance", value: "IP68" },
      { name: "Materials", value: "Titanium Frame, Ceramic Back" }
    ],
    faqs: [
      { question: "Does it come with a charger in the box?", answer: "No, to reduce environmental impact, the charger is sold separately. We recommend the Pasy Fast Charger 100W." },
      { question: "Is the battery easily replaceable?", answer: "The battery is not user-replaceable, but can be serviced at any authorized Pasy service center." },
      { question: "Does it support wireless charging?", answer: "Yes, it supports up to 50W wireless charging and reverse wireless charging." }
    ],
    productReviews: [
      { id: "r-1", userName: "Alex D.", rating: 5, date: "2024-03-15", comment: "Absolutely stunning device. The camera quality is unmatched.", helpful: 142 },
      { id: "r-2", userName: "Sarah W.", rating: 4, date: "2024-03-10", comment: "Great phone, super fast. A bit on the heavy side though.", helpful: 89 },
      { id: "r-3", userName: "Mike T.", rating: 5, date: "2024-03-05", comment: "The battery life is incredible. Easily lasts two full days.", helpful: 210 }
    ]
  },
  {
    id: "p-2",
    name: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    price: 1299,
    image: "https://images.unsplash.com/photo-1707343843437-caacff5cfa74?auto=format&fit=crop&q=80&w=800",
    category: "Smartphones",
    rating: 4.8,
    reviews: 3200,
    isTrending: true,
    stock: 120,
    colors: ["#333333", "#EAEAEA", "#5D5D5D"],
    storage: ["256GB", "512GB", "1TB"],
    features: ["6.8\" Dynamic AMOLED", "200MP Camera", "Snapdragon 8 Gen 3", "S Pen Included"]
  },
  {
    id: "p-3",
    name: "iPhone 15 Pro Max",
    brand: "Apple",
    price: 1199,
    oldPrice: 1299,
    image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&q=80&w=800",
    category: "Smartphones",
    rating: 4.9,
    reviews: 8450,
    isTrending: true,
    stock: 200,
    colors: ["#4A4A4A", "#F0F0F0", "#303030", "#A99E90"],
    storage: ["256GB", "512GB", "1TB"],
    features: ["6.7\" Super Retina XDR", "A17 Pro chip", "Titanium design", "Action button"]
  },
  {
    id: "p-4",
    name: "Google Pixel 8 Pro",
    brand: "Google",
    price: 999,
    image: "https://images.unsplash.com/photo-1696426435017-c81b2a265691?auto=format&fit=crop&q=80&w=800",
    category: "Smartphones",
    rating: 4.7,
    reviews: 950,
    stock: 85,
    colors: ["#000000", "#E8EAED", "#8AB4F8"],
    storage: ["128GB", "256GB", "512GB"],
    features: ["6.7\" Super Actua display", "Tensor G3 chip", "Pro-level cameras", "7 years of updates"]
  },
  {
    id: "p-5",
    name: "Nothing Phone (2)",
    brand: "Nothing",
    price: 699,
    image: "https://images.unsplash.com/photo-1689255554316-2c5e57973062?auto=format&fit=crop&q=80&w=800",
    category: "Smartphones",
    rating: 4.6,
    reviews: 540,
    isNew: true,
    stock: 45,
    colors: ["#111111", "#F5F5F5"],
    storage: ["256GB", "512GB"],
    features: ["6.7\" LTPO OLED", "Snapdragon 8+ Gen 1", "Glyph Interface", "Nothing OS 2.0"]
  },
  {
    id: "p-6",
    name: "Pasy Buds Pro",
    brand: "Pasy",
    price: 199,
    oldPrice: 249,
    image: "https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?auto=format&fit=crop&q=80&w=800",
    category: "Accessories",
    rating: 4.8,
    reviews: 620,
    isTrending: true,
    stock: 300,
    colors: ["#000000", "#FFFFFF"],
    storage: [],
    features: ["Active Noise Cancellation", "Hi-Res Audio", "30h Battery Life", "Spatial Audio"]
  },
  {
    id: "p-7",
    name: "Pasy Watch Series X",
    brand: "Pasy",
    price: 399,
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&q=80&w=800",
    category: "Accessories",
    rating: 4.7,
    reviews: 410,
    isNew: true,
    stock: 150,
    colors: ["#111111", "#CCCCCC", "#2563EB"],
    storage: [],
    features: ["Sapphire Crystal", "Advanced Health Tracking", "LTE Connectivity", "Always-On Display"]
  },
  {
    id: "p-8",
    name: "Pasy Fast Charger 100W",
    brand: "Pasy",
    price: 49,
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&q=80&w=800",
    category: "Accessories",
    rating: 4.9,
    reviews: 890,
    stock: 500,
    colors: ["#FFFFFF", "#000000"],
    storage: [],
    features: ["100W Output", "GaN Technology", "Dual USB-C", "Compact Design"]
  }
];

export const brands = ["Pasy", "Apple", "Samsung", "Google", "Nothing"];
export const categories = ["Smartphones", "Accessories", "Tablets", "Laptops"];
