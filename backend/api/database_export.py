
import os
import json
import logging
import datetime
from flask import Blueprint, jsonify, send_file, request, make_response
import database
from tempfile import NamedTemporaryFile
import pandas as pd
from functools import wraps
from backend.api.auth_endpoints import token_required, admin_required
from security_fixes import get_safe_table_name, ALLOWED_TABLES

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

def admin_only(f):
    @wraps(f)
    @token_required
    @admin_required
    def decorated_function(current_user, *args, **kwargs):
        return f(current_user, *args, **kwargs)
    return decorated_function

@database_export_bp.route('/api/database/export', methods=['GET'])
@admin_only
def export_database(current_user):
    """Export database to JSON format."""
    try:
        export_data = {}
        
        # Get database connection
        conn = database.get_db()
        cursor = conn.cursor()
        
        # Get format parameter
        export_format = request.args.get('format', 'json')
        tables = request.args.get('tables', None)
        
        if tables:
            table_list = tables.split(',')
        else:
            # Get all tables from the database
            cursor.execute("SELECT table_name FROM information_schema.tables WHERE table_schema='public'")
            table_list = [table['table_name'] for table in cursor.fetchall()]
        
        # Export each table with security validation
        for table in table_list:
            safe_table = get_safe_table_name(table.strip())
            if not safe_table:
                logger.warning(f"Invalid table name rejected: {table}")
                export_data[f"{table}_error"] = "Table name not allowed"
                continue
                
            try:
                # Use properly escaped table name (safe_table is already validated)
                # Note: Table names cannot use parameterized queries, but safe_table is pre-validated
                cursor.execute(f"SELECT * FROM {safe_table}")
                rows = cursor.fetchall()
                export_data[safe_table] = rows
                logger.info(f"Exported {len(rows)} rows from table {safe_table}")
            except Exception as table_error:
                logger.error(f"Error exporting table {safe_table}: {str(table_error)}")
                export_data[f"{safe_table}_error"] = str(table_error)
        
        # Create appropriate file based on format
        if export_format == 'csv':
            # Create a zip file containing CSV files for each table
            import zipfile
            with NamedTemporaryFile(delete=False, suffix='.zip') as temp_zip:
                with zipfile.ZipFile(temp_zip.name, 'w') as zf:
                    for table, rows in export_data.items():
                        if rows and not table.endswith('_error'):
                            df = pd.DataFrame(rows)
                            with NamedTemporaryFile(suffix='.csv', mode='w', delete=False) as temp_csv:
                                df.to_csv(temp_csv.name, index=False)
                                zf.write(temp_csv.name, f"{table}.csv")
                                os.unlink(temp_csv.name)
                temp_file_path = temp_zip.name
                timestamp = datetime.datetime.now().strftime("%Y%m%d%H%M%S")
                response = make_response(send_file(
                    temp_file_path,
                    as_attachment=True,
                    download_name=f"database_export_{timestamp}.zip",
                    mimetype='application/zip'
                ))
        else:  # JSON format
            # Create a temporary file to store the JSON
            with NamedTemporaryFile(delete=False, suffix='.json') as temp_file:
                json.dump(export_data, temp_file, cls=DateTimeEncoder, indent=2)
                temp_file_path = temp_file.name
            
            # Send the file for download
            timestamp = datetime.datetime.now().strftime("%Y%m%d%H%M%S")
            response = make_response(send_file(
                temp_file_path,
                as_attachment=True,
                download_name=f"database_export_{timestamp}.json",
                mimetype='application/json'
            ))
        
        # Clean up the file after sending
        @response.call_on_close
        def cleanup():
            if os.path.exists(temp_file_path):
                os.unlink(temp_file_path)
        
        return response
        
    except Exception as e:
        logger.error(f"Error exporting database: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500

@database_export_bp.route('/api/database/tables', methods=['GET'])
@admin_only
def get_tables(current_user):
    """Get all tables in the database."""
    try:
        conn = database.get_db()
        cursor = conn.cursor()
        
        # Get all tables from the database
        cursor.execute("SELECT table_name FROM information_schema.tables WHERE table_schema='public'")
        tables = [table['table_name'] for table in cursor.fetchall()]
        
        return jsonify({"success": True, "tables": tables})
    except Exception as e:
        logger.error(f"Error getting tables: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500

@database_export_bp.route('/api/database/table/<table_name>', methods=['GET'])
@admin_only
def get_table_data(current_user, table_name):
    """Get data from a specific table."""
    try:
        # Validate table name for security
        safe_table = get_safe_table_name(table_name)
        if not safe_table:
            return jsonify({'error': 'Invalid table name'}), 400
            
        conn = database.get_db()
        cursor = conn.cursor()
        
        # Get pagination parameters with validation
        from security_fixes import safe_int_conversion
        page = safe_int_conversion(request.args.get('page', '1'), 1, 1, 1000)
        limit = safe_int_conversion(request.args.get('limit', '100'), 100, 1, 1000)
        offset = (page - 1) * limit
        
        # Get total rows with safe table name (pre-validated identifier)
        cursor.execute(f"SELECT COUNT(*) FROM {safe_table}")
        total_rows = cursor.fetchone()['count']
        
        # Get data with pagination using safe values (limit/offset are validated integers)
        cursor.execute(f"SELECT * FROM {safe_table} LIMIT %s OFFSET %s", (limit, offset))
        rows = cursor.fetchall()
        
        # Get column information
        cursor.execute("""SELECT column_name, data_type, character_maximum_length FROM information_schema.columns WHERE table_name = %s ORDER BY ordinal_position""", (safe_table,))
        columns = cursor.fetchall()
        
        return jsonify({
            "success": True, 
            "table_name": table_name,
            "rows": rows,
            "columns": columns,
            "pagination": {
                "page": page,
                "limit": limit,
                "total_rows": total_rows,
                "total_pages": (total_rows + limit - 1) // limit
            }
        })
    except Exception as e:
        logger.error(f"Error getting table data: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500

@database_export_bp.route('/api/database/execute', methods=['POST'])
@admin_only
def execute_query(current_user):
    """Execute a custom SQL query (admin only)."""
    try:
        data = request.json
        query = data.get('query')
        
        if not query:
            return jsonify({"success": False, "error": "Query is required"}), 400
        
        # Only allow SELECT queries for safety
        if not query.strip().lower().startswith('select'):
            return jsonify({
                "success": False, 
                "error": "Only SELECT queries are allowed through this endpoint for safety"
            }), 403
        
        conn = database.get_db()
        cursor = conn.cursor()
        
        # Additional safety validation for raw SQL execution
        # Strip and validate query structure
        query = query.strip()
        if not query.lower().startswith('select'):
            return jsonify({
                "success": False, 
                "error": "Only SELECT queries are allowed"
            }), 403
            
        # Block potentially dangerous SQL keywords even in SELECT
        dangerous_keywords = ['drop', 'delete', 'insert', 'update', 'alter', 'create', 'truncate', '--', ';']
        query_lower = query.lower()
        for keyword in dangerous_keywords:
            if keyword in query_lower:
                return jsonify({
                    "success": False, 
                    "error": f"Query contains prohibited keyword: {keyword}"
                }), 403
        
        cursor.execute(query)
        rows = cursor.fetchall()
        
        return jsonify({"success": True, "results": rows})
    except Exception as e:
        logger.error(f"Error executing query: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500

@database_export_bp.route('/api/database/schema', methods=['GET'])
@admin_only
def get_database_schema(current_user):
    """Get the database schema."""
    try:
        conn = database.get_db()
        cursor = conn.cursor()
        
        # Get all tables
        cursor.execute("""
            SELECT 
                t.table_name,
                obj_description(pgc.oid) as table_description
            FROM 
                information_schema.tables t
            JOIN 
                pg_class pgc ON t.table_name = pgc.relname
            WHERE 
                t.table_schema='public' 
                AND t.table_type='BASE TABLE'
            ORDER BY 
                t.table_name
        """)
        tables = cursor.fetchall()
        
        schema = []
        
        for table in tables:
            table_name = table['table_name']
            
            # Get columns for this table
            safe_table = get_safe_table_name(table_name)
            if not safe_table:
                continue
                
            cursor.execute("""SELECT column_name, data_type, character_maximum_length, column_default, is_nullable FROM information_schema.columns WHERE table_name = %s ORDER BY ordinal_position""", (safe_table,))
            columns = cursor.fetchall()
            
            # Get primary keys
            cursor.execute("""SELECT a.attname as column_name FROM pg_index i JOIN pg_attribute a ON a.attrelid = i.indrelid AND a.attnum = ANY(i.indkey) WHERE i.indrelid = %s::regclass AND i.indisprimary""", (safe_table,))
            primary_keys = cursor.fetchall()
            
            # Get foreign keys
            cursor.execute("""SELECT kcu.column_name, ccu.table_name AS foreign_table_name, ccu.column_name AS foreign_column_name FROM information_schema.table_constraints AS tc JOIN information_schema.key_column_usage AS kcu ON tc.constraint_name = kcu.constraint_name JOIN information_schema.constraint_column_usage AS ccu ON ccu.constraint_name = tc.constraint_name WHERE constraint_type = 'FOREIGN KEY' AND tc.table_name = %s""", (safe_table,))
            foreign_keys = cursor.fetchall()
            
            schema.append({
                "table_name": table_name,
                "description": table['table_description'],
                "columns": columns,
                "primary_keys": primary_keys,
                "foreign_keys": foreign_keys
            })
        
        return jsonify({"success": True, "schema": schema})
    except Exception as e:
        logger.error(f"Error getting database schema: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500

def register_blueprint(app):
    """Register the database export blueprint with the Flask app."""
    app.register_blueprint(database_export_bp)
    logger.info("Registered Database Export API blueprint")
