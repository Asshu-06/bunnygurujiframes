@echo off
echo ========================================
echo   Pushing to GitHub
echo ========================================
echo.

echo Step 1: Initializing Git (if needed)...
git init
echo.

echo Step 2: Adding remote repository...
git remote remove origin 2>nul
git remote add origin https://github.com/Asshu-06/bunnygurujiframes.git
echo.

echo Step 3: Adding all files...
git add .
echo.

echo Step 4: Committing changes...
git commit -m "Initial commit: Banny Guruji website with royal intro and frame gallery"
echo.

echo Step 5: Pushing to GitHub...
git branch -M main
git push -u origin main --force
echo.

echo ========================================
echo   Push Complete!
echo ========================================
echo.
echo Your code is now on GitHub!
echo Repository: https://github.com/Asshu-06/bunnygurujiframes.git
echo.
echo Next steps:
echo 1. Go to vercel.com
echo 2. Click "Import Project"
echo 3. Select your GitHub repo
echo 4. Click "Deploy"
echo.
pause
