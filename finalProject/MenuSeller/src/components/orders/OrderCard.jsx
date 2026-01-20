import React from 'react';

const OrderCard = ({ order }) => {
  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    preparing: 'bg-blue-100 text-blue-800 border-blue-300',
    ready: 'bg-green-100 text-green-800 border-green-300',
    cancelled: 'bg-red-100 text-red-800 border-red-300',
    default: 'bg-gray-100 text-gray-800 border-gray-300',
  };

  const statusClass = statusColors[order.status] || statusColors.default;

  return (
    <div className="bg-white border rounded-lg shadow-sm p-4 text-xs hover:shadow-lg transition-shadow duration-300 w-full sm:max-w-xs">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <span className="font-semibold text-gray-700 truncate text-sm">#{order._id.slice(-6)}</span>
        <span className={`px-3 py-1 rounded-full border-2 ${statusClass} text-xs font-medium`}>
          {capitalize(order.status)}
        </span>
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-2 gap-2 text-gray-600 mb-3">
        <SmallInfo label="Customer" value={order.customerName} />
        <SmallInfo label="Order Type" value={capitalize(order.orderType)} />
        <SmallInfo label="Table #" value={order.tableNumber} />
        {order.deliveryAddress && (
          <SmallInfo label="Address" value={truncate(order.deliveryAddress, 20)} />
        )}
      </div>

      {/* Items Section */}
      <div className="mb-3">
        <p className="font-medium text-gray-700">Items:</p>
        <ul className="list-disc pl-5 text-gray-600 space-y-1 text-sm">
          {order.items.slice(0, 2).map((item, idx) => (
            <li key={idx} className="truncate">
              {truncate(item.menuItem?.name || item.menuItem, 14)} × {item.quantity}
            </li>
          ))}
          {order.items.length > 2 && (
            <li className="text-gray-500 text-xs">+{order.items.length - 2} more</li>
          )}
        </ul>
      </div>

      {/* Total Section */}
      <div className="flex justify-between items-center mt-2">
        <div className="font-semibold text-gray-700">Total:</div>
        <div className="font-bold text-blue-600 text-lg">
          ${order.total.toFixed(2)}
        </div>
      </div>
    </div>
  );
};

const SmallInfo = ({ label, value }) => (
  <div className="flex flex-col leading-tight">
    <span className="text-xs text-gray-400">{label}</span>
    <span className="truncate text-sm">{value}</span>
  </div>
);

const capitalize = (text) => text?.charAt(0).toUpperCase() + text?.slice(1);
const truncate = (str, maxLen) => (str?.length > maxLen ? str.slice(0, maxLen) + '…' : str);

export default OrderCard;
