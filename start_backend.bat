@echo off
cd /d "c:\Users\rutuj\OneDrive\Desktop\Vultix\Task_Tracker_Application\backend"
call venv\Scripts\activate.bat
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
