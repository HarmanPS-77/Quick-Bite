@echo off
echo ============================================================
echo        FOOD DELIVERY PROJECT - STARTING LOCAL SERVERS
echo ============================================================

echo.
echo [1/3] Starting Backend Server...
start "BACKEND" cmd /k "cd backend && npm run server"

echo [2/3] Starting Frontend Server...
start "FRONTEND" cmd /k "cd frontend && npm run dev"

echo [3/3] Starting Admin Panel...
start "ADMIN" cmd /k "cd admin && npm run dev"

echo.
echo ============================================================
echo Saare servers start ho rahe hain! 
echo Windows band karne ke liye 'Ctrl+C' ya terminal close karein.
echo ============================================================
