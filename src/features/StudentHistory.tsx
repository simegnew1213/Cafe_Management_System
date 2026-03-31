import React from 'react';
import { useStore } from '../store/useStore';

export const StudentHistory: React.FC = () => {
  const { orders, user } = useStore();
  const studentOrders = orders.filter(o => o.userId === user?.id);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-3">My Order History</h1>
      <p className="text-gray-500 mb-6">Review your past orders and status.</p>

      {studentOrders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 p-8 text-center text-gray-500">
          No past orders yet. Place one from the menu to begin.
        </div>
      ) : (
        <div className="space-y-4">
          {studentOrders.map(order => (
            <div key={order.id} className="p-4 border border-gray-100 rounded-2xl bg-white shadow-sm">
              <div className="flex justify-between items-start gap-4 mb-3">
                <div>
                  <h3 className="font-bold text-blue-600">{order.id}</h3>
                  <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleString()}</p>
                </div>
                <span className={`text-xs font-semibold px-2 py-1 rounded ${
                    order.status === 'SERVED' ? 'bg-green-50 text-green-700' :
                    order.status === 'READY' ? 'bg-blue-50 text-blue-700' :
                    order.status === 'PREPARING' ? 'bg-orange-50 text-orange-700' : 'bg-gray-50 text-gray-600'
                  }`}>
                  {order.status}
                </span>
              </div>

              <ul className="space-y-1 mb-3">
                {order.items.map((item, idx) => (
                  <li key={idx} className="text-sm text-gray-700 flex justify-between">
                    <span>{item.quantity} x {item.name}</span>
                    <span>{item.price * item.quantity} ETB</span>
                  </li>
                ))}
              </ul>

              <div className="flex justify-between items-center">
                <p className="text-sm text-gray-500">Payment: {order.paymentMethod}</p>
                <p className="font-bold">Total: {order.total} ETB</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};