import bcrypt from 'bcrypt'
import { supabase } from './supabase'
import { User, MenuItem, Order, OrderItem, InventoryItem, OrderStatus, CreateUserData, UpdateUserData } from '../types'

// User operations
export const userService = {
  async getAllUsers() {
    const { data, error } = await supabase.from('users').select('*').order('name', { ascending: true })
    if (error) {
      console.error('Error fetching users:', error)
      throw error
    }
    return data || []
  },

  async getUserById(id: string) {
    const { data, error } = await supabase.from('users').select('*').eq('id', id).single()
    if (error) {
      if ((error as any).code === 'PGRST116' || (error as any).status === 406) return null
      console.error('Error fetching user:', error)
      throw error
    }
    return data
  },

  async createUser(user: CreateUserData) {
    const { data, error } = await supabase.from('users').insert([user]).single()
    if (error) {
      console.error('Error creating user:', error)
      throw error
    }
    return data
  },

  async updateUser(id: string, updates: UpdateUserData) {
    const { data, error } = await supabase.from('users').update(updates).eq('id', id).single()
    if (error) {
      console.error('Error updating user:', error)
      throw error
    }
    return data
  },

  async authenticateUser(email: string, password: string) {
    const { data, error } = await supabase.from('users').select('*').eq('email', email).single()
    if (error) {
      console.error('Error authenticating user:', error)
      return null
    }
    if (!data) return null
    const hashedPwd = (data as any).password_hash
    if (hashedPwd && await bcrypt.compare(password, hashedPwd)) {
      return data as User
    }
    return null
  }
}

// Menu operations
export const menuService = {
  async getAllMenuItems() {
    const { data, error } = await supabase.from('menu_items').select('*').order('name', { ascending: true })
    if (error) {
      console.error('Error fetching menu items:', error)
      throw error
    }
    return (data || []) as MenuItem[]
  },


  async getMenuItemById(id: string) {
    const { data, error } = await supabase.from('menu_items').select('*').eq('id', id).single()
    if (error) {
      console.error('Error fetching menu item:', error)
      throw error
    }
    return (data || null) as MenuItem | null
  },

  async createMenuItem(item: Omit<MenuItem, 'id'>) {
    const { data, error } = await supabase.from('menu_items').insert([{ 
      name: item.name,
      description: item.description,
      price: item.price,
      category: item.category,
      image_url: item.image,
      available: item.available,
      stock_count: item.stock,
    }]).single()

    if (error) {
      console.error('Error creating menu item:', error)
      throw error
    }

    return data as MenuItem
  },

  async updateMenuItem(id: string, updates: Partial<MenuItem>) {
    const payload: any = {}
    if (updates.name !== undefined) payload.name = updates.name
    if (updates.description !== undefined) payload.description = updates.description
    if (updates.price !== undefined) payload.price = updates.price
    if (updates.category !== undefined) payload.category = updates.category
    if (updates.image !== undefined) payload.image_url = updates.image
    if (updates.available !== undefined) payload.available = updates.available
    if (updates.stock !== undefined) payload.stock_count = updates.stock

    const { data, error } = await supabase.from('menu_items').update(payload).eq('id', id).single()
    if (error) {
      console.error('Error updating menu item:', error)
      throw error
    }
    return data as MenuItem
  },

  async deleteMenuItem(id: string) {
    const { error } = await supabase.from('menu_items').delete().eq('id', id)
    if (error) {
      console.error('Error deleting menu item:', error)
      throw error
    }
  }
}

// Order operations
export const orderService = {
  async getAllOrders() {
    const { data, error } = await supabase
      .from('orders')
      .select(`*, user:users(id,name,email), order_items:order_items(*)`)
      .order('created_at', { ascending: false })
    if (error) {
      console.error('Error fetching orders:', error)
      throw error
    }
    return (data || []) as any[]
  },

  async getOrdersByUserId(userId: string) {
    const { data, error } = await supabase
      .from('orders')
      .select(`*, order_items:order_items(*)`)
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    if (error) {
      console.error('Error fetching user orders:', error)
      throw error
    }
    return (data || []) as any[]
  },

  async createOrder(order: Omit<Order, 'id' | 'createdAt'>, items: Omit<OrderItem, 'id' | 'orderId'>[]) {
    const { data: orderData, error: orderError } = await supabase
      .from('orders')
      .insert([{ user_id: order.userId, total_amount: order.total, status: order.status, payment_method: order.paymentMethod, is_paid: order.isPaid }])
      .single()

    if (orderError || !orderData) {
      console.error('Error creating order:', orderError)
      throw orderError || new Error('Failed to create order')
    }

    const insertItems = items.map(item => ({
      order_id: orderData.id,
      menu_item_id: item.menuId,
      quantity: item.quantity,
      price_at_order: item.price,
    }))

    const { error: itemsError } = await supabase.from('order_items').insert(insertItems)
    if (itemsError) {
      console.error('Error creating order items:', itemsError)
      throw itemsError
    }

    return { order: orderData, items }
  },

  async updateOrderStatus(orderId: string, status: OrderStatus) {
    const { data, error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', orderId)
      .single()
    if (error) {
      console.error('Error updating order status:', error)
      throw error
    }
    return data
  }
}

// Inventory operations
export const inventoryService = {
  async getAllInventory() {
    const { data, error } = await supabase.from('inventory').select('*').order('item_name', { ascending: true })
    if (error) {
      console.error('Error fetching inventory:', error)
      throw error
    }
    return (data || []) as InventoryItem[]
  },

  async createInventoryItem(item: Omit<InventoryItem, 'id' | 'lastUpdated'>) {
    const { data, error } = await supabase
      .from('inventory')
      .insert([{ item_name: item.name, quantity: item.quantity, unit: item.unit, min_threshold: item.minThreshold }])
      .single()
    if (error) {
      console.error('Error creating inventory item:', error)
      throw error
    }
    return data as InventoryItem
  },

  async updateInventoryItem(id: string, updates: Partial<InventoryItem>) {
    const payload: any = {}
    if (updates.name !== undefined) payload.item_name = updates.name
    if (updates.quantity !== undefined) payload.quantity = updates.quantity
    if (updates.unit !== undefined) payload.unit = updates.unit
    if (updates.minThreshold !== undefined) payload.min_threshold = updates.minThreshold

    const { data, error } = await supabase.from('inventory').update(payload).eq('id', id).single()
    if (error) {
      console.error('Error updating inventory item:', error)
      throw error
    }
    return data as InventoryItem
  },

  async deleteInventoryItem(id: string) {
    const { error } = await supabase.from('inventory').delete().eq('id', id)
    if (error) {
      console.error('Error deleting inventory item:', error)
      throw error
    }
  }
}