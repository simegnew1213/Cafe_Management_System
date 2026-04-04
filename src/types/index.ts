export type Role = 'ADMIN' | 'CASHIER' | 'KITCHEN' | 'STUDENT';

export interface User {
  id: string;
  name: string;
  role: Role;
  email: string;
  studentId?: string;
  balance?: number;
}

export interface UserWithPassword extends User {
  password_hash: string;
}

export interface CreateUserData {
  name: string;
  email: string;
  password_hash: string;
  role: Role;
  studentId?: string;
  balance?: number;
}

export interface UpdateUserData {
  name?: string;
  email?: string;
  password_hash?: string;
  role?: Role;
  studentId?: string;
  balance?: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  originalImage?: string;
  available: boolean;
  stock: number;
}

export interface OrderItem {
  id: string;
  menuId: string;
  quantity: number;
  price: number;
  orderId: string;
}

export type OrderStatus = 'PENDING' | 'PREPARING' | 'READY' | 'SERVED' | 'CANCELLED';

export interface Order {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
  paymentMethod: 'CASH' | 'MOBILE' | 'CARD';
  isPaid: boolean;
}

export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  minThreshold: number;
  lastUpdated: string;
}