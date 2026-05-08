@echo off
echo ========================================
echo   Fake News Detection System Setup
echo ========================================
echo.

echo Installing Backend Dependencies...
cd backend
pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo ERROR: Failed to install backend dependencies
    pause
    exit /b 1
)
echo Backend dependencies installed successfully!
cd ..

echo.
echo Installing Frontend Dependencies...
cd client
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install frontend dependencies
    pause
    exit /b 1
)
echo Frontend dependencies installed successfully!
cd ..

echo.
echo ========================================
echo   Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. (Optional) Get a News API key from https://newsapi.org/
echo 2. Copy backend/.env.example to backend/.env
echo 3. Add your API key to backend/.env
echo 4. Run 'start.bat' to launch the application
echo.

pause
