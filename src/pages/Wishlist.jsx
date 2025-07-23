import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getLoggedInUser } from "../utils/authUtils";
import ProductCard from "../components/ProductCard";
import AuthModal from "../components/AuthModal";

export default function Wishlist() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const navigate = useNavigate();
  // Removed unused 'user' state
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const current = getLoggedInUser();
    if (!current) {
      setShowAuthModal(true);
      return;
    }
    setWishlist(JSON.parse(localStorage.getItem("wishlist")) || []);
  }, []);

  const handleRemoveFromWishlist = (id) => {
    const updated = wishlist.filter((w) => w.id !== id);
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  // Update to send all wishlist products to OrderNow
  const handleGoToOrderNow = () => {
    if (wishlist.length === 0) return;
    navigate("/ordernow", { state: { products: wishlist } });
  };

  if (showAuthModal) {
    return (
      <AuthModal
        onClose={() => {
          setShowAuthModal(false);
          navigate(-1);
        }}
        setUser={() => {
          setShowAuthModal(false);
        }}
      />
    );
  }
  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">My Wishlist</h2>
      {wishlist.length === 0 ? (
        <p className="text-gray-500 text-center">Your wishlist is empty.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 animate-fadeIn">
          {wishlist.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              inWishlist={true}
              inCart={(() => {
                const cart = JSON.parse(localStorage.getItem("cart")) || [];
                return cart.some((c) => c.id === product.id);
              })()}
              onRemoveFromWishlist={() => handleRemoveFromWishlist(product.id)}
              onAddToCart={() => {
                const cart = JSON.parse(localStorage.getItem("cart")) || [];
                if (!cart.some((c) => c.id === product.id)) {
                  const updated = [...cart, product];
                  localStorage.setItem("cart", JSON.stringify(updated));
                }
              }}
              onRemoveFromCart={() => {
                const cart = JSON.parse(localStorage.getItem("cart")) || [];
                const updated = cart.filter((c) => c.id !== product.id);
                localStorage.setItem("cart", JSON.stringify(updated));
              }}
              showActions={true}
              pageType="wishlist"
            />
          ))}
        </div>
      )}
      {wishlist.length > 0 && (
        <div className="mt-4">
          <button
            onClick={handleGoToOrderNow}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Place All as Order
          </button>
        </div>
      )}
    </div>
  );
}
