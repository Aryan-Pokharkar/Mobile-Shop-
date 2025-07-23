import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const ORDER_STEPS = [
  "Shipping Info",
  "Payment",
  "Review & Confirm"
];

export default function OrderNow() {
  const location = useLocation();
  const navigate = useNavigate();
  // Accept multiple products from location.state
  const { product, amount, products } = location.state || {};
  const [step, setStep] = useState(0);
  const [shipping, setShipping] = useState({ name: "", address: "", phone: "" });
  const [payment, setPayment] = useState({ method: "UPI", upi: "" });
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || !user.email) {
      navigate("/login");
    }
  }, [navigate]);

  const handleNext = () => setStep((s) => Math.min(s + 1, ORDER_STEPS.length - 1));
  const handlePrev = () => setStep((s) => Math.max(s - 1, 0));

  const handlePlaceOrder = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setShowPopup(true);
      // Save order(s) to localStorage for user and admin
      const user = JSON.parse(localStorage.getItem("user"));
      const globalOrders = JSON.parse(localStorage.getItem("orders")) || [];
      const userOrders = JSON.parse(localStorage.getItem(`orders_${user?.email}`)) || [];
      let newOrders = [];
      if (products && Array.isArray(products)) {
        newOrders = products.map(p => ({
          id: Date.now() + Math.floor(Math.random() * 10000),
          product: p.name,
          productId: p.id,
          amount: 1,
          userEmail: user?.email || "guest",
          shipping,
          payment,
          status: "Processing",
          date: new Date().toLocaleDateString()
        }));
      } else if (product) {
        newOrders = [{
          id: Date.now(),
          product: product.name,
          productId: product.id,
          amount,
          userEmail: user?.email || "guest",
          shipping,
          payment,
          status: "Processing",
          date: new Date().toLocaleDateString()
        }];
      }
      // Save to user's own orders
      const updatedUserOrders = [...userOrders, ...newOrders].filter(o => o.userEmail === user?.email);
      localStorage.setItem(`orders_${user?.email}`, JSON.stringify(updatedUserOrders));
      // Save to global orders, but do NOT associate with admin email
      // Remove any logic that sets admin email for user orders
      // Just add all orders to global orders for admin view
      localStorage.setItem("orders", JSON.stringify([...globalOrders, ...newOrders]));
      // Optionally clear cart after placing order
      if (products && Array.isArray(products)) {
        localStorage.setItem("cart", JSON.stringify([]));
      }
    }, 1500);
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-lg shadow-lg mt-6">
      <h2 className="text-2xl font-bold mb-6 text-center">Order Now</h2>
      <div className="flex justify-center gap-4 mb-8">
        {ORDER_STEPS.map((s, idx) => (
          <div key={s} className={`px-4 py-2 rounded-full font-semibold ${step === idx ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"}`}>{s}</div>
        ))}
      </div>
      {step === 0 && (
        <div className="space-y-4">
          <h3 className="font-semibold mb-2">Shipping Information</h3>
          {/* Show product price and delivery price */}
          <div className="mb-4 p-4 bg-blue-50 rounded">
            {products && Array.isArray(products) ? (
              <>
                <p className="font-semibold mb-1">Products:</p>
                <ul className="mb-2">
                  {products.map((p) => (
                    <li key={p.id}>{p.name} (₹{p.price}) {p.deliveryPrice ? <span className="text-xs text-gray-600">+ Delivery: ₹{p.deliveryPrice}</span> : null}</li>
                  ))}
                </ul>
                <p><strong>Total Price:</strong> ₹{products.reduce((sum, p) => sum + (p.price || 0), 0)}</p>
                {products.some(p => p.deliveryPrice) && (
                  <p><strong>Total Delivery:</strong> ₹{products.reduce((sum, p) => sum + (p.deliveryPrice || 0), 0)}</p>
                )}
              </>
            ) : (
              <>
                <p><strong>Product:</strong> {product?.name} (₹{product?.price}) {product?.deliveryPrice ? <span className="text-xs text-gray-600">+ Delivery: ₹{product?.deliveryPrice}</span> : null}</p>
                <p><strong>Total Price:</strong> ₹{product?.price * (amount || 1)}</p>
                {product?.deliveryPrice ? <p><strong>Delivery Price:</strong> ₹{product?.deliveryPrice}</p> : null}
              </>
            )}
          </div>
          <input type="text" placeholder="Name" value={shipping.name} onChange={e => setShipping({ ...shipping, name: e.target.value })} className="border px-3 py-2 rounded w-full" />
          <input type="text" placeholder="Address" value={shipping.address} onChange={e => setShipping({ ...shipping, address: e.target.value })} className="border px-3 py-2 rounded w-full" />
          <input type="text" placeholder="Phone" value={shipping.phone} onChange={e => setShipping({ ...shipping, phone: e.target.value })} className="border px-3 py-2 rounded w-full" />
          <div className="flex justify-end gap-2 mt-4">
            <button onClick={handleNext} className="bg-blue-600 text-white px-4 py-2 rounded">Next</button>
          </div>
        </div>
      )}
      {step === 1 && (
        <div className="space-y-4">
          <h3 className="font-semibold mb-2">Payment</h3>
          <select value={payment.method} onChange={e => setPayment({ ...payment, method: e.target.value })} className="border px-3 py-2 rounded w-full">
            <option value="UPI">UPI</option>
            <option value="COD">Cash on Delivery</option>
          </select>
          {payment.method === "UPI" && (
            <input type="text" placeholder="UPI ID" value={payment.upi} onChange={e => setPayment({ ...payment, upi: e.target.value })} className="border px-3 py-2 rounded w-full" />
          )}
          <div className="flex justify-between gap-2 mt-4">
            <button onClick={handlePrev} className="bg-gray-400 text-white px-4 py-2 rounded">Back</button>
            <button onClick={handleNext} className="bg-blue-600 text-white px-4 py-2 rounded">Next</button>
          </div>
        </div>
      )}
      {step === 2 && (
        <div className="space-y-4">
          <h3 className="font-semibold mb-2">Review & Confirm</h3>
          <div className="border rounded p-4 bg-gray-50">
            {products && Array.isArray(products) ? (
              <>
                <p><strong>Products:</strong></p>
                <ul className="mb-2">
                  {products.map((p) => (
                    <li key={p.id}>{p.name} (₹{p.price})</li>
                  ))}
                </ul>
                <p><strong>Total Price:</strong> ₹{products.reduce((sum, p) => sum + (p.price || 0), 0)}</p>
              </>
            ) : (
              <>
                <p><strong>Product:</strong> {product?.name} (₹{product?.price})</p>
                <p><strong>Total Price:</strong> ₹{product?.price * (amount || 1)}</p>
              </>
            )}
            <p><strong>Amount:</strong> {products ? products.length : amount}</p>
            <p><strong>Shipping:</strong> {shipping.name}, {shipping.address}, {shipping.phone}</p>
            <p><strong>Payment:</strong> {payment.method} {payment.method === "UPI" && payment.upi}</p>
          </div>
          <div className="flex justify-between gap-2 mt-4">
            <button onClick={handlePrev} className="bg-gray-400 text-white px-4 py-2 rounded">Back</button>
            <button onClick={handlePlaceOrder} className="bg-green-600 text-white px-4 py-2 rounded" disabled={loading}>{loading ? "Placing..." : "Place Order"}</button>
          </div>
        </div>
      )}
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white rounded-xl shadow-2xl p-8 flex flex-col items-center gap-4 relative min-w-[320px]">
            <span className="text-5xl animate-bounce" role="img" aria-label="sticker">🎉🛍️</span>
            <h2 className="text-2xl font-bold text-green-700 flex items-center gap-2">
              Order placed successfully!
              <span className="text-2xl" role="img" aria-label="success">✅</span>
            </h2>
            <p className="text-gray-600">Thank you for your purchase. You can view your order in your profile.</p>
            <button
              className="absolute top-2 right-2 text-gray-400 hover:text-red-500 text-3xl"
              onClick={() => { setShowPopup(false); navigate('/profile'); }}
              title="Go to Profile"
            >
              <span role="img" aria-label="close">❌</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
