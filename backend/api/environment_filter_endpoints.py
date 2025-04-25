from flask import Blueprint, request, jsonify
import json
import logging
import os
import sys

# Add the parent directory to the path so we can import our modules
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))

from database import (
    save_environment_filter, 
    update_environment_filter, 
    delete_environment_filter, 
    get_environment_filter_by_id,
    get_all_environment_filters,
    get_default_environment_filters
)

# Set up logging
logger = logging.getLogger(__name__)

# Create blueprint
environment_filter_bp = Blueprint('environment_filters', __name__)

# Define default environment filter configurations
DEFAULT_ENVIRONMENT_FILTERS = [
    {
        "name": "Conference Room",
        "description": "Optimized for indoor meeting rooms with multiple speakers",
        "environment_type": "conference_room",
        "eq_settings": {
            "63Hz": 0.0,
            "125Hz": 0.0,
            "250Hz": -1.0,
            "500Hz": 2.0,
            "1kHz": 3.0,
            "2kHz": 2.0,
            "4kHz": 1.0,
            "8kHz": 0.0
        },
        "noise_profile": {
            "air_conditioning": 0.9,
            "electronic_hum": 0.8,
            "ambient_chatter": 0.7
        },
        "reverb_settings": {
            "decay": 0.4,
            "damping": 0.6,
            "room_size": 0.4
        },
        "is_default": True
    },
    {
        "name": "Outdoor Event",
        "description": "Optimized for outdoor recordings with environmental noise",
        "environment_type": "outdoor",
        "eq_settings": {
            "63Hz": -2.0,
            "125Hz": -1.0,
            "250Hz": 0.0,
            "500Hz": 1.0,
            "1kHz": 2.0,
            "2kHz": 2.0,
            "4kHz": 1.0,
            "8kHz": 0.5
        },
        "noise_profile": {
            "wind": 0.9,
            "traffic": 0.8,
            "nature": 0.5
        },
        "reverb_settings": {
            "decay": 0.1,
            "damping": 0.8,
            "room_size": 0.9
        },
        "is_default": True
    },
    {
        "name": "Classroom",
        "description": "Optimized for classroom environments with distant student voices",
        "environment_type": "classroom",
        "eq_settings": {
            "63Hz": -1.0,
            "125Hz": -0.5,
            "250Hz": 0.0,
            "500Hz": 2.0,
            "1kHz": 3.0,
            "2kHz": 2.5,
            "4kHz": 1.5,
            "8kHz": 0.0
        },
        "noise_profile": {
            "ambient_chatter": 0.9,
            "paper_rustling": 0.8,
            "air_conditioning": 0.6
        },
        "reverb_settings": {
            "decay": 0.5,
            "damping": 0.7,
            "room_size": 0.6
        },
        "is_default": True
    },
    {
        "name": "Auditorium",
        "description": "Optimized for large spaces with distant speakers and significant reverb",
        "environment_type": "auditorium",
        "eq_settings": {
            "63Hz": -3.0,
            "125Hz": -2.0,
            "250Hz": -1.0,
            "500Hz": 1.0,
            "1kHz": 3.0,
            "2kHz": 4.0,
            "4kHz": 2.0,
            "8kHz": 0.0
        },
        "noise_profile": {
            "audience_noise": 0.9,
            "distant_echoes": 0.8,
            "ambient_hum": 0.5
        },
        "reverb_settings": {
            "decay": 0.8,
            "damping": 0.5,
            "room_size": 0.9
        },
        "is_default": True
    },
    {
        "name": "Office Space",
        "description": "Optimized for general office environments with computer noise",
        "environment_type": "office",
        "eq_settings": {
            "63Hz": -1.0,
            "125Hz": -0.5,
            "250Hz": 0.0,
            "500Hz": 1.5,
            "1kHz": 2.0,
            "2kHz": 1.5,
            "4kHz": 1.0,
            "8kHz": 0.0
        },
        "noise_profile": {
            "computer_fans": 0.9,
            "keyboard_typing": 0.8,
            "air_conditioning": 0.7
        },
        "reverb_settings": {
            "decay": 0.3,
            "damping": 0.7,
            "room_size": 0.4
        },
        "is_default": True
    }
]

def create_default_environment_filters():
    """Create default environment filters if they don't exist"""
    # Get existing default filters
    existing_defaults = get_default_environment_filters()
    existing_names = [filt['name'] for filt in existing_defaults]
    
    # Create any missing defaults
    for default_filter in DEFAULT_ENVIRONMENT_FILTERS:
        if default_filter['name'] not in existing_names:
            try:
                save_environment_filter(
                    name=default_filter['name'],
                    description=default_filter['description'],
                    environment_type=default_filter['environment_type'],
                    eq_settings=default_filter['eq_settings'],
                    noise_profile=default_filter.get('noise_profile'),
                    reverb_settings=default_filter.get('reverb_settings'),
                    is_default=default_filter['is_default']
                )
                logger.info(f"Created default environment filter: {default_filter['name']}")
            except Exception as e:
                logger.error(f"Error creating default filter {default_filter['name']}: {str(e)}")

# Routes

@environment_filter_bp.route('/', methods=['GET'])
def get_filters():
    """Get all environment filters, with optional filtering"""
    try:
        # Get query parameters
        user_id = request.args.get('user_id')
        environment_type = request.args.get('environment_type')
        
        # Convert user_id to int if provided
        if user_id is not None:
            try:
                user_id = int(user_id)
            except ValueError:
                return jsonify({"error": "Invalid user_id format"}), 400
                
        # Get filters from database
        filters = get_all_environment_filters(
            user_id=user_id,
            environment_type=environment_type
        )
        
        return jsonify({"filters": filters})
        
    except Exception as e:
        logger.error(f"Error getting environment filters: {str(e)}")
        return jsonify({"error": str(e)}), 500

@environment_filter_bp.route('/<int:filter_id>', methods=['GET'])
def get_filter(filter_id):
    """Get a specific environment filter by ID"""
    try:
        env_filter = get_environment_filter_by_id(filter_id)
        
        if not env_filter:
            return jsonify({"error": "Filter not found"}), 404
            
        return jsonify({"filter": env_filter})
        
    except Exception as e:
        logger.error(f"Error getting environment filter: {str(e)}")
        return jsonify({"error": str(e)}), 500

@environment_filter_bp.route('/', methods=['POST'])
def create_filter():
    """Create a new environment filter"""
    try:
        data = request.json
        
        # Validate required fields
        required_fields = ['name', 'environment_type', 'eq_settings']
        for field in required_fields:
            if field not in data:
                return jsonify({"error": f"Field {field} is required"}), 400
                
        # Extract fields from request data
        name = data['name']
        environment_type = data['environment_type']
        eq_settings = data['eq_settings']
        description = data.get('description')
        noise_profile = data.get('noise_profile')
        reverb_settings = data.get('reverb_settings')
        is_default = data.get('is_default', False)
        user_id = data.get('user_id')
        
        # Convert user_id to int if provided
        if user_id is not None:
            try:
                user_id = int(user_id)
            except ValueError:
                return jsonify({"error": "Invalid user_id format"}), 400
                
        # Create filter
        filter_id = save_environment_filter(
            name=name,
            environment_type=environment_type,
            eq_settings=eq_settings,
            description=description,
            noise_profile=noise_profile,
            reverb_settings=reverb_settings,
            is_default=is_default,
            user_id=user_id
        )
        
        return jsonify({
            "success": True,
            "filter_id": filter_id,
            "message": f"Environment filter '{name}' created successfully"
        }), 201
        
    except Exception as e:
        logger.error(f"Error creating environment filter: {str(e)}")
        return jsonify({"error": str(e)}), 500

@environment_filter_bp.route('/<int:filter_id>', methods=['PUT'])
def update_filter(filter_id):
    """Update an existing environment filter"""
    try:
        data = request.json
        
        # Check if filter exists
        existing_filter = get_environment_filter_by_id(filter_id)
        if not existing_filter:
            return jsonify({"error": "Filter not found"}), 404
            
        # Extract fields from request data
        name = data.get('name')
        environment_type = data.get('environment_type')
        eq_settings = data.get('eq_settings')
        description = data.get('description')
        noise_profile = data.get('noise_profile')
        reverb_settings = data.get('reverb_settings')
        is_default = data.get('is_default')
        user_id = data.get('user_id')
        
        # Convert user_id to int if provided
        if user_id is not None:
            try:
                user_id = int(user_id)
            except ValueError:
                return jsonify({"error": "Invalid user_id format"}), 400
                
        # Update filter
        success = update_environment_filter(
            filter_id=filter_id,
            name=name,
            environment_type=environment_type,
            eq_settings=eq_settings,
            description=description,
            noise_profile=noise_profile,
            reverb_settings=reverb_settings,
            is_default=is_default,
            user_id=user_id
        )
        
        if success:
            return jsonify({
                "success": True,
                "message": f"Environment filter ID {filter_id} updated successfully"
            })
        else:
            return jsonify({"error": "Filter update failed"}), 500
            
    except Exception as e:
        logger.error(f"Error updating environment filter: {str(e)}")
        return jsonify({"error": str(e)}), 500

@environment_filter_bp.route('/<int:filter_id>', methods=['DELETE'])
def delete_filter(filter_id):
    """Delete an environment filter"""
    try:
        # Check if filter exists
        existing_filter = get_environment_filter_by_id(filter_id)
        if not existing_filter:
            return jsonify({"error": "Filter not found"}), 404
            
        # Delete filter
        success = delete_environment_filter(filter_id)
        
        if success:
            return jsonify({
                "success": True,
                "message": f"Environment filter ID {filter_id} deleted successfully"
            })
        else:
            return jsonify({"error": "Filter deletion failed"}), 500
            
    except Exception as e:
        logger.error(f"Error deleting environment filter: {str(e)}")
        return jsonify({"error": str(e)}), 500

@environment_filter_bp.route('/defaults', methods=['GET'])
def get_defaults():
    """Get all default environment filters"""
    try:
        filters = get_default_environment_filters()
        return jsonify({"filters": filters})
        
    except Exception as e:
        logger.error(f"Error getting default environment filters: {str(e)}")
        return jsonify({"error": str(e)}), 500

@environment_filter_bp.route('/types', methods=['GET'])
def get_environment_types():
    """Get a list of available environment types"""
    try:
        # Just returning the predefined types
        types = list(set([f['environment_type'] for f in DEFAULT_ENVIRONMENT_FILTERS]))
        types.sort()
        
        return jsonify({
            "types": types,
            "descriptions": {
                "conference_room": "Indoor meeting rooms with multiple speakers",
                "outdoor": "Outdoor environments with various ambient noises",
                "classroom": "Educational spaces with distant student voices",
                "auditorium": "Large spaces with significant reverb and echo",
                "office": "General office environments with computer noise"
            }
        })
        
    except Exception as e:
        logger.error(f"Error getting environment types: {str(e)}")
        return jsonify({"error": str(e)}), 500