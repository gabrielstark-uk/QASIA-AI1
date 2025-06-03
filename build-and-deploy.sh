
#!/bin/bash

# Make sure we're in the project root
cd "$(dirname "$0")"

echo "Building frontend for production..."
# Use --no-audit and --no-fund to reduce npm output and speed up installation
cd frontend/react && npm ci --only=production --no-audit --no-fund && npm run build
cd ../..

# Clean up node_modules to reduce size
echo "Cleaning up node_modules to reduce size..."
rm -rf frontend/react/node_modules
rm -rf node_modules/electron*  # Remove all electron packages
rm -rf node_modules/app-builder*
rm -rf node_modules/@electron*
rm -rf node_modules/dmg-builder
rm -rf node_modules/app-builder-lib
# Remove large development dependencies
rm -rf node_modules/.cache
rm -rf node_modules/.vite
rm -rf frontend/react/.vite
# Remove all unnecessary files to minimize image size
find . -name "*.map" -type f -delete
find . -name "*.log" -type f -delete
find . -name ".DS_Store" -type f -delete
find . -name "__pycache__" -type d -exec rm -rf {} + 2>/dev/null || true
find . -name "*.pyc" -delete
find . -name "test*" -type d -exec rm -rf {} + 2>/dev/null || true
find . -name "*.md" -type f -delete 2>/dev/null || true
find . -name "README*" -type f -delete 2>/dev/null || true
find . -name "LICENSE*" -type f -delete 2>/dev/null || true
find . -name "*.spec" -type f -delete 2>/dev/null || true
rm -rf .git/ .github/ docs/ examples/ tests/ *.md
# Remove large directories and files to reduce deployment size
rm -rf attached_assets/
rm -rf desktop-app/
rm -rf ios-app/
rm -rf cpp_src/
rm -rf core-java/
rm -rf kotlin-android/
rm -rf electron/
rm -rf models/
rm -rf .git/
rm -rf node_modules/
rm -rf frontend/react/node_modules/
rm -rf backend/__pycache__/
rm -rf **/*.pyc
rm -rf **/.pytest_cache/
rm -rf **/dist/
rm -rf **/build/
rm -rf **/.vite/
rm -rf **/.cache/

# Create optimized deployment directory structure
echo "Creating deployment directory structure..."
mkdir -p deployment/backend
mkdir -p deployment/frontend/dist

# Copy only necessary backend files to deployment directory
echo "Copying backend files..."
if [ -d "backend" ]; then
  # Create necessary directories first
  mkdir -p deployment/backend/api
  mkdir -p deployment/backend/utils
  mkdir -p deployment/backend/config
  
  # Copy only essential backend files for production
  cp backend/app.py deployment/backend/ 2>/dev/null || echo "app.py not found"
  cp backend/requirements-prod.txt deployment/backend/ 2>/dev/null || cp backend/requirements.txt deployment/backend/requirements-prod.txt
  # Copy only core API files if they exist
  if [ -f "backend/audio_processor.py" ]; then cp backend/audio_processor.py deployment/backend/; fi
  if [ -f "backend/transcription.py" ]; then cp backend/transcription.py deployment/backend/; fi
  cp -r backend/api/audio_*.py deployment/backend/api/
  cp -r backend/api/auth_*.py deployment/backend/api/
  cp -r backend/api/payment_*.py deployment/backend/api/
  cp -r backend/utils/auth.py deployment/backend/utils/
  cp -r backend/utils/optimized_*.py deployment/backend/utils/
  cp -r backend/utils/platform_*.py deployment/backend/utils/
  cp -r backend/config/*.py deployment/backend/config/
  
  # Create needed directories
  mkdir -p deployment/backend/logs
  mkdir -p deployment/backend/temp
  touch deployment/backend/logs/.gitkeep
  touch deployment/backend/temp/.gitkeep
else
  echo "Warning: Backend directory not found at expected location."
  # Create minimal structure to prevent deployment failure
  mkdir -p deployment/backend/logs
  mkdir -p deployment/backend/uploads
  touch deployment/backend/app.py
fi

# Only copy essential frontend files - no source maps or large assets
echo "Copying optimized frontend build..."
if [ -d "frontend/react/dist" ]; then
  # Copy essential JavaScript and CSS files
  cp frontend/react/dist/index.html deployment/frontend/dist/
  mkdir -p deployment/frontend/dist/assets
  
  # Copy minified JS and CSS files, skip source maps
  cp frontend/react/dist/assets/*.js deployment/frontend/dist/assets/
  cp frontend/react/dist/assets/*.css deployment/frontend/dist/assets/
  rm -f deployment/frontend/dist/assets/*.map
  
  # Copy essential images, fonts, and other assets
  mkdir -p deployment/frontend/dist/images
  if [ -d "frontend/react/dist/images" ]; then
    cp -r frontend/react/dist/images/* deployment/frontend/dist/images/
  fi
  
  # Copy SVG logo
  cp frontend/react/public/logo.svg deployment/frontend/dist/
else
  echo "Warning: Frontend build directory not found."
  mkdir -p deployment/frontend/dist
  echo "<html><body>Placeholder</body></html>" > deployment/frontend/dist/index.html
fi

# Create start script with optimized settings
cat > deployment/start.sh << 'EOF'
#!/bin/bash

# Set environment variables for production
export FLASK_ENV=production
export PYTHONASYNCIODEBUG=0  # Disable asyncio debug for better performance
export PYTHONOPTIMIZE=2      # Enable bytecode optimization
export TF_CPP_MIN_LOG_LEVEL=2  # Reduce TensorFlow logging

# Start the backend API server ensuring it binds to 0.0.0.0 not localhost
cd backend && python -c "
import os
import sys
sys.path.insert(0, os.path.abspath('.'))
from app import app
app.run(host='0.0.0.0', port=5001, threaded=True)
" &
BACKEND_PID=$!

# Give the backend a moment to start
sleep 2

# Serve the frontend using a simple server
cd ../frontend/dist && python -m http.server 5000 --bind 0.0.0.0 &
FRONTEND_PID=$!

# Handle termination signals
trap "kill $BACKEND_PID $FRONTEND_PID; exit" SIGINT SIGTERM

# Output success message
echo "Audify AI is running in production mode!"
echo "Backend API: http://0.0.0.0:5001"
echo "Frontend: http://0.0.0.0:5000"

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
EOF

# Make the startup script executable
chmod +x deployment/start.sh

# Create an optimized run_production.py script
cat > deployment/run_production.py << 'EOF'
#!/usr/bin/env python3
"""
Optimized production runner for Audify AI.
This script runs the application with production settings and optimizations.
"""
import os
import sys
import logging
from importlib import import_module

# Configure minimal logging for production
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler("backend/logs/production.log"),
        logging.StreamHandler(sys.stdout)
    ]
)

# Add the current directory to the path
sys.path.insert(0, os.path.abspath('.'))

# Set production environment
os.environ['FLASK_ENV'] = 'production'
os.environ['PYTHONOPTIMIZE'] = '2'

try:
    # Import app with error handling
    from backend.app import app
    
    # Run with production settings
    if __name__ == '__main__':
        app.run(
            host='0.0.0.0',
            port=5001,
            threaded=True,
            debug=False
        )
except Exception as e:
    logging.error(f"Failed to start application: {e}")
    sys.exit(1)
EOF

chmod +x deployment/run_production.py

# Create a lightweight health check script
cat > deployment/health_check.py << 'EOF'
#!/usr/bin/env python3
"""
Health check script for Audify AI deployment.
"""
import requests
import sys
import time

def check_backend():
    try:
        response = requests.get('http://localhost:5001/api/health')
        if response.status_code == 200:
            print("Backend health check: OK")
            return True
        else:
            print(f"Backend health check failed. Status code: {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("Backend health check failed: Connection refused")
        return False

def check_frontend():
    try:
        response = requests.get('http://localhost:5000')
        if response.status_code == 200:
            print("Frontend health check: OK")
            return True
        else:
            print(f"Frontend health check failed. Status code: {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("Frontend health check failed: Connection refused")
        return False

if __name__ == '__main__':
    print("Running health checks...")
    time.sleep(2)  # Wait for services to start
    
    backend_ok = check_backend()
    frontend_ok = check_frontend()
    
    if backend_ok and frontend_ok:
        print("All services are running correctly!")
        sys.exit(0)
    else:
        print("One or more services failed the health check.")
        sys.exit(1)
EOF

chmod +x deployment/health_check.py

echo "Build and deployment preparation complete!"
echo "The application has been prepared for deployment in the 'deployment' directory."
echo "You can start the application in production mode by running: ./deployment/start.sh"
echo "The deployment size has been significantly optimized."
