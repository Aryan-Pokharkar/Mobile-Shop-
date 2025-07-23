import React, { useState } from 'react';
import ProductCard from './ProductCard';

const offers = [
  {
    id: 1,
    brand: 'Apple',
    name: 'iPhone 14 Pro',
    price: '₹1,19,999',
    originalPrice: '₹1,29,999',
    rating: 4.5,
    image:
      'https://m.media-amazon.com/images/I/61cwywLZR-L._AC_UY327_FMwebp_QL65_.jpg',
  },
  {
    id: 2,
    brand: 'Samsung',
    name: 'Galaxy S23 Ultra',
    price: '₹99,999',
    originalPrice: '₹1,09,999',
    rating: 4.3,
    image:
      'https://m.media-amazon.com/images/I/718tAI-i2uL._AC_UY327_FMwebp_QL65_.jpg',
  },
  {
    id: 3,
    brand: 'OnePlus',
    name: '11R 5G',
    price: '₹39,999',
    originalPrice: '₹44,999',
    rating: 4.1,
    image:
      'https://m.media-amazon.com/images/I/613wl8JI1+L._AC_UY327_FMwebp_QL65_.jpg',
  },
  {
    id: 4,
    brand: 'Realme',
    name: 'Narzo 60 Pro',
    price: '₹19,999',
    originalPrice: '₹24,999',
    rating: 4.0,
    image:
      'https://m.media-amazon.com/images/I/71AUNTs39lL._AC_UY327_FMwebp_QL65_.jpg',
  },
  {
    id: 5,
    brand: 'Xiaomi',
    name: 'Redmi Note 12',
    price: '₹15,999',
    originalPrice: '₹17,999',
    rating: 4.2,
    image:
      'https://m.media-amazon.com/images/I/81-FAwtrstL._AC_UL480_FMwebp_QL65_.jpg',
  },
];

const Offers = () => {
  return (
    <section className="py-10 px-4 md:px-10 bg-gray-100">
      <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
        Latest Offers
      </h2>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 justify-center">
        {offers.map((product) => {
          // Add offer flag for ProductCard
          const offerProduct = { ...product, offer: true };
          // Cart and wishlist state from localStorage
          const cart = JSON.parse(localStorage.getItem('cart')) || [];
          const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
          const inCart = cart.some((c) => c.id === product.id);
          const inWishlist = wishlist.some((w) => w.id === product.id);
          return (
            <ProductCard
              key={product.id}
              product={offerProduct}
              inCart={inCart}
              inWishlist={inWishlist}
              onAddToCart={() => {
                if (!inCart) {
                  const updated = [...cart, offerProduct];
                  localStorage.setItem('cart', JSON.stringify(updated));
                }
              }}
              onRemoveFromCart={() => {
                const updated = cart.filter((c) => c.id !== product.id);
                localStorage.setItem('cart', JSON.stringify(updated));
              }}
              onAddToWishlist={() => {
                if (!inWishlist) {
                  const updated = [...wishlist, offerProduct];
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
          See More Offers
        </button>
      </div>
    </section>
  );
};

export default Offers;
