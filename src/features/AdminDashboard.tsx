import React from 'react';
import { useStore } from '../store/useStore';
import { LayoutDashboard, Users, Utensils, Package, Settings, LogOut, Bell, Clock, ChefHat, CheckCircle2, TrendingUp, DollarSign, ShoppingCart, Activity } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts';

const salesData = [
  { name: 'Mon', sales: 4200, orders: 45 },
  { name: 'Tue', sales: 3800, orders: 38 },
  { name: 'Wed', sales: 5100, orders: 52 },
  { name: 'Thu', sales: 2900, orders: 31 },
  { name: 'Fri', sales: 4600, orders: 48 },
  { name: 'Sat', sales: 3200, orders: 35 },
  { name: 'Sun', sales: 2800, orders: 29 },
];

const categoryData = [
  { name: 'Main Course', value: 45, color: '#3b82f6' },
  { name: 'Drinks', value: 30, color: '#10b981' },
  { name: 'Special', value: 15, color: '#f59e0b' },
  { name: 'Dessert', value: 10, color: '#ef4444' },
];

export const AdminDashboard: React.FC = () => {
  const { menu, orders, inventory } = useStore();

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = orders.length;
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
  const pendingOrders = orders.filter(o => o.status !== 'SERVED').length;
  const completedOrders = orders.filter(o => o.status === 'SERVED').length;

  const stats = [
    {
      label: 'Total Revenue',
      value: `${totalRevenue.toFixed(2)} ETB`,
      trend: '+12.5%',
      icon: DollarSign,
      color: 'text-green-600',
      bg: 'bg-green-50',
      border: 'border-green-200'
    },
    {
      label: 'Total Orders',
      value: totalOrders,
      trend: '+8.2%',
      icon: ShoppingCart,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      border: 'border-blue-200'
    },
    {
      label: 'Avg Order Value',
      value: `${avgOrderValue.toFixed(2)} ETB`,
      trend: '+5.1%',
      icon: TrendingUp,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
      border: 'border-purple-200'
    },
    {
      label: 'Active Orders',
      value: pendingOrders,
      trend: pendingOrders > 0 ? 'Processing' : 'Clear',
      icon: Activity,
      color: 'text-orange-600',
      bg: 'bg-orange-50',
      border: 'border-orange-200'
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">uniCenta Admin Dashboard</h1>
            <p className="text-gray-500 text-sm">Debre Birhan University Cafe Management System</p>
          </div>
          <div className="flex gap-3">
            <button className="p-2 bg-gray-100 border border-gray-200 rounded-lg hover:bg-gray-200 transition-colors">
              <Bell size={20} className="text-gray-600" />
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
              Export Report
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, i) => (
            <div key={i} className={`bg-white p-6 rounded-xl border ${stat.border} shadow-sm hover:shadow-md transition-shadow`}>
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                  <stat.icon size={24} />
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                  stat.trend.startsWith('+') ? 'bg-green-100 text-green-700' :
                  stat.trend === 'Processing' ? 'bg-orange-100 text-orange-700' :
                  'bg-gray-100 text-gray-600'
                }`}>
                  {stat.trend}
                </span>
              </div>
              <p className="text-sm font-medium text-gray-500 mb-1">{stat.label}</p>
              <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Sales Chart */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-gray-900">Weekly Sales & Orders</h2>
              <div className="flex gap-2">
                <div className="flex items-center gap-1 text-xs">
                  <div className="w-3 h-3 bg-blue-500 rounded"></div>
                  <span>Sales</span>
                </div>
                <div className="flex items-center gap-1 text-xs">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span>Orders</span>
                </div>
              </div>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar yAxisId="left" dataKey="sales" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  <Line yAxisId="right" type="monotone" dataKey="orders" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Category Distribution */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Sales by Category</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Orders */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900">Recent Orders</h2>
            </div>
            <div className="divide-y divide-gray-100 max-h-96 overflow-y-auto">
              {orders.slice(0, 8).map(order => (
                <div key={order.id} className="p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="text-sm font-bold text-blue-600">{order.id}</span>
                      <p className="text-sm text-gray-600">{order.userName}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">{order.total} ETB</p>
                      <p className="text-xs text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      order.status === 'SERVED' ? 'bg-green-100 text-green-700' :
                      order.status === 'READY' ? 'bg-blue-100 text-blue-700' :
                      order.status === 'PREPARING' ? 'bg-orange-100 text-orange-700' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {order.status}
                    </span>
                    <span className="text-xs text-gray-500">{order.items.length} items</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Inventory Status */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900">Inventory Alerts</h2>
            </div>
            <div className="p-4 space-y-4">
              {inventory.filter(item => item.quantity <= item.minThreshold).map(item => (
                <div key={item.id} className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                      <Package className="text-red-600" size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm">{item.name}</h4>
                      <p className="text-xs text-gray-600">Low stock alert</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-red-600">{item.quantity} {item.unit}</p>
                    <p className="text-xs text-gray-500">Min: {item.minThreshold} {item.unit}</p>
                  </div>
                </div>
              ))}

              {inventory.filter(item => item.quantity <= item.minThreshold).length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <Package size={48} className="mx-auto mb-2 opacity-20" />
                  <p className="text-sm">All inventory levels are healthy</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};