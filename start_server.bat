@echo off
rem Simple starter for Hall Booking System
rem Requires Python installed and added to PATH
cd /d "%~dp0"
python -m http.server 8000
pause
