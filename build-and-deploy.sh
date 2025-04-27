#!/bin/bash

echo "Building frontend for production..."
cd frontend/react && npm run build

# Create deployment directory if not exists
mkdir -p deployment

# Create necessary directories
mkdir -p deployment/backend/logs
mkdir -p deployment/backend/uploads
mkdir -p deployment/backend/sessions
mkdir -p deployment/backend/models

# Copy backend files to deployment directory
echo "Copying backend files..."
cp -r backend/* deployment/backend/
cp -r backend/.* deployment/backend/ 2>/dev/null || :

# Copy frontend build to deployment directory
echo "Copying frontend build..."
mkdir -p deployment/frontend
cp -r frontend/react/dist deployment/frontend/

# Create production deployment script
cat > deployment/start.sh << 'EOF'
#!/bin/bash

# Set environment variables for production
export FLASK_ENV=production
export PORT=5000

# Create log directory if it doesn't exist
mkdir -p backend/logs

# Start the backend API server
cd backend && python app.py &
BACKEND_PID=$!

# Serve the frontend using a simple server
cd frontend/dist && python -m http.server 5000 --bind 0.0.0.0 &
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