@echo off
echo ============================================================
echo        FOOD DELIVERY PROJECT - LOCAL SETUP
echo ============================================================

echo.
echo [1/3] Backend dependencies install ho rahi hain...
cd backend
call npm install
echo.
echo [2/3] Database seeding aur image copy ho rahi hai...
node seedData.js
echo.
echo [3/3] Frontend aur Admin dependencies install ho rahi hain...
cd ../frontend
call npm install
cd ../admin
call npm install

echo.
echo ============================================================
echo Setup Complete! 
echo Ab aap 'run_local.bat' chala sakte hain project start karne ke liye.
echo ============================================================
pause
