import React from 'react';
import ProductCard from './ProductCard';

const bestSellersData = [
  {
    id: 1,
    name: 'Smartphone XYZ',
    price: 299,
    image: 'https://m.media-amazon.com/images/I/61cwywLZR-L._AC_UY327_FMwebp_QL65_.jpg',
  },
  {
    id: 2,
    name: 'Wireless Earbuds',
    price: 99,
    image: 'https://m.media-amazon.com/images/I/718tAI-i2uL._AC_UY327_FMwebp_QL65_.jpg',
  },
  {
    id: 3,
    name: 'Smartwatch Pro',
    price: 199,
    image: 'https://m.media-amazon.com/images/I/613wl8JI1+L._AC_UY327_FMwebp_QL65_.jpg',
  },
  {
    id: 4,
    name: 'Bluetooth Speaker',
    price: 49,
    image: 'https://m.media-amazon.com/images/I/81-FAwtrstL._AC_UL480_FMwebp_QL65_.jpg',
  },
];

const BestSellers = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold mb-8 text-center">Best Sellers</h2>
      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
        {bestSellersData.map((product) => {
          // Add bestSeller flag for ProductCard
          const bestSellerProduct = { ...product, bestSeller: true, rating: product.rating || 4.5 };
          // Cart and wishlist state from localStorage
          const cart = JSON.parse(localStorage.getItem('cart')) || [];
          const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
          const inCart = cart.some((c) => c.id === product.id);
          const inWishlist = wishlist.some((w) => w.id === product.id);
          return (
            <ProductCard
              key={product.id}
              product={bestSellerProduct}
              inCart={inCart}
              inWishlist={inWishlist}
              onAddToCart={() => {
                if (!inCart) {
                  const updated = [...cart, bestSellerProduct];
                  localStorage.setItem('cart', JSON.stringify(updated));
                }
              }}
              onRemoveFromCart={() => {
                const updated = cart.filter((c) => c.id !== product.id);
                localStorage.setItem('cart', JSON.stringify(updated));
              }}
              onAddToWishlist={() => {
                if (!inWishlist) {
                  const updated = [...wishlist, bestSellerProduct];
                  localStorage.setItem('wishlist', JSON.stringify(updated));
                }
              }}
              onRemoveFromWishlist={() => {
                const updated = wishlist.filter((w) => w.id !== product.id);
                localStorage.setItem('wishlist', JSON.stringify(updated));
              }}
              showActions={true}
              pageType={null}
            />
          );
        })}
      </div>
      {/* See More Button */}
      <div className="text-center mt-12">
        <button className="bg-black text-white py-2 px-8 rounded-full hover:bg-gray-800 transition-all duration-300 text-sm font-semibold shadow-md">
          See More Products
        </button>
      </div>
    </section>
  );
};

export default BestSellers;
