@echo off
cd /d "%~dp0"
echo Starting MILLIMAX local server...
echo.
echo Open this URL in your browser:
echo http://127.0.0.1:8080/app.html
echo.
echo Keep this window open while using the site.
echo Press Ctrl+C to stop the server.
echo.
node local-server.js
pause
