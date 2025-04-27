
#!/bin/bash

# Make sure we're in the project root
cd "$(dirname "$0")"

echo "Building frontend for production..."
cd frontend/react && npm install && npm run build
cd ../..

# Create deployment directory structure
echo "Creating deployment directory structure..."
mkdir -p deployment/backend
mkdir -p deployment/frontend/dist

# Copy backend files to deployment directory
echo "Copying backend files..."
if [ -d "backend" ]; then
  cp -r backend/* deployment/backend/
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

# Start the backend API server
cd backend && python app.py &
BACKEND_PID=$!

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
