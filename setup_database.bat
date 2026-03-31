@echo off
REM Database Setup Script for DDU Cafe Management System (Windows)
REM This script helps set up the PostgreSQL database for the cafe management system

echo === DDU Cafe Management System - Database Setup ===
echo.

REM Database configuration
set DB_NAME=cafe_management
set DB_USER=postgres
set DB_PASSWORD=Dagi@12
set DB_HOST=localhost
set DB_PORT=5432

echo Database Configuration:
echo   Name: %DB_NAME%
echo   User: %DB_USER%
echo   Password: %DB_PASSWORD%
echo   Host: %DB_HOST%
echo   Port: %DB_PORT%
echo.

REM Check if PostgreSQL is installed
echo Checking PostgreSQL installation...
where psql >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ PostgreSQL is not installed. Please install PostgreSQL first.
    echo    Download from: https://www.postgresql.org/download/
    pause
    exit /b 1
)
echo ✅ PostgreSQL is installed

REM Check if PostgreSQL service is running
echo Checking if PostgreSQL service is running...
pg_isready -h %DB_HOST% -p %DB_PORT% >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ PostgreSQL service is not running. Please start PostgreSQL service.
    echo    Go to Services ^(services.msc^) and start PostgreSQL
    pause
    exit /b 1
)
echo ✅ PostgreSQL service is running

REM Test database connection
echo Testing database connection...
set PGPASSWORD=%DB_PASSWORD%
psql -h %DB_HOST% -p %DB_PORT% -U %DB_USER% -d postgres -c "SELECT version();" >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Cannot connect to PostgreSQL. Please check your credentials.
    pause
    exit /b 1
)
echo ✅ Database connection successful

REM Check if database exists, create if it doesn't
echo Checking if database '%DB_NAME%' exists...
psql -h %DB_HOST% -p %DB_PORT% -U %DB_USER% -l | findstr /C:"%DB_NAME%" >nul 2>nul
if %errorlevel% neq 0 (
    echo Creating database '%DB_NAME%'...
    createdb -h %DB_HOST% -p %DB_PORT% -U %DB_USER% %DB_NAME%
    if %errorlevel% equ 0 (
        echo ✅ Database '%DB_NAME%' created successfully
    ) else (
        echo ❌ Failed to create database '%DB_NAME%'
        pause
        exit /b 1
    )
) else (
    echo ✅ Database '%DB_NAME%' already exists
)

REM Run the setup script
echo Running database setup script...
if exist "database_setup.sql" (
    psql -h %DB_HOST% -p %DB_PORT% -U %DB_USER% -d %DB_NAME% -f database_setup.sql
    if %errorlevel% equ 0 (
        echo ✅ Database setup completed successfully
    ) else (
        echo ❌ Database setup failed
        pause
        exit /b 1
    )
) else (
    echo ❌ database_setup.sql file not found
    pause
    exit /b 1
)

echo.
echo === Setup Complete ===
echo Your DDU Cafe Management System database is ready!
echo.
echo Next steps:
echo 1. Start the development server: npm run dev
echo 2. Open http://localhost:3004 in your browser
echo 3. Login with one of these accounts:
echo    - Admin: admin@dbu.edu.et / admin123
echo    - Cashier: cashier@dbu.edu.et / cashier123
echo    - Kitchen: kitchen@dbu.edu.et / kitchen123
echo    - Student: abebe@dbu.edu.et / student123
echo.
echo For detailed setup instructions, see DATABASE_README.md
echo.
pause