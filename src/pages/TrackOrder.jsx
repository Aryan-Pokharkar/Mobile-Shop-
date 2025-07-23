
import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function TrackOrder({ orders: propOrders }) {
  const location = useLocation();
  const [trackOrderId, setTrackOrderId] = useState("");
  const [trackStatus, setTrackStatus] = useState("");
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.email) {
      const userOrders = JSON.parse(localStorage.getItem(`orders_${user.email}`)) || [];
      setOrders(userOrders);
    }
  }, [propOrders]);

  useEffect(() => {
    // If order ID is in query param, set it
    const params = new URLSearchParams(location.search);
    const id = params.get("id");
    if (id) {
      setTrackOrderId(id);
      const order = orders.find(o => String(o.id) === String(id));
      setTrackStatus(order ? order.status : "Order not found");
    }
  }, [location.search, orders]);

  const handleTrackOrder = () => {
    const order = orders.find(o => String(o.id) === String(trackOrderId));
    setTrackStatus(order ? order.status : "Order not found");
  };

  return (
    <div className="p-4 max-w-2xl mx-auto bg-white rounded-xl shadow-lg mt-8">
      <h2 className="text-xl font-bold mb-4">Track Order</h2>
      <div className="mb-2 flex gap-2 items-center">
        <input
          type="text"
          placeholder="Enter Order ID"
          value={trackOrderId}
          onChange={e => setTrackOrderId(e.target.value)}
          className="px-2 py-1 border rounded"
        />
        <button onClick={handleTrackOrder} className="px-3 py-1 bg-blue-600 text-white rounded">Track</button>
      </div>
      {trackStatus && <p className="text-sm text-gray-700">Status: {trackStatus}</p>}
    </div>
  );
}
