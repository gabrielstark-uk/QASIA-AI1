"""
API endpoints for managing processing presets.
"""
import sys
import os
import json
from flask import request, jsonify

# Add the root directory to the path so we can import our modules
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))

from database import (
    save_preset, update_preset, delete_preset, 
    get_preset_by_id, get_presets_by_type, get_default_preset
)

def register_preset_endpoints(app):
    """Register all preset endpoints with the Flask app."""
    
    @app.route('/api/presets', methods=['POST'])
    def create_preset():
        """Create a new preset."""
        try:
            data = request.json
            
            # Validate required fields
            required_fields = ['name', 'preset_type', 'settings']
            for field in required_fields:
                if field not in data:
                    return jsonify({'error': f'Missing required field: {field}'}), 400
            
            preset_id = save_preset(
                name=data['name'],
                preset_type=data['preset_type'],
                settings=data['settings'],
                description=data.get('description'),
                is_default=data.get('is_default', False),
                user_id=data.get('user_id')
            )
            
            return jsonify({
                'success': True,
                'message': f'Preset "{data["name"]}" created successfully',
                'preset_id': preset_id
            })
        except Exception as e:
            return jsonify({'error': f'Failed to create preset: {str(e)}'}), 500
    
    @app.route('/api/presets/<int:preset_id>', methods=['PUT'])
    def update_preset_endpoint(preset_id):
        """Update an existing preset."""
        try:
            data = request.json
            success = update_preset(
                preset_id=preset_id,
                name=data.get('name'),
                description=data.get('description'),
                settings=data.get('settings'),
                is_default=data.get('is_default')
            )
            
            if success:
                return jsonify({
                    'success': True,
                    'message': 'Preset updated successfully'
                })
            else:
                return jsonify({'error': 'Preset not found'}), 404
        except Exception as e:
            return jsonify({'error': f'Failed to update preset: {str(e)}'}), 500
    
    @app.route('/api/presets/<int:preset_id>', methods=['DELETE'])
    def delete_preset_endpoint(preset_id):
        """Delete a preset."""
        try:
            success = delete_preset(preset_id)
            
            if success:
                return jsonify({
                    'success': True,
                    'message': 'Preset deleted successfully'
                })
            else:
                return jsonify({'error': 'Preset not found'}), 404
        except Exception as e:
            return jsonify({'error': f'Failed to delete preset: {str(e)}'}), 500
    
    @app.route('/api/presets/<int:preset_id>', methods=['GET'])
    def get_preset_endpoint(preset_id):
        """Get a preset by ID."""
        try:
            preset = get_preset_by_id(preset_id)
            
            if preset:
                return jsonify(preset)
            else:
                return jsonify({'error': 'Preset not found'}), 404
        except Exception as e:
            return jsonify({'error': f'Failed to retrieve preset: {str(e)}'}), 500
    
    @app.route('/api/presets/type/<preset_type>', methods=['GET'])
    def get_presets_by_type_endpoint(preset_type):
        """Get all presets of a specific type."""
        try:
            presets = get_presets_by_type(preset_type)
            return jsonify(presets)
        except Exception as e:
            return jsonify({'error': f'Failed to retrieve presets: {str(e)}'}), 500
    
    @app.route('/api/presets/default/<preset_type>', methods=['GET'])
    def get_default_preset_endpoint(preset_type):
        """Get the default preset for a specific type."""
        try:
            preset = get_default_preset(preset_type)
            
            if preset:
                return jsonify(preset)
            else:
                return jsonify({'error': 'No default preset found for this type'}), 404
        except Exception as e:
            return jsonify({'error': f'Failed to retrieve default preset: {str(e)}'}), 500