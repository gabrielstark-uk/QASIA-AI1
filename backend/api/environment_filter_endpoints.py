"""
Environment Filter Endpoints
----------------------------
API endpoints for managing customizable environment filters for different recording environments.
"""

from flask import Blueprint, request, jsonify
import json
import logging
from database import (
    save_environment_filter, 
    get_all_environment_filters, 
    get_environment_filter_by_id,
    update_environment_filter,
    delete_environment_filter,
    get_default_environment_filters
)

logger = logging.getLogger(__name__)

# Create Blueprint
environment_filter_bp = Blueprint('environment_filter', __name__)

# Available environment types and their descriptions
ENVIRONMENT_TYPES = {
    'conference_room': 'Optimized for speech clarity in medium-sized conference rooms with typical acoustic treatment.',
    'outdoor_event': 'Designed for outdoor recording environments with wind and ambient noise reduction.',
    'classroom': 'Enhances voices in classroom settings with special attention to distant speakers.',
    'auditorium': 'Tailored for large spaces with echo and reverberation compensation.',
    'office_space': 'Reduces typical office background noise like keyboard typing, HVAC, and conversation.',
    'stadium': 'Handles extreme ambient noise in large stadium environments.',
    'recording_studio': 'Pristine audio settings for professional recording environments.',
    'noisy_street': 'Aggressive noise reduction for urban street recordings.'
}

DEFAULT_FILTERS = [
    {
        'name': 'Conference Room',
        'description': 'Optimized for speech clarity in medium-sized conference rooms',
        'environment_type': 'conference_room',
        'eq_settings': {
            '63Hz': -2.0,
            '125Hz': -1.0,
            '250Hz': 0.0,
            '500Hz': 1.5,
            '1kHz': 2.0,
            '2kHz': 2.0,
            '4kHz': 1.0,
            '8kHz': 0.0
        },
        'noise_profile': {
            'ambient_noise': 0.3,
            'background_chatter': 0.5,
            'electronic_hum': 0.2
        },
        'reverb_settings': {
            'decay': 0.3,
            'damping': 0.5,
            'room_size': 0.4
        },
        'is_default': True
    },
    {
        'name': 'Outdoor Event',
        'description': 'Designed for outdoor recording environments with wind noise reduction',
        'environment_type': 'outdoor_event',
        'eq_settings': {
            '63Hz': -8.0,
            '125Hz': -6.0,
            '250Hz': -3.0,
            '500Hz': 0.0,
            '1kHz': 1.0,
            '2kHz': 1.5,
            '4kHz': 0.5,
            '8kHz': -1.0
        },
        'noise_profile': {
            'ambient_noise': 0.7,
            'background_chatter': 0.4,
            'electronic_hum': 0.1
        },
        'reverb_settings': {
            'decay': 0.1,
            'damping': 0.3,
            'room_size': 0.9
        },
        'is_default': True
    },
    {
        'name': 'Classroom',
        'description': 'Enhances voices in classroom settings with special attention to distant speakers',
        'environment_type': 'classroom',
        'eq_settings': {
            '63Hz': -3.0,
            '125Hz': -2.0,
            '250Hz': 0.0,
            '500Hz': 2.0,
            '1kHz': 3.0,
            '2kHz': 2.5,
            '4kHz': 1.0,
            '8kHz': 0.0
        },
        'noise_profile': {
            'ambient_noise': 0.4,
            'background_chatter': 0.6,
            'electronic_hum': 0.2
        },
        'reverb_settings': {
            'decay': 0.4,
            'damping': 0.6,
            'room_size': 0.5
        },
        'is_default': True
    },
    {
        'name': 'Auditorium',
        'description': 'Tailored for large spaces with echo and reverberation compensation',
        'environment_type': 'auditorium',
        'eq_settings': {
            '63Hz': -2.0,
            '125Hz': -1.0,
            '250Hz': 0.0,
            '500Hz': 1.0,
            '1kHz': 1.5,
            '2kHz': 1.0,
            '4kHz': 0.5,
            '8kHz': 0.0
        },
        'noise_profile': {
            'ambient_noise': 0.3,
            'background_chatter': 0.5,
            'electronic_hum': 0.1
        },
        'reverb_settings': {
            'decay': 0.7,
            'damping': 0.4,
            'room_size': 0.8
        },
        'is_default': True
    },
    {
        'name': 'Office Space',
        'description': 'Reduces typical office background noise like keyboard typing, HVAC, and conversation',
        'environment_type': 'office_space',
        'eq_settings': {
            '63Hz': -3.0,
            '125Hz': -2.0,
            '250Hz': -1.0,
            '500Hz': 1.0,
            '1kHz': 2.0,
            '2kHz': 1.5,
            '4kHz': 0.5,
            '8kHz': 0.0
        },
        'noise_profile': {
            'ambient_noise': 0.5,
            'background_chatter': 0.7,
            'electronic_hum': 0.4
        },
        'reverb_settings': {
            'decay': 0.2,
            'damping': 0.7,
            'room_size': 0.3
        },
        'is_default': True
    }
]

def create_default_environment_filters():
    """Create default environment filters if they don't exist"""
    existing_filters = get_default_environment_filters()
    
    # If there are already default filters, don't create more
    if existing_filters:
        return
    
    # Create default filters
    for filter_data in DEFAULT_FILTERS:
        try:
            # Convert dictionaries to JSON strings for database storage
            eq_settings = json.dumps(filter_data['eq_settings'])
            noise_profile = json.dumps(filter_data['noise_profile'])
            reverb_settings = json.dumps(filter_data['reverb_settings'])
            
            # Save to database
            filter_id = save_environment_filter(
                name=filter_data['name'],
                environment_type=filter_data['environment_type'],
                eq_settings=eq_settings,
                description=filter_data['description'],
                noise_profile=noise_profile,
                reverb_settings=reverb_settings,
                is_default=filter_data['is_default']
            )
            logger.info(f"Created default environment filter: {filter_data['name']}")
        except Exception as e:
            logger.error(f"Error creating default environment filter {filter_data['name']}: {str(e)}")

@environment_filter_bp.route('/', methods=['GET'])
def get_filters():
    """Get all environment filters, with optional filtering"""
    try:
        # Get query parameters
        user_id = request.args.get('user_id')
        environment_type = request.args.get('environment_type')
        
        # Convert user_id to int if provided
        if user_id:
            try:
                user_id = int(user_id)
            except ValueError:
                return jsonify({"error": "Invalid user_id"}), 400
        
        # Get filters from database
        filters = get_all_environment_filters(user_id=user_id, environment_type=environment_type)
        
        # Process filters for response
        response_filters = []
        for filter_obj in filters:
            filter_dict = filter_obj
            
            # Parse JSON strings from database
            try:
                filter_dict['eq_settings'] = json.loads(filter_dict['eq_settings'])
                filter_dict['noise_profile'] = json.loads(filter_dict['noise_profile']) if filter_dict['noise_profile'] else {}
                filter_dict['reverb_settings'] = json.loads(filter_dict['reverb_settings']) if filter_dict['reverb_settings'] else {}
            except:
                # If parsing fails, keep as strings
                pass
            
            response_filters.append(filter_dict)
        
        return jsonify({"filters": response_filters})
    
    except Exception as e:
        logger.error(f"Error getting environment filters: {str(e)}")
        return jsonify({"error": str(e)}), 500

@environment_filter_bp.route('/<int:filter_id>', methods=['GET'])
def get_filter(filter_id):
    """Get a specific environment filter by ID"""
    try:
        # Get filter from database
        filter_obj = get_environment_filter_by_id(filter_id)
        
        if not filter_obj:
            return jsonify({"error": f"Filter with ID {filter_id} not found"}), 404
        
        # Parse JSON strings from database
        filter_dict = filter_obj
        try:
            filter_dict['eq_settings'] = json.loads(filter_dict['eq_settings'])
            filter_dict['noise_profile'] = json.loads(filter_dict['noise_profile']) if filter_dict['noise_profile'] else {}
            filter_dict['reverb_settings'] = json.loads(filter_dict['reverb_settings']) if filter_dict['reverb_settings'] else {}
        except:
            # If parsing fails, keep as strings
            pass
        
        return jsonify({"filter": filter_dict})
    
    except Exception as e:
        logger.error(f"Error getting environment filter {filter_id}: {str(e)}")
        return jsonify({"error": str(e)}), 500

@environment_filter_bp.route('/', methods=['POST'])
def create_filter():
    """Create a new environment filter"""
    try:
        data = request.json
        
        # Validate required fields
        if not data.get('name'):
            return jsonify({"error": "Filter name is required"}), 400
        
        if not data.get('environment_type'):
            return jsonify({"error": "Environment type is required"}), 400
        
        if data.get('environment_type') not in ENVIRONMENT_TYPES:
            return jsonify({"error": f"Invalid environment type. Must be one of: {', '.join(ENVIRONMENT_TYPES.keys())}"}), 400
        
        # Get fields from request
        name = data.get('name')
        description = data.get('description', '')
        environment_type = data.get('environment_type')
        eq_settings = data.get('eq_settings', {})
        noise_profile = data.get('noise_profile', {})
        reverb_settings = data.get('reverb_settings', {})
        is_default = data.get('is_default', False)
        user_id = data.get('user_id')
        
        # Convert to JSON strings for database storage
        eq_settings_json = json.dumps(eq_settings)
        noise_profile_json = json.dumps(noise_profile)
        reverb_settings_json = json.dumps(reverb_settings)
        
        # Save to database
        filter_id = save_environment_filter(
            name=name,
            environment_type=environment_type,
            eq_settings=eq_settings_json,
            description=description,
            noise_profile=noise_profile_json,
            reverb_settings=reverb_settings_json,
            is_default=is_default,
            user_id=user_id
        )
        
        return jsonify({
            "message": f"Environment filter '{name}' created successfully",
            "filter_id": filter_id
        })
    
    except Exception as e:
        logger.error(f"Error creating environment filter: {str(e)}")
        return jsonify({"error": str(e)}), 500

@environment_filter_bp.route('/<int:filter_id>', methods=['PUT'])
def update_filter(filter_id):
    """Update an existing environment filter"""
    try:
        data = request.json
        
        # Get filter from database to check if it exists
        filter_obj = get_environment_filter_by_id(filter_id)
        
        if not filter_obj:
            return jsonify({"error": f"Filter with ID {filter_id} not found"}), 404
        
        # Get fields from request
        name = data.get('name')
        description = data.get('description')
        environment_type = data.get('environment_type')
        eq_settings = data.get('eq_settings')
        noise_profile = data.get('noise_profile')
        reverb_settings = data.get('reverb_settings')
        is_default = data.get('is_default')
        user_id = data.get('user_id')
        
        # Convert dictionaries to JSON strings for database storage if provided
        eq_settings_json = json.dumps(eq_settings) if eq_settings is not None else None
        noise_profile_json = json.dumps(noise_profile) if noise_profile is not None else None
        reverb_settings_json = json.dumps(reverb_settings) if reverb_settings is not None else None
        
        # Update in database
        success = update_environment_filter(
            filter_id=filter_id,
            name=name,
            environment_type=environment_type,
            eq_settings=eq_settings_json,
            description=description,
            noise_profile=noise_profile_json,
            reverb_settings=reverb_settings_json,
            is_default=is_default,
            user_id=user_id
        )
        
        if success:
            return jsonify({
                "message": f"Environment filter updated successfully",
                "filter_id": filter_id
            })
        else:
            return jsonify({"error": "Failed to update filter"}), 500
    
    except Exception as e:
        logger.error(f"Error updating environment filter {filter_id}: {str(e)}")
        return jsonify({"error": str(e)}), 500

@environment_filter_bp.route('/<int:filter_id>', methods=['DELETE'])
def delete_filter(filter_id):
    """Delete an environment filter"""
    try:
        # Get filter from database to check if it exists
        filter_obj = get_environment_filter_by_id(filter_id)
        
        if not filter_obj:
            return jsonify({"error": f"Filter with ID {filter_id} not found"}), 404
        
        # Delete from database
        success = delete_environment_filter(filter_id)
        
        if success:
            return jsonify({
                "message": f"Environment filter deleted successfully"
            })
        else:
            return jsonify({"error": "Failed to delete filter"}), 500
    
    except Exception as e:
        logger.error(f"Error deleting environment filter {filter_id}: {str(e)}")
        return jsonify({"error": str(e)}), 500

@environment_filter_bp.route('/defaults', methods=['GET'])
def get_defaults():
    """Get all default environment filters"""
    try:
        # Get defaults from database
        filters = get_default_environment_filters()
        
        # Process filters for response
        response_filters = []
        for filter_obj in filters:
            filter_dict = filter_obj
            
            # Parse JSON strings from database
            try:
                filter_dict['eq_settings'] = json.loads(filter_dict['eq_settings'])
                filter_dict['noise_profile'] = json.loads(filter_dict['noise_profile']) if filter_dict['noise_profile'] else {}
                filter_dict['reverb_settings'] = json.loads(filter_dict['reverb_settings']) if filter_dict['reverb_settings'] else {}
            except:
                # If parsing fails, keep as strings
                pass
            
            response_filters.append(filter_dict)
        
        return jsonify({"filters": response_filters})
    
    except Exception as e:
        logger.error(f"Error getting default environment filters: {str(e)}")
        return jsonify({"error": str(e)}), 500

@environment_filter_bp.route('/types', methods=['GET'])
def get_environment_types():
    """Get a list of available environment types"""
    try:
        return jsonify({
            "types": list(ENVIRONMENT_TYPES.keys()),
            "descriptions": ENVIRONMENT_TYPES
        })
    
    except Exception as e:
        logger.error(f"Error getting environment types: {str(e)}")
        return jsonify({"error": str(e)}), 500