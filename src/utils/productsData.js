// Sample main products data
const productsData = [
  // Smartphones
  {
    id: 301,
    name: "iPhone 15 Pro",
    price: 120000,
    image: "https://m.media-amazon.com/images/I/81fxjeu8fdL._AC_UY327_FMwebp_QL65_.jpg",
    images: [
      "https://m.media-amazon.com/images/I/81fxjeu8fdL._AC_UY327_FMwebp_QL65_.jpg",
      "https://m.media-amazon.com/images/I/81fxjeu8fdL._AC_UY218_.jpg",
      "https://m.media-amazon.com/images/I/81fxjeu8fdL._AC_UY218_.jpg"
    ],
    category: "Smartphones",
    brand: "Apple",
    color: "Black",
    rating: 4.9,
    description: "Apple iPhone 15 Pro with A17 chip, 256GB, Black."
  },
  // Smartwatches
  {
    id: 302,
    name: "Samsung Galaxy Watch 6",
    price: 24999,
    image: "https://m.media-amazon.com/images/I/71w6c5vFJkL._AC_UY327_FMwebp_QL65_.jpg",
    images: [
      "https://m.media-amazon.com/images/I/71w6c5vFJkL._AC_UY327_FMwebp_QL65_.jpg",
      "https://m.media-amazon.com/images/I/71w6c5vFJkL._AC_UY218_.jpg",
      "https://m.media-amazon.com/images/I/71w6c5vFJkL._AC_UY218_.jpg"
    ],
    category: "Smartwatches",
    brand: "Samsung",
    color: "Silver",
    rating: 4.7,
    description: "Samsung Galaxy Watch 6, AMOLED, Silver, GPS."
  },
  // Tablets
  {
    id: 303,
    name: "OnePlus Pad",
    price: 37999,
    image: "https://m.media-amazon.com/images/I/61uA2UVnYWL._AC_UY327_FMwebp_QL65_.jpg",
    images: [
      "https://m.media-amazon.com/images/I/61uA2UVnYWL._AC_UY327_FMwebp_QL65_.jpg",
      "https://m.media-amazon.com/images/I/61uA2UVnYWL._AC_UY218_.jpg",
      "https://m.media-amazon.com/images/I/61uA2UVnYWL._AC_UY218_.jpg"
    ],
    category: "Tablets",
    brand: "OnePlus",
    color: "Green",
    rating: 4.5,
    description: "OnePlus Pad 11.6-inch, 8GB RAM, 128GB, Green."
  },
  // Laptops
  {
    id: 304,
    name: "HP Pavilion 15",
    price: 74999,
    image: "https://m.media-amazon.com/images/I/71jG+e7roXL._AC_UY327_FMwebp_QL65_.jpg",
    images: [
      "https://m.media-amazon.com/images/I/71jG+e7roXL._AC_UY327_FMwebp_QL65_.jpg",
      "https://m.media-amazon.com/images/I/71jG+e7roXL._AC_UY218_.jpg",
      "https://m.media-amazon.com/images/I/71jG+e7roXL._AC_UY218_.jpg"
    ],
    category: "Laptops",
    brand: "HP",
    color: "Silver",
    rating: 4.6,
    description: "HP Pavilion 15, 12th Gen i5, 16GB RAM, 512GB SSD, Silver."
  },
  // Existing sample products
  {
    id: 201,
    name: "Laptop Sleeve",
    price: 599,
    image: "https://m.media-amazon.com/images/I/61cwywLZR-L._AC_UY327_FMwebp_QL65_.jpg",
    category: "Accessories",
    rating: 4.4,
    description: "Protective laptop sleeve for 13-15 inch laptops."
  },
  {
    id: 204,
    name: "Wireless Mouse",
    price: 499,
    image: "https://m.media-amazon.com/images/I/61cwywLZR-L._AC_UY327_FMwebp_QL65_.jpg",
    category: "Accessories",
    rating: 4.3,
    description: "Ergonomic wireless mouse with long battery life."
  }
];

export default productsData;
