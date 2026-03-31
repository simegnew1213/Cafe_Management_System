import React from 'react';
import { useStore } from '../store/useStore';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

export const Reports: React.FC = () => {
  const { orders } = useStore();

  const statusData = [
    { name: 'Pending', value: orders.filter(o => o.status === 'PENDING').length },
    { name: 'Preparing', value: orders.filter(o => o.status === 'PREPARING').length },
    { name: 'Ready', value: orders.filter(o => o.status === 'READY').length },
    { name: 'Served', value: orders.filter(o => o.status === 'SERVED').length },
  ];

  const dailySales = orders.reduce((acc, order) => {
    const day = new Date(order.createdAt).toLocaleDateString();
    const existing = acc.find(item => item.name === day);
    if (existing) existing.sales += order.total;
    else acc.push({ name: day, sales: order.total });
    return acc;
  }, [] as { name: string; sales: number }[]);

  const colors = ['#3b82f6', '#6366f1', '#10b981', '#f59e0b'];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-3">Analytics & Reports</h1>
      <p className="text-gray-500 mb-6">Live order and revenue insights for decision makers.</p>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2 mb-6">
        <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
          <h2 className="text-lg font-bold mb-3">Order Status Distribution</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#8884d8" label>
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
          <h2 className="text-lg font-bold mb-3">Revenue by Date</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailySales}>
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="sales" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {orders.length === 0 && (
        <div className="text-center text-gray-500 py-6">No orders available for report calculation.</div>
      )}
    </div>
  );
};