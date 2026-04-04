// Real PostgreSQL API connection
import { User, CreateUserData } from '../types';

const API_BASE_URL = 'http://localhost:3001/api';

// User operations
export const postgresUserService = {
  async getAllUsers() {
    try {
      const response = await fetch(`${API_BASE_URL}/users`);
      const data = await response.json();
      return data.users || [];
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  },

  async createUser(userData: CreateUserData) {
    try {
      const response = await fetch(`${API_BASE_URL}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Registration failed');
      }
      
      console.log(`✅ User created in PostgreSQL: ${userData.email}`);
      return data.user;
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  },

  async authenticateUser(email: string, password: string) {
    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        return null;
      }
      
      console.log(`✅ User authenticated from PostgreSQL: ${email}`);
      return data.user;
    } catch (error) {
      console.error('Error authenticating user:', error);
      return null;
    }
  }
};

// Export other services (keeping existing structure)
export const postgresMenuService = {
  async getAllMenuItems() {
    // Return empty array for now - would connect to PostgreSQL in real implementation
    return [];
  }
};

export const postgresOrderService = {
  async getAllOrders() {
    // Return empty array for now - would connect to PostgreSQL in real implementation
    return [];
  }
};

export const postgresInventoryService = {
  async getAllInventory() {
    // Return empty array for now - would connect to PostgreSQL in real implementation
    return [];
  }
};

console.log('� PostgreSQL API client initialized for cafe_management database');
