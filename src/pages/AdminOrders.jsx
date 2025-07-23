import React, { useState, useEffect } from "react";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(storedOrders);
  }, []);

  const handleStatusChange = (orderId, newStatus) => {
    const updatedOrders = orders.map((o) =>
      o.id === orderId ? { ...o, status: newStatus } : o
    );
    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Order Management</h1>
      <ul className="space-y-2">
        {orders.length === 0 ? (
          <li className="text-gray-500">No orders found.</li>
        ) : (
          orders.map((o) => (
            <li key={o.id} className="bg-gray-50 p-4 rounded flex flex-col md:flex-row md:justify-between md:items-center gap-2">
              <span className="font-medium text-gray-800">Order #{o.id} - {o.product}</span>
              <span className={`px-2 py-1 rounded text-xs ${o.status === "Delivered" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>{o.status}</span>
              <select
                value={o.status}
                onChange={e => handleStatusChange(o.id, e.target.value)}
                className="px-2 py-1 rounded border text-xs"
              >
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Out for Delivery">Out for Delivery</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>
              <span className="text-sm text-gray-500">{o.userEmail}</span>
              <button
                onClick={() => {
                  const updatedOrders = orders.filter(ord => ord.id !== o.id);
                  setOrders(updatedOrders);
                  localStorage.setItem("orders", JSON.stringify(updatedOrders));
                }}
                className="bg-red-500 text-white px-2 py-1 rounded ml-2 text-xs"
              >Cancel</button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
