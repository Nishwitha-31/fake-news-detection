@echo off
echo ========================================
echo   Fake News Detection System Launcher
echo ========================================
echo.

echo Starting Backend Server...
cd backend
start "Backend Server" cmd /k "python app.py"
cd ..

echo.
echo Waiting 3 seconds for backend to initialize...
timeout /t 3 /nobreak >nul

echo.
echo Starting Frontend Server...
cd client
start "Frontend Server" cmd /k "npm run dev"
cd ..

echo.
echo ========================================
echo Both servers are starting!
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo The app will open automatically in your browser.
echo ========================================
echo.

timeout /t 5 /nobreak >nul
start http://localhost:5173

pause
