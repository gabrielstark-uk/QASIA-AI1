#!/bin/bash

# This is a sample deploy script, adjust paths according to your project structure

# Stop any existing processes
pkill -f "python.*app.run" || true
pkill -f "http.server" || true

# Navigate to the project root
cd /path/to/your/project

# Build the frontend
cd frontend && npm install && npm run build
#check if the dist folder exists
if [ ! -d "dist" ]; then
  echo "Error: dist folder not found. Please make sure the frontend is built."
  exit 1
fi

# Start the backend API server ensuring it binds to 0.0.0.0 not localhost
cd backend && python -c "
import os
import sys
sys.path.insert(0, os.path.abspath('.'))
from app import app
app.run(host='0.0.0.0', port=5000, threaded=True)
" &

# Serve the frontend using a simple server
cd ../frontend/dist && python -m http.server 3000 --bind 0.0.0.0 &

# Output success message
echo "Audify AI is running in production mode!"
echo "Backend API: http://0.0.0.0:5000"
echo "Frontend: http://0.0.0.0:3000"

# Optionally tail the logs
tail -f backend/backend.log &