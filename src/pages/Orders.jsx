import React, { useEffect, useState } from "react";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.email) {
      const userOrders = JSON.parse(localStorage.getItem(`orders_${user.email}`)) || [];
      setOrders(userOrders);
    }
  }, []);

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">My Orders</h2>
      {orders.length === 0 ? (
        <p className="text-gray-500 text-center">Your order history will appear here.</p>
      ) : (
        <ul className="space-y-4">
          {orders.map((o) => (
            <li key={o.id} className="border rounded p-4 bg-gray-50 flex flex-col md:flex-row md:justify-between md:items-center">
              <div>
                <span className="font-semibold">Order #{o.id}</span> - {o.product}
                <div className="text-xs text-gray-500">{o.date}</div>
              </div>
              <span className="px-2 py-1 rounded bg-green-100 text-green-700 text-xs mt-2 md:mt-0">{o.status}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
