# Audify AI Deployment Guide

This document provides instructions for deploying the Audify AI application to production.

## Prerequisites

- Python 3.11 or later
- Node.js 20 or later
- PostgreSQL database

## Build and Deployment Process

### Option 1: Using build-and-deploy.sh script

1. Make the script executable:
   ```bash
   chmod +x build-and-deploy.sh
   ```

2. Run the build and deployment script:
   ```bash
   ./build-and-deploy.sh
   ```

3. The script will:
   - Build the frontend React application for production
   - Create a deployment directory
   - Copy the backend and frontend build files to the deployment directory
   - Create a start script for running the application in production mode

4. Start the application in production mode:
   ```bash
   ./deployment/start.sh
   ```

### Option 2: Manual Deployment

#### 1. Build the Frontend

```bash
cd frontend/react
npm install
npm run build
```

#### 2. Configure the Backend

```bash
# Set environment variables
export FLASK_ENV=production
export DATABASE_URL=your_postgres_database_url
export SECRET_KEY=your_secret_key
```

#### 3. Start the Backend

```bash
cd backend
python app.py
```

#### 4. Serve the Frontend

You can serve the frontend using any static file server. For example:

```bash
cd frontend/react/dist
python -m http.server 5000 --bind 0.0.0.0
```

## Environment Variables

- `FLASK_ENV`: Set to 'production' for production deployment
- `DATABASE_URL`: PostgreSQL database URL
- `SECRET_KEY`: Secret key for Flask sessions and security
- `OPENAI_API_KEY`: API key for OpenAI integration (if applicable)

## Production Considerations

1. Use a production-grade WSGI server like Gunicorn or uWSGI for the backend:
   ```bash
   gunicorn --bind 0.0.0.0:5001 backend.app:app
   ```

2. Use a proper web server like Nginx to serve the frontend static files and proxy requests to the backend.

3. Set up proper logging and monitoring

## Replit Deployment

1. The application is configured to deploy on Replit with the correct settings.
2. Make sure the `.replit` file contains the appropriate deployment configuration.
3. Use the Replit deployment feature to deploy the application.

## Troubleshooting

- If the frontend can't connect to the backend, check that the API URLs are correctly configured.
- For database connection issues, verify your DATABASE_URL environment variable.
- Check the logs in `backend/logs/production.log` for backend errors.