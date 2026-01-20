import React, { useState, useEffect } from 'react';

const initialState = { name: '', price: '', available: true, description: '', image: '' };

const MenuItemForm = ({ onSave, editItem, onCancel }) => {
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (editItem) {
      setForm({
        name: editItem.name || '',
        price: editItem.price || '',
        available: editItem.available ?? true,
        description: editItem.description || '',
        image: editItem.image || '',
        _id: editItem._id,
      });
    } else {
      setForm(initialState);
    }
  }, [editItem]);

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    onSave(form);
    setForm(initialState);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-100 rounded">
      <h2 className="text-lg font-semibold mb-2">{editItem ? 'Edit' : 'Add'} Menu Item</h2>
      <div className="mb-2">
        <input
          type="text"
          name="name"
          placeholder="Item name"
          value={form.name}
          onChange={handleChange}
          className="border p-2 rounded w-full"
          required
        />
      </div>
      <div className="mb-2">
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          className="border p-2 rounded w-full"
          required
        />
      </div>
      <div className="mb-2">
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="border p-2 rounded w-full"
        />
      </div>
      <div className="mb-2">
        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={form.image}
          onChange={handleChange}
          className="border p-2 rounded w-full"
        />
      </div>
      <div className="mb-2 flex items-center">
        <input
          type="checkbox"
          name="available"
          checked={form.available}
          onChange={handleChange}
          className="mr-2"
        />
        <span>Available</span>
      </div>
      <div className="flex gap-2">
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          {editItem ? 'Update' : 'Add'} Item
        </button>
        {editItem && (
          <button type="button" onClick={onCancel} className="bg-gray-400 text-white px-4 py-2 rounded">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default MenuItemForm; 