import React, { useState } from 'react';
import { Toaster } from 'sonner';
import { StoreProvider, useStore } from './store/useStore';
import { Auth } from './features/Auth';
import { StudentPortal } from './features/StudentPortal';
import { StudentHistory } from './features/StudentHistory';
import { AdminDashboard } from './features/AdminDashboard';
import { MenuManagement } from './features/MenuManagement';
import { UsersManagement } from './features/UsersManagement';
import { InventoryManagement } from './features/InventoryManagement';
import { Reports } from './features/Reports';
import { KitchenDisplay } from './features/KitchenDisplay';
import { CashierPOS } from './features/CashierPOS';
import { CashierSummary } from './features/CashierSummary';
import { Navigation } from './components/layout/Navigation';

const AppContent: React.FC = () => {
  const { user, isLoading } = useStore();
  const [activeView, setActiveView] = useState('');

  // Set default view based on role
  React.useEffect(() => {
    if (user && !activeView) {
      const defaultViews: Record<string, string> = {
        'ADMIN': 'dashboard',
        'STUDENT': 'menu',
        'KITCHEN': 'kds',
        'CASHIER': 'pos'
      };
      setActiveView(defaultViews[user.role]);
    }
  }, [user, activeView]);

  // Show loading screen while data is being loaded
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-600 text-white mb-6 animate-pulse">
            <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Loading DDU Cafe Nexus</h1>
          <p className="text-gray-600">Connecting to database...</p>
        </div>
      </div>
    );
  }

  if (!user) return <Auth />;

  const renderView = () => {
    // If no activeView is set yet, show loading or default to dashboard for admin
    if (!activeView) {
      if (user?.role === 'ADMIN') return <AdminDashboard />;
      if (user?.role === 'STUDENT') return <StudentPortal />;
      if (user?.role === 'KITCHEN') return <KitchenDisplay />;
      if (user?.role === 'CASHIER') return <CashierPOS />;
    }

    switch (activeView) {
      case 'menu': return <StudentPortal />;
      case 'history': return <StudentHistory />;
      case 'dashboard': return <AdminDashboard />;
      case 'menu_mgmt': return <MenuManagement />;
      case 'users': return <UsersManagement />;
      case 'inventory': return <InventoryManagement />;
      case 'reports': return <Reports />;
      case 'kds': return <KitchenDisplay />;
      case 'pos': return <CashierPOS />;
      case 'summary': return <CashierSummary />;
      default: return (
        <div className="flex items-center justify-center min-h-[80vh] text-gray-400">
          <p className="text-xl font-medium">Module coming soon: {activeView}</p>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Navigation activeView={activeView} setActiveView={setActiveView} />
      <main className="flex-1 lg:ml-72 transition-all duration-300">
        <div className="p-4 md:p-8">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <StoreProvider>
      <AppContent />
      <Toaster position="top-right" richColors />
    </StoreProvider>
  );
};

export default App;