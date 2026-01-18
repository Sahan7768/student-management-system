@echo off
echo ========================================
echo Student Management System - Quick Setup
echo ========================================
echo.

echo Step 1: Installing Backend Dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)
echo.

echo Step 2: Initializing Database...
call npm run init-db
if %errorlevel% neq 0 (
    echo ERROR: Failed to initialize database
    pause
    exit /b 1
)
echo.

echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next Steps:
echo 1. Start Backend:  cd backend ^&^& npm run dev
echo 2. Start Frontend: npm start (in new terminal)
echo.
echo Demo Credentials:
echo   Admin:   admin@school.com / password
echo   Teacher: sarah@school.com / password
echo   Student: john@example.com / password
echo.
pause
