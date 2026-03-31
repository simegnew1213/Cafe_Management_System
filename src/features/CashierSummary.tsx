import React from 'react';
import { useStore } from '../store/useStore';

export const CashierSummary: React.FC = () => {
  const { orders } = useStore();
  const totalOrders = orders.length;
  const paidOrders = orders.filter(o => o.isPaid).length;
  const unpaidOrders = orders.filter(o => !o.isPaid).length;
  const totalRevenue = orders.reduce((sum, o) => sum + (o.isPaid ? o.total : 0), 0);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-3">Cashier Summary</h1>
      <p className="text-gray-500 mb-6">Daily payment overview and order reconciliation.</p>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        {[
          { title: 'Total Orders', value: totalOrders, color: 'bg-blue-50 text-blue-600' },
          { title: 'Paid Orders', value: paidOrders, color: 'bg-green-50 text-green-600' },
          { title: 'Unpaid Orders', value: unpaidOrders, color: 'bg-red-50 text-red-600' },
          { title: 'Total Revenue', value: `${totalRevenue.toFixed(2)} ETB`, color: 'bg-indigo-50 text-indigo-600' }
        ].map((card) => (
          <div key={card.title} className="p-4 rounded-2xl border border-gray-100 bg-white shadow-sm">
            <p className="text-xs uppercase font-semibold tracking-wider text-gray-500 mb-2">{card.title}</p>
            <p className={`text-3xl font-bold ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-4">
        <h2 className="text-lg font-bold mb-2">Recent Orders</h2>
        {orders.length === 0 ? (
          <p className="text-gray-500">No orders yet.</p>
        ) : (
          <div className="space-y-2">
            {orders.slice(0, 6).map(order => (
              <div key={order.id} className="flex justify-between p-3 rounded-lg bg-gray-50">
                <span className="font-semibold">{order.id}</span>
                <span className="text-sm text-gray-500">{order.userName}</span>
                <span className="font-bold">{order.total} ETB</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};