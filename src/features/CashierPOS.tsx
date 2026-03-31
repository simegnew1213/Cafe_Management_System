import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { CreditCard, Banknote, Smartphone, Receipt, Search, User, Filter, CheckCircle, Plus, Minus, X, Calculator } from 'lucide-react';
import { toast } from 'sonner';

export const CashierPOS: React.FC = () => {
  const { orders, setOrders, menu } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'ALL' | 'UNPAID' | 'PAID'>('ALL');
  const [currentOrder, setCurrentOrder] = useState<{ id: string; quantity: number }[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState<string>('');

  const filteredOrders = orders.filter(o => {
    const matchesSearch = o.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          o.userName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'ALL' || (filter === 'UNPAID' ? !o.isPaid : o.isPaid);
    return matchesSearch && matchesFilter;
  });

  const addToOrder = (itemId: string) => {
    setCurrentOrder(prev => {
      const existing = prev.find(item => item.id === itemId);
      if (existing) {
        return prev.map(item => item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { id: itemId, quantity: 1 }];
    });
  };

  const updateQuantity = (itemId: string, delta: number) => {
    setCurrentOrder(prev => prev.map(item => {
      if (item.id === itemId) {
        const newQty = Math.max(0, item.quantity + delta);
        return newQty === 0 ? null : { ...item, quantity: newQty };
      }
      return item;
    }).filter(Boolean) as { id: string; quantity: number }[]);
  };

  const clearOrder = () => {
    setCurrentOrder([]);
    setSelectedCustomer('');
  };

  const orderTotal = currentOrder.reduce((sum, item) => {
    const menuItem = menu.find(m => m.id === item.id);
    return sum + (menuItem?.price || 0) * item.quantity;
  }, 0);

  const placeOrder = () => {
    if (currentOrder.length === 0) return;

    const newOrder = {
      id: `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      userId: selectedCustomer || 'walk-in',
      userName: selectedCustomer || 'Walk-in Customer',
      items: currentOrder.map(c => {
        const item = menu.find(m => m.id === c.id)!;
        return { menuId: item.id, quantity: c.quantity, price: item.price, name: item.name };
      }),
      total: orderTotal,
      status: 'PENDING' as const,
      createdAt: new Date().toISOString(),
      paymentMethod: 'CASH' as const,
      isPaid: false
    };

    setOrders(prev => [newOrder, ...prev]);
    clearOrder();
    toast.success('Order created successfully!');
  };

  const handlePayment = (orderId: string, method: string) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, isPaid: true, paymentMethod: method as any } : o));
    toast.success(`Payment confirmed via ${method}`);
  };

  return (
    <div className="h-screen bg-gray-100 flex">
      {/* Product Grid */}
      <div className="flex-1 p-6 overflow-hidden flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Point of Sale</h1>
          <div className="flex gap-2">
            <button onClick={clearOrder} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
              Clear Order
            </button>
            <button onClick={placeOrder} disabled={currentOrder.length === 0} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400">
              Place Order
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {menu.filter(item => item.available && item.name.toLowerCase().includes(searchTerm.toLowerCase())).map(item => (
              <button
                key={item.id}
                onClick={() => addToOrder(item.id)}
                className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-left"
              >
                <div className="aspect-square bg-gray-100 rounded mb-2 overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-semibold text-sm text-gray-900 truncate">{item.name}</h3>
                <p className="text-xs text-gray-500 truncate">{item.description}</p>
                <p className="text-lg font-bold text-blue-600 mt-1">{item.price} ETB</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Order Panel */}
      <div className="w-96 bg-white border-l border-gray-200 flex flex-col">
        {/* Customer Info */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-2 mb-2">
            <User size={20} className="text-gray-500" />
            <span className="font-semibold">Customer</span>
          </div>
          <input
            type="text"
            placeholder="Customer name or ID"
            value={selectedCustomer}
            onChange={(e) => setSelectedCustomer(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Current Order */}
        <div className="flex-1 p-4 overflow-y-auto">
          <h3 className="font-semibold mb-4">Current Order</h3>
          {currentOrder.length === 0 ? (
            <div className="text-center text-gray-500 py-8">
              <Calculator size={48} className="mx-auto mb-2 opacity-20" />
              <p>No items in order</p>
            </div>
          ) : (
            <div className="space-y-3">
              {currentOrder.map(item => {
                const menuItem = menu.find(m => m.id === item.id)!;
                return (
                  <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <img src={menuItem.image} alt="" className="w-12 h-12 rounded object-cover" />
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{menuItem.name}</h4>
                      <p className="text-xs text-gray-500">{menuItem.price} ETB each</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:bg-gray-200 rounded">
                        <Minus size={16} />
                      </button>
                      <span className="w-8 text-center font-semibold">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:bg-gray-200 rounded">
                        <Plus size={16} />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{(menuItem.price * item.quantity).toFixed(2)} ETB</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Order Total & Payment */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-semibold">Total:</span>
            <span className="text-2xl font-bold text-blue-600">{orderTotal.toFixed(2)} ETB</span>
          </div>

          <div className="grid grid-cols-2 gap-2 mb-4">
            <button className="flex flex-col items-center justify-center p-3 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Banknote className="text-gray-600 mb-1" size={24} />
              <span className="text-xs font-semibold">Cash</span>
            </button>
            <button className="flex flex-col items-center justify-center p-3 border border-gray-300 rounded-lg hover:bg-gray-50">
              <CreditCard className="text-gray-600 mb-1" size={24} />
              <span className="text-xs font-semibold">Card</span>
            </button>
          </div>

          <button
            onClick={placeOrder}
            disabled={currentOrder.length === 0}
            className="w-full py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 disabled:bg-gray-400"
          >
            Complete Order
          </button>
        </div>
      </div>

      {/* Order History Sidebar */}
      <div className="w-80 bg-gray-50 border-l border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h3 className="font-semibold">Recent Orders</h3>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-lg outline-none"
          >
            <option value="ALL">All Orders</option>
            <option value="UNPAID">Pending Payment</option>
            <option value="PAID">Paid</option>
          </select>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filteredOrders.slice(0, 10).map(order => (
            <div key={order.id} className="bg-white p-3 rounded-lg shadow-sm border border-gray-200">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold text-blue-600">{order.id}</span>
                <span className={`text-xs px-2 py-0.5 rounded ${
                  order.isPaid ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {order.isPaid ? 'PAID' : 'UNPAID'}
                </span>
              </div>
              <h4 className="font-medium text-sm mb-1">{order.userName}</h4>
              <p className="text-xs text-gray-500 mb-2">{order.items.length} items • {order.total} ETB</p>
              {!order.isPaid && (
                <div className="flex gap-1">
                  <button
                    onClick={() => handlePayment(order.id, 'CASH')}
                    className="flex-1 text-xs py-1 bg-green-600 text-white rounded hover:bg-green-700"
                  >
                    Cash
                  </button>
                  <button
                    onClick={() => handlePayment(order.id, 'CARD')}
                    className="flex-1 text-xs py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    Card
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};