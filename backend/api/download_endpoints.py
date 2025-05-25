import os
import logging
from flask import Blueprint, send_from_directory, jsonify, current_app
import platform
import subprocess
import json
import shlex
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
from security_fixes import safe_subprocess_command

# Set up logging
logger = logging.getLogger(__name__)

# Create the download blueprint
download_bp = Blueprint('download_api', __name__)

# Path to the desktop app files
DESKTOP_APP_PATH = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), 'dist')

# Ensure the desktop app path exists
os.makedirs(DESKTOP_APP_PATH, exist_ok=True)

@download_bp.route('/api/downloads/info', methods=['GET'])
def get_download_info():
    """Get information about available downloads for all platforms."""
    try:
        # Get available download files
        windows_downloads = get_platform_downloads('win')
        mac_downloads = get_platform_downloads('mac')
        linux_downloads = get_platform_downloads('linux')
        
        return jsonify({
            "success": True,
            "downloads": {
                "windows": windows_downloads,
                "mac": mac_downloads,
                "linux": linux_downloads
            }
        })
    except Exception as e:
        logger.error(f"Error getting download info: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500

def get_platform_downloads(platform_key):
    """Get download information for a specific platform."""
    try:
        downloads = []
        
        # Map platform key to file extensions
        extensions = {
            'win': ['.exe'],
            'mac': ['.dmg', '.pkg', '.zip'],
            'linux': ['.AppImage', '.deb', '.rpm']
        }
        
        if not os.path.exists(DESKTOP_APP_PATH):
            return downloads
        
        # Find files for the specified platform
        for file in os.listdir(DESKTOP_APP_PATH):
            for ext in extensions.get(platform_key, []):
                if file.endswith(ext):
                    file_path = os.path.join(DESKTOP_APP_PATH, file)
                    file_size = os.path.getsize(file_path)
                    downloads.append({
                        "filename": file,
                        "size": file_size,
                        "size_formatted": format_file_size(file_size),
                        "url": f"/api/downloads/{platform_key}/{file}"
                    })
        
        # If no downloads available, add placeholder build info
        if not downloads:
            build_command = f"npm run build:{platform_key}"
            downloads.append({
                "available": False,
                "build_command": build_command,
                "message": f"No {platform_key.capitalize()} builds available. Run '{build_command}' in the electron directory to create one."
            })
        else:
            # Mark downloads as available
            for download in downloads:
                download["available"] = True
        
        return downloads
    except Exception as e:
        logger.error(f"Error getting {platform_key} downloads: {str(e)}")
        return []

def format_file_size(size_bytes):
    """Format file size from bytes to appropriate unit."""
    for unit in ['B', 'KB', 'MB', 'GB']:
        if size_bytes < 1024.0:
            return f"{size_bytes:.2f} {unit}"
        size_bytes /= 1024.0
    return f"{size_bytes:.2f} TB"

@download_bp.route('/api/downloads/win/<filename>', methods=['GET'])
def download_windows(filename):
    """Download a Windows desktop application file."""
    return download_file(filename, 'win')

@download_bp.route('/api/downloads/mac/<filename>', methods=['GET'])
def download_mac(filename):
    """Download a macOS desktop application file."""
    return download_file(filename, 'mac')

@download_bp.route('/api/downloads/linux/<filename>', methods=['GET'])
def download_linux(filename):
    """Download a Linux desktop application file."""
    return download_file(filename, 'linux')

def download_file(filename, platform_key):
    """Common function to handle file downloads."""
    try:
        # Ensure the file exists
        file_path = os.path.join(DESKTOP_APP_PATH, filename)
        if not os.path.exists(file_path):
            return jsonify({"error": f"File {filename} not found"}), 404
        
        # Send the file
        return send_from_directory(
            DESKTOP_APP_PATH, 
            filename,
            as_attachment=True
        )
    except Exception as e:
        logger.error(f"Error downloading file {filename}: {str(e)}")
        return jsonify({"error": str(e)}), 500

@download_bp.route('/api/downloads/build/<platform>', methods=['POST'])
def build_platform(platform):
    """Trigger build for a specific platform (admin only)."""
    try:
        # Security check should be implemented here for production
        
        # Validate platform
        if platform not in ['win', 'mac', 'linux', 'all']:
            return jsonify({"error": "Invalid platform. Use 'win', 'mac', 'linux', or 'all'"}), 400
        
        # Build command with security validation
        if platform == 'all':
            build_command = ['npm', 'run', 'build']
        else:
            build_command = ['npm', 'run', f'build:{platform}']
        
        # Validate command is safe
        try:
            validated_command = safe_subprocess_command(build_command, ['npm'])
        except ValueError as e:
            return jsonify({"error": f"Invalid command: {str(e)}"}), 400
        
        # Execute build in a separate process (secure)
        process = subprocess.Popen(
            validated_command,
            shell=False,  # Security: no shell execution
            cwd=os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), 'electron'),
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE
        )
        
        stdout, stderr = process.communicate()
        
        if process.returncode != 0:
            logger.error(f"Build failed: {stderr.decode('utf-8')}")
            return jsonify({"success": False, "error": stderr.decode('utf-8')}), 500
        
        return jsonify({
            "success": True,
            "message": f"Build for {platform} started successfully",
            "output": stdout.decode('utf-8')
        })
    except Exception as e:
        logger.error(f"Error building for platform {platform}: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500