import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, MenuItem, Order, InventoryItem, OrderStatus, UserWithPassword, Role } from '../types';
import { toast } from 'sonner';
import { userService, menuService, orderService, inventoryService } from '../lib/database';
import { postgresUserService, postgresMenuService, postgresOrderService, postgresInventoryService } from '../lib/postgres';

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
  registerUser: (email: string, password: string, name: string, role: Role) => Promise<User | null>;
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
        console.log('🔄 Using sample data (database bypassed for development)...');
        loadSampleData();
        console.log('✅ Sample data loaded successfully');
      } catch (error) {
        console.error('❌ Failed to load sample data:', error);
        loadSampleData(); // Fallback to sample data
      } finally {
        setIsLoading(false);
      }
    };

    loadInitialData();
  }, []);

  const loadSampleData = () => {
    setMenu([
      { id: '1', name: 'Ethiopian Platter (Injera)', description: 'Traditional injera with mixed stews', price: 120, category: 'Main', image: 'https://images.unsplash.com/photo-1529655683826-aba9b3e77383?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTcwMjl8MHwxfHNlYXJjaHwxMXx8c2hpcm98ZW58MHx8fHwxNjkzMzA0ODg4&ixlib=rb-4.0.3&q=80&w=1200', available: true, stock: 50 },
      { id: '2', name: 'Doro Wat', description: 'Spicy chicken stew with boiled egg', price: 150, category: 'Main', image: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=1000&auto=format&fit=crop', available: true, stock: 30 },
      { id: '3', name: 'Lentil Soup', description: 'Hearty lentil soup with Ethiopian spices', price: 80, category: 'Soup', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTcwMjl8MHwxfHNlYXJjaHwxNXx8bGVudGlsJTIwc291cHxlbnwwfHx8fDE2OTMzMDQ4NjA&ixlib=rb-4.0.3&q=80&w=1200', available: true, stock: 40 },
      { id: '4', name: 'Gizd Ali Tibs', description: 'Lamb tibs with onion and spices', price: 170, category: 'Main', image: 'https://images.unsplash.com/photo-1604891450304-6f4ed516971e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTcwMjl8MHwxfHNlYXJjaHwyNnwyfHdpam9sZSUyMHRpYnN8ZW58MHx8fHwxNjkzMzAyMzU4&ixlib=rb-4.0.3&q=80&w=1200', available: true, stock: 26 },
      { id: '5', name: 'Tuna Sandwich', description: 'Fresh tuna with veggies in toasted bread', price: 45, category: 'Snack', image: 'https://images.unsplash.com/photo-1592650134308-78b357ce1c4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTcwMjl8MHwxfHNlYXJjaHwyM3x8dHVuYSUyMHNhbmR3aWNofGVufDB8fHx8MTY5MzMwMjM0OQ&ixlib=rb-4.0.3&q=80&w=1200', available: true, stock: 55 },
      { id: '6', name: 'Beef Samosa', description: 'Fried pastry with seasoned beef filling', price: 35, category: 'Appetizer', image: 'https://images.unsplash.com/photo-1620238803597-1fb53fdc56e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTcwMjl8MHwxfHNlYXJjaHwyMHx8YmVlZiUyMHNhbW9zYXxlbnwwfHx8fDE2OTMzMDIzMTM&ixlib=rb-4.0.3&q=80&w=1200', available: true, stock: 50 },
      { id: '7', name: 'Kitfo', description: 'Minced raw or cooked beef with clarified butter', price: 180, category: 'Special', image: 'https://images.unsplash.com/photo-1612874740148-645b38b2c8df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTcwMjl8MHwxfHNlYXJjaHwyMnx8a2l0Zm98ZW58MHx8fHwxNjkzMzAyMjcy&ixlib=rb-4.0.3&q=80&w=1200', available: true, stock: 20 },
      { id: '8', name: 'Macchiato', description: 'Rich Ethiopian espresso with milk foam', price: 25, category: 'Drink', image: 'https://images.unsplash.com/photo-1568806919566-44dac08b2855?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTcwMjl8MHwxfHNlYXJjaHwxNHx8bWFjY2hpYXRvfGVufDB8fHx8MTY5MzMwNDc4Nw&ixlib=rb-4.0.3&q=80&w=1200', available: true, stock: 100 },
      { id: '9', name: 'Shiro', description: 'Creamy chickpea stew with injera', price: 90, category: 'Main', image: 'https://images.unsplash.com/photo-1529655683826-aba9b3e77383?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTcwMjl8MHwxfHNlYXJjaHwxMXx8c2hpcm98ZW58MHx8fHwxNjkzMzA0ODg4&ixlib=rb-4.0.3&q=80&w=1200', available: true, stock: 44 },
      { id: '10', name: 'Tibs', description: 'Sauteed beef with vegetables and spices', price: 160, category: 'Main', image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTcwMjl8MHwxfHNlYXJjaHwxN3x8dGliZXN8ZW58MHx8fHwxNjkzMzA0ODk1&ixlib=rb-4.0.3&q=80&w=1200', available: true, stock: 30 },
      { id: '11', name: 'Avocado Salad', description: 'Fresh avocado with tomato and greens', price: 60, category: 'Salad', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTcwMjl8MHwxfHNlYXJjaHw5fHxhdm9jYWRvJTIwc2FsYWR8ZW58MHx8fHwxNjkzMzA0OTI0&ixlib=rb-4.0.3&q=80&w=1200', available: true, stock: 35 },
      { id: '12', name: 'Cappuccino', description: 'Foamy espresso with steamed milk', price: 30, category: 'Drink', image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1000&auto=format&fit=crop', available: true, stock: 90 },
      { id: '13', name: 'Mango Juice', description: 'Chilled fresh mango juice', price: 40, category: 'Drink', image: 'https://images.unsplash.com/photo-1581375321224-76da159b6937?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTcwMjl8MHwxfHNlYXJjaHwxOXx8bWFuZ28lMjBqdWljZXxlbnwwfHx8fDE2OTMzMDUwMTg&ixlib=rb-4.0.3&q=80&w=1200', available: true, stock: 80 },
      { id: '14', name: 'Chocolate Cake', description: 'Rich chocolate slice', price: 55, category: 'Dessert', image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=1000&auto=format&fit=crop', available: true, stock: 44 },
      { id: '15', name: 'Mocha Latte', description: 'Chocolate coffee blended drink', price: 35, category: 'Drink', image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?q=80&w=1000&auto=format&fit=crop', available: true, stock: 100 },
      { id: '16', name: 'Chicken Burger', description: 'Grilled chicken patty with lettuce and tomato', price: 85, category: 'Snack', image: 'https://images.unsplash.com/photo-1568901346376-cd6a889d241e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTcwMjl8MHwxfHNlYXJjaHwxMXx8Y2hpY2tlbiUyMGJ1cmdlcnxlbnwwfHx8fDE2OTMzMDUyMzU&ixlib=rb-4.0.3&q=80&w=1200', available: true, stock: 45 },
      { id: '17', name: 'Vegetable Pizza', description: 'Fresh vegetables with cheese on crispy crust', price: 110, category: 'Main', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTcwMjl8MHwxfHNlYXJjaHwxMnx8dmVnZXRhYmxlJTIwcGl6emF8ZW58MHx8fHwxNjkzMzA1Mjg3&ixlib=rb-4.0.3&q=80&w=1200', available: true, stock: 30 },
      { id: '18', name: 'Fried Chicken', description: 'Crispy fried chicken with spices', price: 75, category: 'Main', image: 'https://images.unsplash.com/photo-1562967914-608f82629755?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTcwMjl8MHwxfHNlYXJjaHwxM3x8ZnJpZWQlMjBjaGlja2VufGVufDB8fHx8fDE2OTMzMDUzMTk&ixlib=rb-4.0.3&q=80&w=1200', available: true, stock: 40 },
      { id: '19', name: 'Greek Salad', description: 'Fresh greens with feta cheese and olives', price: 55, category: 'Salad', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTcwMjl8MHwxfHNlYXJjaHw5fHxhdm9jYWRvJTIwc2FsYWR8ZW58MHx8fHwxNjkzMzA0OTI0&ixlib=rb-4.0.3&q=80&w=1200', available: true, stock: 38 },
      { id: '20', name: 'Pasta Carbonara', description: 'Creamy pasta with bacon and parmesan', price: 95, category: 'Main', image: 'https://images.unsplash.com/photo-1612874740148-645b38b2c8df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTcwMjl8MHwxfHNlYXJjaHwyMnx8a2l0Zm98ZW58MHx8fHwxNjkzMzAyMjcy&ixlib=rb-4.0.3&q=80&w=1200', available: true, stock: 25 },
      { id: '21', name: 'Orange Juice', description: 'Freshly squeezed orange juice', price: 30, category: 'Drink', image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTcwMjl8MHwxfHNlYXJjaHwxNnx8b3JhbmdllMjBqdWljZXxlbnwwfHx8fDE2OTMzMDUzNTY&ixlib=rb-4.0.3&q=80&w=1200', available: true, stock: 70 },
      { id: '22', name: 'Cheese Pizza', description: 'Classic margherita with mozzarella', price: 100, category: 'Main', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTcwMjl8MHwxfHNlYXJjaHwxMnx8dmVnZXRhYmxlJTIwcGl6emF8ZW58MHx8fHwxNjkzMzA1Mjg3&ixlib=rb-4.0.3&q=80&w=1200', available: true, stock: 35 },
      { id: '23', name: 'Fruit Salad', description: 'Mixed seasonal fresh fruits', price: 45, category: 'Dessert', image: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTcwMjl8MHwxfHNlYXJjaHwxOHx8ZnJ1aXQlMjBzYWxhZHxlbnwwfHx8fDE2OTMzMDUzODI&ixlib=rb-4.0.3&q=80&w=1200', available: true, stock: 50 },
      { id: '24', name: 'Iced Coffee', description: 'Cold brew coffee with ice', price: 28, category: 'Drink', image: 'https://images.unsplash.com/photo-1534790567020-4c69d371a30a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTcwMjl8MHwxfHNlYXJjaHwxN3x8aWNlZCUyMGNvZmZlZXxlbnwwfHx8fDE2OTMzMDU0MDA&ixlib=rb-4.0.3&q=80&w=1200', available: true, stock: 85 },
      { id: '25', name: 'Spring Rolls', description: 'Crispy vegetable rolls with sweet chili sauce', price: 40, category: 'Appetizer', image: 'https://images.unsplash.com/photo-1525373612132-b3e820b87cea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTcwMjl8MHwxfHNlYXJjaHwxMXx8c3ByaW5nJTIwcm9sbHN8ZW58MHx8fHwxNjkzMzA1NDI0&ixlib=rb-4.0.3&q=80&w=1200', available: true, stock: 60 }
    ]);

    setOrders([
      {
        id: '1',
        userId: 'student1',
        userName: 'Abebe Kebede',
        userEmail: 'abebe@dbu.edu.et',
        items: [
          { id: '1', menuId: '1', quantity: 1, price: 120, orderId: '1' },
          { id: '2', menuId: '3', quantity: 2, price: 25, orderId: '1' }
        ],
        total: 170,
        status: 'PREPARING' as OrderStatus,
        paymentMethod: 'CASH',
        isPaid: false,
        createdAt: new Date().toISOString()
      }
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
      console.log('🔄 Attempting to authenticate with PostgreSQL database...');
      
      // Try PostgreSQL first
      const user = await postgresUserService.authenticateUser(email, password);
      if (user) {
        setUser(user);
        toast.success('Login successful (database)');
        return user;
      }

      // Fallback to sample users if PostgreSQL fails
      console.log('🔄 PostgreSQL auth failed, trying sample users...');
      const sampleUsers: UserWithPassword[] = [
        { id: '1', email: 'admin@dbu.edu.et', name: 'Admin User', role: 'ADMIN', password_hash: 'admin123' },
        { id: '2', email: 'cashier@dbu.edu.et', name: 'Cashier User', role: 'CASHIER', password_hash: 'cashier123' },
        { id: '3', email: 'kitchen@dbu.edu.et', name: 'Kitchen User', role: 'KITCHEN', password_hash: 'kitchen123' },
        { id: '4', email: 'abebe@dbu.edu.et', name: 'Abebe Kebede', role: 'STUDENT', password_hash: 'student123' }
      ];

      const sampleUser = sampleUsers.find(u => u.email === email);
      if (sampleUser && sampleUser.password_hash === password) {
        const { password_hash, ...userWithoutPassword } = sampleUser;
        setUser(userWithoutPassword);
        toast.success('Login successful (sample user)');
        return userWithoutPassword;
      }

      toast.error('Invalid credentials');
      return null;
    } catch (error) {
      console.error('Authentication failed:', error);
      toast.error('Authentication failed');
      return null;
    }
  };

  const registerUser = async (email: string, password: string, name: string, role: Role): Promise<User | null> => {
    try {
      console.log('🔄 Attempting to register user in PostgreSQL database...');
      
      // Try to create user in PostgreSQL first
      const newUser = await postgresUserService.createUser({
        name,
        email,
        password_hash: password, // In real implementation, this would be hashed
        role,
        balance: role === 'STUDENT' ? 1000 : undefined
      });

      setUser(newUser);
      toast.success('Registration successful! User saved to database.');
      return newUser;
    } catch (error: any) {
      console.error(' PostgreSQL registration failed:', error);
      
      if (error.message === 'User already exists') {
        toast.error('User with this email already exists in the database');
        return null;
      }
      
      // Fallback to local storage if PostgreSQL fails
      console.log('🔄 Falling back to local storage...');
      const existingUsers = ['admin@dbu.edu.et', 'cashier@dbu.edu.et', 'kitchen@dbu.edu.et', 'abebe@dbu.edu.et'];

      if (existingUsers.includes(email)) {
        toast.error('User already exists');
        return null;
      }

      const fallbackUser: User = {
        id: Date.now().toString(),
        email,
        name,
        role,
        balance: role === 'STUDENT' ? 1000 : undefined
      };

      setUser(fallbackUser);
      toast.warning('Registration successful (local storage only - database connection failed)');
      return fallbackUser;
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
      authenticateUser,
      registerUser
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