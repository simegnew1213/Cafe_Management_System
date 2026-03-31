# Database Setup Guide

## Prerequisites

1. **PostgreSQL Database**: You have a PostgreSQL database named `cafe_management` with password `Dagi@12`
2. **Node.js and npm**: Installed on your system
3. **Supabase CLI** (optional, for local development): `npm install -g supabase`

## Database Configuration

Your database details:
- **Database Name**: `cafe_management`
- **Password**: `Dagi@12`
- **Host**: `localhost` (assuming local PostgreSQL)
- **Port**: `5432` (default PostgreSQL port)
- **User**: `postgres` (default user)

## Setup Steps

### 1. Create Database Tables

Run the SQL script to set up your database schema:

```bash
# Connect to PostgreSQL
psql -U postgres -d cafe_management -f database_setup.sql
```

Or copy and paste the contents of `database_setup.sql` into your PostgreSQL client (pgAdmin, DBeaver, etc.).

### 2. Configure Environment Variables

The `.env.local` file has been created with your database configuration. Make sure it contains:

```
VITE_SUPABASE_URL=http://localhost:54321
VITE_SUPABASE_ANON_KEY=your-anon-key-here
VITE_DB_HOST=localhost
VITE_DB_PORT=5432
VITE_DB_NAME=cafe_management
VITE_DB_USER=postgres
VITE_DB_PASSWORD=Dagi@12
```

### 3. Option A: Using Supabase (Recommended)

If you want to use Supabase with your existing PostgreSQL database:

1. **Install Supabase CLI**:
   ```bash
   npm install -g supabase
   ```

2. **Initialize Supabase in your project**:
   ```bash
   supabase init
   ```

3. **Link to your existing database** (if you have a Supabase project):
   ```bash
   supabase link --project-ref your-project-ref
   ```

4. **Generate types** (optional):
   ```bash
   supabase gen types typescript --local > src/types/database.ts
   ```

### 3. Option B: Direct PostgreSQL Connection

If you prefer direct PostgreSQL connection, you can modify the database service to use a PostgreSQL client library like `pg`:

```bash
npm install pg
```

Then update `src/lib/database.ts` to use direct PostgreSQL queries instead of Supabase.

### 4. Test the Connection

1. **Start your development server**:
   ```bash
   npm run dev
   ```

2. **Test login** with sample users:
   - Admin: `admin@dbu.edu.et` / `admin123`
   - Cashier: `cashier@dbu.edu.et` / `cashier123`
   - Kitchen: `kitchen@dbu.edu.et` / `kitchen123`
   - Student: `abebe@dbu.edu.et` / `student123`

## Database Schema

The database includes the following tables:

- **users**: User accounts with roles (ADMIN, CASHIER, KITCHEN, STUDENT)
- **menu_items**: Food and drink items available for order
- **orders**: Customer orders with status tracking
- **order_items**: Individual items within orders
- **inventory**: Stock levels for ingredients and supplies

## Troubleshooting

### Connection Issues

1. **PostgreSQL not running**: Make sure PostgreSQL service is started
2. **Authentication failed**: Verify username/password in `.env.local`
3. **Database doesn't exist**: Create the database first:
   ```sql
   CREATE DATABASE cafe_management;
   ```

### Supabase Issues

1. **Supabase CLI not found**: Install it globally with npm
2. **Project not linked**: Run `supabase link` with your project details
3. **Migration issues**: Check Supabase dashboard for database status

### Sample Data

The setup script includes sample data for testing:
- 5 users (1 admin, 1 cashier, 1 kitchen, 2 students)
- 7 menu items (Ethiopian cuisine)
- 8 inventory items

## Security Notes

- Passwords are now properly hashed using bcrypt
- Change default passwords in production
- Use environment variables for sensitive data
- Consider using connection pooling for production

## Next Steps

1. Test all features (login, menu management, ordering, inventory)
2. Add data validation and error handling
3. Set up database backups
4. Configure production database connection