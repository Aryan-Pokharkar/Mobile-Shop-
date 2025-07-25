/*export default function Review() {
  return (
    <div className="p-6 text-xl">
      📱 Reviews Page Under Construction!
    </div>
  );
}*/

import React, { useState } from "react";
//import "./Review.css";

export default function Reviews() {
  const [showForm, setShowForm] = useState(false);
  
 const [reviews, setReviews] = useState([
  {
    name: "Alice Johnson",
    comment: "Amazing service and fast delivery! Highly recommend this store.",
    rating: 5,
    image: "https://api.dicebear.com/7.x/fun-emoji/svg?seed=Alice%20Johnson",
  },
  {
    name: "David Lee",
    comment: "Product quality is great, and customer support is helpful.",
    rating: 5,
    image: "https://api.dicebear.com/7.x/fun-emoji/svg?seed=David%20Lee",
  },
  {
    name: "Sara Kim",
    comment: "Affordable prices and quick response. Will shop again!",
    rating: 5,
    image: "https://api.dicebear.com/7.x/fun-emoji/svg?seed=Sara%20Kim",
  },
]);



  const [formData, setFormData] = useState({
    name: "",
    comment: "",
  });

 const generateAvatar = (name) => {
  return `https://api.dicebear.com/7.x/fun-emoji/svg?seed=${encodeURIComponent(name)}`;
};

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.comment) return;

    const newReview = {
      ...formData,
      rating: 5,
     image: generateAvatar(formData.name),
    };

    setReviews([...reviews, newReview]);
    setFormData({ name: "", comment: "" });
    setShowForm(false);
  };

  return (
    <div className="review-container">
      <h2>User Reviews</h2>
      <button onClick={() => setShowForm(!showForm)} className="add-btn">
        Add Review
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} className="review-form">
          <input
            type="text"
            placeholder="Your Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <textarea
            placeholder="Your Review"
            value={formData.comment}
            onChange={(e) =>
              setFormData({ ...formData, comment: e.target.value })
            }
          ></textarea>
          <button type="submit" className="submit-btn">
            Submit
          </button>
        </form>
      )}

      <div className="reviews-list">
        {reviews.map((rev, idx) => (
          <div key={idx} className="review-card">
            <img src={rev.image} alt="user" className="review-img" />
            <h3>{rev.name}</h3>
            <div className="stars">★★★★★</div>
            <p>{rev.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
