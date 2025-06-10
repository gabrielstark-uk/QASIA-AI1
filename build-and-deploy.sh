#!/bin/bash

echo "Starting Audify AI build process..."

# Install Python dependencies
echo "Installing Python dependencies..."
pip install -r backend/requirements-prod.txt

# Install and build frontend
echo "Building frontend..."
cd frontend/react
npm install --only=production
npm run build
cd ../..

# Create deployment directory structure
echo "Creating deployment structure..."
mkdir -p deployment/backend
mkdir -p deployment/frontend/dist

# Copy backend files
echo "Copying backend files..."
cp -r backend/* deployment/backend/

# Copy frontend build
echo "Copying frontend build..."
cp -r frontend/react/dist/* deployment/frontend/dist/

# Create production run script
cat > deployment/run_production.py << 'EOF'
#!/usr/bin/env python3
import os
import sys

# Set production environment
os.environ['FLASK_ENV'] = 'production'

# Add backend to path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'backend'))

try:
    from backend.app import app

    if __name__ == '__main__':
        app.run(host='0.0.0.0', port=5001, debug=False)
except Exception as e:
    print(f"Error starting application: {e}")
    sys.exit(1)
EOF

chmod +x deployment/run_production.py

echo "Build completed successfully!"