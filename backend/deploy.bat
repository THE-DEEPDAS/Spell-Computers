@echo off
echo Starting Spell Computers Backend Deployment...
echo.

echo Installing dependencies...
npm install

echo.
echo Building for production...
npm run build

echo.
echo Starting production server...
npm start

pause
