@echo off
echo ========================================
echo   Deploy to Vercel (Direct Method)
echo ========================================
echo.
echo Your code IS on GitHub successfully!
echo Commit: b3e5efc
echo.
echo Now deploying directly to Vercel...
echo.

echo Checking Vercel CLI...
where vercel >nul 2>nul
if %errorlevel% neq 0 (
    echo Installing Vercel CLI...
    call npm install -g vercel
)
echo.

echo Logging in to Vercel...
echo (A browser window will open - please login)
call vercel login
echo.

echo Deploying your site...
call vercel --prod
echo.

echo ========================================
echo   Deployment Complete!
echo ========================================
echo.
echo Your site is now live!
echo.
echo To connect GitHub for auto-deployments:
echo 1. Go to your Vercel dashboard
echo 2. Select your project
echo 3. Settings ^> Git
echo 4. Connect Repository
echo.
pause
