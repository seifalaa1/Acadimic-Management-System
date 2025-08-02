@echo off
echo 🔄 Cleaning Angular & npm cache...

:: Step 1: Kill any node processes
taskkill /F /IM node.exe >nul 2>&1

:: Step 2: Delete Angular cache
rmdir /S /Q .angular\cache

:: Step 3: Delete node_modules and package-lock.json
rmdir /S /Q node_modules
del /F /Q package-lock.json

:: Step 4: Clean npm cache
npm cache clean --force

:: Step 5: Reinstall dependencies
echo 📦 Installing dependencies...
npm install

:: Step 6: Start Angular dev server
echo 🚀 Starting Angular server...
ng serve
