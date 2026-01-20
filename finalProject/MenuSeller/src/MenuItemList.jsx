import React from 'react';

const MenuItemList = ({ items, onEdit, onDelete }) => {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-lg font-semibold mb-2">Menu Items</h2>
      <ul>
        {items.length === 0 && <li>No menu items found.</li>}
        {items.map(item => (
          <li key={item._id} className="flex justify-between items-center mb-2">
            <span>
              {item.name} - ${item.price} {item.available ? '' : <span className="text-red-500">(Unavailable)</span>}
            </span>
            <div>
              <button className="text-blue-600 mr-2" onClick={() => onEdit(item)}>Edit</button>
              <button className="text-red-600" onClick={() => onDelete(item._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MenuItemList; 