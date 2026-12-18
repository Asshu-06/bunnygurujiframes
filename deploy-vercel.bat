@echo off
echo ========================================
echo   Deploying Banny Guruji to Vercel
echo ========================================
echo.

echo Step 1: Building the project...
call npm run build
if %errorlevel% neq 0 (
    echo Build failed! Please fix errors and try again.
    pause
    exit /b %errorlevel%
)
echo Build successful!
echo.

echo Step 2: Checking if Vercel CLI is installed...
where vercel >nul 2>nul
if %errorlevel% neq 0 (
    echo Vercel CLI not found. Installing...
    call npm install -g vercel
)
echo.

echo Step 3: Deploying to Vercel...
call vercel --prod
echo.

echo ========================================
echo   Deployment Complete!
echo ========================================
pause
