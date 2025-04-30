#!/usr/bin/env python3
"""
Build and Serve Script for Audify AI

This script:
1. Builds the React application in production mode
2. Copies the build files to a location where the Flask backend can serve them
3. Ensures all ports serve the same application version
"""

import os
import sys
import subprocess
import shutil
import logging
from pathlib import Path

# Configure logging
logging.basicConfig(level=logging.INFO, 
                   format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

def build_react_app():
    """Build the React application with npm"""
    logger.info("Building React application...")
    
    frontend_dir = Path("frontend/react")
    
    if not frontend_dir.exists():
        logger.error(f"Frontend directory not found at {frontend_dir}")
        return False
    
    try:
        # Run npm build
        result = subprocess.run(
            ["npm", "run", "build"], 
            cwd=frontend_dir,
            capture_output=True,
            text=True
        )
        
        if result.returncode != 0:
            logger.error(f"Failed to build React app: {result.stderr}")
            return False
        
        logger.info("React build successful")
        return True
    except Exception as e:
        logger.error(f"Error building React app: {str(e)}")
        return False

def copy_build_to_static():
    """Copy the React build to backend/static directory"""
    logger.info("Copying React build to backend static directory...")
    
    # Source directory (React build)
    source_dir = Path("frontend/react/dist")
    
    # Create backend/static if it doesn't exist
    backend_static = Path("backend/static")
    if not backend_static.exists():
        logger.info(f"Creating directory: {backend_static}")
        backend_static.mkdir(parents=True, exist_ok=True)
    
    # Copy files
    try:
        # Clear existing files in backend/static
        logger.info("Clearing existing files in backend/static")
        if backend_static.exists():
            for item in backend_static.iterdir():
                if item.is_file():
                    item.unlink()
                elif item.is_dir():
                    shutil.rmtree(item)
        
        # Copy all files from the build directory
        logger.info(f"Copying files from {source_dir} to {backend_static}")
        if source_dir.exists():
            # Copy all files and folders
            for item in source_dir.iterdir():
                if item.is_file():
                    shutil.copy2(item, backend_static / item.name)
                elif item.is_dir():
                    shutil.copytree(item, backend_static / item.name, dirs_exist_ok=True)
            
            logger.info("Successfully copied React build to backend/static")
            return True
        else:
            logger.error(f"Source directory not found: {source_dir}")
            return False
    except Exception as e:
        logger.error(f"Error copying React build: {str(e)}")
        return False

def main():
    """Main function to build and serve the application"""
    logger.info("=" * 80)
    logger.info("Starting build and serve process for Audify AI")
    logger.info("=" * 80)
    
    # Build the React app
    if not build_react_app():
        logger.error("Build process failed")
        return False
    
    # Copy the build to backend/static
    if not copy_build_to_static():
        logger.error("Copy process failed")
        return False
    
    logger.info("=" * 80)
    logger.info("Build and copy process completed successfully")
    logger.info("The application should now be accessible on all configured ports")
    logger.info("=" * 80)
    
    return True

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)