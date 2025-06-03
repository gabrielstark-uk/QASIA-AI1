#!/bin/bash

# Start the backend API server
cd backend && python app.py &
BACKEND_PID=$!

# Start the frontend React app
cd frontend/react && npx vite --port 5000 --host &
FRONTEND_PID=$!

# Handle termination signals
trap "kill $BACKEND_PID $FRONTEND_PID; exit" SIGINT SIGTERM

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID