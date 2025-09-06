@echo off
echo Starting Spell Computers Frontend Deployment...
echo.

echo Installing dependencies...
npm install

echo.
echo Building for production...
npm run build

echo.
echo Build completed! The dist folder is ready for deployment.
echo Copy the contents of the dist folder to your web server.
echo.

pause
