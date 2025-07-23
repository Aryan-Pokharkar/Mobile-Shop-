import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiSearch, FiHeart, FiShoppingCart } from "react-icons/fi";
import { FaUserCircle } from "react-icons/fa";
import { getLoggedInUser, logoutUser } from "../utils/authUtils";
import AuthModal from "./AuthModal";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const loggedInUser = getLoggedInUser();
    setUser(loggedInUser);

    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartCount(storedCart.length);
  }, [location]);

  const handleLogout = () => {
    logoutUser();
    setUser(null);
    navigate("/");
  };

  return (
    <>
      <nav className="bg-white shadow-md sticky top-0 z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-blue-700 hover:text-black transition-colors duration-200">MobileStore</Link>

          <div className="hidden md:flex space-x-6">
            <Link
              to="/"
              className={`px-2 py-1 rounded transition-colors duration-200 font-medium border-b-2 ${location.pathname === '/' ? 'text-blue-700 bg-blue-50 border-blue-700' : 'text-gray-700 hover:text-black hover:bg-gray-100 border-transparent'}`}
            >Home</Link>
            <Link
              to="/products"
              className={`px-2 py-1 rounded transition-colors duration-200 font-medium border-b-2 ${location.pathname.startsWith('/products') ? 'text-blue-700 bg-blue-50 border-blue-700' : 'text-gray-700 hover:text-black hover:bg-gray-100 border-transparent'}`}
            >Products</Link>
            <Link
              to="/review"
              className={`px-2 py-1 rounded transition-colors duration-200 font-medium border-b-2 ${location.pathname.startsWith('/review') ? 'text-blue-700 bg-blue-50 border-blue-700' : 'text-gray-700 hover:text-black hover:bg-gray-100 border-transparent'}`}
            >Reviews</Link>
            <Link
              to="/help"
              className={`px-2 py-1 rounded transition-colors duration-200 font-medium border-b-2 ${location.pathname.startsWith('/help') ? 'text-blue-700 bg-blue-50 border-blue-700' : 'text-gray-700 hover:text-black hover:bg-gray-100 border-transparent'}`}
            >Help</Link>
            {/* <Link to="/admin" className="hover:text-blue-500">Admin</Link> */}
          </div>

          <div className="flex items-center space-x-4 text-xl">
            <FiSearch className="cursor-pointer text-gray-700 hover:text-blue-700 transition-transform duration-200 hover:scale-110" />
            <Link to="/wishlist">
              <FiHeart className="text-gray-700 hover:text-blue-700 transition-transform duration-200 hover:scale-110" />
            </Link>
            <Link to="/cart" className="relative">
              <FiShoppingCart className="text-gray-700 hover:text-blue-700 transition-transform duration-200 hover:scale-110" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full border border-white">
                  {cartCount}
                </span>
              )}
            </Link>

            <Link to="/profile">
              <FaUserCircle className="text-2xl text-gray-700 hover:text-blue-700 transition-transform duration-200 hover:scale-110" />
            </Link>
            {user ? (
              <button onClick={handleLogout} className="text-sm text-gray-700 hover:text-black hover:underline transition-colors duration-200">
                Logout
              </button>
            ) : (
              <button
                onClick={() => setShowAuthModal(true)}
                className="text-sm bg-gradient-to-r from-blue-700 to-black text-white px-3 py-1 rounded shadow hover:from-black hover:to-blue-700 hover:scale-105 transition-transform duration-200 focus:outline-none focus:ring-2 focus:ring-blue-700"
              >
                Login
              </button>
            )}
          </div>
        </div>
      </nav>

      {showAuthModal && (
        <AuthModal onClose={() => setShowAuthModal(false)} setUser={setUser} />
      )}
    </>
  );
}