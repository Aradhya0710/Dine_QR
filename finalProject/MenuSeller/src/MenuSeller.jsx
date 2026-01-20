import React, { useEffect, useState } from 'react';
import MenuItemForm from './MenuItemForm';
import MenuItemList from './MenuItemList';

const API_URL = 'http://localhost:5000/api/menu'; // Proxy or adjust as needed

const MenuSeller = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editItem, setEditItem] = useState(null);

  // Fetch menu items
  const fetchMenu = async () => {
    setLoading(true);
    const res = await fetch(API_URL);
    const data = await res.json();
    setMenuItems(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  // Add or update menu item
  const handleSave = async (item) => {
    const token = localStorage.getItem('token');
    const method = item._id ? 'PUT' : 'POST';
    const url = item._id ? `${API_URL}/${item._id}` : API_URL;
    await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify(item),
    });
    setEditItem(null);
    fetchMenu();
  };

  // Delete menu item
  const handleDelete = async (id) => {
    const token = localStorage.getItem('token');
    await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    });
    fetchMenu();
  };

  // Edit menu item
  const handleEdit = (item) => setEditItem(item);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Seller Menu Management</h1>
      <MenuItemForm onSave={handleSave} editItem={editItem} onCancel={() => setEditItem(null)} />
      {loading ? (
        <div>Loading...</div>
      ) : (
        <MenuItemList items={menuItems} onEdit={handleEdit} onDelete={handleDelete} />
      )}
    </div>
  );
};

export default MenuSeller; 