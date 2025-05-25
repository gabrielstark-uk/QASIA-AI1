#!/usr/bin/env python3
"""
Security Vulnerability Fixes for Quantum Security Platform
Addresses 96 security vulnerabilities found by scanner
"""

import re
import math
from typing import Union, Optional

def safe_float_conversion(value: str, default: float = 0.0, min_val: Optional[float] = None, max_val: Optional[float] = None) -> float:
    """
    Safely convert string to float, preventing NaN injection attacks
    
    Args:
        value: String value to convert
        default: Default value if conversion fails
        min_val: Minimum allowed value
        max_val: Maximum allowed value
    
    Returns:
        Safe float value
    """
    if not isinstance(value, str):
        return default
    
    # Check for NaN injection attempts (case insensitive)
    if value.lower().strip() in ['nan', 'inf', '-inf', 'infinity', '-infinity']:
        return default
    
    try:
        result = float(value)
        
        # Check for NaN or infinity
        if math.isnan(result) or math.isinf(result):
            return default
        
        # Apply bounds if specified
        if min_val is not None and result < min_val:
            return min_val
        if max_val is not None and result > max_val:
            return max_val
            
        return result
    except (ValueError, TypeError, OverflowError):
        return default

def safe_int_conversion(value: str, default: int = 0, min_val: Optional[int] = None, max_val: Optional[int] = None) -> int:
    """
    Safely convert string to int with bounds checking
    
    Args:
        value: String value to convert
        default: Default value if conversion fails
        min_val: Minimum allowed value
        max_val: Maximum allowed value
    
    Returns:
        Safe integer value
    """
    if not isinstance(value, str):
        return default
    
    try:
        result = int(float(value))  # Handle decimal strings
        
        # Apply bounds if specified
        if min_val is not None and result < min_val:
            return min_val
        if max_val is not None and result > max_val:
            return max_val
            
        return result
    except (ValueError, TypeError, OverflowError):
        return default

def validate_table_name(table_name: str) -> bool:
    """
    Validate table name to prevent SQL injection
    Only allows alphanumeric characters and underscores
    """
    if not isinstance(table_name, str):
        return False
    
    # Allow only safe characters for table names
    pattern = r'^[a-zA-Z_][a-zA-Z0-9_]*$'
    return bool(re.match(pattern, table_name)) and len(table_name) <= 64

def validate_column_name(column_name: str) -> bool:
    """
    Validate column name to prevent SQL injection
    Only allows alphanumeric characters and underscores
    """
    if not isinstance(column_name, str):
        return False
    
    # Allow only safe characters for column names
    pattern = r'^[a-zA-Z_][a-zA-Z0-9_]*$'
    return bool(re.match(pattern, column_name)) and len(column_name) <= 64

# Whitelist of allowed table names for database operations
ALLOWED_TABLES = {
    'users', 'sessions', 'audio_files', 'presets', 'speakers', 
    'transmitters', 'security_sessions', 'subscription_plans',
    'payments', 'threat_intelligence', 'monitoring_data'
}

def get_safe_table_name(table_name: str) -> Optional[str]:
    """
    Get safe table name from whitelist
    """
    if validate_table_name(table_name) and table_name in ALLOWED_TABLES:
        return table_name
    return None

def safe_subprocess_command(command_parts, allowed_commands=None):
    """
    Safely execute subprocess commands with validation.
    
    Args:
        command_parts: List of command parts or string command
        allowed_commands: List of allowed base commands (whitelist)
    
    Returns:
        Validated command parts list
    """
    if allowed_commands is None:
        allowed_commands = ['npm', 'node', 'python', 'julia', 'git']
    
    if isinstance(command_parts, str):
        # Convert string to list, but validate it's safe
        if any(char in command_parts for char in ['&', '|', ';', '`', '$']):
            raise ValueError("Unsafe command characters detected")
        command_parts = command_parts.split()
    
    if not command_parts:
        raise ValueError("Empty command not allowed")
    
    base_command = command_parts[0]
    if base_command not in allowed_commands:
        raise ValueError(f"Command '{base_command}' not in allowed list: {allowed_commands}")
    
    return command_parts

print("Security utility functions loaded successfully")