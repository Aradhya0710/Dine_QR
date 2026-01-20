import React from 'react';

const OrderItemList = ({ items }) => (
  <div>
    <span className="font-semibold">Items:</span>
    <ul className="ml-4 mt-2 list-disc text-gray-700">
      {items.map((item, idx) => (
        <li key={idx}>
          {item.menuItem?.name || item.menuItem} x {item.quantity}
        </li>
      ))}
    </ul>
  </div>
);

export default OrderItemList;
