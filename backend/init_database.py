
import os
import logging
from database import Base, engine, get_session, SubscriptionPlan

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def initialize_database():
    """Create all database tables if they don't exist"""
    try:
        logger.info("Creating database tables...")
        # This creates all tables defined in the Base metadata
        Base.metadata.create_all(engine)
        logger.info("Database tables created successfully")
        
        # Initialize subscription plans
        initialize_subscription_plans()
        
        return True
    except Exception as e:
        logger.error(f"Error initializing database: {str(e)}")
        return False

def initialize_subscription_plans():
    """Create or update subscription plans in the database"""
    session = get_session()
    try:
        # Check if we have any plans
        plans_count = session.query(SubscriptionPlan).count()
        
        if plans_count == 0:
            logger.info("Initializing subscription plans in the database")
            
            # Basic plan
            basic_plan = SubscriptionPlan(
                name="Basic",
                description="Basic audio enhancement and Auracast blocker",
                price=9.99,
                currency="GBP",
                duration_days=30,
                features='["Voice enhancement", "Basic audio splitting", "Auracast blocker", "Basic transcription"]',
                trial_period_days=3
            )
            session.add(basic_plan)
            
            # Professional plan
            pro_plan = SubscriptionPlan(
                name="Professional",
                description="Advanced audio processing and enhanced detection",
                price=19.99,
                currency="GBP",
                duration_days=30,
                features='["All Basic features", "Advanced AI noise separation", "Multi-speaker detection", "Real-time monitoring", "Enhanced transcription accuracy"]',
                trial_period_days=3
            )
            session.add(pro_plan)
            
            # Enterprise plan
            enterprise_plan = SubscriptionPlan(
                name="Ultimate",
                description="Complete audio suite with unlimited features",
                price=29.99,
                currency="GBP",
                duration_days=30,
                features='["All Professional features", "Dolby Atmos spatial audio encoding", "Unlimited audio processing", "Priority support", "Batch processing", "API access"]',
                trial_period_days=3
            )
            session.add(enterprise_plan)
            
            session.commit()
            logger.info("Successfully initialized subscription plans")
    except Exception as e:
        session.rollback()
        logger.error(f"Error initializing subscription plans: {str(e)}")
    finally:
        session.close()

if __name__ == "__main__":
    initialize_database()
