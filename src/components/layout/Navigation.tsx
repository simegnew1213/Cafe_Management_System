import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import {
  LayoutDashboard,
  ShoppingCart,
  ChefHat,
  CreditCard,
  Database,
  LogOut,
  Menu as MenuIcon,
  X,
  User as UserIcon,
  Languages,
  Coffee,
  Settings,
  BarChart3
} from 'lucide-react';
import { Role } from '../../types';
import { toast } from 'sonner';

interface NavItemProps {
  icon: any;
  label: string;
  active: boolean;
  onClick: () => void;
  badge?: string;
}

const NavItem: React.FC<NavItemProps> = ({ icon: Icon, label, active, onClick, badge }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
      active
      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-200'
      : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
    }`}
  >
    <Icon size={20} className={active ? 'text-white' : 'text-gray-500 group-hover:text-blue-600'} />
    <span className="font-semibold text-sm flex-1 text-left">{label}</span>
    {badge && (
      <span className={`px-2 py-1 text-xs rounded-full font-bold ${
        active ? 'bg-white/20 text-white' : 'bg-blue-100 text-blue-600'
      }`}>
        {badge}
      </span>
    )}
  </button>
);

export const Navigation: React.FC<{ activeView: string, setActiveView: (v: string) => void }> = ({ activeView, setActiveView }) => {
  const { user, logout, orders } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const [lang, setLang] = useState<'EN' | 'AM'>('EN');

  const toggleLang = () => {
    setLang(prev => prev === 'EN' ? 'AM' : 'EN');
    toast.info(`Language switched to ${lang === 'EN' ? 'Amharic' : 'English'}`);
  };

  const getPendingOrdersCount = () => {
    return orders.filter(order => order.status === 'PENDING').length;
  };

  const navItemsByRole: Record<Role, { id: string; label: string; icon: any; badge?: string }[]> = {
    STUDENT: [
      { id: 'menu', label: lang === 'EN' ? 'Order Food' : 'ምግብ ይዘዙ', icon: ShoppingCart },
      { id: 'history', label: lang === 'EN' ? 'My Orders' : 'የእኔ ትዕዛዞች', icon: Database },
    ],
    CASHIER: [
      { id: 'pos', label: 'Payment POS', icon: CreditCard },
      { id: 'summary', label: 'Daily Summary', icon: BarChart3 },
    ],
    KITCHEN: [
      { id: 'kds', label: 'Kitchen Display', icon: ChefHat, badge: getPendingOrdersCount() > 0 ? getPendingOrdersCount().toString() : undefined },
      { id: 'inventory', label: 'Inventory', icon: Database },
    ],
    ADMIN: [
      { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
      { id: 'menu_mgmt', label: 'Menu Management', icon: Coffee },
      { id: 'users', label: 'Staff Management', icon: UserIcon },
      { id: 'inventory', label: 'Inventory Control', icon: Database },
      { id: 'reports', label: 'Analytics', icon: BarChart3 },
    ],
  };

  const currentNavItems = user ? navItemsByRole[user.role] : [];

  return (
    <>
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-3 bg-white rounded-xl shadow-lg border border-gray-100 hover:bg-gray-50 transition-colors"
        >
          {isOpen ? <X size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>

      <div className={`
        fixed inset-y-0 left-0 z-40 w-80 bg-white border-r border-gray-100 transform transition-transform duration-300 lg:translate-x-0 shadow-2xl
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-blue-600 to-blue-700">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl overflow-hidden shadow-lg border-2 border-white">
                <img src="/cafe.jpg" alt="Cafe logo" className="w-full h-full object-cover" />
              </div>
              <div>
                <h2 className="font-black text-white leading-tight text-lg">uniCenta</h2>
                <p className="text-xs text-blue-100 font-bold tracking-widest uppercase">Cafe Management</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex-1 p-6">
            <nav className="space-y-2">
              {currentNavItems.map(item => (
                <NavItem
                  key={item.id}
                  icon={item.icon}
                  label={item.label}
                  active={activeView === item.id}
                  onClick={() => {
                    setActiveView(item.id);
                    setIsOpen(false);
                  }}
                  badge={item.badge}
                />
              ))}
            </nav>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-gray-100 bg-gray-50">
            <div className="space-y-4">
              <button
                onClick={toggleLang}
                className="w-full flex items-center gap-3 px-4 py-3 bg-white rounded-xl text-gray-600 hover:bg-gray-100 transition-colors text-sm font-semibold border border-gray-200"
              >
                <Languages size={18} />
                <span>{lang === 'EN' ? 'ENGLISH (EN)' : 'AMHARIC (አማ)'}</span>
              </button>

              <div className="p-4 bg-white rounded-xl border border-gray-200">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <div className="overflow-hidden flex-1">
                    <p className="font-bold text-gray-900 truncate text-sm">{user?.name}</p>
                    <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">{user?.role}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>Status:</span>
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full font-bold">Active</span>
                </div>
              </div>

              <button
                onClick={logout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-colors font-semibold text-sm border border-red-200"
              >
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};