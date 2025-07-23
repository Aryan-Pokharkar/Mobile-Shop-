import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getLoggedInUser } from "../utils/authUtils";
import ProductCard from "../components/ProductCard";
import AuthModal from "../components/AuthModal";

export default function Cart() {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    const current = getLoggedInUser();
    if (!current) {
      setShowAuthModal(true);
      return;
    }
    setCart(JSON.parse(localStorage.getItem("cart")) || []);
  }, []);

  const handleRemoveFromCart = (id) => {
    const updated = cart.filter((c) => c.id !== id);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  // Update to send all cart products to OrderNow
  const handleGoToOrderNow = () => {
    if (cart.length === 0) return;
    navigate("/ordernow", { state: { products: cart } });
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
      <h2 className="text-2xl font-bold mb-6 text-center">My Cart</h2>
      {cart.length === 0 ? (
        <p className="text-gray-500 text-center">Your cart is empty.</p>
      ) : (
        <div className="w-full flex flex-wrap gap-6 justify-center">
          {cart.map((product) => (
            <div key={product.id} className="flex-grow-0 flex-shrink-0" style={{ minWidth: '280px', maxWidth: '340px' }}>
              <ProductCard
                product={product}
                inCart={true}
                inWishlist={(() => {
                  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
                  return wishlist.some((w) => w.id === product.id);
                })()}
                onRemoveFromCart={() => handleRemoveFromCart(product.id)}
                onAddToWishlist={() => {
                  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
                  if (!wishlist.some((w) => w.id === product.id)) {
                    const updated = [...wishlist, product];
                    localStorage.setItem("wishlist", JSON.stringify(updated));
                  }
                }}
                onRemoveFromWishlist={() => {
                  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
                  const updated = wishlist.filter((w) => w.id !== product.id);
                  localStorage.setItem("wishlist", JSON.stringify(updated));
                }}
                showActions={true}
                pageType="cart"
              />
            </div>
          ))}
        </div>
      )}
      {cart.length > 0 && (
        <div className="mt-4">
          <button
            onClick={handleGoToOrderNow}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Place Order
          </button>
        </div>
      )}
    </div>
  );
}