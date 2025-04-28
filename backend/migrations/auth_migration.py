import os
import logging
import sys
from datetime import datetime

# Add the project root directory to sys.path
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))

# Import database module
import database
from sqlalchemy import Column, Integer, String, Boolean, DateTime, Text, Table, MetaData, inspect, text

# Set up logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

def add_user_auth_columns():
    """Add authentication columns to the User table if they don't exist."""
    try:
        logger.info("Starting authentication migration")
        
        # Get database engine and metadata
        engine = database.engine
        metadata = MetaData()
        metadata.reflect(bind=engine)
        
        # Check if users table exists
        if 'users' not in metadata.tables:
            logger.error("Users table does not exist")
            return False
        
        # Get users table
        users_table = metadata.tables['users']
        inspector = inspect(engine)
        existing_columns = [col['name'] for col in inspector.get_columns('users')]
        
        # Columns to add
        auth_columns = {
            'twofa_enabled': Column(Boolean, default=False),
            'twofa_secret': Column(String(32)),
            'email_verified': Column(Boolean, default=False),
            'verification_token': Column(String(64)),
            'verification_sent_at': Column(DateTime),
            'reset_token': Column(String(64)),
            'reset_token_expires_at': Column(DateTime),
            'failed_login_attempts': Column(Integer, default=0),
            'locked_until': Column(DateTime)
        }
        
        # Add each column if it doesn't exist
        with engine.begin() as connection:
            for col_name, col_def in auth_columns.items():
                if col_name not in existing_columns:
                    logger.info(f"Adding column {col_name} to users table")
                    sql = text(f"ALTER TABLE users ADD COLUMN {col_name} {get_column_type(col_def)}")
                    connection.execute(sql)
            
            # Check if oauth_accounts table exists and create if needed
            if 'oauth_accounts' not in metadata.tables:
                logger.info("Creating oauth_accounts table")
                oauth_accounts_table = Table(
                    'oauth_accounts', 
                    MetaData(),
                    Column('id', Integer, primary_key=True),
                    Column('user_id', Integer, nullable=False),
                    Column('provider', String(50), nullable=False),
                    Column('provider_user_id', String(255), nullable=False),
                    Column('access_token', Text),
                    Column('refresh_token', Text),
                    Column('expires_at', DateTime),
                    Column('token_type', String(50)),
                    Column('scopes', Text),
                    Column('created_at', DateTime, default=datetime.utcnow),
                    Column('updated_at', DateTime, default=datetime.utcnow)
                )
                
                # Create the table
                oauth_accounts_table.create(bind=engine)
                
                # Add unique constraint
                sql = text(
                    "ALTER TABLE oauth_accounts ADD CONSTRAINT uq_oauth_account_provider_id " +
                    "UNIQUE (provider, provider_user_id)"
                )
                connection.execute(sql)
        
        logger.info("Authentication migration completed successfully")
        return True
        
    except Exception as e:
        logger.error(f"Error during authentication migration: {str(e)}")
        return False

def get_column_type(column):
    """Convert SQLAlchemy column type to PostgreSQL type."""
    if isinstance(column.type, Boolean):
        return "BOOLEAN DEFAULT FALSE"
    elif isinstance(column.type, Integer):
        return "INTEGER DEFAULT 0"
    elif isinstance(column.type, String):
        return f"VARCHAR({column.type.length})"
    elif isinstance(column.type, Text):
        return "TEXT"
    elif isinstance(column.type, DateTime):
        return "TIMESTAMP"
    else:
        return "TEXT"

if __name__ == "__main__":
    add_user_auth_columns()