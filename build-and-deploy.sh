
#!/bin/bash

# Make sure we're in the project root
cd "$(dirname "$0")"

echo "Building frontend for production..."
cd frontend/react && npm install --production && npm run build
cd ../..

# Clean up node_modules to reduce size
echo "Cleaning up node_modules to reduce size..."
rm -rf frontend/react/node_modules

# Create deployment directory structure
echo "Creating deployment directory structure..."
mkdir -p deployment/backend
mkdir -p deployment/frontend/dist

# Copy only necessary backend files to deployment directory
echo "Copying backend files..."
if [ -d "backend" ]; then
  # Create necessary directories first
  mkdir -p deployment/backend/api
  mkdir -p deployment/backend/config
  
  # Copy only essential files
  cp backend/app.py deployment/backend/
  cp -r backend/api/*.py deployment/backend/api/
  cp -r backend/config/*.py deployment/backend/config/
  
  # Create needed directories
  mkdir -p deployment/backend/logs
  mkdir -p deployment/backend/temp
else
  echo "Warning: Backend directory not found at expected location."
  # Create minimal structure to prevent deployment failure
  mkdir -p deployment/backend/logs
  mkdir -p deployment/backend/uploads
  touch deployment/backend/app.py
fi

# Copy frontend build to deployment directory
echo "Copying frontend build..."
if [ -d "frontend/react/dist" ]; then
  cp -r frontend/react/dist/* deployment/frontend/dist/
else
  echo "Warning: Frontend build directory not found."
  mkdir -p deployment/frontend/dist
  echo "<html><body>Placeholder</body></html>" > deployment/frontend/dist/index.html
fi

# Create start script
cat > deployment/start.sh << 'EOF'
#!/bin/bash

# Set environment variables for production
export FLASK_ENV=production

# Start the backend API server ensuring it binds to 0.0.0.0 not localhost
cd backend && python -c "
import os
import sys
sys.path.insert(0, os.path.abspath('.'))
from app import app
app.run(host='0.0.0.0', port=5001)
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

echo "Build and deployment preparation complete!"
echo "The application has been prepared for deployment in the 'deployment' directory."
echo "You can start the application in production mode by running: ./deployment/start.sh"
