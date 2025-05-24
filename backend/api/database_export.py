
import os
import json
import logging
import datetime
from flask import Blueprint, jsonify, send_file
import database
from tempfile import NamedTemporaryFile
import pandas as pd

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Create the database export blueprint
database_export_bp = Blueprint('database_export', __name__)

class DateTimeEncoder(json.JSONEncoder):
    def default(self, obj):
        if isinstance(obj, (datetime.datetime, datetime.date)):
            return obj.isoformat()
        return super().default(obj)

@database_export_bp.route('/api/database/export', methods=['GET'])
def export_database():
    """Export database to JSON format."""
    try:
        export_data = {}
        
        # Get database connection
        conn = database.get_db()
        cursor = conn.cursor()
        
        # Export users
        cursor.execute("SELECT * FROM users")
        users = cursor.fetchall()
        export_data['users'] = users
        
        # Export subscriptions
        cursor.execute("SELECT * FROM user_subscriptions")
        subscriptions = cursor.fetchall()
        export_data['user_subscriptions'] = subscriptions
        
        # Export subscription plans
        cursor.execute("SELECT * FROM subscription_plans")
        plans = cursor.fetchall()
        export_data['subscription_plans'] = plans
        
        # Export transactions
        cursor.execute("SELECT * FROM transactions")
        transactions = cursor.fetchall()
        export_data['transactions'] = transactions
        
        # Create a temporary file to store the JSON
        with NamedTemporaryFile(delete=False, suffix='.json') as temp_file:
            json.dump(export_data, temp_file, cls=DateTimeEncoder, indent=2)
            temp_file_path = temp_file.name
        
        # Send the file for download
        timestamp = datetime.datetime.now().strftime("%Y%m%d%H%M%S")
        response = send_file(
            temp_file_path,
            as_attachment=True,
            download_name=f"database_export_{timestamp}.json",
            mimetype='application/json'
        )
        
        # Clean up the file after sending
        @response.call_on_close
        def cleanup():
            if os.path.exists(temp_file_path):
                os.remove(temp_file_path)
        
        return response
        
    except Exception as e:
        logger.error(f"Error exporting database: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500

@database_export_bp.route('/api/database/export/csv', methods=['GET'])
def export_database_csv():
    """Export database tables to CSV format."""
    try:
        # Get database connection
        conn = database.get_db()
        
        # Create a temporary directory to store the CSV files
        import tempfile
        import zipfile
        import shutil
        
        temp_dir = tempfile.mkdtemp()
        zip_path = os.path.join(temp_dir, 'database_export.zip')
        
        with zipfile.ZipFile(zip_path, 'w') as zipf:
            # Export users
            df_users = pd.read_sql("SELECT * FROM users", conn)
            users_path = os.path.join(temp_dir, 'users.csv')
            df_users.to_csv(users_path, index=False)
            zipf.write(users_path, 'users.csv')
            
            # Export subscriptions
            df_subs = pd.read_sql("SELECT * FROM user_subscriptions", conn)
            subs_path = os.path.join(temp_dir, 'user_subscriptions.csv')
            df_subs.to_csv(subs_path, index=False)
            zipf.write(subs_path, 'user_subscriptions.csv')
            
            # Export subscription plans
            df_plans = pd.read_sql("SELECT * FROM subscription_plans", conn)
            plans_path = os.path.join(temp_dir, 'subscription_plans.csv')
            df_plans.to_csv(plans_path, index=False)
            zipf.write(plans_path, 'subscription_plans.csv')
            
            # Export transactions
            df_trans = pd.read_sql("SELECT * FROM transactions", conn)
            trans_path = os.path.join(temp_dir, 'transactions.csv')
            df_trans.to_csv(trans_path, index=False)
            zipf.write(trans_path, 'transactions.csv')
        
        # Send the zip file for download
        timestamp = datetime.datetime.now().strftime("%Y%m%d%H%M%S")
        response = send_file(
            zip_path,
            as_attachment=True,
            download_name=f"database_export_{timestamp}.zip",
            mimetype='application/zip'
        )
        
        # Clean up after sending
        @response.call_on_close
        def cleanup():
            shutil.rmtree(temp_dir, ignore_errors=True)
        
        return response
        
    except Exception as e:
        logger.error(f"Error exporting database to CSV: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500

def register_blueprint(app):
    """Register the database export blueprint with the Flask app."""
    app.register_blueprint(database_export_bp)
    logger.info("Registered Database Export API blueprint")
