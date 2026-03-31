#!/bin/bash

# Database Setup Script for DDU Cafe Management System
# This script helps set up the PostgreSQL database for the cafe management system

echo "=== DDU Cafe Management System - Database Setup ==="
echo ""

# Database configuration
DB_NAME="cafe_management"
DB_USER="postgres"
DB_PASSWORD="Dagi@12"
DB_HOST="localhost"
DB_PORT="5432"

echo "Database Configuration:"
echo "  Name: $DB_NAME"
echo "  User: $DB_USER"
echo "  Password: $DB_PASSWORD"
echo "  Host: $DB_HOST"
echo "  Port: $DB_PORT"
echo ""

# Check if PostgreSQL is installed and running
echo "Checking PostgreSQL installation..."
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL is not installed. Please install PostgreSQL first."
    echo "   Download from: https://www.postgresql.org/download/"
    exit 1
fi

echo "✅ PostgreSQL is installed"

# Check if PostgreSQL service is running
if ! pg_isready -h $DB_HOST -p $DB_PORT &> /dev/null; then
    echo "❌ PostgreSQL service is not running. Please start PostgreSQL service."
    echo "   On Windows: Start PostgreSQL from Services"
    echo "   On Linux/Mac: sudo systemctl start postgresql"
    exit 1
fi

echo "✅ PostgreSQL service is running"

# Test database connection
echo "Testing database connection..."
export PGPASSWORD=$DB_PASSWORD
if ! psql -h $DB_HOST -p $DB_PORT -U $DB_USER -d postgres -c "SELECT version();" &> /dev/null; then
    echo "❌ Cannot connect to PostgreSQL. Please check your credentials."
    exit 1
fi

echo "✅ Database connection successful"

# Check if database exists, create if it doesn't
echo "Checking if database '$DB_NAME' exists..."
if ! psql -h $DB_HOST -p $DB_PORT -U $DB_USER -l | grep -q $DB_NAME; then
    echo "Creating database '$DB_NAME'..."
    createdb -h $DB_HOST -p $DB_PORT -U $DB_USER $DB_NAME
    if [ $? -eq 0 ]; then
        echo "✅ Database '$DB_NAME' created successfully"
    else
        echo "❌ Failed to create database '$DB_NAME'"
        exit 1
    fi
else
    echo "✅ Database '$DB_NAME' already exists"
fi

# Run the setup script
echo "Running database setup script..."
if [ -f "database_setup.sql" ]; then
    psql -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME -f database_setup.sql
    if [ $? -eq 0 ]; then
        echo "✅ Database setup completed successfully"
    else
        echo "❌ Database setup failed"
        exit 1
    fi
else
    echo "❌ database_setup.sql file not found"
    exit 1
fi

echo ""
echo "=== Setup Complete ==="
echo "Your DDU Cafe Management System database is ready!"
echo ""
echo "Next steps:"
echo "1. Start the development server: npm run dev"
echo "2. Open http://localhost:3004 in your browser"
echo "3. Login with one of these accounts:"
echo "   - Admin: admin@dbu.edu.et / admin123"
echo "   - Cashier: cashier@dbu.edu.et / cashier123"
echo "   - Kitchen: kitchen@dbu.edu.et / kitchen123"
echo "   - Student: abebe@dbu.edu.et / student123"
echo ""
echo "For detailed setup instructions, see DATABASE_README.md"