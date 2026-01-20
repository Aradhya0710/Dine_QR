import React from 'react';

const getStatusBadge = (status) => {
  const base = "px-3 py-1 rounded-full text-sm font-medium";
  switch (status) {
    case "pending":
      return `${base} bg-yellow-100 text-yellow-800`;
    case "preparing":
      return `${base} bg-blue-100 text-blue-800`;
    case "ready":
      return `${base} bg-green-100 text-green-800`;
    case "completed":
      return `${base} bg-gray-300 text-gray-700`;
    default:
      return `${base} bg-gray-100 text-gray-800`;
  }
};

const OrderCard = ({ order, onStatusUpdate }) => {
  return (
    <li className="bg-white shadow-md rounded-lg p-6">
      <div className="flex justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            Order #{order._id.slice(-6)}
          </h2>
          <p className="text-sm text-gray-600">Customer: {order.customerName}</p>
          <p className="text-sm text-gray-600">Type: {order.orderType}</p>
          {order.tableNumber && (
            <p className="text-sm text-gray-600">Table: {order.tableNumber}</p>
          )}
          {order.deliveryAddress && (
            <p className="text-sm text-gray-600">Address: {order.deliveryAddress}</p>
          )}
        </div>
        <div>
          <span className={getStatusBadge(order.status)}>
            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
          </span>
        </div>
      </div>

      <div className="text-sm mb-2 font-medium">Items:</div>
      <ul className="ml-4 list-disc text-sm text-gray-700">
        {order.items.map((item, idx) => (
          <li key={idx}>
            {item.menuItem?.name || item.menuItem} x {item.quantity}
          </li>
        ))}
      </ul>

      <div className="mt-2 text-sm font-semibold text-gray-700">
        Total: ${order.total}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {['pending', 'preparing', 'ready', 'completed'].map((s) => (
          <button
            key={s}
            className={`px-3 py-1 rounded text-sm transition ${
              order.status === s
                ? 'bg-blue-600 text-white cursor-not-allowed'
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            }`}
            onClick={() => onStatusUpdate(order._id, s)}
            disabled={order.status === s}
          >
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>
    </li>
  );
};

export default OrderCard;
