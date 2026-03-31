import React, { useState } from 'react';
import { useStore } from '../store/useStore';

export const InventoryManagement: React.FC = () => {
  const { inventory, setInventory } = useStore();
  const [restockAmount, setRestockAmount] = useState(1);

  const restock = (id: string) => {
    setInventory(prev => prev.map(item => item.id === id ? {
      ...item,
      quantity: item.quantity + restockAmount,
      lastUpdated: new Date().toISOString(),
    } : item));
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-3">Inventory Control</h1>
      <p className="text-gray-500 mb-6">Track stock levels and order supply.</p>

      <div className="mb-4 flex items-center gap-2">
        <label className="text-sm font-medium">Restock amount:</label>
        <input
          type="number"
          value={restockAmount}
          onChange={(e) => setRestockAmount(Math.max(1, Number(e.target.value)))}
          min={1}
          className="w-24 px-3 py-2 border rounded-lg"
        />
      </div>

      <div className="overflow-x-auto bg-white rounded-2xl border border-gray-100 shadow-sm">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Item</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Quantity</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Threshold</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-4 py-2" />
            </tr>
          </thead>
          <tbody>
            {inventory.map(item => (
              <tr key={item.id} className="border-t border-gray-100">
                <td className="px-4 py-2 text-sm text-gray-700">{item.name}</td>
                <td className="px-4 py-2 text-sm text-gray-700">{item.quantity} {item.unit}</td>
                <td className="px-4 py-2 text-sm text-gray-700">{item.minThreshold} {item.unit}</td>
                <td className="px-4 py-2 text-sm font-semibold">
                  <span className={`px-2 py-1 rounded-full ${item.quantity <= item.minThreshold ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                    {item.quantity <= item.minThreshold ? 'Low Stock' : 'Healthy'}
                  </span>
                </td>
                <td className="px-4 py-2">
                  <button onClick={() => restock(item.id)} className="px-3 py-1 text-xs font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-700">Restock</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};