import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { MenuItem } from '../types';

const initialForm: Omit<MenuItem, 'id'> = {
  name: '',
  description: '',
  price: 0,
  category: 'Main',
  image: '',
  available: true,
  stock: 1,
};

export const MenuManagement: React.FC = () => {
  const { menu, setMenu } = useStore();
  const [form, setForm] = useState(initialForm);

  const addItem = () => {
    if (!form.name.trim()) return;
    setMenu(prev => [
      ...prev,
      { id: `${Date.now()}`, ...form }
    ]);
    setForm(initialForm);
  };

  const removeItem = (id: string) => {
    setMenu(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-3">Menu Management</h1>
      <p className="text-gray-500 mb-6">Add, edit or remove menu items.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
          <h2 className="font-semibold mb-2">Add New Menu Item</h2>
          <div className="space-y-2">
            <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Name" className="w-full p-2 border rounded-lg" />
            <input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Description" className="w-full p-2 border rounded-lg" />
            <input type="number" value={form.price} onChange={e => setForm({ ...form, price: Number(e.target.value) })} placeholder="Price" className="w-full p-2 border rounded-lg" />
            <input value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} placeholder="Image URL" className="w-full p-2 border rounded-lg" />
            <input type="number" value={form.stock} onChange={e => setForm({ ...form, stock: Number(e.target.value) })} placeholder="Stock" className="w-full p-2 border rounded-lg" />
            <button onClick={addItem} className="w-full py-2 bg-blue-600 text-white rounded-lg">Add Item</button>
          </div>
        </div>

        <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
          <h2 className="font-semibold mb-2">Current Menu Items</h2>
          <div className="space-y-2 max-h-72 overflow-y-auto">
            {menu.map(item => (
              <div key={item.id} className="flex justify-between items-center border border-gray-100 rounded-lg p-2">
                <div>
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="text-xs text-gray-500">{item.category} • {item.price} ETB</p>
                </div>
                <button onClick={() => removeItem(item.id)} className="text-xs px-2 py-1 bg-red-100 text-red-600 rounded-lg">Remove</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};