import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, MenuItem, Order, InventoryItem, OrderStatus } from '../types';
import { toast } from 'sonner';
import { userService, menuService, orderService, inventoryService } from '../lib/database';

interface StoreContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  menu: MenuItem[];
  setMenu: React.Dispatch<React.SetStateAction<MenuItem[]>>;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  inventory: InventoryItem[];
  setInventory: React.Dispatch<React.SetStateAction<InventoryItem[]>>;
  isLoading: boolean;
  logout: () => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  // Database operations
  loadMenu: () => Promise<void>;
  loadOrders: () => Promise<void>;
  loadInventory: () => Promise<void>;
  createOrder: (orderData: any) => Promise<void>;
  authenticateUser: (email: string, password: string) => Promise<User | null>;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load initial data from database
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        console.log('🔄 Loading initial data from database...');
        await Promise.all([
          loadMenu(),
          loadOrders(),
          loadInventory()
        ]);
        console.log('✅ Initial data loaded successfully');
      } catch (error) {
        console.error('❌ Failed to load initial data from database:', error);
        console.log('🔄 Falling back to sample data...');
        toast.error('Database connection failed. Using sample data.');
        // Fallback to sample data if database fails
        loadSampleData();
      } finally {
        setIsLoading(false);
      }
    };

    loadInitialData();
  }, []);

  const loadSampleData = () => {
    setMenu([
      { id: '1', name: 'Ethiopian Platter (Injera)', description: 'Traditional injera with mixed stews', price: 120, category: 'Main', image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/f6f6b0d7-30c1-4e13-8323-0deaa3478517/ethiopian-food-1-01233ef1-1774892016891.webp', available: true, stock: 50 },
      { id: '2', name: 'Doro Wat', description: 'Spicy chicken stew with boiled egg', price: 150, category: 'Main', image: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=1000&auto=format&fit=crop', available: true, stock: 30 },
      { id: '3', name: 'Macchiato', description: 'Rich Ethiopian espresso with milk', price: 25, category: 'Drink', image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1000&auto=format&fit=crop', available: true, stock: 100 },
      { id: '4', name: 'Kitfo', description: 'Minced raw or cooked beef with clarified butter', price: 180, category: 'Special', image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?q=80&w=1000&auto=format&fit=crop', available: true, stock: 20 },
    ]);

    setInventory([
      { id: '1', name: 'Injera Flour', quantity: 50, unit: 'kg', minThreshold: 10, lastUpdated: new Date().toISOString() },
      { id: '2', name: 'Coffee Beans', quantity: 5, unit: 'kg', minThreshold: 2, lastUpdated: new Date().toISOString() },
      { id: '3', name: 'Spices (Berbere)', quantity: 15, unit: 'kg', minThreshold: 5, lastUpdated: new Date().toISOString() },
    ]);
  };

  const loadMenu = async () => {
    try {
      const data = await menuService.getAllMenuItems();
      setMenu(data);
      console.log(`📋 Loaded ${data.length} menu items`);
    } catch (error) {
      console.error('Failed to load menu:', error);
      throw error;
    }
  };

  const loadOrders = async () => {
    try {
      const data = await orderService.getAllOrders();
      // Transform the data to match our expected format
      const transformedData = data.map(order => ({
        ...order,
        userName: order.user_name,
        userEmail: order.user_email,
        items: order.order_items || []
      }));
      setOrders(transformedData);
      console.log(`📦 Loaded ${transformedData.length} orders`);
    } catch (error) {
      console.error('Failed to load orders:', error);
      throw error;
    }
  };

  const loadInventory = async () => {
    try {
      const data = await inventoryService.getAllInventory();
      setInventory(data);
      console.log(`📦 Loaded ${data.length} inventory items`);
    } catch (error) {
      console.error('Failed to load inventory:', error);
      throw error;
    }
  };

  const createOrder = async (orderData: any) => {
    try {
      await orderService.createOrder(orderData.order, orderData.items);
      await loadOrders(); // Refresh orders
      toast.success('Order created successfully');
    } catch (error) {
      console.error('Failed to create order:', error);
      toast.error('Failed to create order');
      throw error;
    }
  };

  const authenticateUser = async (email: string, password: string): Promise<User | null> => {
    try {
      const user = await userService.authenticateUser(email, password);
      if (user) {
        setUser(user);
        toast.success('Login successful');
        return user;
      } else {
        toast.error('Invalid credentials');
        return null;
      }
    } catch (error) {
      console.error('Authentication failed:', error);
      toast.error('Authentication failed');
      return null;
    }
  };

  const logout = () => {
    setUser(null);
    toast.info('Logged out successfully');
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    orderService.updateOrderStatus(orderId, status)
      .then(() => {
        setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
        toast.success(`Order status updated to ${status}`);
      })
      .catch((error) => {
        console.error('Failed to update order status:', error);
        toast.error('Failed to update order status');
      });
  };

  return (
    <StoreContext.Provider value={{
      user,
      setUser,
      menu,
      setMenu,
      orders,
      setOrders,
      inventory,
      setInventory,
      isLoading,
      logout,
      updateOrderStatus,
      loadMenu,
      loadOrders,
      loadInventory,
      createOrder,
      authenticateUser
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};