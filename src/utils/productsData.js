
const productsData = [
  // Smartphones
  {
    id: 101,
    name: "iPhone 15 Pro",
    price: 120000,
    image: "https://m.media-amazon.com/images/I/81fxjeu8fdL._AC_UY327_FMwebp_QL65_.jpg",
    images: [
      "https://m.media-amazon.com/images/I/81fxjeu8fdL._AC_UY218_.jpg",
      "https://m.media-amazon.com/images/I/81fxjeu8fdL._AC_SX679_.jpg",
      "https://m.media-amazon.com/images/I/81fxjeu8fdL._AC_SX522_.jpg"
    ],
    category: "Smartphones",
    brand: "Apple",
    color: "Black",
    rating: 4.9,
    inStock: true,
    isOffer: false,
    isBestSeller: true,
    badge: "Best Seller",
    description: "Apple iPhone 15 Pro, 256GB, A17 Pro chip, Black Titanium."
  },
  {
    id: 102,
    name: "Redmi Note 13 Pro",
    price: 24999,
    image: "https://m.media-amazon.com/images/I/71qGismu6NL._AC_UY218_.jpg",
    images: [
      "https://m.media-amazon.com/images/I/71qGismu6NL._AC_UY218_.jpg",
      "https://m.media-amazon.com/images/I/71qGismu6NL._AC_SX679_.jpg",
      "https://m.media-amazon.com/images/I/71qGismu6NL._AC_SX522_.jpg"
    ],
    category: "Smartphones",
    brand: "Xiaomi",
    color: "Blue",
    rating: 4.5,
    inStock: true,
    isOffer: true,
    isBestSeller: false,
    badge: "Offer",
    description: "Redmi Note 13 Pro, 8GB RAM, 256GB, 200MP Camera, Blue."
  },
  {
    id: 103,
    name: "Realme 12 Pro+",
    price: 28999,
    image: "https://m.media-amazon.com/images/I/61imYpK33qL._AC_UY327_FMwebp_QL65_.jpg",
    images: [
      "https://m.media-amazon.com/images/I/61imYpK33qL._AC_UY218_.jpg",
      "https://m.media-amazon.com/images/I/61imYpK33qL._AC_SX679_.jpg",
      "https://m.media-amazon.com/images/I/61imYpK33qL._AC_SX522_.jpg"
    ],
    category: "Smartphones",
    brand: "Realme",
    color: "Gold",
    rating: 4.3,
    inStock: false,
    isOffer: false,
    isBestSeller: false,
    badge: "",
    description: "Realme 12 Pro+, 12GB RAM, 256GB, Periscope Camera, Gold."
  },
  // Smartwatches
  {
    id: 104,
    name: "Samsung Galaxy Watch 6",
    price: 24999,
    image: "https://m.media-amazon.com/images/I/81fxjeu8fdL._AC_UY327_FMwebp_QL65_.jpg",
    images: [
      "https://m.media-amazon.com/images/I/81fxjeu8fdL._AC_UY218_.jpg",
      "https://m.media-amazon.com/images/I/81fxjeu8fdL._AC_SX679_.jpg",
      "https://m.media-amazon.com/images/I/81fxjeu8fdL._AC_SX522_.jpg"
    ],
    category: "Smartwatches",
    brand: "Samsung",
    color: "Silver",
    rating: 4.7,
    inStock: true,
    isOffer: true,
    isBestSeller: false,
    badge: "Offer",
    description: "Galaxy Watch 6 with AMOLED display, health tracking, GPS."
  },
  {
    id: 105,
    name: "Noise ColorFit Ultra 3",
    price: 3499,
     image: "https://m.media-amazon.com/images/I/71qGismu6NL._AC_UY218_.jpg",
    images: [
      "https://m.media-amazon.com/images/I/71qGismu6NL._AC_UY218_.jpg",
      "https://m.media-amazon.com/images/I/71qGismu6NL._AC_SX679_.jpg",
      "https://m.media-amazon.com/images/I/71qGismu6NL._AC_SX522_.jpg"
    ],
    category: "Smartwatches",
    brand: "Noise",
    color: "Black",
    rating: 4.4,
    inStock: true,
    isOffer: true,
    isBestSeller: true,
    badge: "Best Seller",
    description: "ColorFit Ultra 3 with 1.96” AMOLED Display, 100+ Sports Modes."
  },
  {
    id: 106,
    name: "Amazfit GTS 4",
    price: 12999,
    image: "https://m.media-amazon.com/images/I/61imYpK33qL._AC_UY327_FMwebp_QL65_.jpg",
    images: [
      "https://m.media-amazon.com/images/I/61imYpK33qL._AC_UY218_.jpg",
      "https://m.media-amazon.com/images/I/61imYpK33qL._AC_SX679_.jpg",
      "https://m.media-amazon.com/images/I/61imYpK33qL._AC_SX522_.jpg"
    ],
    category: "Smartwatches",
    brand: "Amazfit",
    color: "Gray",
    rating: 4.2,
    inStock: false,
    isOffer: false,
    isBestSeller: false,
    badge: "",
    description: "Amazfit GTS 4, 1.75” AMOLED, Alexa Built-in, Gray."
  },
  // Tablets
  {
    id: 107,
    name: "OnePlus Pad",
    price: 37999,
    image: "https://m.media-amazon.com/images/I/61uA2UVnYWL._AC_UY327_FMwebp_QL65_.jpg",
    images: [
      "https://m.media-amazon.com/images/I/61uA2UVnYWL._AC_UY218_.jpg",
      "https://m.media-amazon.com/images/I/61uA2UVnYWL._AC_SX679_.jpg",
      "https://m.media-amazon.com/images/I/61uA2UVnYWL._AC_SX522_.jpg"
    ],
    category: "Tablets",
    brand: "OnePlus",
    color: "Green",
    rating: 4.5,
    inStock: true,
    isOffer: false,
    isBestSeller: true,
    badge: "Best Seller",
    description: "OnePlus Pad, 11.6-inch 2.8K display, Dolby Vision, 8GB RAM."
  },
  {
    id: 108,
    name: "Lenovo Tab M10",
    price: 15999,
    image: "https://m.media-amazon.com/images/I/71lVwl3q-kL._AC_UY327_FMwebp_QL65_.jpg",
    images: [
      "https://m.media-amazon.com/images/I/71lVwl3q-kL._AC_UY218_.jpg",
      "https://m.media-amazon.com/images/I/71lVwl3q-kL._AC_SX679_.jpg",
      "https://m.media-amazon.com/images/I/71lVwl3q-kL._AC_SX522_.jpg"
    ],
    category: "Tablets",
    brand: "Lenovo",
    color: "White",
    rating: 4.1,
    inStock: true,
    isOffer: true,
    isBestSeller: false,
    badge: "Offer",
    description: "Lenovo Tab M10, 10.1-inch FHD, 4GB RAM, 64GB, White."
  },
  {
    id: 109,
    name: "Oppo Pad Air",
    price: 18999,
    image: "https://m.media-amazon.com/images/I/61l9ppRIiqL._AC_UY327_FMwebp_QL65_.jpg",
    images: [
      "https://m.media-amazon.com/images/I/61l9ppRIiqL._AC_UY218_.jpg",
      "https://m.media-amazon.com/images/I/61l9ppRIiqL._AC_SX679_.jpg",
      "https://m.media-amazon.com/images/I/61l9ppRIiqL._AC_SX522_.jpg"
    ],
    category: "Tablets",
    brand: "Oppo",
    color: "Silver",
    rating: 4.0,
    inStock: false,
    isOffer: false,
    isBestSeller: false,
    badge: "",
    description: "Oppo Pad Air, 10.36-inch 2K, 4GB RAM, 128GB, Silver."
  },
  // Laptops
  {
    id: 110,
    name: "HP Pavilion 15",
    price: 74999,
    image: "https://m.media-amazon.com/images/I/71jG+e7roXL._AC_UY327_FMwebp_QL65_.jpg",
    images: [
      "https://m.media-amazon.com/images/I/71jG+e7roXL._AC_UY218_.jpg",
      "https://m.media-amazon.com/images/I/71jG+e7roXL._AC_SX679_.jpg",
      "https://m.media-amazon.com/images/I/71jG+e7roXL._AC_SX522_.jpg"
    ],
    category: "Laptops",
    brand: "HP",
    color: "Silver",
    rating: 4.6,
    inStock: false,
    isOffer: true,
    isBestSeller: false,
    badge: "Offer",
    description: "HP Pavilion, Intel Core i5 12th Gen, 16GB RAM, 512GB SSD."
  },
  {
    id: 111,
    name: "Dell Inspiron 15",
    price: 69999,
    image: "https://m.media-amazon.com/images/I/71S8U9VzLTL._AC_UY327_FMwebp_QL65_.jpg",
    images: [
      "https://m.media-amazon.com/images/I/71S8U9VzLTL._AC_UY218_.jpg",
      "https://m.media-amazon.com/images/I/71S8U9VzLTL._AC_SX679_.jpg",
      "https://m.media-amazon.com/images/I/71S8U9VzLTL._AC_SX522_.jpg"
    ],
    category: "Laptops",
    brand: "Dell",
    color: "Gray",
    rating: 4.3,
    inStock: true,
    isOffer: false,
    isBestSeller: true,
    badge: "Best Seller",
    description: "Dell Inspiron 15, 12th Gen i5, 16GB RAM, 512GB SSD, Gray."
  },
  {
    id: 112,
    name: "Asus VivoBook 14",
    price: 59999,
    image: "https://m.media-amazon.com/images/I/71S8U9VzLTL._AC_UY327_FMwebp_QL65_.jpg",
    images: [
      "https://m.media-amazon.com/images/I/71S8U9VzLTL._AC_UY218_.jpg",
      "https://m.media-amazon.com/images/I/71S8U9VzLTL._AC_SX679_.jpg",
      "https://m.media-amazon.com/images/I/71S8U9VzLTL._AC_SX522_.jpg"
    ],
    category: "Laptops",
    brand: "Asus",
    color: "White",
    rating: 4.2,
    inStock: true,
    isOffer: false,
    isBestSeller: false,
    badge: "",
    description: "Asus VivoBook 14, 11th Gen i3, 8GB RAM, 512GB SSD, White."
  },
  // Accessories (Boat)
  {
    id: 113,
    name: "Boat Rockerz 450 Pro",
    price: 1999,
    image: "https://m.media-amazon.com/images/I/61I9-lN7XkL._AC_UY327_FMwebp_QL65_.jpg",
    images: [
      "https://m.media-amazon.com/images/I/61I9-lN7XkL._AC_UY218_.jpg",
      "https://m.media-amazon.com/images/I/61I9-lN7XkL._AC_SX679_.jpg",
      "https://m.media-amazon.com/images/I/61I9-lN7XkL._AC_SX522_.jpg"
    ],
    category: "Accessories",
    brand: "Boat",
    color: "Blue",
    rating: 4.2,
    inStock: true,
    isOffer: false,
    isBestSeller: false,
    badge: "",
    description: "Boat Rockerz 450 Pro with 70H Battery, Dual Pairing, Blue."
  },
  {
    id: 116,
    name: "JBL Tune 510BT",
    price: 2999,
    image: "https://m.media-amazon.com/images/I/61I9-lN7XkL._AC_UY327_FMwebp_QL65_.jpg",
    images: [
      "https://m.media-amazon.com/images/I/61I9-lN7XkL._AC_UY218_.jpg",
      "https://m.media-amazon.com/images/I/61I9-lN7XkL._AC_SX679_.jpg",
      "https://m.media-amazon.com/images/I/61I9-lN7XkL._AC_SX522_.jpg"
    ],
    category: "Accessories",
    brand: "JBL",
    color: "Black",
    rating: 4.5,
    inStock: true,
    isOffer: true,
    isBestSeller: true,
    badge: "Best Seller",
    description: "JBL Tune 510BT Wireless On-Ear Headphones, Pure Bass Sound, Black."
  },
  // Vivo Smartphone
  {
    id: 114,
    name: "Vivo V29 Pro",
    image: "https://m.media-amazon.com/images/I/61imYpK33qL._AC_UY327_FMwebp_QL65_.jpg",
    images: [
      "https://m.media-amazon.com/images/I/61imYpK33qL._AC_UY218_.jpg",
      "https://m.media-amazon.com/images/I/61imYpK33qL._AC_SX679_.jpg",
      "https://m.media-amazon.com/images/I/61imYpK33qL._AC_SX522_.jpg"
    ],
    category: "Smartphones",
    brand: "Vivo",
    color: "Red",
    rating: 4.4,
    inStock: true,
    isOffer: false,
    isBestSeller: false,
    badge: "",
    description: "Vivo V29 Pro, 12GB RAM, 256GB, 50MP Camera, Red."
  },
  // Oppo Smartphone
  {
    id: 115,
    name: "Oppo Reno 11",
    price: 31999,
    image: "https://m.media-amazon.com/images/I/61l9ppRIiqL._AC_UY327_FMwebp_QL65_.jpg",
    images: [
      "https://m.media-amazon.com/images/I/61l9ppRIiqL._AC_UY218_.jpg",
      "https://m.media-amazon.com/images/I/61l9ppRIiqL._AC_SX679_.jpg",
      "https://m.media-amazon.com/images/I/61l9ppRIiqL._AC_SX522_.jpg"
    ],
    category: "Smartphones",
    brand: "Oppo",
    color: "Green",
    rating: 4.1,
    inStock: false,
    isOffer: true,
    isBestSeller: false,
    badge: "Offer",
    description: "Oppo Reno 11, 8GB RAM, 256GB, 64MP Camera, Green."
  },
];

export default productsData;
