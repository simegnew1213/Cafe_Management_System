# Debre Birhan University Cafe Management System - Database Schema

## Tables

### Users
- `id` (UUID, PK)
- `name` (String)
- `email` (String, Unique)
- `password_hash` (String)
- `role` (Enum: ADMIN, CASHIER, KITCHEN, STUDENT)
- `student_id` (String, Optional)
- `balance` (Decimal, Default: 0)

### MenuItems
- `id` (UUID, PK)
- `name` (String)
- `description` (Text)
- `price` (Decimal)
- `category` (String)
- `image_url` (String)
- `available` (Boolean)
- `stock_count` (Integer)

### Orders
- `id` (UUID, PK)
- `user_id` (UUID, FK -> Users)
- `total_amount` (Decimal)
- `status` (Enum: PENDING, PREPARING, READY, SERVED, CANCELLED)
- `payment_method` (Enum: CASH, MOBILE, CARD)
- `is_paid` (Boolean)
- `created_at` (Timestamp)

### OrderItems
- `id` (UUID, PK)
- `order_id` (UUID, FK -> Orders)
- `menu_item_id` (UUID, FK -> MenuItems)
- `quantity` (Integer)
- `price_at_order` (Decimal)

### Inventory
- `id` (UUID, PK)
- `item_name` (String)
- `quantity` (Decimal)
- `unit` (String)
- `min_threshold` (Decimal)
- `last_updated` (Timestamp)