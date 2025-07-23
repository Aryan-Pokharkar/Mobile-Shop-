import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import productsData from "../utils/productsData";
import offersData from "../utils/offersData";
import bestSellersData from "../utils/bestSellersData";
import { getLoggedInUser } from "../utils/authUtils";
import AuthModal from "../components/AuthModal";

function getAllProducts() {
  return [...productsData, ...offersData, ...bestSellersData];
}

function calculateRatingPercentages(reviews) {
  const total = reviews.length;
  const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };

  reviews.forEach((r) => {
    const rounded = Math.floor(r.rating); // Convert to 1–5 integer
    if (rounded >= 1 && rounded <= 5) {
      counts[rounded] += 1;
    }
  });

  const percentages = {};
  for (let i = 5; i >= 1; i--) {
    const count = counts[i];
    const percent = total > 0 ? ((count / total) * 100).toFixed(1) : 0;
    percentages[i] = percent;
  }

  return percentages;
}

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [amount, setAmount] = useState(1);
  const [reviews, setReviews] = useState([]);
  const [userReview, setUserReview] = useState("");
  const [userRating, setUserRating] = useState(5);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authModalReason, setAuthModalReason] = useState("");
  const [showToast, setShowToast] = useState(false);

  const user = getLoggedInUser();

  useEffect(() => {
    const allProducts = getAllProducts();
    const found = allProducts.find((p) => String(p.id) === String(id));
    setProduct(found);
    setMainImage(found?.images ? found.images[0] : found?.image);

    const stored = JSON.parse(localStorage.getItem(`reviews_${id}`)) || [];
    const filtered = stored.filter((r) => r.userEmail && r.userName);
    localStorage.setItem(`reviews_${id}`, JSON.stringify(filtered));
    setReviews(filtered);
  }, [id]);

  const alreadyReviewed = user && reviews.some((r) => r.userEmail === user.email);

  const handleOrder = () => {
    if (!user || !user.email) {
      setAuthModalReason("order");
      setShowAuthModal(true);
      return;
    }
    navigate("/ordernow", { state: { product, amount } });
  };

  const handleAddReview = () => {
    if (!user || !user.email || !user.name) {
      setAuthModalReason("review");
      setShowAuthModal(true);
      return;
    }
    if (!userReview.trim() || alreadyReviewed) return;

    const newReview = {
      text: userReview,
      rating: parseFloat(userRating),
      date: new Date().toLocaleDateString(),
      productId: id,
      productName: product.name,
      userEmail: user.email,
      userName: user.name,
    };

    const updated = [...reviews, newReview];
    setReviews(updated);
    localStorage.setItem(`reviews_${id}`, JSON.stringify(updated));

    const adminReviews = JSON.parse(localStorage.getItem("adminReviews")) || [];
    localStorage.setItem("adminReviews", JSON.stringify([...adminReviews, newReview]));

    setUserReview("");
    setUserRating(5);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const ratingSummary = calculateRatingPercentages(reviews);

  if (!product) return <div className="p-8 text-center">Product not found.</div>;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-lg mt-6 relative">
      {/* Product Section */}
      <div className="flex flex-col md:flex-row gap-6 items-center">
        <div className="flex flex-col items-center gap-2">
          <img
            src={mainImage}
            alt={product.name}
            className="w-40 h-40 object-contain border-2 border-blue-200 rounded-lg"
          />
          {product.images?.length > 1 && (
            <div className="flex gap-2 mt-2">
              {product.images.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`${product.name} ${idx + 1}`}
                  className={`w-12 h-12 object-contain rounded cursor-pointer border-2 ${
                    mainImage === img ? "border-blue-500" : "border-gray-200"
                  }`}
                  onClick={() => setMainImage(img)}
                />
              ))}
            </div>
          )}
        </div>
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-blue-700 mb-2">{product.name}</h2>
          <p className="text-gray-700 mb-2">{product.description}</p>
          <div className="flex gap-4 items-center mb-2">
            <span className="text-green-600 font-bold text-lg">₹{product.price}</span>
            <span className="text-yellow-500">{product.rating}★</span>
            {product.offer && (
              <span className="bg-pink-100 text-pink-600 px-2 py-1 rounded text-xs">{product.offer}</span>
            )}
          </div>
          <div className="mb-4">
            <label className="mr-2 font-semibold">Amount:</label>
            <input
              type="number"
              min={1}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="border px-2 py-1 rounded w-20"
            />
          </div>
          <button
            onClick={handleOrder}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Order Now
          </button>
        </div>
      </div>

      {/* Rating Summary */}
      <div className="mt-10">
        <h3 className="text-lg font-bold mb-3">Overall Rating Breakdown</h3>
        <div className="space-y-2">
          {[5, 4, 3, 2, 1].map((star) => (
            <div key={star} className="flex items-center gap-2">
              <span className="w-10 text-right text-sm font-medium">{star}★</span>
              <div className="w-full bg-gray-200 rounded h-3">
                <div
                  style={{ width: `${ratingSummary[star]}%` }}
                  className="h-full bg-yellow-400 rounded"
                ></div>
              </div>
              <span className="w-12 text-sm text-gray-600">{ratingSummary[star]}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-10">
        <h3 className="text-xl font-bold mb-4">User Reviews</h3>
        {reviews.length === 0 ? (
          <p className="text-gray-500">No reviews yet.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {reviews.map((r, idx) => (
              <div key={idx} className="bg-gray-50 border rounded-lg p-4 shadow">
                <div className="flex items-center gap-3 mb-2">
                  <img
                    src={`https://api.dicebear.com/7.x/initials/svg?seed=${r.userName}`}
                    alt="avatar"
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-800">{r.userName}</h4>
                    <p className="text-xs text-gray-500">{r.date}</p>
                  </div>
                </div>
                <p className="text-yellow-500 font-medium mb-1">{r.rating}★</p>
                <p className="text-gray-700">{r.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Review Section */}
      <div className="border-t mt-10 pt-6">
        <h4 className="font-semibold mb-2">Add Your Review</h4>
        {!user && (
          <p className="text-sm text-red-500 mb-2">
            Please{" "}
            <button
              onClick={() => {
                setAuthModalReason("review");
                setShowAuthModal(true);
              }}
              className="text-blue-600 underline hover:text-blue-800"
            >
              log in
            </button>{" "}
            to write a review.
          </p>
        )}
        {user && alreadyReviewed && (
          <p className="text-sm text-green-600 mb-2">You already submitted a review.</p>
        )}
        <div className="space-y-2">
          <input
            type="number"
            step="0.1"
            min="1"
            max="5"
            value={userRating}
            onChange={(e) => setUserRating(Number(e.target.value))}
            className="border px-2 py-1 rounded w-full"
            placeholder="Rating (1 to 5)"
          />
          <textarea
            value={userReview}
            onChange={(e) => setUserReview(e.target.value)}
            rows={3}
            className="border rounded w-full px-2 py-1"
            placeholder="Write your review..."
          />
          <button
            onClick={handleAddReview}
            className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700 transition"
            disabled={!user || alreadyReviewed}
          >
            Submit Review
          </button>
        </div>
      </div>

      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          setUser={() => setShowAuthModal(false)}
        />
      )}

      {showToast && (
        <div className="fixed bottom-6 right-6 bg-green-600 text-white px-4 py-2 rounded shadow-md z-50">
          Review submitted successfully!
        </div>
      )}
    </div>
  );
}
