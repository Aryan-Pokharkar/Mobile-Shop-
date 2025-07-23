import React from "react";

export default function OrderHistory({ orders }) {
  return (
    <div className="p-4 max-w-2xl mx-auto bg-white rounded-xl shadow-lg mt-8">
      <h2 className="text-xl font-bold mb-4">Order History</h2>
      {orders.length === 0 ? (
        <p className="text-gray-500">No order history.</p>
      ) : (
        <ul className="space-y-2">
          {orders.map(o => (
            <li key={o.id} className="flex justify-between items-center">
              <span>Order #{o.id} - {o.product}</span>
              <span className="px-2 py-1 rounded bg-green-100 text-green-700 text-xs">{o.status}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
