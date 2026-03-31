-- Database: cafe_management
-- PostgreSQL database setup script for DDU Cafe Management System

-- Create database (run this separately if needed)
-- CREATE DATABASE cafe_management;

-- Connect to the database
-- \c cafe_management;

-- Create enum types
CREATE TYPE user_role AS ENUM ('ADMIN', 'CASHIER', 'KITCHEN', 'STUDENT');
CREATE TYPE order_status AS ENUM ('PENDING', 'PREPARING', 'READY', 'SERVED', 'CANCELLED');
CREATE TYPE payment_method AS ENUM ('CASH', 'MOBILE', 'CARD');

-- Create users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role user_role NOT NULL,
    student_id VARCHAR(50),
    balance DECIMAL(10,2) DEFAULT 0.00,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create menu_items table
CREATE TABLE menu_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    category VARCHAR(100) NOT NULL,
    image_url VARCHAR(500),
    available BOOLEAN DEFAULT true,
    stock_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create orders table
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    total_amount DECIMAL(10,2) NOT NULL,
    status order_status DEFAULT 'PENDING',
    payment_method payment_method NOT NULL,
    is_paid BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create order_items table
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    menu_item_id UUID NOT NULL REFERENCES menu_items(id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL,
    price_at_order DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create inventory table
CREATE TABLE inventory (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    item_name VARCHAR(255) NOT NULL,
    quantity DECIMAL(10,2) NOT NULL,
    unit VARCHAR(50) NOT NULL,
    min_threshold DECIMAL(10,2) DEFAULT 0,
    last_updated TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_menu_items_category ON menu_items(category);
CREATE INDEX idx_menu_items_available ON menu_items(available);
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at);
CREATE INDEX idx_order_items_order_id ON order_items(order_id);
CREATE INDEX idx_inventory_item_name ON inventory(item_name);

-- Insert sample data
-- Sample users
INSERT INTO users (name, email, password_hash, role, student_id, balance) VALUES
('Admin User', 'admin@dbu.edu.et', '$2b$10$NgN2eobg8MVIj9RyusSvHuNx3aXwhbcl9yHShV7/5DiSmK4hcjYie', 'ADMIN', NULL, 0.00),
('Cashier User', 'cashier@dbu.edu.et', '$2b$10$1kpAh9IGMkeoRNK7S3DVI.Z.LKAVnKDLjQ3KuGXHRb0/rE0E7F6J.', 'CASHIER', NULL, 0.00),
('Kitchen User', 'kitchen@dbu.edu.et', '$2b$10$MZTZ7jPrusP7jxeCJuP6DOoE1QDJ.ksLmddNx4cyf4f8hLQc81Y1m', 'KITCHEN', NULL, 0.00),
('Abebe Kebede', 'abebe@dbu.edu.et', '$2b$10$QzS1l8bEclfm/boCUPwy7uodX3l8CrHrTUhwfiYoP097ypgUDVvtq', 'STUDENT', 'DBU/2023/001', 500.00),
('Tigist Mengistu', 'tigist@dbu.edu.et', '$2b$10$9tf1x5BDCu/msZ4cnJefc.tBJAsu94pQyZgNxn06FQoHxtQuef.pK', 'STUDENT', 'DBU/2023/002', 750.00);

-- Sample menu items
INSERT INTO menu_items (name, description, price, category, image_url, available, stock_count) VALUES
('Ethiopian Platter (Injera)', 'Traditional injera with mixed stews', 120.00, 'Main', 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/f6f6b0d7-30c1-4e13-8323-0deaa3478517/ethiopian-food-1-01233ef1-1774892016891.webp', true, 50),
('Doro Wat', 'Spicy chicken stew with boiled egg', 150.00, 'Main', 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=1000&auto=format&fit=crop', true, 30),
('Macchiato', 'Rich Ethiopian espresso with milk', 25.00, 'Drink', 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1000&auto=format&fit=crop', true, 100),
('Kitfo', 'Minced raw or cooked beef with clarified butter', 180.00, 'Special', 'https://images.unsplash.com/photo-1574484284002-952d92456975?q=80&w=1000&auto=format&fit=crop', true, 20),
('Tibs', 'Sautéed beef with onions and peppers', 140.00, 'Main', 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=1000&auto=format&fit=crop', true, 25),
('Black Coffee', 'Traditional Ethiopian black coffee', 15.00, 'Drink', 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1000&auto=format&fit=crop', true, 80),
('Chechebsa', 'Ethiopian flatbread with spices', 30.00, 'Snack', 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1000&auto=format&fit=crop', true, 40);

-- Sample inventory
INSERT INTO inventory (item_name, quantity, unit, min_threshold) VALUES
('Injera Flour', 50.00, 'kg', 10.00),
('Coffee Beans', 5.00, 'kg', 2.00),
('Spices (Berbere)', 15.00, 'kg', 5.00),
('Chicken', 20.00, 'kg', 5.00),
('Beef', 15.00, 'kg', 3.00),
('Onions', 25.00, 'kg', 5.00),
('Tomatoes', 30.00, 'kg', 8.00),
('Milk', 40.00, 'liters', 10.00);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_menu_items_updated_at BEFORE UPDATE ON menu_items FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Grant permissions (adjust as needed for your setup)
-- GRANT ALL PRIVILEGES ON DATABASE cafe_management TO your_user;
-- GRANT ALL ON ALL TABLES IN SCHEMA public TO your_user;
-- GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO your_user;