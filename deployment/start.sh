# Install production requirements and start with gunicorn
cd backend && pip install --no-cache-dir -r requirements-prod.txt
gunicorn --bind 0.0.0.0:5001 --workers 2 --timeout 120 app:app &