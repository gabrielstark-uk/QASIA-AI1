
#!/bin/bash

# Set environment variables for production
export FLASK_ENV=production
export PYTHONASYNCIODEBUG=0
export PYTHONOPTIMIZE=2
export TF_CPP_MIN_LOG_LEVEL=2

# Start backend on port 5000 (mapped to external port 80)
cd backend && pip install --no-cache-dir -r requirements-prod.txt
gunicorn --bind 0.0.0.0:5000 --workers 2 --timeout 120 app:app &

# Serve frontend static files on port 3000 (mapped to external port 3001)
cd ../frontend/dist && python3 -m http.server 3000 --bind 0.0.0.0 &

# Wait for all background processes
wait
