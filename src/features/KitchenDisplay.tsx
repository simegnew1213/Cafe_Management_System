import React from 'react';
import { useStore } from '../store/useStore';
import { Clock, CheckCircle2, PlayCircle, Timer, ChefHat, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

export const KitchenDisplay: React.FC = () => {
  const { orders, updateOrderStatus } = useStore();
  const pendingOrders = orders.filter(o => o.status !== 'SERVED' && o.status !== 'CANCELLED');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'border-l-red-500 bg-red-50';
      case 'PREPARING': return 'border-l-blue-500 bg-blue-50';
      case 'READY': return 'border-l-green-500 bg-green-50';
      default: return 'border-l-gray-500 bg-gray-50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PENDING': return <AlertTriangle className="text-red-600" size={20} />;
      case 'PREPARING': return <ChefHat className="text-blue-600" size={20} />;
      case 'READY': return <CheckCircle2 className="text-green-600" size={20} />;
      default: return <Clock className="text-gray-600" size={20} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Kitchen Display System</h1>
          <p className="text-gray-300 text-lg">uniCenta oPOS - Real-time Order Management</p>
        </div>
        <div className="flex gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-red-400">{pendingOrders.filter(o => o.status === 'PENDING').length}</div>
            <div className="text-sm text-gray-400">PENDING</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-400">{pendingOrders.filter(o => o.status === 'PREPARING').length}</div>
            <div className="text-sm text-gray-400">PREPARING</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">{pendingOrders.filter(o => o.status === 'READY').length}</div>
            <div className="text-sm text-gray-400">READY</div>
          </div>
        </div>
      </div>

      {/* Order Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
        {['PENDING', 'PREPARING', 'READY'].map((status) => (
          <div key={status} className="bg-gray-800 rounded-lg border border-gray-700 flex flex-col">
            {/* Column Header */}
            <div className="p-4 border-b border-gray-700 bg-gray-800 rounded-t-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {getStatusIcon(status)}
                  <h3 className="text-xl font-bold text-white uppercase tracking-wider">{status}</h3>
                </div>
                <span className="bg-gray-700 text-white px-3 py-1 rounded-full text-sm font-bold">
                  {pendingOrders.filter(o => o.status === status).length}
                </span>
              </div>
            </div>

            {/* Orders List */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
              {pendingOrders.filter(o => o.status === status).map((order) => (
                <motion.div
                  key={order.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`border-l-4 rounded-r-lg p-4 bg-gray-800 border-gray-600 shadow-lg ${getStatusColor(order.status)}`}
                >
                  {/* Order Header */}
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-blue-400 bg-blue-900/50 px-2 py-1 rounded uppercase tracking-wider">{order.id}</span>
                        <span className="text-xs text-gray-400">
                          {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <h4 className="font-bold text-white text-lg">{order.userName}</h4>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-400">Total</div>
                      <div className="text-lg font-bold text-green-400">{order.total} ETB</div>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="space-y-2 mb-4">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center bg-gray-700/50 rounded p-2">
                        <div className="flex items-center gap-3">
                          <span className="text-blue-400 font-bold text-lg">{item.quantity}x</span>
                          <span className="text-white font-medium">{item.name}</span>
                        </div>
                        <span className="text-gray-400 text-sm">{item.price * item.quantity} ETB</span>
                      </div>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    {status === 'PENDING' && (
                      <button
                        onClick={() => updateOrderStatus(order.id, 'PREPARING')}
                        className="flex-1 py-3 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-700 flex items-center justify-center gap-2 transition-colors"
                      >
                        <PlayCircle size={16} /> START PREP
                      </button>
                    )}
                    {status === 'PREPARING' && (
                      <button
                        onClick={() => updateOrderStatus(order.id, 'READY')}
                        className="flex-1 py-3 bg-green-600 text-white rounded-lg text-sm font-bold hover:bg-green-700 flex items-center justify-center gap-2 transition-colors"
                      >
                        <CheckCircle2 size={16} /> MARK READY
                      </button>
                    )}
                    {status === 'READY' && (
                      <button
                        onClick={() => updateOrderStatus(order.id, 'SERVED')}
                        className="flex-1 py-3 bg-purple-600 text-white rounded-lg text-sm font-bold hover:bg-purple-700 flex items-center justify-center gap-2 transition-colors"
                      >
                        <CheckCircle2 size={16} /> SERVED
                      </button>
                    )}
                  </div>

                  {/* Timer */}
                  <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
                    <Timer size={14} />
                    <span>Order placed {Math.floor((Date.now() - new Date(order.createdAt).getTime()) / 60000)} min ago</span>
                  </div>
                </motion.div>
              ))}

              {pendingOrders.filter(o => o.status === status).length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  <div className="text-4xl mb-2 opacity-50">{getStatusIcon(status)}</div>
                  <p className="text-sm">No orders in {status.toLowerCase()}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-6 text-center text-gray-500 text-sm">
        uniCenta oPOS - Kitchen Display System | Debre Birhan University Cafe
      </div>
    </div>
  );
};